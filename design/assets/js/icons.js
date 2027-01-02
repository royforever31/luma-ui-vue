/* ==========================================================================
   Luma Design System · icons.js
   轻量内联图标精灵：24 × 24 网格，1.8 描边，圆角端点
   用法：<svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg>
   ========================================================================== */
(function () {
  "use strict";

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9z"/><path d="M10 21h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.54V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.54-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.08a1.7 1.7 0 0 0 1-1.54V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.54 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.08a1.7 1.7 0 0 0 1.54 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    layers: '<path d="M12 3.5l8.5 4.7-8.5 4.7-8.5-4.7L12 3.5z"/><path d="M3.5 12.8L12 17.5l8.5-4.7"/><path d="M3.5 16.6L12 21.3l8.5-4.7" opacity=".45"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7"/><path d="M3 20h18"/>',
    pie: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    calendar: '<rect x="3.5" y="5.2" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10.2h17"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="M8.2 12.3l2.6 2.6 5-5.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    "chevron-down": '<path d="M6 9.5l6 6 6-6"/>',
    "chevron-right": '<path d="M9.5 6l6 6-6 6"/>',
    "chevron-left": '<path d="M14.5 6l-6 6 6 6"/>',
    "chevron-up": '<path d="M6 14.5l6-6 6 6"/>',
    "arrow-right": '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    "arrow-left": '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    "arrow-up-right": '<path d="M7 17L17 7M8.5 7H17v8.5"/>',
    "arrow-down": '<path d="M12 4.5v15M6 13.5l6 6 6-6"/>',
    "more-horizontal": '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    "more-vertical": '<circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
    filter: '<path d="M4 5h16l-6.2 7.2V19l-3.6-1.8v-5z"/>',
    download: '<path d="M12 3v12M7.5 10.5L12 15l4.5-4.5"/><path d="M4 19.5h16"/>',
    upload: '<path d="M12 16V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4 19.5h16"/>',
    edit: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M14.5 6.5l3 3"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.2A2 2 0 0 0 9.3 21h5.4a2 2 0 0 0 2-1.8L17.5 7"/><path d="M10 11v6M14 11v6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    "external-link": '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M3 3l18 18"/><path d="M10.6 6c.46-.07.93-.1 1.4-.1 6 0 9.5 6.1 9.5 6.1a17 17 0 0 1-3 3.8M6.2 7.4A16.8 16.8 0 0 0 2.5 12S6 18.1 12 18.1c1.5 0 2.8-.3 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 9.6h18"/><path d="M7 15h4"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v1"/><rect x="3" y="7.5" width="18" height="12" rx="3"/><path d="M16 13.5h3"/>',
    activity: '<path d="M3 12h4l2.5-7 4.5 14 2.5-7h4.5"/>',
    "trending-up": '<path d="M3 17l6-6 4 4 7.5-8.5"/><path d="M14.5 6.5h6v6"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4L21 15"/><path d="M21 20v-5h-5"/>',
    "rotate-cw": '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    sparkles: '<path d="M12 3l1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/><path d="M5 15l.6 1.6L7.2 17l-1.6.6L5 19.2l-.6-1.6L2.8 17l1.6-.4L5 15z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z"/>',
    "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/>',
    "alert-triangle": '<path d="M10.3 4.2L2.9 17.1A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.9L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9v4.5"/><circle cx="12" cy="16.6" r="1" fill="currentColor" stroke="none"/>',
    "alert-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13"/><circle cx="12" cy="16.3" r="1" fill="currentColor" stroke="none"/>',
    "help-circle": '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 2.1-2.5 3.7"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/>',
    logout: '<path d="M9.5 4.5H6A2 2 0 0 0 4 6.5v11A2 2 0 0 0 6 19.5h3.5"/><path d="M15 8l4 4-4 4M19 12H9.5"/>',
    play: '<path d="M8 5.5l11 6.5-11 6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    star: '<path d="M12 3.5l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.4l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.5z"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>',
    message: '<path d="M20 15a3 3 0 0 1-3 3H9l-4.5 3v-3.5A3 3 0 0 1 3 15V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
    tag: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2l8.3 8.3a1.8 1.8 0 0 1 0 2.5l-5.7 5.7a1.8 1.8 0 0 1-2.5 0z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    command: '<path d="M9 6.5A2.5 2.5 0 1 0 6.5 9H9zM15 6.5A2.5 2.5 0 1 1 17.5 9H15zM9 17.5A2.5 2.5 0 1 1 6.5 15H9zM15 17.5a2.5 2.5 0 1 0 2.5-2.5H15z"/><rect x="9" y="9" width="6" height="6"/>',
    home: '<path d="M3.5 10.5L12 3.5l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.6"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/>',
    "book-open": '<path d="M12 6.5C10.5 5.2 8.4 4.5 6 4.5H3v14h3c2.4 0 4.5.7 6 2 1.5-1.3 3.6-2 6-2h3v-14h-3c-2.4 0-4.5.7-6 2z"/><path d="M12 6.5v14"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2.2 2.2 4-4.3"/>',
    zap: '<path d="M13 2.5L4.5 13.5H11L10 21.5l8.5-11H12z"/>',
    kanban: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 4v16"/><path d="M5.6 8h1M11.6 8h1M17.6 8h1M5.6 11.5h1M11.6 11.5h1"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.5 1.5"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15.5l-4.5-4.5L7 20"/>',
    paperclip: '<path d="M20.5 11.5l-8.8 8.8a5 5 0 0 1-7-7l9-9a3.3 3.3 0 0 1 4.7 4.7l-9 9a1.7 1.7 0 0 1-2.4-2.4l8.2-8.2"/>',
    send: '<path d="M21 3L10.5 13.5"/><path d="M21 3l-6.5 18-4-8.5L2 8.5z"/>',
    sort: '<path d="M8 5v14M8 5L4.5 8.5M8 5l3.5 3.5M16 19V5M16 19l-3.5-3.5M16 19l3.5-3.5"/>',
    maximize: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    minimize: '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8 20h8M12 16v4"/>',
    smartphone: '<rect x="7" y="2.5" width="10" height="19" rx="2.8"/><path d="M11 18.5h2"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9.5h18M3 15h18M9 9.5V20"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
    rocket: '<path d="M12 15.5c-2.2-2.2-2.6-6.5.4-9.5 2.4-2.4 5.8-2.7 7.1-2.7.1 1.3-.2 4.7-2.6 7.1-3 3-7.3 2.7-9.5.5z" transform="translate(0 1)"/><path d="M8.7 13.8L5 15l1.2-3.7M11.7 16.3l-1.2 3.7-3.6-3.6M15 9.5h.01"/>',
    "lightbulb": '<path d="M9 18h6M10 21h4"/><path d="M8.2 14.5a6 6 0 1 1 7.6 0c-.6.5-.8 1-.8 1.5H9c0-.5-.2-1-.8-1.5z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2.3-.8 2.3-1.9 0-.6-.2-1-.5-1.4-.3-.4-.4-.8-.4-1.2 0-1 .8-1.8 1.8-1.8h2.1A3.7 3.7 0 0 0 21 11c0-4.4-4-8-9-8z"/><circle cx="7.7" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>',
    type: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
    ruler: '<path d="M4 15.5L15.5 4 20 8.5 8.5 20z"/><path d="M8 11l2 2M11 8l2 2M14 5l2 2"/>',
    box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    "mouse-pointer": '<path d="M5.5 3.5l13 7-5.8 1.7-2.4 5.6z"/><path d="M13 13.5l4.5 5"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L20.5 2.5"/><path d="M16.5 6.5l3 3M19 4l2 2"/>'
  };

  function mountSprite() {
    if (document.getElementById("luma-icon-sprite")) return;
    var ns = "http://www.w3.org/2000/svg";
    var sprite = document.createElementNS(ns, "svg");
    sprite.setAttribute("id", "luma-icon-sprite");
    sprite.setAttribute("class", "icon-sprite");
    sprite.setAttribute("aria-hidden", "true");
    sprite.setAttribute("focusable", "false");
    var markup = "";
    Object.keys(ICONS).forEach(function (name) {
      markup += '<symbol id="i-' + name + '" viewBox="0 0 24 24">' + ICONS[name] + "</symbol>";
    });
    sprite.innerHTML = markup;
    if (document.body) {
      document.body.insertBefore(sprite, document.body.firstChild);
    } else {
      document.documentElement.appendChild(sprite);
    }
  }

  window.LumaIcons = {
    names: Object.keys(ICONS),
    has: function (name) { return Object.prototype.hasOwnProperty.call(ICONS, name); }
  };

  if (document.body) {
    mountSprite();
  } else {
    document.addEventListener("DOMContentLoaded", mountSprite);
  }
})();
