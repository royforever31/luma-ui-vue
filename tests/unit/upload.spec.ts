import { describe, expect, it, vi } from "vitest";
import { mount, type DOMWrapper } from "@vue/test-utils";
import LumaUploadDropzone from "@/components/form/LumaUploadDropzone.vue";
import LumaUploadInline from "@/components/form/LumaUploadInline.vue";
import LumaAvatarUpload from "@/components/form/LumaAvatarUpload.vue";
import LumaUploadQueue from "@/components/form/LumaUploadQueue.vue";
import LumaUploadGallery from "@/components/form/LumaUploadGallery.vue";

function selectFiles(input: DOMWrapper<Element>, files: File[]) {
  Object.defineProperty(input.element, "files", { value: files, configurable: true });
  return input.trigger("change");
}

describe("upload components", () => {
  it("Dropzone lists typed files, appends picked files, and removes a file", async () => {
    const wrapper = mount(LumaUploadDropzone, {
      props: {
        modelValue: [{ id: "a", name: "品牌主视觉.png", size: 2048, type: "image/png" }]
      }
    });
    expect(wrapper.find(".upload-type").text()).toBe("PNG");
    expect(wrapper.find(".upload-type").attributes("data-kind")).toBe("image");
    expect(wrapper.text()).toContain("2.0 KB · 图片");

    await selectFiles(wrapper.find('input[type="file"]'), [new File(["x"], "排期表.xlsx")]);
    const added = wrapper.emitted("update:modelValue")?.[0]?.[0] as Array<{ name: string }>;
    expect(added.map((file) => file.name)).toEqual(["品牌主视觉.png", "排期表.xlsx"]);

    await wrapper.find(".upload-file__remove").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[1]?.[0]).toEqual([]);
  });

  it("Inline shows attachment count and emits removal", async () => {
    const files = [
      { id: "1", name: "投放简报_brief.pdf", size: 2202009 },
      { id: "2", name: "排期表_0524.xlsx", size: 866304 }
    ];
    const wrapper = mount(LumaUploadInline, { props: { modelValue: files } });
    expect(wrapper.find(".upload-inline__count").text()).toBe("2 个附件");
    expect(wrapper.findAll(".upload-file")).toHaveLength(2);
    await wrapper.findAll(".upload-file__remove")[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]?.[0]).toEqual([files[1]]);
  });

  it("AvatarUpload hides remove when empty and shows image actions after upload", async () => {
    const empty = mount(LumaAvatarUpload, { props: { modelValue: "", label: "个人头像" } });
    expect(empty.find(".uploader__remove").exists()).toBe(false);
    expect(empty.find(".uploader__fallback").text()).toBe("林");
    empty.unmount();

    const filled = mount(LumaAvatarUpload, {
      props: { modelValue: "blob:sample", label: "个人头像" }
    });
    expect(filled.find(".uploader__flag").text()).toContain("已设置");
    await filled.find(".uploader__remove").trigger("click");
    expect(filled.emitted("update:modelValue")?.[0]).toEqual([""]);
  });

  it("AvatarUpload emits change when a file is picked", async () => {
    const wrapper = mount(LumaAvatarUpload, { props: { modelValue: "", label: "活动封面图", shape: "cover" } });
    await selectFiles(wrapper.find('input[type="file"]'), [new File(["x"], "cover.png", { type: "image/png" })]);
    expect(wrapper.emitted("change")).toHaveLength(1);
  });

  it("Queue shows statuses, retries an error row, and clears completed rows", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }));
    const wrapper = mount(LumaUploadQueue, {
      props: {
        initial: [
          { id: "q1", name: "已完成.png", size: 2048, progress: 100, status: "done" },
          { id: "q2", name: "进行中.pdf", size: 4096, progress: 62, status: "uploading" },
          { id: "q3", name: "失败.docx", size: 1024, progress: 0, status: "error" }
        ]
      }
    });
    expect(wrapper.findAll(".upload-row")).toHaveLength(3);
    expect(wrapper.find(".upload-row.is-error").text()).toContain("上传失败，请重试");
    expect(wrapper.find(".upload-row__pct").text()).toBe("62%");

    await wrapper.find(".upload-row__retry").trigger("click");
    expect(wrapper.find(".upload-row.is-error").exists()).toBe(false);
    expect(wrapper.find(".upload-queue__stat.is-done").text()).toContain("2 个已完成");

    await wrapper.find(".upload-queue__clear").trigger("click");
    expect(wrapper.findAll(".upload-row")).toHaveLength(1);
    expect(wrapper.find(".upload-row.is-uploading").exists()).toBe(true);
    vi.unstubAllGlobals();
  });

  it("Gallery caps uploads at max and retries failed items", async () => {
    const wrapper = mount(LumaUploadGallery, {
      props: {
        max: 2,
        modelValue: [{ id: "g1", name: "失败.jpg", size: 1024, status: "error", progress: 20 }]
      }
    });
    expect(wrapper.find(".luma-upload-gallery__mask.is-error").text()).toContain("上传失败");
    await selectFiles(wrapper.find('input[type="file"]'), [
      new File(["a"], "a.png"),
      new File(["b"], "b.png"),
      new File(["c"], "c.png")
    ]);
    const uploaded = wrapper.emitted("update:modelValue")?.[0]?.[0] as unknown[];
    expect(uploaded).toHaveLength(2);

    await wrapper.find(".luma-upload-gallery__retry").trigger("click");
    const retried = wrapper.emitted("update:modelValue")?.[1]?.[0] as Array<{ status: string }>;
    expect(retried[0].status).toBe("done");
  });
});
