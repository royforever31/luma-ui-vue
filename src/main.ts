import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { clickOutside } from "./directives/clickOutside";
import { initTheme } from "./composables/theme";
import { mountIconSprite } from "./icons/icons";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/docs.css";
import "./styles/layouts.css";
import "./styles/theme.css";
import "./styles/components-extra.css";
import "./styles/app.css";

initTheme();
mountIconSprite();

const app = createApp(App);
app.directive("click-outside", clickOutside);
app.use(router);
app.mount("#app");
