export type FileKind = "image" | "pdf" | "sheet" | "doc" | "video" | "audio" | "archive" | "file";

const KIND_LABELS: Record<FileKind, string> = {
  image: "图片",
  pdf: "PDF 文档",
  sheet: "表格",
  doc: "文档",
  video: "视频",
  audio: "音频",
  archive: "压缩包",
  file: "文件"
};

const EXT_KINDS: Record<string, FileKind> = {
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  svg: "image",
  avif: "image",
  bmp: "image",
  heic: "image",
  pdf: "pdf",
  xls: "sheet",
  xlsx: "sheet",
  csv: "sheet",
  numbers: "sheet",
  doc: "doc",
  docx: "doc",
  txt: "doc",
  md: "doc",
  rtf: "doc",
  pages: "doc",
  mp4: "video",
  mov: "video",
  webm: "video",
  mkv: "video",
  avi: "video",
  mp3: "audio",
  wav: "audio",
  m4a: "audio",
  flac: "audio",
  aac: "audio",
  ogg: "audio",
  zip: "archive",
  rar: "archive",
  "7z": "archive",
  tar: "archive",
  gz: "archive"
};

export function fileExtension(name: string): string {
  const match = /\.([a-z0-9]+)$/i.exec(name.trim());
  if (!match) return "FILE";
  return match[1].toUpperCase().slice(0, 4);
}

export function fileKind(name: string, mime = ""): FileKind {
  const ext = /\.([a-z0-9]+)$/i.exec(name.trim())?.[1]?.toLowerCase() || "";
  if (ext && EXT_KINDS[ext]) return EXT_KINDS[ext];
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return "audio";
  if (mime === "application/pdf") return "pdf";
  if (mime.includes("spreadsheet") || mime.includes("excel")) return "sheet";
  if (mime.includes("word") || mime.startsWith("text/")) return "doc";
  if (mime.includes("zip") || mime.includes("compressed")) return "archive";
  return "file";
}

export function fileKindLabel(kind: FileKind): string {
  return KIND_LABELS[kind];
}
