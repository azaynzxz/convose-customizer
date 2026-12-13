(() => {
  const defaultSettings = {
    themePreset: "midnight-orange",
    hideGrid: false,
    fullScreenChat: false,
    hideSmartPrompts: false,
    ircMode: false,
    cyberMode: false,
    skeuoMode: false,
    arcadeMode: false,
    brutalMode: false,
    spookyMode: false,
    spookyBlood: false,
    xmasMode: false,
    xmasSnow: true,
    cyberFx: true,
    bgColor: "#0a0a0a",
    sidebarColor: "#121212",
    cardColor: "#161616",
    bubbleColor: "#242424",
    accentColor: "#ff6b00",
    secondaryColor: "#3dff9a",
    textColor: "#ffffff",
    fontFamily: "default",
    borderRadius: 12
  };

  const FONT_MAP = {
    "default": "",
    "inter": "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    "plus-jakarta": "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    "poppins": "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    "space-grotesk": "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    "jetbrains-mono": "'JetBrains Mono', 'Fira Code', Consolas, monospace",
    "lora": "'Lora', Georgia, serif",
    "system": "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  };

  const GOOGLE_FONT_URLS = {
    "inter": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
    "plus-jakarta": "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
    "poppins": "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap",
    "space-grotesk": "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap",
    "jetbrains-mono": "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap",
    "lora": "https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap",
    "cyber": "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap",
    "skeuo": "https://fonts.googleapis.com/css2?family=Pacifico&display=swap",
    "brutal": "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@500;600;700&family=Space+Mono:wght@400;700&display=swap",
    "arcade": "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@600;700;800&display=swap",
    "spooky": "https://fonts.googleapis.com/css2?family=Creepster&family=Nunito:wght@600;700;800&display=swap",
    "xmas": "https://fonts.googleapis.com/css2?family=Chewy&family=Fredoka:wght@500;600;700&display=swap"
  };

  const CYBER_HUD_ID = "convose-cyber-hud";
  const SKEUO_DEFS_ID = "convose-skeuo-defs";
  const SKEUO_FX_ID = "convose-skeuo-fx";
  const SPOOKY_FX_ID = "convose-spooky-fx";
  const XMAS_FX_ID = "convose-xmas-fx";

  // Only one chat style can be active. Priority: skeuo > arcade > brutal > spooky > xmas > cyber > irc.
  function activeMode(s) {
    if (s.skeuoMode) return "skeuo";
    if (s.arcadeMode) return "arcade";
    if (s.brutalMode) return "brutal";
    if (s.spookyMode) return "spooky";
    if (s.xmasMode) return "xmas";
    if (s.cyberMode) return "cyber";
    if (s.ircMode || s.themePreset === "komanda-irc") return "irc";
    return "";
  }

  const CUSTOMIZER_STYLE_ID = "convose-customizer-styles";
  const FONT_LINK_ID = "convose-customizer-google-font";
  let currentSettings = { ...defaultSettings };

  function ensureGoogleFont(fontKey) {
    const url = GOOGLE_FONT_URLS[fontKey];
    let linkEl = document.getElementById(FONT_LINK_ID);
    if (!url) {
      if (linkEl) linkEl.remove();
      return;
    }
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.id = FONT_LINK_ID;
      linkEl.rel = "stylesheet";
      const target = document.head || document.documentElement;
      if (target) target.appendChild(linkEl);
    }
    if (linkEl.href !== url) {
      linkEl.href = url;
    }
  }

  function getRootVariables(settings) {
    const radiusPx = `${Number(settings.borderRadius ?? 12)}px`;
    const subtleBorder = `color-mix(in srgb, ${settings.bubbleColor} 80%, rgba(255, 255, 255, 0.25))`;
    const reactedBg = `color-mix(in srgb, ${settings.bubbleColor} 35%, ${settings.accentColor})`;
    const hoverAccent = `color-mix(in srgb, ${settings.bubbleColor} 55%, ${settings.accentColor})`;
    const interestHover = `color-mix(in srgb, ${settings.bubbleColor} 70%, ${settings.accentColor})`;
    const interestSelected = `color-mix(in srgb, ${settings.bubbleColor} 55%, ${settings.accentColor})`;

    return {
      "--body-background": settings.bgColor,
      "--profile-grid-bg": settings.bgColor,
      "--main-background": settings.bgColor,
      "--surface-bg": settings.bgColor,

      "--card-bg": settings.cardColor,
      "--profile-card-bg": settings.cardColor,
      "--profile-card-bg-layers": settings.cardColor,
      "--profile-card-bg-layers-hover": settings.cardColor,
      "--user-card-chat-open-bg": settings.cardColor,
      "--group-card-bg": settings.cardColor,
      "--group-card-chat-screen-bg": settings.cardColor,
      "--group-header-bg": settings.cardColor,
      "--card-header-in-call-bg": settings.cardColor,
      "--chat-message-list-bg": settings.cardColor,
      "--chat-box-bg": settings.cardColor,
      "--chat-header-bg": settings.cardColor,
      "--chat-input-bg": settings.cardColor,
      "--info-surface-bg": settings.cardColor,
      "--modal-bg": settings.cardColor,
      "--user-menu-modal-background": settings.cardColor,
      "--modal-profile-menu-bg": settings.cardColor,
      "--modal-inbox-bg": settings.cardColor,
      "--social-link-item-bg": settings.cardColor,
      "--social-link-item-border": subtleBorder,

      "--msg-bubble-partner-bg": settings.bubbleColor,
      "--msg-bubble-mine": settings.bubbleColor,
      "--msg-bubble-has-reply-bg": settings.bubbleColor,
      "--msg-bubble-reply-bg": `color-mix(in srgb, ${settings.bubbleColor} 82%, white)`,
      "--msg-bubble-hover-light": `color-mix(in srgb, ${settings.bubbleColor} 84%, white)`,
      "--buble-reaction-bg": settings.bubbleColor,
      "--buble-reacted-bg": reactedBg,
      "--border-reaction": subtleBorder,
      "--border-reaction-hover": settings.accentColor,
      "--input-text-msg-form": settings.bubbleColor,
      "--knowledge-level-bg": settings.bubbleColor,
      "--input-on-surface-bg": settings.bubbleColor,
      "--info-card-bg": settings.bubbleColor,
      "--modal-input-bg": settings.bubbleColor,
      "--modal-category-bg": settings.bubbleColor,
      "--modal-input-color": settings.bubbleColor,
      "--modal-knowledge-level-bg": settings.bubbleColor,
      "--social-link-bg": settings.bubbleColor,
      "--modal-inbox-input-bg": settings.bubbleColor,
      "--bg-interest-header": settings.bubbleColor,
      "--form-btn-bg": `color-mix(in srgb, ${settings.bubbleColor} 78%, white)`,

      "--modal-input-border-color": subtleBorder,
      "--social-link-border": subtleBorder,
      "--cream-surface-border": subtleBorder,
      "--modal-input-border-focus-color": subtleBorder,

      "--primary-color": settings.accentColor,
      "--primary-color-hover": hoverAccent,
      "--primary": settings.accentColor,
      "--primary-hover": hoverAccent,
      "--start-quick-call-btn-bg": settings.accentColor,
      "--start-quick-call-btn-hover-bg": `${settings.accentColor}cc`,
      "--btn-add-interest-color": settings.accentColor,
      "--scroll-bar-bg": `color-mix(in srgb, ${settings.accentColor} 45%, transparent)`,

      "--text-color": settings.textColor,
      "--text-primary": settings.textColor,
      "--chat-input-color": settings.textColor,
      "--msg-date-label-color": settings.textColor,
      "--msg-time-label-color": settings.textColor,
      "--label-reply-text-color": settings.textColor,
      "--msg-reply-text-color": settings.textColor,
      "--profile-card-radius": radiusPx,

      "--color-body-background": settings.bgColor,
      "--color-profile-grid-bg": settings.bgColor,
      "--color-card-bg": settings.cardColor,
      "--color-profile-card-bg": settings.cardColor,
      "--color-user-card-chat-open-bg": settings.cardColor,
      "--color-group-card-bg": settings.cardColor,
      "--color-group-card-chat-screen-bg": settings.cardColor,
      "--color-group-header-bg": settings.cardColor,
      "--color-chat-message-list-bg": settings.cardColor,
      "--color-info-surface-bg": settings.cardColor,
      "--color-modal-profile-menu-bg": settings.cardColor,
      "--color-social-link-item-bg": settings.cardColor,
      "--color-social-link-item-border": subtleBorder,
      "--color-msg-bubble-partner-bg": settings.bubbleColor,
      "--color-msg-bubble-mine": settings.bubbleColor,
      "--color-buble-reaction-bg": settings.bubbleColor,
      "--color-buble-reacted-bg": reactedBg,
      "--color-border-reaction": subtleBorder,
      "--color-border-reaction-hover": settings.accentColor,
      "--color-input-text-msg-form": settings.bubbleColor,
      "--color-input-on-surface-bg": settings.bubbleColor,
      "--color-info-card-bg": settings.bubbleColor,
      "--color-modal-input-border-color": subtleBorder,
      "--color-modal-input-border-focus-color": subtleBorder,
      "--color-primary": settings.accentColor,
      "--color-primary-hover": hoverAccent,
      "--color-start-quick-call-btn-bg": settings.accentColor,
      "--color-scroll-bar-bg": `color-mix(in srgb, ${settings.accentColor} 45%, transparent)`,
      "--color-text-color": settings.textColor,
      "--color-msg-date-label-color": settings.textColor,
      "--color-msg-time-label-color": settings.textColor,
      "--color-label-reply-text-color": settings.textColor,
      "--color-msg-reply-text-color": settings.textColor,

      "--bg-interest-header-hover": interestHover,
      "--selected-interest-bg": interestSelected,
      "--interest-selected": interestSelected,
      "--interest-icon-light-bg": settings.cardColor,
      "--knowledge-level-color": settings.accentColor,
      "--modal-knowledge-level-border-color": settings.accentColor,
      "--color-bg-interest-header": settings.bubbleColor,
      "--color-bg-interest-header-hover": interestHover,
      "--color-selected-interest-bg": interestSelected,
      "--color-interest-selected": interestSelected,
      "--color-interest-icon-light-bg": settings.cardColor,
      "--color-knowledge-level-bg": settings.bubbleColor,
      "--color-knowledge-level-color": settings.accentColor,
      "--color-modal-knowledge-level-bg": settings.bubbleColor,
      "--color-modal-knowledge-level-border-color": settings.accentColor
    };
  }

  function buildStylesheet(settings) {
    const vars = getRootVariables(settings);
    const varDeclarations = Object.entries(vars)
      .map(([k, v]) => `${k}: ${v} !important;`)
      .join("\n      ");

    const radius = Number(settings.borderRadius ?? 12);
    const radiusPx = `${radius}px`;
    const bubbleRadiusPx = `${Math.max(0, Math.min(28, Math.round(radius * 0.85)))}px`;
    const chipRadiusPx = `${Math.max(0, Math.min(24, Math.round(radius * 0.75)))}px`;
    const fontStack = FONT_MAP[settings.fontFamily] || "";
    const subtleBorder = `color-mix(in srgb, ${settings.bubbleColor} 80%, rgba(255, 255, 255, 0.25))`;
    const reactedBg = `color-mix(in srgb, ${settings.bubbleColor} 35%, ${settings.accentColor})`;

    return `
    :root,
    :host,
    html,
    html[data-theme="dark"],
    html[data-theme="light"] {
      ${varDeclarations}
    }

    /* Main Background Overrides */
    html,
    body,
    [data-component="homepage"],
    [data-component="suggestions-grid"],
    .bg-body-background,
    .bg-profile-grid-bg:not(.group\\/sidebar):not([data-component="sidebar"] *) {
      background-color: ${settings.bgColor} !important;
    }

    /* Sidebar Overrides */
    .group\\/sidebar,
    aside[data-component="sidebar"],
    aside[data-component="sidebar"] .bg-profile-grid-bg,
    .dark\\:bg-\\[\\#1a1b1e\\],
    .dark\\:bg-\\[\\#1A1B1E\\] {
      background-color: ${settings.sidebarColor} !important;
    }

    aside[data-component="sidebar"] > div.absolute.bottom-2 {
      background-color: ${settings.sidebarColor} !important;
      box-shadow: -8px 0 0 0 ${settings.sidebarColor}, 8px 0 0 0 ${settings.sidebarColor}, 0 8px 0 0 ${settings.sidebarColor} !important;
    }

    aside[data-component="sidebar"] article.group\\/row {
      --row-surface: ${settings.sidebarColor} !important;
    }

    /* Chat Box, Suggestion Card & Profile Modal Surface Overrides */
    .bg-card-bg,
    .bg-chat-message-list-bg,
    .bg-group-card-chat-screen-bg,
    .bg-user-card-chat-open-bg,
    .bg-info-surface-bg,
    .dark\\:bg-modal-profile-menu-bg,
    [data-component="my-account"],
    [data-component="paid-plans-page"],
    [data-component="group-card-header"],
    [data-chatbox],
    [data-chatbox] .bg-card-bg,
    [data-suggestion-card] {
      background-color: ${settings.cardColor} !important;
    }

    /* Flatten gradient layers on the big surfaces, but never wipe a picture (banner, avatar, cover) */
    .bg-card-bg:not([style*="url("]):not([class*="url("]):not(.bg-cover):not(.bg-contain),
    .bg-chat-message-list-bg,
    .bg-group-card-chat-screen-bg,
    .bg-user-card-chat-open-bg,
    [data-component="my-account"],
    [data-component="paid-plans-page"],
    [data-component="group-card-header"],
    [data-chatbox],
    [data-suggestion-card] {
      background-image: none;
    }

    /* Remove Bright Blue Border on Active/Selected Chat Box */
    [data-chat-id].bg-modal-input-border-focus-color,
    .bg-modal-input-border-focus-color {
      background-color: ${settings.cardColor} !important;
      box-shadow: 0 0 0 1px ${subtleBorder} !important;
      border-color: ${subtleBorder} !important;
    }

    /* Profile Modal Inner Fields, Interests Box, Link Box & Banner Placeholder */
    .bg-input-on-surface-bg,
    [data-component="my-interests"],
    [data-component="social-links-input"],
    [data-component="my-account"] .bg-input-on-surface-bg {
      background-color: ${settings.bubbleColor} !important;
      border-color: ${subtleBorder} !important;
    }

    /* Date & time separators inside chat */
    .text-msg-date-label-color,
    .text-msg-time-label-color,
    .text-label-reply-text-color {
      color: ${settings.textColor} !important;
    }

    /* Interest chips (profile modal + account + header + sidebar): prevent blackening when clicked or selected */
    [data-interest-chip],
    [data-interest-chip].dark\\:bg-black,
    [data-interest-chip].dark\\:hover\\:bg-black,
    html [data-interest-chip].dark\\:bg-black,
    html [data-interest-chip].dark\\:hover\\:bg-black:hover,
    html [data-interest-chip][class*="dark:bg-black"],
    html [data-interest-chip][class*="dark:hover:bg-black"],
    .bg-bg-interest-header,
    .bg-selected-interest-bg,
    .bg-interest-selected,
    .bg-interest-icon-light-bg {
      border-color: ${subtleBorder} !important;
    }

    [data-interest-chip],
    [data-interest-chip].dark\\:bg-black,
    html [data-interest-chip],
    html [data-interest-chip].dark\\:bg-black,
    html [data-interest-chip][class*="dark:bg-black"],
    .bg-bg-interest-header {
      background-color: ${settings.bubbleColor} !important;
      color: ${settings.textColor} !important;
    }

    [data-interest-chip]:hover,
    [data-interest-chip]:active,
    [data-interest-chip]:focus,
    [data-interest-chip].dark\\:hover\\:bg-black:hover,
    [data-interest-chip].dark\\:hover\\:bg-black:active,
    html [data-interest-chip][class*="dark:hover:bg-black"]:hover,
    html [data-interest-chip][class*="dark:hover:bg-black"]:active,
    [data-interest-chip].bg-bg-interest-header-hover,
    .hover\\:bg-bg-interest-header-hover:hover,
    .bg-bg-interest-header-hover {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 70%, ${settings.accentColor}) !important;
      border-color: ${settings.accentColor} !important;
      color: ${settings.textColor} !important;
    }

    /* When clicked / selected / active in profile modal or sidebar */
    [data-interest-chip].bg-interest-selected,
    [data-interest-chip][class*="interest-selected"],
    html [data-interest-chip].bg-interest-selected,
    html [data-interest-chip][class*="interest-selected"],
    .bg-selected-interest-bg,
    .bg-interest-selected {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 50%, ${settings.accentColor}) !important;
      border-color: ${settings.accentColor} !important;
      color: ${settings.textColor} !important;
    }

    .bg-interest-icon-light-bg {
      background-color: ${settings.cardColor} !important;
    }

    /* Text & inner elements inside all interest chips: prevent dark:text-black & dark:text-[#171717] */
    [data-interest-chip] :is(span, p, div, button),
    [data-interest-chip].dark\\:text-black,
    [data-interest-chip] .dark\\:text-black,
    [data-interest-chip] .dark\\:text-\\[\\#171717\\],
    html [data-interest-chip] [class*="dark:text-black"],
    html [data-interest-chip] [class*="dark:text-[#171717]"],
    [data-interest-chip] .text-text-color,
    [data-interest-chip]:hover :is(span, p, div, button),
    [data-interest-chip]:active :is(span, p, div, button),
    [data-interest-chip].bg-interest-selected :is(span, p, div, button) {
      color: ${settings.textColor} !important;
    }

    [data-interest-chip] [class*="knowledge-level"],
    [data-interest-chip] [class*="knowledge-level"] svg circle {
      color: ${settings.accentColor} !important;
      fill: currentColor !important;
      border-color: ${settings.accentColor} !important;
    }

    .border-knowledge-level-color,
    .border-modal-knowledge-level-border-color {
      border-color: ${settings.accentColor} !important;
    }

    .bg-modal-knowledge-level-bg,
    .bg-knowledge-level-bg {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 88%, ${settings.cardColor}) !important;
    }
    .bg-social-link-item-bg {
      background-color: ${settings.cardColor} !important;
      border-color: ${subtleBorder} !important;
    }

    [data-component="my-banner"]:not([style*="background-image"]):not([style*="url("]):not([class*="url("]):not([class*="bg-["]):not(.bg-cover):not(:has(img)),
    [data-component="profile-banner"]:not([style*="background-image"]):not([style*="url("]):not([class*="url("]):not([class*="bg-["]):not(.bg-cover):not(:has(img)),
    [data-component="group-banner"]:not([style*="background-image"]):not([style*="url("]):not([class*="url("]):not([class*="bg-["]):not(.bg-cover):not(:has(img)) {
      background: radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1.6px) 0 0 / 14px 14px,
        linear-gradient(135deg, ${settings.bubbleColor} 0%, ${settings.cardColor} 100%) !important;
    }

    [data-component="my-avatar"] .border-info-surface-bg {
      border-color: ${settings.cardColor} !important;
    }

    /* Message Bubble Overrides (Partner, Own, Reply, Audio Transcript, Inner Fills) */
    .bg-msg-bubble-partner-bg,
    .bg-msg-bubble-mine,
    .bg-msg-bubble-has-reply-bg,
    [data-msg-bubble="true"]:not([data-message-type="image"]),
    [data-msg-fill],
    [data-msg-transcript],
    .bg-input-text-msg-form,
    .bg-knowledge-level-bg {
      background-color: ${settings.bubbleColor} !important;
    }

    .bg-msg-bubble-reply-bg,
    [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 82%, white) !important;
    }

    /* Message Reaction Chips (Reacted & Unreacted States + Hover) */
    .bg-buble-reaction-bg,
    [data-msg-reactions].bg-buble-reaction-bg {
      background-color: ${settings.bubbleColor} !important;
      border-color: ${subtleBorder} !important;
    }

    .bg-buble-reacted-bg,
    [data-msg-reactions].bg-buble-reacted-bg {
      background-color: ${reactedBg} !important;
      border-color: color-mix(in srgb, ${settings.accentColor} 65%, transparent) !important;
    }

    [data-msg-reactions]:hover {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 20%, ${settings.accentColor}) !important;
      border-color: ${settings.accentColor} !important;
    }

    /* Audio Player (Seek Slider, Play/Pause Button & Ring) */
    .audio-seek,
    [data-theme="dark"] .audio-seek,
    [data-theme="light"] .audio-seek,
    .audio-seek[data-mine="true"] {
      --audio-fill: ${settings.accentColor} !important;
      --audio-rest: color-mix(in srgb, ${settings.accentColor} 32%, transparent) !important;
    }

    .\\[\\&_path\\]\\:fill-\\[\\#5B65EA\\] path,
    [data-msg-bubble="true"] button svg path {
      fill: ${settings.accentColor} !important;
    }

    .animate-audio-ring {
      border-color: ${settings.accentColor} !important;
    }

    /* Message Bubble Hover States */
    .msg-hover\\:bg-msg-bubble-hover-light:is(:where(html:not([data-recording-audio])) :where([data-msg-row]):hover:not(:has([data-msg-reactions]:hover)) *) {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 84%, white) !important;
    }

    .msg-hover\\:bg-primary-hover:is(:where(html:not([data-recording-audio])) :where([data-msg-row]):hover:not(:has([data-msg-reactions]:hover)) *) {
      background-color: color-mix(in srgb, ${settings.bubbleColor} 55%, ${settings.accentColor}) !important;
    }

    /* Primary Accent Overrides (including Focused Mic Button) */
    .bg-primary,
    .bg-start-quick-call-btn-bg,
    [data-component="add-interest-input"],
    [data-component="group-call-banner"],
    [data-component="mic-button"].bg-\\[\\#5865f2\\],
    .bg-\\[\\#5865f2\\] {
      background-color: ${settings.accentColor} !important;
    }

    .hover\\:bg-primary-hover:hover,
    [data-component="mic-button"].hover\\:bg-\\[\\#4752c4\\]:hover {
      background-color: ${settings.accentColor}cc !important;
    }

    /* Scrollbar Overrides */
    .\\[\\&\\:\\:-webkit-scrollbar-thumb\\]\\:bg-\\[rgba\\(91\\,101\\,234\\,0\\.3\\)\\]::-webkit-scrollbar-thumb,
    .\\[\\&\\:\\:-webkit-scrollbar-thumb\\]\\:bg-scroll-bar-bg::-webkit-scrollbar-thumb {
      background-color: color-mix(in srgb, ${settings.accentColor} 45%, transparent) !important;
    }

    /* Text Color Overrides */
    body,
    .text-text-color,
    .text-chat-input-color,
    [data-msg-bubble="true"],
    [data-msg-bubble="true"] span,
    aside[data-component="sidebar"] article.group\\/row span.dark\\:text-white,
    aside[data-component="sidebar"] article.group\\/row div.dark\\:text-white,
    [data-suggestion-card] .dark\\:text-\\[\\#f9fbff\\],
    [data-suggestion-card] .text-\\[\\#1f2937\\] {
      color: ${settings.textColor} !important;
    }

    /* Border Radius Customizer */
    [data-suggestion-card],
    [data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id],
    [data-chatbox],
    [data-chatbox] > div,
    [data-chatbox] > div > div {
      border-radius: ${radiusPx} !important;
    }

    [data-msg-bubble="true"],
    [data-msg-fill],
    [data-msg-transcript],
    .bg-msg-bubble-partner-bg,
    .bg-msg-bubble-mine,
    .bg-msg-bubble-reply-bg,
    .bg-knowledge-level-bg,
    .bg-input-on-surface-bg,
    [data-component="my-interests"],
    [data-component="social-links-input"] {
      border-radius: ${bubbleRadiusPx} !important;
    }

    [data-component="add-interest-input"],
    .bg-input-text-msg-form,
    .group\\/smart > div > div {
      border-radius: ${chipRadiusPx} !important;
    }

    ${fontStack ? `
      /* Font Family Customizer */
      html,
      body,
      button,
      input,
      textarea,
      select,
      .font-sans,
      [data-component="homepage"],
      [data-component="sidebar"],
      [data-component="suggestions-grid"],
      [data-chatbox],
      [data-msg-bubble="true"] {
        font-family: ${fontStack} !important;
      }
    ` : ""}

    ${settings.hideGrid ? `
      /* Hide ONLY top-level suggestion card slots in the grid (never inner chatbox elements) */
      [data-suggestion-card],
      [data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div:not([data-chat-id]):not(:has([data-chatbox])) {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    ` : ""}

    ${settings.fullScreenChat ? `
      /* When at least one chat is open, hide non-chat grid cards so chats occupy the full screen cleanly */
      [data-component="suggestions-grid"]:has([data-chat-id]) [data-suggestion-card],
      [data-component="suggestions-grid"]:has([data-chat-id]) > div:not(.fixed) > div.relative.block.size-full > div:not([data-chat-id]):not(:has([data-chatbox])) {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }

      /* Align suggestions-grid to flex-start so width: calc(100% - 180px) does not get centered with a 90px left gap */
      [data-component="suggestions-grid"]:has([data-chat-id]) {
        justify-content: flex-start !important;
      }

      /* Prevent horizontal overflow and dead left spacing when sidebar is expanded */
      [data-component="suggestions-grid"]:has([data-chat-id]) > div.translate-x-\\[180px\\] {
        width: calc(100% - 180px) !important;
      }

      /* Make ONLY the top-level grid canvas a flex container (never the inner .relative.block.size-full inside [data-chatbox]) */
      [data-component="suggestions-grid"]:has([data-chat-id]) > div:not(.fixed) > div.relative.block.size-full {
        display: flex !important;
        flex-direction: row !important;
        gap: 12px !important;
        width: 100% !important;
        height: 100% !important;
      }

      /* Target ONLY the top-level chat slot wrapper inside the grid canvas */
      [data-component="suggestions-grid"]:has([data-chat-id]) > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id],
      [data-component="suggestions-grid"]:has([data-chat-id]) > div:not(.fixed) > div.relative.block.size-full > div:has([data-chatbox]) {
        position: relative !important;
        transform: none !important;
        translate: none !important;
        top: auto !important;
        left: auto !important;
        width: 100% !important;
        height: 100% !important;
        flex: 1 1 0% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        z-index: 10 !important;
      }

      /* Keep inner chat elements (call banner & input bar) at natural height */
      [data-chatbox] [data-component="group-call-banner"],
      [data-chatbox] [data-component="chat-input"] {
        height: auto !important;
        flex: 0 0 auto !important;
      }
    ` : ""}

    ${settings.hideSmartPrompts ? `
      /* Hide conversation starter chips bar inside chats */
      .group\\/smart {
        display: none !important;
      }
    ` : ""}

    ${activeMode(settings) === "irc" ? `
      /* =========================================================
         EXPERIMENTAL VIEW: Classic IRC Chat Style
         ========================================================= */

      /* 1. Hide profile pictures (avatars) inside chat messages & headers (keep sidebar untouched) */
      [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
      [data-msg-row] img.size-\\[30px\\],
      [data-component="group-card-header"] button[aria-label="Group details"],
      [data-chatbox] header img {
        display: none !important;
      }

      /* 2. Style chat header like an IRC channel bar (#channel) */
      [data-component="group-card-header"] {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
        padding-left: 12px !important;
      }

      [data-component="group-card-header"] p::before {
        content: "#";
        color: ${settings.accentColor} !important;
        margin-right: 3px !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      /* 3. Hide standalone sender/timestamp headers above bubbles & hover floating timestamps */
      [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
      [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold,
      [data-msg-row] span.invisible.absolute.right-full {
        display: none !important;
      }

      /* 4. Flatten message rows into compact, left-aligned IRC log lines */
      [data-msg-row] {
        margin-top: 0 !important;
        padding: 2px 10px !important;
        justify-content: flex-start !important;
        align-items: flex-start !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.025) !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      [data-msg-row]:hover {
        background-color: rgba(255, 255, 255, 0.04) !important;
      }

      [data-msg-row][data-irc-mine="true"] {
        background-color: color-mix(in srgb, ${settings.accentColor} 6%, transparent) !important;
      }

      /* 5. Remove avatar left padding and force left-alignment for all messages (including own) */
      [data-msg-row] > div {
        width: 100% !important;
        padding-left: 0 !important;
      }

      [data-msg-row] .pl-\\[33px\\] {
        padding-left: 0 !important;
      }

      [data-msg-row] .min-h-\\[31px\\] {
        min-height: 20px !important;
      }

      [data-msg-row].justify-end,
      [data-msg-row] .justify-end {
        justify-content: flex-start !important;
      }

      [data-msg-row] .self-end {
        align-self: flex-start !important;
      }

      /* 6. IRC Line Layout: [timestamp] <nick:> message */
      div:has(> [data-msg-bubble="true"]) {
        display: flex !important;
        flex-direction: row !important;
        align-items: baseline !important;
        justify-content: flex-start !important;
        width: 100% !important;
      }

      div:has(> [data-msg-bubble="true"])::before {
        content: attr(data-irc-time);
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11px !important;
        line-height: 18px !important;
        color: color-mix(in srgb, ${settings.textColor} 38%, transparent) !important;
        margin-right: 10px !important;
        min-width: 44px !important;
        flex-shrink: 0 !important;
        user-select: none !important;
      }

      /* 7. Strip message bubble background, border, and padding (including higher-specificity & hover selectors) */
      [data-msg-bubble="true"],
      [data-msg-bubble="true"]:not([data-message-type="image"]),
      [data-msg-bubble="true"].bg-msg-bubble-partner-bg,
      [data-msg-bubble="true"].bg-msg-bubble-mine,
      [data-msg-bubble="true"].bg-msg-bubble-has-reply-bg,
      [data-msg-row]:hover [data-msg-bubble="true"],
      [data-msg-row]:hover [data-msg-bubble="true"]:not([data-message-type="image"]),
      [data-msg-row]:hover [data-msg-fill],
      [data-msg-row]:hover [data-msg-transcript] {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        outline: none !important;
        padding: 0 !important;
        margin: 0 !important;
        max-width: calc(100% - 60px) !important;
        width: auto !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 12.5px !important;
        line-height: 19px !important;
        translate: none !important;
      }

      [data-msg-bubble="true"]::before {
        content: attr(data-irc-nick);
        font-weight: 700 !important;
        color: var(--irc-nick-color, ${settings.accentColor}) !important;
        margin-right: 7px !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      [data-msg-bubble="true"] > div.block {
        display: inline !important;
        padding: 0 !important;
      }

      [data-msg-bubble="true"] .Linkify {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 12.5px !important;
        line-height: 19px !important;
      }

      /* 8. Hide link preview image cards inside text messages (keep only the clickable URL text) */
      [data-msg-bubble="true"] > div.flex.max-w-full.flex-col.overflow-hidden,
      [data-msg-bubble="true"] > div.flex.flex-col.items-start.justify-center,
      [data-msg-bubble="true"] > div:has(> a[target="_blank"] > img) {
        display: none !important;
      }

      /* 9. Audio Messages in IRC Style (inline compact player + flat transcript line) */
      [data-msg-bubble="true"][data-message-type="audio"],
      [data-msg-bubble="true"]:has(.group\\/player) {
        display: block !important;
        background: transparent !important;
        background-color: transparent !important;
      }

      [data-msg-fill],
      [data-msg-bubble="true"] [data-msg-fill] {
        display: inline-flex !important;
        vertical-align: middle !important;
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        padding: 0 !important;
        margin: 0 !important;
      }

      [data-msg-bubble="true"] .group\\/player {
        display: inline-flex !important;
        align-items: center !important;
        vertical-align: middle !important;
        height: 22px !important;
        width: 220px !important;
        max-width: 60vw !important;
        padding: 0 6px !important;
        background: rgba(255, 255, 255, 0.06) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        border-radius: 3px !important;
      }

      [data-msg-transcript],
      [data-msg-bubble="true"][data-message-type="audio"] > div.flex.items-end,
      [data-msg-bubble="true"] > div.bg-msg-bubble-partner-bg.flex.items-end {
        display: flex !important;
        align-items: baseline !important;
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        border-left: 2px solid ${settings.accentColor} !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        padding: 1px 0 1px 8px !important;
        margin: 3px 0 1px 0 !important;
      }

      [data-msg-transcript] > div,
      [data-msg-bubble="true"][data-message-type="audio"] > div.flex.items-end > div {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 12px !important;
        line-height: 18px !important;
        color: color-mix(in srgb, ${settings.textColor} 85%, transparent) !important;
      }

      /* 10. Override .contents on [data-msg-actions] so own-message action buttons move to the far right instead of pushing "you:" right */
      [data-msg-row] [data-msg-actions],
      [data-msg-row] [data-msg-actions].contents {
        display: inline-flex !important;
        align-items: center !important;
        order: 10 !important;
        margin-left: auto !important;
        flex: 0 0 auto !important;
      }

      /* 11. Align message reaction chips to the left under the message text */
      [data-msg-row] div:has(> [data-msg-reactions]) {
        justify-content: flex-start !important;
        padding-left: 54px !important;
        margin-top: 2px !important;
      }

      /* 8. Style quoted replies as compact IRC blockquotes */
      [data-component="chat-message-reply"] {
        align-items: flex-start !important;
        justify-content: flex-start !important;
        padding: 1px 0 2px 54px !important;
        margin-bottom: 0 !important;
      }

      [data-component="chat-message-reply"] > div.mt-\\[5px\\] {
        margin: 0 !important;
        justify-content: flex-start !important;
        opacity: 0.65 !important;
        font-size: 10.5px !important;
      }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: transparent !important;
        background-color: transparent !important;
        border-left: 2px solid ${settings.accentColor} !important;
        border-radius: 0 !important;
        padding: 0 8px !important;
        margin: 1px 0 2px 0 !important;
        align-self: flex-start !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11.5px !important;
        opacity: 0.72 !important;
      }

      /* 9. Style bottom chat input bar like a clean IRC client command input */
      [data-component="chat-input"] form {
        border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
        padding: 6px 8px !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        border-radius: 4px !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      /* 12. IRC / Hacker Sidebar Revamp (compact margins, full-width text without "...", keep profile pics) */
      .group\\/sidebar,
      aside[data-component="sidebar"] {
        border-right: 1px solid rgba(255, 255, 255, 0.09) !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) {
        padding: 4px !important;
      }

      /* Top Brand Bar */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[18px\\] {
        margin-bottom: 4px !important;
        height: 28px !important;
        padding: 0 4px !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.07) !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[18px\\] button {
        width: 24px !important;
        height: 24px !important;
        border-radius: 3px !important;
      }

      /* + Add interests button */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-component="add-interest-slot"] {
        height: 28px !important;
        padding: 0 2px !important;
        margin-bottom: 2px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-component="add-interest-input"] {
        height: 24px !important;
        border-radius: 3px !important;
        padding: 0 8px !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11.5px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-component="add-interest-input"] * {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11.5px !important;
      }

      /* Top Action Menu (Search a call, Start a group, Convose events) */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[7px\\] {
        margin-bottom: 3px !important;
        padding: 2px 0 !important;
        gap: 1px !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[7px\\] > button,
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[7px\\] > a {
        height: 23px !important;
        min-height: 23px !important;
        padding: 1px 6px !important;
        gap: 6px !important;
        border-radius: 3px !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11.5px !important;
        font-weight: 500 !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.mb-\\[7px\\] svg {
        width: 13px !important;
        height: 13px !important;
      }

      /* My Interests Section Header & List */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.-mb-0\\.5.mt-1\\.5 {
        margin-top: 2px !important;
        margin-bottom: 1px !important;
        padding: 0 4px !important;
        height: 18px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.-mb-0\\.5.mt-1\\.5 > p {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        text-transform: uppercase !important;
        letter-spacing: 0.8px !important;
        color: ${settings.accentColor} !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) > div.-mb-0\\.5.mt-1\\.5 > button {
        width: 18px !important;
        height: 18px !important;
        border-radius: 3px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) ul[data-component="sidebar-interests"] {
        padding-bottom: 3px !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) ul[data-component="sidebar-interests"] > li {
        max-height: 23px !important;
        padding: 0 !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-interest-chip] {
        height: 22px !important;
        min-height: 22px !important;
        padding: 0 4px !important;
        border-radius: 3px !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.02) !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-interest-chip] > img {
        width: 15px !important;
        height: 15px !important;
        min-width: 15px !important;
        border-radius: 3px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-interest-chip] > div.ml-2\\.5 {
        margin-left: 6px !important;
        height: 20px !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 4px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-interest-chip] > div.ml-2\\.5 > span {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11px !important;
        line-height: 16px !important;
        letter-spacing: 0 !important;
        max-width: none !important;
        flex: 1 1 auto !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) [data-interest-chip] > div.ml-2\\.5 > div {
        width: auto !important;
        flex-shrink: 0 !important;
        opacity: 0.65 !important;
        transform: scale(0.8) !important;
        transform-origin: right center !important;
      }

      /* My Chats Section Header & Rows (keep profile pics, maximize text width) */
      aside[data-component="sidebar"] section.mt-\\[22px\\] {
        margin-top: 3px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) section > div.-mb-0\\.5 {
        padding: 0 4px !important;
        height: 18px !important;
        margin-bottom: 2px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) section > div.-mb-0\\.5 > span {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        text-transform: uppercase !important;
        letter-spacing: 0.8px !important;
        color: ${settings.accentColor} !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) section > div.-mb-0\\.5 > button {
        width: 18px !important;
        height: 18px !important;
        border-radius: 3px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) section > div[data-wheel-scroll] {
        padding-right: 2px !important;
        padding-bottom: 42px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row {
        min-height: 42px !important;
        padding: 6px 5px !important;
        margin-bottom: 3px !important;
        gap: 8px !important;
        border-radius: 4px !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.04) !important;
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      /* Keep profile pics in My Chats balanced with the added vertical breathing room */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row > div.min-w-\\[40px\\],
      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row > div.min-w-\\[40px\\] > div[style*="width: 40px"] {
        width: 30px !important;
        height: 30px !important;
        min-width: 30px !important;
        border-radius: 5px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row > div.min-w-\\[40px\\] div[style*="border-radius: 14px"] {
        border-radius: 5px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row > div.min-w-0.flex-auto {
        gap: 2.5px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row > button[title="Delete conversation"] {
        right: 2px !important;
        top: 4px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row .text-\\[14px\\].font-bold {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 11px !important;
        line-height: 14px !important;
        padding-right: 2px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row .min-h-\\[22px\\] {
        min-height: 13px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row .text-\\[15px\\] {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 10px !important;
        line-height: 13px !important;
        opacity: 0.72 !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row span.ml-4 {
        margin-left: 4px !important;
        font-size: 9.5px !important;
        opacity: 0.48 !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row span.ml-4::after {
        display: none !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row div[role="button"] {
        height: 19px !important;
        min-width: 42px !important;
        padding: 0 5px !important;
        border-radius: 3px !important;
      }

      aside[data-component="sidebar"]:not(.w-\\[70px\\]) article.group\\/row div[role="button"] p {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
        font-size: 10px !important;
      }

      /* Bottom User Bar (Zen / Free / Upgrade) */
      aside[data-component="sidebar"] > div.absolute.bottom-2 {
        bottom: 0 !important;
        left: 0 !important;
        width: 100% !important;
        padding: 4px 6px !important;
        border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
      }

      aside[data-component="sidebar"] > div.absolute.bottom-2 .size-8 {
        width: 24px !important;
        height: 24px !important;
        border-radius: 4px !important;
      }

      aside[data-component="sidebar"] > div.absolute.bottom-2 * {
        font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace !important;
      }

      aside[data-component="sidebar"] > div.absolute.bottom-2 button.rounded-xl {
        padding: 2px 6px !important;
        font-size: 10px !important;
        border-radius: 3px !important;
      }
    ` : ""}

    ${activeMode(settings) === "cyber" ? buildCyberCss(settings, fontStack) : ""}

    ${activeMode(settings) === "skeuo" ? buildSkeuoCss(settings, fontStack) : ""}

    ${activeMode(settings) === "arcade" ? buildArcadeCss(settings, fontStack) : ""}

    ${activeMode(settings) === "brutal" ? buildBrutalCss(settings, fontStack) : ""}

    ${activeMode(settings) === "spooky" ? buildSpookyCss(settings, fontStack) : ""}

    ${activeMode(settings) === "xmas" ? buildXmasCss(settings, fontStack) : ""}
  `;
  }

  /* =============================================================
     CYBER STYLE: HUD interface + chamfered sci-fi chat bubbles
     ============================================================= */

  // Builds a layered-gradient outline for a box with two chamfered corners.
  // kind "tl-br": cuts top-left and bottom-right. kind "tr-bl": cuts top-right and bottom-left.
  function cyberFrame(color, kind, c, w) {
    const solid = `linear-gradient(${color}, ${color})`;
    const d = `${c}px`;
    const rest = `calc(100% - ${c}px)`;
    const band = 1.5;
    if (kind === "tr-bl") {
      return [
        `${solid} 0 0 / ${rest} ${w}px no-repeat`,
        `${solid} 100% ${d} / ${w}px ${rest} no-repeat`,
        `${solid} 100% 100% / ${rest} ${w}px no-repeat`,
        `${solid} 0 0 / ${w}px ${rest} no-repeat`,
        `linear-gradient(to top right, transparent calc(50% - ${band}px), ${color} calc(50% - ${band}px) 50%, transparent 50%) 100% 0 / ${d} ${d} no-repeat`,
        `linear-gradient(to top right, transparent 50%, ${color} 50% calc(50% + ${band}px), transparent calc(50% + ${band}px)) 0 100% / ${d} ${d} no-repeat`
      ].join(", ");
    }
    return [
      `${solid} 100% 0 / ${rest} ${w}px no-repeat`,
      `${solid} 100% 0 / ${w}px ${rest} no-repeat`,
      `${solid} 0 100% / ${rest} ${w}px no-repeat`,
      `${solid} 0 100% / ${w}px ${rest} no-repeat`,
      `linear-gradient(to bottom right, transparent 50%, ${color} 50% calc(50% + ${band}px), transparent calc(50% + ${band}px)) 0 0 / ${d} ${d} no-repeat`,
      `linear-gradient(to bottom right, transparent calc(50% - ${band}px), ${color} calc(50% - ${band}px) 50%, transparent 50%) 100% 100% / ${d} ${d} no-repeat`
    ].join(", ");
  }

  function cyberPolygon(kind, c) {
    if (kind === "tr-bl") {
      return `polygon(0 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, ${c}px 100%, 0 calc(100% - ${c}px))`;
    }
    return `polygon(${c}px 0, 100% 0, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, 0 100%, 0 ${c}px)`;
  }

  function buildCyberCss(settings, fontStack) {
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#3dff9a";
    const T = settings.textColor;
    const BG = settings.bgColor;
    const CARD = settings.cardColor;
    const BUB = settings.bubbleColor;
    const fx = settings.cyberFx !== false;

    const mono = "'Share Tech Mono', 'JetBrains Mono', 'Fira Code', Consolas, monospace";
    const ui = fontStack || "'Rajdhani', 'Segoe UI', system-ui, sans-serif";

    const mix = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;
    const lineA = mix(A, 55);
    const dimA = mix(A, 26);
    const faintA = mix(A, 9);
    const lineS = mix(S, 60);

    const fillPartner = `color-mix(in srgb, ${BUB} 90%, ${A})`;
    const fillMine = `color-mix(in srgb, ${BUB} 84%, ${S})`;
    const callPanel = `color-mix(in srgb, ${CARD} 90%, ${A})`;
    const bubCut = 9;
    const boxCut = 16;

    const partnerFrame = cyberFrame(lineA, "tr-bl", bubCut, 1);
    const mineFrame = cyberFrame(lineS, "tl-br", bubCut, 1);

    const boxFrame = cyberFrame(mix(A, 42), "tl-br", boxCut, 1);
    const boxFrameFocus = cyberFrame(mix(A, 85), "tl-br", boxCut, 1);
    const boxCorners = (cut) => `
      linear-gradient(135deg, ${BG} 0 50%, transparent 50%) 0 0 / ${cut}px ${cut}px no-repeat,
      linear-gradient(315deg, ${BG} 0 50%, transparent 50%) 100% 100% / ${cut}px ${cut}px no-repeat`;

    const gridSlot = `[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]`;

    const scan = fx ? `repeating-linear-gradient(0deg, ${mix(A, 4)} 0 1px, transparent 1px 3px)` : "none";
    const glowP = fx ? `drop-shadow(0 0 4px ${mix(A, 30)})` : "none";
    const glowM = fx ? `drop-shadow(0 0 4px ${mix(S, 30)})` : "none";
    const txtGlow = fx ? `0 0 7px ${mix(A, 28)}` : "none";

    return `
      /* =========================================================
         CYBER STYLE: HUD interface, chamfered bubbles, scan grid
         ========================================================= */

      :root { --cy-a: ${A}; --cy-s: ${S}; --cy-line: ${lineA}; }

      /* ---- Page background: fixed fine grid + crosshair marks ---- */
      body,
      [data-component="suggestions-grid"] {
        background-image:
          radial-gradient(circle at 0 0, ${mix(A, 60)} 1.4px, transparent 2.4px),
          linear-gradient(${mix(A, 10)} 1px, transparent 1px),
          linear-gradient(90deg, ${mix(A, 10)} 1px, transparent 1px),
          linear-gradient(${mix(A, 4)} 1px, transparent 1px),
          linear-gradient(90deg, ${mix(A, 4)} 1px, transparent 1px),
          radial-gradient(ellipse at 50% 0%, ${mix(A, 9)}, transparent 60%) !important;
        background-size: 80px 80px, 80px 80px, 80px 80px, 20px 20px, 20px 20px, 100% 100% !important;
        background-position: 0 0 !important;
        background-repeat: repeat, repeat, repeat, repeat, repeat, no-repeat !important;
      }

      /* ---- Chat slots: chamfered HUD frame with corner brackets ---- */
      ${gridSlot} {
        border-radius: 0 !important;
        border-color: transparent !important;
        background: ${CARD} !important;
        box-shadow: none !important;
      }

      ${gridSlot}::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 30;
        pointer-events: none;
        background: ${boxCorners(boxCut)}, ${boxFrame};
      }

      ${gridSlot}::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 31;
        pointer-events: none;
        background:
          linear-gradient(${A}, ${A}) 100% 0 / 24px 2px no-repeat,
          linear-gradient(${A}, ${A}) 100% 0 / 2px 24px no-repeat,
          linear-gradient(${A}, ${A}) 0 100% / 24px 2px no-repeat,
          linear-gradient(${A}, ${A}) 0 100% / 2px 24px no-repeat,
          linear-gradient(${A}, ${A}) ${boxCut}px 0 / 28px 2px no-repeat,
          linear-gradient(${A}, ${A}) 0 ${boxCut}px / 2px 28px no-repeat,
          linear-gradient(${A}, ${A}) right ${boxCut}px bottom 0 / 28px 2px no-repeat,
          linear-gradient(${A}, ${A}) right 0 bottom ${boxCut}px / 2px 28px no-repeat,
          repeating-linear-gradient(90deg, ${mix(A, 50)} 0 1px, transparent 1px 5px) right 46px top 4px / 70px 4px no-repeat;
        ${fx ? `filter: drop-shadow(0 0 3px ${mix(A, 55)});` : ""}
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        background: ${CARD} !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color::before {
        background: ${boxCorners(boxCut)}, ${boxFrameFocus};
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 0 !important;
      }

      /* ---- Chat header: "> NAME <" title with ruler ticks ---- */
      [data-chatbox] [data-component="group-card-header"],
      [data-chatbox] header {
        background:
          linear-gradient(90deg, ${A} 0 54px, transparent 54px) 0 100% / 100% 2px no-repeat,
          linear-gradient(${dimA}, ${dimA}) 0 100% / 100% 1px no-repeat,
          repeating-linear-gradient(90deg, ${mix(A, 40)} 0 1px, transparent 1px 6px) 100% 100% / 110px 6px no-repeat,
          linear-gradient(0deg, ${faintA}, transparent 80%),
          ${CARD} !important;
        border-bottom: none !important;
      }

      /* Title: same "> NAME" look for group and 1-on-1 chats, one line, long names end with "..." */
      [data-chatbox] [data-component="group-card-header"] p,
      [data-chatbox] header [data-cy-title] {
        display: inline-block !important;
        max-width: 100% !important;
        min-width: 0 !important;
        vertical-align: middle !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        font-family: ${mono} !important;
        font-size: 12.5px !important;
        font-weight: 400 !important;
        line-height: 1.3 !important;
        letter-spacing: 0.12em !important;
        text-transform: uppercase !important;
        color: ${A} !important;
        ${fx ? `text-shadow: 0 0 8px ${mix(A, 45)};` : ""}
      }

      [data-chatbox] header :has(> [data-cy-title]),
      [data-chatbox] header :has(> p) {
        min-width: 0 !important;
      }

      [data-chatbox] [data-component="group-card-header"] p::before,
      [data-chatbox] header [data-cy-title]::before {
        content: "> ";
        opacity: 0.75;
      }

      /* Header avatar: angled frame instead of a circle */
      [data-chatbox] header img {
        border-radius: 0 !important;
        clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px) !important;
      }

      /* ---- Replies: "RE:" tag line + hatched quote ---- */
      [data-component="chat-message-reply"] > div.mt-\\[5px\\] {
        font-family: ${mono} !important;
        font-size: 9.5px !important;
        letter-spacing: 0.12em !important;
        text-transform: uppercase !important;
        color: ${mix(T, 62)} !important;
      }

      [data-component="chat-message-reply"] > div.mt-\\[5px\\] * {
        font-family: ${mono} !important;
        font-size: 9.5px !important;
        letter-spacing: 0.12em !important;
      }

      [data-component="chat-message-reply"] > div.mt-\\[5px\\] svg {
        color: ${A} !important;
        fill: ${A} !important;
      }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg::before {
        content: "RE:";
        display: inline-block;
        margin-right: 7px;
        padding: 0 4px;
        font-family: ${mono};
        font-size: 9px;
        letter-spacing: 0.14em;
        color: ${BG};
        background: ${A};
        vertical-align: 1px;
      }

      /* ---- Unread badge (tagged by content.js): angled alert tag ---- */
      [data-cy-badge] {
        border-radius: 0 !important;
        clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px) !important;
        background: #ff3b5c !important;
        background-color: #ff3b5c !important;
        color: #0a0a0a !important;
        font-family: ${mono} !important;
        font-weight: 700 !important;
        font-size: 11px !important;
        letter-spacing: 0 !important;
        min-width: 17px !important;
        ${fx ? "animation: cy-badge 1.8s ease-in-out infinite;" : ""}
      }

      /* ---- Focus: active chat glows and pulses, the other chats step back ---- */
      [data-component="suggestions-grid"]:has([data-chat-id].bg-modal-input-border-focus-color) > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]:not(.bg-modal-input-border-focus-color) {
        opacity: 0.74;
        transition: opacity 0.2s ease;
      }

      [data-component="suggestions-grid"]:has([data-chat-id].bg-modal-input-border-focus-color) > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]:not(.bg-modal-input-border-focus-color):hover {
        opacity: 1;
      }

      ${gridSlot}.bg-modal-input-border-focus-color::after {
        filter: drop-shadow(0 0 7px ${mix(A, 90)});
        ${fx ? "animation: cy-pulse 3.2s ease-in-out infinite;" : ""}
      }

      ${gridSlot}.bg-modal-input-border-focus-color header [data-cy-title],
      ${gridSlot}.bg-modal-input-border-focus-color [data-component="group-card-header"] p {
        text-shadow: 0 0 10px ${mix(A, 80)};
      }

      /* ---- Message list: scan grid surface ---- */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background:
          radial-gradient(${mix(A, 14)} 1px, transparent 1.4px) 0 0 / 22px 22px,
          ${scan},
          ${CARD} !important;
      }

      /* ---- Rows: hide avatars + native name header (info moves into the bubble tag) ---- */
      [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
      [data-msg-row] img.size-\\[30px\\],
      [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
      [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold {
        display: none !important;
      }

      [data-msg-row] {
        margin-top: 3px !important;
      }

      [data-msg-row]:hover {
        background: linear-gradient(90deg, ${faintA}, transparent 70%) !important;
      }

      /* ---- Chat bubbles: chamfered HUD panels ---- */
      [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        position: relative !important;
        display: block !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        outline: none !important;
        font-family: ${ui} !important;
      }

      [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: linear-gradient(${fillPartner}, ${fillPartner}) !important;
        clip-path: ${cyberPolygon("tr-bl", bubCut)} !important;
        max-width: min(100%, 560px) !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: linear-gradient(${fillMine}, ${fillMine}) !important;
        clip-path: ${cyberPolygon("tl-br", bubCut)} !important;
      }

      [data-msg-row] [data-msg-bubble="true"][data-message-type="image"] {
        clip-path: ${cyberPolygon("tr-bl", bubCut)} !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-message-type="image"] {
        clip-path: ${cyberPolygon("tl-br", bubCut)} !important;
      }

      [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"])::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
        background: ${partnerFrame};
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"])::after {
        background: ${mineFrame};
      }

      [data-msg-row]:hover [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        filter: brightness(1.18) !important;
      }

      /* Soft neon glow around each bubble (applied on the wrapper so the clip-path does not cut it) */
      [data-msg-row]:not([data-irc-mine="true"]) div:has(> [data-msg-bubble="true"]:not([data-message-type="intro"])) {
        filter: ${glowP};
      }

      [data-msg-row][data-irc-mine="true"] div:has(> [data-msg-bubble="true"]:not([data-message-type="intro"])) {
        filter: ${glowM};
      }

      /* Tag line inside the bubble: NICK // HH:MM (first message of each speaker block) */
      [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before {
        content: attr(data-cy-meta);
        display: block;
        padding: 6px 12px 0 12px;
        font-family: ${mono};
        font-size: 10px;
        line-height: 1;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        white-space: nowrap;
        color: color-mix(in srgb, var(--irc-nick-color, ${A}) 62%, white);
        opacity: 0.95;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
        color: ${S};
      }

      [data-msg-row] [data-msg-bubble="true"] > div.block {
        padding: 5px 12px 6px 12px !important;
        font-family: ${ui} !important;
        font-size: 15.5px !important;
        font-weight: 500 !important;
        line-height: 1.22 !important;
        letter-spacing: 0.015em !important;
        color: ${T} !important;
        ${fx ? `text-shadow: ${txtGlow};` : ""}
      }

      [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"] > div.block {
        padding-top: 3px !important;
      }

      [data-msg-row] [data-msg-bubble="true"] .Linkify,
      [data-msg-row] [data-msg-bubble="true"] span {
        font-family: ${ui} !important;
      }

      [data-msg-row] [data-msg-bubble="true"] a {
        color: ${S} !important;
        text-decoration: underline dotted !important;
        text-underline-offset: 3px !important;
      }

      [data-msg-row] [data-msg-bubble="true"] > span.absolute {
        font-family: ${mono} !important;
        color: ${mix(T, 50)} !important;
      }

      /* Link preview cards: square off */
      [data-msg-bubble="true"] > div.flex.max-w-full.flex-col.overflow-hidden {
        border-radius: 0 !important;
        border-top: 1px solid ${dimA} !important;
      }

      /* ---- Continuation rows (partner): bubble stays flush left, hover time moves to its right ----
         Convose reserves a 33px left gutter (avatar column) and shows the hover time inside it.
         Avatars are hidden here, so drop the gutter and put the time after the bubble. */
      [data-msg-row]:not([data-irc-mine="true"]) .pl-\\[33px\\] {
        padding-left: 0 !important;
      }

      [data-msg-row]:not([data-irc-mine="true"]) span.invisible.absolute.right-full {
        position: static !important;
        inset: auto !important;
        order: 1 !important;
        flex: 0 0 auto !important;
        align-self: center !important;
        margin: 0 8px 0 10px !important;
        white-space: nowrap !important;
        font-family: ${mono} !important;
        font-size: 10px !important;
        letter-spacing: 0.1em !important;
        color: ${mix(T, 50)} !important;
      }

      [data-msg-row]:not([data-irc-mine="true"]) [data-msg-actions] {
        order: 2 !important;
      }

      /* ---- Audio messages: segmented HUD player ---- */
      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-fill],
      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-transcript] {
        border-radius: 0 !important;
        background-image: none !important;
      }

      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-transcript] {
        border-top: 1px dashed ${dimA} !important;
        font-family: ${ui} !important;
      }

      [data-msg-bubble="true"] .group\\/player {
        font-family: ${mono} !important;
      }

      [data-msg-bubble="true"] {
        --msg-reply-text-color: ${T} !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] {
        --msg-reply-text-color: ${T} !important;
      }

      [data-msg-bubble="true"] [data-msg-transcript],
      [data-msg-bubble="true"] [data-msg-transcript] *,
      [data-msg-bubble="true"] .text-msg-reply-text-color,
      [data-msg-bubble="true"] .text-msg-reply-text-color * {
        color: ${T} !important;
        text-shadow: none !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript],
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript] *,
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color,
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color * {
        color: ${T} !important;
      }

      .audio-seek {
        --audio-fill: ${A} !important;
        --audio-rest: ${mix(A, 24)} !important;
      }

      [data-msg-row][data-irc-mine="true"] .audio-seek {
        --audio-fill: ${S} !important;
        --audio-rest: ${mix(S, 24)} !important;
      }

      /* ---- Replies + reactions ---- */
      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        border-radius: 0 !important;
        border-left: 2px solid ${A} !important;
        background:
          repeating-linear-gradient(135deg, ${mix(A, 7)} 0 4px, transparent 4px 8px),
          ${BUB} !important;
        font-family: ${mono} !important;
        font-size: 11.5px !important;
      }

      [data-msg-reactions] {
        border-radius: 0 !important;
        clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%) !important;
        font-family: ${mono} !important;
        border-color: ${lineA} !important;
      }

      /* ---- Input bar: terminal prompt ---- */
      [data-component="chat-input"] {
        background: linear-gradient(0deg, ${faintA}, transparent 85%), ${CARD} !important;
        box-shadow: inset 0 1px 0 ${dimA} !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        border-radius: 0 !important;
        border: 1px solid ${lineA} !important;
        border-left: 3px solid ${A} !important;
        font-family: ${mono} !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        caret-color: ${A} !important;
        font-family: ${mono} !important;
        font-size: 13px !important;
        letter-spacing: 0.04em !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: ${mix(A, 55)} !important;
        text-transform: uppercase !important;
        letter-spacing: 0.12em !important;
        font-size: 11px !important;
        opacity: 1 !important;
      }

      .group\\/smart > div > div {
        border-radius: 0 !important;
        border: 1px solid ${dimA} !important;
        font-family: ${mono} !important;
        text-transform: uppercase !important;
        letter-spacing: 0.06em !important;
        font-size: 10.5px !important;
      }

      /* ---- Accent-filled controls become outlined neon controls ---- */
      .bg-primary,
      .bg-start-quick-call-btn-bg,
      [data-component="group-call-banner"],
      [data-component="mic-button"].bg-\\[\\#5865f2\\],
      .bg-\\[\\#5865f2\\] {
        background-color: ${mix(A, 16)} !important;
        border: 1px solid ${A} !important;
        border-radius: 0 !important;
        color: ${A} !important;
      }

      [data-component="add-interest-input"] {
        border-radius: 0 !important;
        background-color: ${mix(A, 12)} !important;
        border: 1px solid ${lineA} !important;
        font-family: ${mono} !important;
        text-transform: uppercase !important;
        letter-spacing: 0.1em !important;
      }

      /* ---- Sidebar: HUD rail ---- */
      .group\\/sidebar,
      aside[data-component="sidebar"] {
        font-family: ${mono} !important;
        border-right: 1px solid ${lineA} !important;
        background-image:
          ${scan},
          linear-gradient(90deg, transparent calc(100% - 1px), ${mix(A, 70)} calc(100% - 1px)) !important;
        ${fx ? `box-shadow: 1px 0 14px -5px ${mix(A, 45)} !important;` : ""}
      }

      aside[data-component="sidebar"] :is(p, span, button, a, input, div) {
        font-family: ${mono} !important;
        letter-spacing: 0.01em;
      }

      /* Wider sidebar (250px -> 320px) so chat titles and previews are not cut off with "..." */
      aside[data-component="sidebar"]:not(.w-\\[70px\\]),
      .group\\/sidebar:has(> aside[data-component="sidebar"]:not(.w-\\[70px\\])) {
        width: 320px !important;
        min-width: 320px !important;
        max-width: 320px !important;
      }

      /* Convose shifts the grid by 180px (sidebar 250px - rail 70px); shift it 70px more */
      html:has(aside[data-component="sidebar"]:not(.w-\\[70px\\])) [data-component="suggestions-grid"] > div.translate-x-\\[180px\\] {
        --tw-translate-x: 250px !important;
        translate: 250px 0 !important;
      }

      ${settings.fullScreenChat ? `
      html:has(aside[data-component="sidebar"]:not(.w-\\[70px\\])) [data-component="suggestions-grid"]:has([data-chat-id]) > div.translate-x-\\[180px\\] {
        width: calc(100% - 250px) !important;
      }
      ` : ""}

      aside[data-component="sidebar"] article.group\\/row .text-\\[14px\\].font-bold {
        font-size: 13px !important;
        letter-spacing: 0 !important;
      }

      aside[data-component="sidebar"] article.group\\/row .text-\\[15px\\] {
        font-size: 12px !important;
        letter-spacing: 0 !important;
      }

      aside[data-component="sidebar"] [data-interest-chip] span {
        font-size: 13px !important;
        letter-spacing: 0 !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        text-transform: uppercase !important;
        letter-spacing: 0.18em !important;
        font-size: 10.5px !important;
        color: ${A} !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p::before,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span::before {
        content: "[ ";
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p::after,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span::after {
        content: " ]";
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > a {
        border-radius: 0 !important;
        box-shadow: inset 2px 0 0 ${dimA};
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > a:hover {
        background-image: linear-gradient(90deg, ${mix(A, 14)}, transparent 85%) !important;
        box-shadow: inset 2px 0 0 ${A};
      }

      aside[data-component="sidebar"] > div.absolute.bottom-2 {
        border-top: 1px solid ${lineA} !important;
        border-radius: 0 !important;
      }

      /* ---- Call section: replace Convose's grey panel, green banner and pill buttons ---- */
      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${callPanel} !important;
        --color-call-screen-inchat-bg: ${callPanel} !important;
        --full-screen-call-bg: ${BG} !important;
        --full-screen-call-header-bg: ${CARD} !important;
        --call-screen-overlay-bg: ${BG} !important;
        --mask-overlay-call-screen-bg: ${mix(BG, 88)} !important;
        --btn-call-group-hover-bg: ${mix(A, 14)} !important;
        --btn-start-quick-group-call-bg: ${mix(A, 14)} !important;
        --inchat-call-shadow: 0 0 0 1px ${dimA} !important;
        --inchat-call-one-to-one-shadow: 0 0 0 1px ${dimA} !important;
      }

      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: linear-gradient(0deg, ${faintA}, transparent 70%), ${callPanel} !important;
        border-radius: 0 !important;
        box-shadow: 0 0 0 1px ${dimA}, inset 0 1px 0 ${mix(A, 45)} !important;
      }

      .bg-call-screen-inchat-bg *,
      .dark\\:bg-call-screen-inchat-bg * {
        font-family: ${mono} !important;
        letter-spacing: 0.06em;
      }

      /* Green status banner ("Connecting ...", join / in-call strips): outlined secondary colour */
      .bg-\\[\\#599C66\\]:not(.rounded-full):not([class*="size-"]),
      [class*="bg-[#599c66" i]:not(.rounded-full):not([class*="size-"]) {
        background: linear-gradient(${mix(S, 14)}, ${mix(S, 14)}), ${CARD} !important;
        border: 1px solid ${lineS} !important;
        border-radius: 0 !important;
        color: ${S} !important;
        font-family: ${mono} !important;
        text-transform: uppercase !important;
        letter-spacing: 0.14em !important;
        ${fx ? `box-shadow: inset 0 0 18px -8px ${mix(S, 60)} !important;` : ""}
      }

      .bg-\\[\\#599C66\\]:not(.rounded-full):not([class*="size-"]) * {
        color: ${S} !important;
        font-family: ${mono} !important;
      }

      .text-\\[\\#599c66\\] { color: ${S} !important; }
      .border-\\[\\#599C66\\] { border-color: ${S} !important; }

      /* Round pill control buttons (screen share, camera, fullscreen, next ...): angled outline */
      [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]) {
        border-radius: 0 !important;
        border-color: ${lineA} !important;
        background-color: ${mix(A, 8)} !important;
        color: ${A} !important;
      }

      [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]):hover {
        background-color: ${mix(A, 18)} !important;
        border-color: ${A} !important;
      }

      /* Red mute / hang-up buttons: keep red, angled outline */
      [data-chatbox] button[class*="bg-[#C54445" i],
      [data-chatbox] button[class*="bg-[#e5484d" i] {
        border-radius: 0 !important;
        background-color: color-mix(in srgb, #ff3b5c 20%, ${CARD}) !important;
        border: 1px solid #ff3b5c !important;
        color: #ff3b5c !important;
      }

      [data-chatbox] button[class*="bg-[#C54445" i] svg *,
      [data-chatbox] button[class*="bg-[#e5484d" i] svg * {
        fill: #ff3b5c !important;
        stroke: #ff3b5c !important;
      }

      /* ---- Scrollbars ---- */
      *::-webkit-scrollbar { width: 6px; height: 6px; }
      *::-webkit-scrollbar-thumb { background-color: ${mix(A, 45)} !important; border-radius: 0 !important; }
      *::-webkit-scrollbar-track { background: ${faintA} !important; }

      /* ---- Top-level HUD overlay (injected by content.js, pointer-events: none) ---- */
      #${CYBER_HUD_ID} {
        position: fixed;
        inset: 0;
        z-index: 2147483000;
        pointer-events: none;
        font-family: ${mono};
        color: ${A};
      }

      #${CYBER_HUD_ID} .cy-c {
        position: absolute;
        width: 10px;
        height: 10px;
        border: 0 solid ${A};
        opacity: 0.9;
      }

      #${CYBER_HUD_ID} .cy-tl { top: 2px; left: 2px; border-top-width: 2px; border-left-width: 2px; }
      #${CYBER_HUD_ID} .cy-tr { top: 2px; right: 2px; border-top-width: 2px; border-right-width: 2px; }
      #${CYBER_HUD_ID} .cy-bl { bottom: 2px; left: 2px; border-bottom-width: 2px; border-left-width: 2px; }
      #${CYBER_HUD_ID} .cy-br { bottom: 2px; right: 2px; border-bottom-width: 2px; border-right-width: 2px; }

      #${CYBER_HUD_ID} .cy-top {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        height: 16px;
        padding: 0 22px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 9px;
        letter-spacing: 0.22em;
        white-space: nowrap;
        text-transform: uppercase;
        background:
          linear-gradient(${A}, ${A}) 0 100% / 100% 1px no-repeat,
          linear-gradient(${mix(A, 14)}, ${mix(A, 14)});
        clip-path: polygon(0 0, 100% 0, calc(100% - 10px) 100%, 10px 100%);
        ${fx ? `filter: drop-shadow(0 0 4px ${mix(A, 50)});` : ""}
      }

      #${CYBER_HUD_ID} .cy-dot {
        width: 5px;
        height: 5px;
        background: ${S};
        ${fx ? `box-shadow: 0 0 6px ${S}; animation: cy-blink 1.6s steps(2, jump-none) infinite;` : ""}
      }

      #${CYBER_HUD_ID} .cy-sweep {
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 90px;
        display: ${fx ? "block" : "none"};
        background: linear-gradient(180deg, transparent, ${mix(A, 6)} 70%, ${mix(A, 20)} 99%, transparent);
        opacity: 0.55;
        animation: cy-sweep 9s linear infinite;
      }

      @keyframes cy-blink { 0% { opacity: 1; } 100% { opacity: 0.15; } }
      @keyframes cy-pulse {
        0%, 100% { filter: drop-shadow(0 0 4px ${mix(A, 70)}); }
        50% { filter: drop-shadow(0 0 11px ${mix(A, 100)}); }
      }
      @keyframes cy-badge { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
      @keyframes cy-sweep { 0% { transform: translateY(-100px); } 100% { transform: translateY(100vh); } }

      @media (prefers-reduced-motion: reduce) {
        #${CYBER_HUD_ID} .cy-dot,
        #${CYBER_HUD_ID} .cy-sweep,
        [data-cy-badge],
        ${gridSlot}.bg-modal-input-border-focus-color::after { animation: none !important; }
      }
    `;
  }

  /* =============================================================
     SKEUOMORPHIC STYLE: wood, denim, leather, paper, glossy buttons
     Palette mapping:
       bgColor = wood tint, sidebarColor = denim, cardColor = paper,
       bubbleColor = partner bubble paper, accentColor = glossy highlight,
       secondaryColor = own bubble, textColor = ink on paper
     ============================================================= */

  // Darken a #rrggbb colour by pct percent (used to estimate the colour under text).
  function darkenHex(hex, pct) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return "#222222";
    const n = parseInt(m[1], 16);
    const f = 1 - pct / 100;
    const ch = (v) => Math.round(v * f).toString(16).padStart(2, "0");
    return "#" + ch((n >> 16) & 255) + ch((n >> 8) & 255) + ch(n & 255);
  }

  // Pick black or white text for a background colour (whichever has more contrast).
  function inkOn(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return "#111111";
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const n = parseInt(m[1], 16);
    const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
    const darkText = (L + 0.05) / 0.05;      // contrast of black text
    const lightText = 1.05 / (L + 0.05);     // contrast of white text
    return darkText >= lightText ? "#111111" : "#ffffff";
  }

  // Like inkOn, but keeps white text while it still reaches 3:1 (bold text on glossy candy buttons).
  function inkOnPreferWhite(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return inkOn(hex);
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const n = parseInt(m[1], 16);
    const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
    return 1.05 / (L + 0.05) >= 3 ? "#ffffff" : "#111111";
  }

  function buildSkeuoCss(settings, fontStack) {
    const BG = settings.bgColor;
    const SIDE = settings.sidebarColor;
    const PAPER = settings.cardColor;
    const PB = settings.bubbleColor;
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#5cb85c";
    const INK = settings.textColor;
    const fx = settings.cyberFx !== false;

    // Sidebar text follows the brightness of the denim under the pressed-in slots
    const slotBg = darkenHex(SIDE, 24);
    const sideLight = inkOn(slotBg) === "#ffffff";
    const cream = "#f4ead2";
    const sideCream = sideLight ? "#f4ead2" : "#1d1a14";
    const sideBright = sideLight ? "#fff6dc" : "#111111";
    const sideShadow = sideLight ? "rgba(0, 0, 0, 0.65)" : "rgba(255, 255, 255, 0.55)";
    const hoverInk = inkOn(A);
    const mineInk = inkOn(S);
    const tone = (c, w) => `color-mix(in srgb, ${c}, white ${w}%)`;
    const shade = (c, b) => `color-mix(in srgb, ${c}, black ${b}%)`;
    const rgba = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;
    // Glossy "split highlight" gradient (the classic top-half shine)
    const gloss = (c) => `linear-gradient(180deg, ${tone(c, 42)} 0%, ${tone(c, 12)} 49%, ${shade(c, 4)} 50%, ${shade(c, 18)} 100%)`;
    const metal = "linear-gradient(180deg, #f7f8f9 0%, #dcdfe2 48%, #b9bdc2 50%, #cfd2d6 100%)";
    const font = fontStack || `"Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif`;

    const gridSlot = `[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]`;
    const callDark = shade(SIDE, 55);

    return `
      /* =========================================================
         SKEUOMORPHIC STYLE: wood desk, denim rail, leather header, paper chat
         ========================================================= */

      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${callDark} !important;
        --color-call-screen-inchat-bg: ${callDark} !important;
        --full-screen-call-bg: ${shade(BG, 35)} !important;
        --full-screen-call-header-bg: ${shade(SIDE, 40)} !important;
        --call-screen-overlay-bg: ${shade(BG, 35)} !important;
        --mask-overlay-call-screen-bg: ${rgba(shade(BG, 50), 85)} !important;
        --btn-call-group-hover-bg: ${rgba("#ffffff", 14)} !important;
        --inchat-call-shadow: 0 3px 8px rgba(0, 0, 0, 0.55) !important;
        --inchat-call-one-to-one-shadow: 0 3px 8px rgba(0, 0, 0, 0.55) !important;
        --card-header-in-call-bg: ${callDark} !important;
      }

      /* ---- Desk: dark wood with plank seams ---- */
      html {
        background-color: ${BG} !important;
      }

      body,
      [data-component="suggestions-grid"] {
        background-color: ${BG} !important;
        background-image:
          radial-gradient(ellipse at 50% 25%, rgba(255, 255, 255, 0.10), transparent 62%),
          repeating-linear-gradient(90deg, ${shade(BG, 30)} 0 2px, ${tone(BG, 8)} 2px 3px, transparent 3px 190px) !important;
      }

      [data-component="suggestions-grid"]:not(.fixed):not(.absolute) {
        position: relative !important;
      }

      /* Keep the chat canvas above the desk seams (they are the last child of the grid) */
      [data-component="suggestions-grid"] > div:not(.fixed) {
        position: relative;
        z-index: 1;
      }

      [data-component="suggestions-grid"]::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-color: ${BG};
        ${fx ? `background-image:
          repeating-linear-gradient(90deg, transparent 0 53px, ${shade(BG, 22)} 53px 55px, transparent 55px 131px),
          linear-gradient(180deg, ${tone(BG, 6)}, transparent 40%, ${shade(BG, 12)});` : ""}
      }

      [data-component="suggestions-grid"]::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background:
          repeating-linear-gradient(90deg, transparent 0 238px, rgba(0, 0, 0, 0.5) 238px 240px, rgba(255, 255, 255, 0.07) 240px 241px),
          radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(0, 0, 0, 0.5) 100%);
      }

      /* ---- Chat cards: paper in a stitched frame, floating above the desk ---- */
      ${gridSlot} {
        border-radius: 10px !important;
        border-color: transparent !important;
        background: ${PAPER} !important;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 4px 0 rgba(0, 0, 0, 0.35) !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        background: ${PAPER} !important;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.7), 0 0 0 3px ${rgba(A, 85)}, 0 4px 0 rgba(0, 0, 0, 0.35) !important;
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 10px !important;
      }

      [data-chatbox] {
        font-family: ${font};
      }

      /* ---- Header: black leather strip with stitching ---- */
      [data-chatbox] [data-component="group-card-header"],
      [data-chatbox] header {
        position: relative !important;
        isolation: isolate;
        border-radius: 9px 9px 0 0 !important;
        border-bottom: none !important;
        background: #232120 !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -3px 4px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.45) !important;
      }

      [data-chatbox] [data-component="group-card-header"]::before,
      [data-chatbox] header::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        border-radius: inherit;
        pointer-events: none;
        background-color: #232120;
        
      }

      [data-chatbox] header::after {
        content: "";
        position: absolute;
        left: 9px;
        right: 9px;
        bottom: 4px;
        z-index: 1;
        pointer-events: none;
        border-bottom: 1.5px dashed rgba(240, 226, 190, 0.55);
      }

      [data-chatbox] header > * {
        z-index: 2;
      }

      [data-chatbox] [data-component="group-card-header"] p,
      [data-chatbox] header [data-cy-title] {
        display: inline-block !important;
        max-width: 100% !important;
        min-width: 0 !important;
        vertical-align: middle !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        font-size: 14px !important;
        font-weight: 700 !important;
        letter-spacing: 0 !important;
        text-transform: none !important;
        color: ${cream} !important;
        text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.9) !important;
      }

      [data-chatbox] header :has(> [data-cy-title]),
      [data-chatbox] header :has(> p) {
        min-width: 0 !important;
      }

      [data-chatbox] header button,
      [data-chatbox] header svg {
        color: ${cream} !important;
      }

      [data-chatbox] header svg {
        filter: none;
      }

      [data-chatbox] header img {
        border-radius: 50% !important;
        box-shadow: 0 0 0 2px #e9ddc0, 0 1px 3px #000 !important;
      }

      /* ---- Message list: warm paper with fine weave and top light ---- */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background:
          radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.38), transparent 65%),
          ${PAPER} !important;
        box-shadow: inset 0 3px 0 -1px rgba(0, 0, 0, 0.18);
      }

      /* Text that Convose draws in white must stay readable on paper */
      [data-chatbox] .bg-chat-message-list-bg .text-white,
      [data-chatbox] .bg-chat-message-list-bg .dark\\:text-white,
      [data-chatbox] .bg-group-card-chat-screen-bg .text-white,
      [data-chatbox] .bg-group-card-chat-screen-bg .dark\\:text-white {
        color: ${INK} !important;
      }

      /* Date / Time separators in Skeuomorphic Retro chat - dark ink contrast on paper */
      .text-msg-date-label-color,
      .text-msg-time-label-color,
      [data-chatbox] .text-msg-date-label-color,
      [data-chatbox] .text-msg-time-label-color,
      [data-chatbox] div:has(> .text-msg-date-label-color),
      [data-chatbox] div:has(> .text-msg-time-label-color) {
        color: ${INK} !important;
        font-weight: 700 !important;
        opacity: 0.9 !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7) !important;
      }

      [data-chatbox] div.text-msg-date-label-color,
      [data-chatbox] div.text-msg-time-label-color {
        background-color: color-mix(in srgb, ${PAPER} 60%, #ffffff) !important;
        border: 1px solid rgba(0, 0, 0, 0.18) !important;
        border-radius: 99px !important;
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1), 0 1px 0 rgba(255, 255, 255, 0.9) !important;
        padding: 2px 14px !important;
        width: fit-content !important;
        margin: 6px auto !important;
      }

      ${settings.ircMode ? `
        /* Explicit IRC Mode in Skeuo */
        [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
        [data-msg-row] img.size-\\[30px\\],
        [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
        [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold {
          display: none !important;
        }

        [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before {
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          display: block;
          padding: 6px 13px 0 13px;
          font-size: 10px;
          font-weight: 700;
          line-height: 1;
          white-space: nowrap;
          color: ${rgba(INK, 58)};
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
          color: ${mineInk === "#ffffff" ? "rgba(255, 255, 255, 0.82)" : "rgba(17, 17, 17, 0.75)"} !important;
          text-shadow: ${mineInk === "#ffffff" ? "0 -1px 0 rgba(0, 0, 0, 0.35)" : "0 1px 0 rgba(255, 255, 255, 0.6)"} !important;
        }
      ` : `
        /* Retro chat with avatars */
        html [data-chatbox] [data-msg-row] img.size-\\[30px\\] {
          border-radius: 6px !important;
          box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.3) !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] p {
          font-family: ${font} !important;
          font-size: 11.5px !important;
          color: ${INK} !important;
          font-weight: 700 !important;
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] span {
          font-family: ${font} !important;
          font-size: 10px !important;
          color: ${rgba(INK, 55)} !important;
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) !important;
        }
      `}

      [data-msg-row] {
        margin-top: 3px !important;
      }

      [data-msg-row]:not([data-irc-mine="true"]) .pl-\\[33px\\] {
        padding-left: 0 !important;
      }

      [data-msg-row]:not([data-irc-mine="true"]) span.invisible.absolute.right-full {
        position: static !important;
        inset: auto !important;
        order: 1 !important;
        flex: 0 0 auto !important;
        align-self: center !important;
        margin: 0 8px 0 10px !important;
        white-space: nowrap !important;
        font-size: 10px !important;
        font-weight: 700 !important;
        color: ${rgba(INK, 55)} !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }

      [data-msg-row]:not([data-irc-mine="true"]) [data-msg-actions] {
        order: 2 !important;
      }

      /* ---- Bubbles: paper (others) and glossy colour (you) ---- */
      [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        position: relative !important;
        display: block !important;
        border-radius: 16px !important;
        outline: none !important;
        font-family: ${font} !important;
        border: 1px solid ${shade(PB, 34)} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 2px rgba(0, 0, 0, 0.32) !important;
      }

      [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: linear-gradient(180deg, ${tone(PB, 55)} 0%, ${PB} 55%, ${shade(PB, 7)} 100%) !important;
        max-width: min(100%, 560px) !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        border-color: ${shade(S, 42)} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 2px rgba(0, 0, 0, 0.42) !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-color: ${S} !important;
        background-image: ${gloss(S)} !important;
      }

      [data-msg-row]:hover [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        opacity: 0.96 !important;
      }

      [data-msg-row] [data-msg-bubble="true"] > div.block {
        padding: 6px 13px 7px 13px !important;
        font-family: ${font} !important;
        font-size: 14.5px !important;
        font-weight: 500 !important;
        line-height: 1.25 !important;
        letter-spacing: 0 !important;
        color: ${INK} !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.55);
      }

      [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"] > div.block {
        padding-top: 3px !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block,
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block span {
        color: ${mineInk} !important;
        text-shadow: ${mineInk === "#ffffff" ? "0 -1px 0 rgba(0, 0, 0, 0.4)" : "0 1px 0 rgba(255, 255, 255, 0.6)"} !important;
      }

      [data-msg-row] [data-msg-bubble="true"] .Linkify,
      [data-msg-row] [data-msg-bubble="true"] span {
        font-family: ${font} !important;
      }

      [data-msg-row] [data-msg-bubble="true"] a {
        color: ${shade(A, 10)} !important;
        text-decoration: underline !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a {
        color: ${mineInk === "#ffffff" ? "#ffffff" : shade(A, 25)} !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] {
        --msg-reply-text-color: ${mineInk} !important;
        --color-msg-reply-text-color: ${mineInk} !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a {
        color: #ffffff !important;
      }

      [data-msg-row] [data-msg-bubble="true"] > span.absolute {
        color: ${rgba(INK, 50)} !important;
      }

      [data-msg-bubble="true"] > div.flex.max-w-full.flex-col.overflow-hidden {
        border-radius: 10px !important;
        margin: 2px 6px 6px !important;
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.35) !important;
      }

      /* ---- Voice notes ---- */
      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-fill],
      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-transcript] {
        border-radius: 0 !important;
        background-image: none !important;
        background-color: transparent !important;
      }

      [data-msg-bubble="true"][data-message-type="audio"] [data-msg-transcript] {
        border-top: 1px solid rgba(0, 0, 0, 0.14) !important;
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.5) inset !important;
        color: ${INK} !important;
      }

      [data-msg-bubble="true"] {
        --msg-reply-text-color: ${INK} !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] {
        --msg-reply-text-color: #ffffff !important;
      }

      [data-msg-bubble="true"] [data-msg-transcript],
      [data-msg-bubble="true"] [data-msg-transcript] *,
      [data-msg-bubble="true"] .text-msg-reply-text-color,
      [data-msg-bubble="true"] .text-msg-reply-text-color * {
        color: ${INK} !important;
        text-shadow: none !important;
      }

      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript],
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript] *,
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color,
      [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color * {
        color: #ffffff !important;
      }

      .audio-seek {
        --audio-fill: ${A} !important;
        --audio-rest: rgba(0, 0, 0, 0.22) !important;
      }

      [data-msg-row][data-irc-mine="true"] .audio-seek {
        --audio-fill: #ffffff !important;
        --audio-rest: rgba(0, 0, 0, 0.28) !important;
      }

      /* ---- Replies and reactions ---- */
      [data-component="chat-message-reply"] > div.mt-\\[5px\\],
      [data-component="chat-message-reply"] > div.mt-\\[5px\\] * {
        font-size: 10.5px !important;
        font-weight: 700 !important;
        color: ${rgba(INK, 62)} !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: linear-gradient(180deg, rgba(0, 0, 0, 0.10), rgba(0, 0, 0, 0.05)) !important;
        border: 1px solid rgba(0, 0, 0, 0.2) !important;
        border-left: 4px solid ${A} !important;
        border-radius: 7px !important;
        box-shadow: inset 0 2px 3px rgba(0, 0, 0, 0.22), 0 1px 0 rgba(255, 255, 255, 0.5) !important;
        color: ${INK} !important;
        font-size: 12px !important;
      }

      [data-msg-reactions],
      .bg-buble-reaction-bg {
        background: linear-gradient(180deg, #ffffff, ${shade(PB, 6)}) !important;
        border: 1px solid ${shade(PB, 36)} !important;
        border-radius: 12px !important;
        box-shadow: inset 0 1px 0 #ffffff, 0 1px 2px rgba(0, 0, 0, 0.3) !important;
        color: ${INK} !important;
      }

      .bg-buble-reacted-bg,
      [data-msg-reactions].bg-buble-reacted-bg {
        background: ${gloss(A)} !important;
        border-color: ${shade(A, 40)} !important;
        color: #ffffff !important;
      }

      /* ---- Input bar: tan toolbar with a recessed text field ---- */
      [data-component="chat-input"] {
        background: linear-gradient(180deg, ${tone(PAPER, 30)} 0%, ${shade(PAPER, 14)} 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 -1px 0 rgba(0, 0, 0, 0.35) !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        background: linear-gradient(180deg, ${shade(PB, 4)}, ${tone(PB, 60)}) !important;
        border: 1px solid ${shade(PAPER, 45)} !important;
        border-radius: 15px !important;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.35), 0 1px 0 rgba(255, 255, 255, 0.8) !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        color: ${INK} !important;
        caret-color: ${A} !important;
        font-family: ${font} !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: ${rgba(INK, 45)} !important;
        opacity: 1 !important;
      }

      [data-component="chat-input"] svg {
        color: ${shade(PAPER, 62)} !important;
        filter: none;
      }

      .group\\/smart > div > div {
        background: linear-gradient(180deg, #ffffff, ${shade(PB, 8)}) !important;
        border: 1px solid ${shade(PB, 36)} !important;
        border-radius: 13px !important;
        box-shadow: inset 0 1px 0 #ffffff, 0 1px 2px rgba(0, 0, 0, 0.3) !important;
        color: ${INK} !important;
      }

      /* ---- Glossy accent buttons (primary / call / mic) ---- */
      .bg-primary,
      .bg-start-quick-call-btn-bg,
      [data-component="group-call-banner"],
      [data-component="mic-button"].bg-\\[\\#5865f2\\],
      .bg-\\[\\#5865f2\\] {
        background-color: ${A} !important;
        background-image: ${gloss(A)} !important;
        border: 1px solid ${shade(A, 42)} !important;
        border-radius: 14px !important;
        color: #ffffff !important;
        text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.45);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 1px 3px rgba(0, 0, 0, 0.5) !important;
      }

      /* ---- Sidebar: denim fabric, stitched edge, debossed rows ---- */
      .group\\/sidebar,
      aside[data-component="sidebar"] {
        background-color: ${SIDE} !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.10), rgba(0, 0, 0, 0.28)),
          repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 3px),
          repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.11) 0 1px, transparent 1px 3px) !important;
        border-right: 1px solid #000 !important;
        box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.12), 3px 0 0 rgba(0, 0, 0, 0.4) !important;
      }

      .group\\/sidebar::after {
        content: "";
        position: absolute;
        top: 6px;
        bottom: 6px;
        right: 6px;
        pointer-events: none;
        border-right: 2px dashed rgba(240, 226, 190, 0.34);
      }

      aside[data-component="sidebar"] {
        color: ${sideCream};
        text-shadow: 0 ${sideLight ? "-1px" : "1px"} 0 ${sideShadow};
      }

      aside[data-component="sidebar"] :is(p, span, button, a, input, div) {
        font-family: ${font} !important;
      }

      /* Bright, readable sidebar text (beats the base text colour rule) */
      html aside[data-component="sidebar"] article.group\\/row.group\\/row span,
      html aside[data-component="sidebar"] article.group\\/row.group\\/row div,
      html aside[data-component="sidebar"] article.group\\/row.group\\/row p,
      html aside[data-component="sidebar"] [data-interest-chip] span,
      html aside[data-component="sidebar"] [data-interest-chip] div,
      html aside[data-component="sidebar"]:not(#sk) [data-interest-chip],
      html aside[data-component="sidebar"]:not(#sk) > div.mb-\\[7px\\] > :is(button, a),
      html aside[data-component="sidebar"]:not(#sk) > div.mb-\\[7px\\] > :is(button, a) * {
        color: ${sideBright} !important;
      }

      html aside[data-component="sidebar"] article.group\\/row.group\\/row .text-\\[14px\\].font-bold {
        color: ${sideLight ? "#ffffff" : "#000000"} !important;
        font-weight: 700 !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        text-transform: uppercase !important;
        letter-spacing: 0.1em !important;
        font-size: 10.5px !important;
        font-weight: 700 !important;
        color: ${sideLight ? "rgba(240, 226, 190, 0.78)" : "rgba(17, 17, 17, 0.75)"} !important;
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > a {
        border-radius: 9px !important;
        background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.32), rgba(0, 0, 0, 0.15)) !important;
        box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(0, 0, 0, 0.28), 0 1px 0 rgba(255, 255, 255, 0.15) !important;
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\] > a:hover {
        background-image: ${gloss(A)} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.55) !important;
      }

      html aside[data-component="sidebar"]:not(#sk) article.group\\/row:hover *,
      html aside[data-component="sidebar"]:not(#sk) [data-interest-chip]:hover,
      html aside[data-component="sidebar"]:not(#sk) [data-interest-chip]:hover *,
      html aside[data-component="sidebar"]:not(#sk) > div.mb-\\[7px\\] > :is(button, a):hover,
      html aside[data-component="sidebar"]:not(#sk) > div.mb-\\[7px\\] > :is(button, a):hover * {
        color: ${hoverInk} !important;
        text-shadow: none !important;
      }

      /* Denim sidebar interest chips: dark inset denim surface, crisp cream text */
      html body aside[data-component="sidebar"] [data-interest-chip] {
        border: none !important;
        border-radius: 9px !important;
        background-color: transparent !important;
        background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.32), rgba(0, 0, 0, 0.15)) !important;
        box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(0, 0, 0, 0.28), 0 1px 0 rgba(255, 255, 255, 0.15) !important;
      }

      html body aside[data-component="sidebar"] [data-interest-chip] :is(span, div, p) {
        color: ${sideBright} !important;
        text-shadow: 0 ${sideLight ? "-1px" : "1px"} 0 ${sideShadow} !important;
      }

      html body aside[data-component="sidebar"] [data-interest-chip]:hover {
        background-image: ${gloss(A)} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.55) !important;
      }

      html body aside[data-component="sidebar"] [data-interest-chip]:hover :is(span, div, p) {
        color: ${hoverInk} !important;
        text-shadow: none !important;
      }

      /* Metal pill buttons (+ Add interests, Upgrade) */
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) {
        background-color: #c5c8cc !important;
        background-image: ${metal} !important;
        border: 1px solid #5c6065 !important;
        border-radius: 18px !important;
        box-shadow: inset 0 1px 0 #ffffff, 0 2px 3px rgba(0, 0, 0, 0.55) !important;
      }

      /* Skeuo interest chips in profile modal and general content (NOT in sidebar) */
      :not(aside) > * > [data-interest-chip],
      [data-component="my-account"] [data-interest-chip],
      [data-component="my-interests"] [data-interest-chip],
      [data-suggestion-card] [data-interest-chip] {
        border-color: rgba(0, 0, 0, 0.22) !important;
        background-color: ${PB} !important;
        background-image: linear-gradient(180deg, ${tone(PB, 55)} 0%, ${PB} 55%, ${shade(PB, 7)} 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 1px 2px rgba(0, 0, 0, 0.18) !important;
      }

      :not(aside) > * > [data-interest-chip] :is(span, div, p, button),
      [data-component="my-account"] [data-interest-chip] :is(span, div, p, button),
      [data-component="my-interests"] [data-interest-chip] :is(span, div, p, button),
      [data-suggestion-card] [data-interest-chip] :is(span, div, p, button) {
        color: ${INK} !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) !important;
      }

      :not(aside) > * > [data-interest-chip]:hover,
      [data-component="my-account"] [data-interest-chip]:hover,
      [data-component="my-interests"] [data-interest-chip]:hover,
      [data-suggestion-card] [data-interest-chip]:hover {
        background-image: ${gloss(A)} !important;
        border-color: ${shade(A, 30)} !important;
      }

      :not(aside) > * > [data-interest-chip]:hover :is(span, div, p, button),
      [data-component="my-account"] [data-interest-chip]:hover :is(span, div, p, button),
      [data-component="my-interests"] [data-interest-chip]:hover :is(span, div, p, button),
      [data-suggestion-card] [data-interest-chip]:hover :is(span, div, p, button) {
        color: ${hoverInk} !important;
        text-shadow: none !important;
      }

      :not(aside) > * > [data-interest-chip].bg-interest-selected,
      :not(aside) > * > [data-interest-chip][class*="interest-selected"],
      [data-component="my-account"] [data-interest-chip].bg-interest-selected,
      [data-component="my-interests"] [data-interest-chip].bg-interest-selected {
        background-color: ${S} !important;
        background-image: ${gloss(S)} !important;
        border-color: ${shade(S, 30)} !important;
      }

      :not(aside) > * > [data-interest-chip].bg-interest-selected :is(span, div, p, button),
      :not(aside) > * > [data-interest-chip][class*="interest-selected"] :is(span, div, p, button),
      [data-component="my-account"] [data-interest-chip].bg-interest-selected :is(span, div, p, button),
      [data-component="my-interests"] [data-interest-chip].bg-interest-selected :is(span, div, p, button) {
        color: ${mineInk} !important;
        text-shadow: ${mineInk === "#ffffff" ? "0 -1px 0 rgba(0, 0, 0, 0.35)" : "0 1px 0 rgba(255, 255, 255, 0.5)"} !important;
      }

      aside[data-component="sidebar"] [data-component="add-interest-input"],
      aside[data-component="sidebar"] [data-component="add-interest-input"] *,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a),
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) * {
        color: #1d2024 !important;
        font-weight: 700 !important;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
      }

      html aside[data-component="sidebar"] > div.absolute.bottom-2 {
        background-color: ${shade(SIDE, 35)} !important;
        border-top: 1px solid rgba(0, 0, 0, 0.7) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
        border-radius: 0 !important;
      }

      /* ---- Unread badge: glossy red ---- */
      aside[data-component="sidebar"] [data-cy-badge] {
        background-color: #d93a3a !important;
        background-image: ${gloss("#e04848")} !important;
        border: 1px solid #8e1f1f !important;
        border-radius: 50% !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 1px 2px rgba(0, 0, 0, 0.6) !important;
      }

      /* ---- Call section: leather panel, glossy green banner, metal and red buttons ---- */
      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(0, 0, 0, 0.25)), ${callDark} !important;
        border-radius: 10px !important;
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.06) !important;
      }

      .bg-call-screen-inchat-bg *,
      .dark\\:bg-call-screen-inchat-bg * {
        font-family: ${font} !important;
        color: ${cream};
      }

      .bg-\\[\\#599C66\\]:not(.rounded-full):not([class*="size-"]),
      [class*="bg-[#599c66" i]:not(.rounded-full):not([class*="size-"]) {
        background-color: #4a9a52 !important;
        background-image: ${gloss("#5cb85c")} !important;
        border: 1px solid #2f6a35 !important;
        border-radius: 12px !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.45) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 1px 3px rgba(0, 0, 0, 0.5) !important;
      }

      .bg-\\[\\#599C66\\]:not(.rounded-full):not([class*="size-"]) * {
        color: #ffffff !important;
      }

      .text-\\[\\#599c66\\] { color: ${shade(S, 20)} !important; }
      .border-\\[\\#599C66\\] { border-color: ${shade(S, 25)} !important; }

      [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]) {
        background-color: #c5c8cc !important;
        background-image: ${metal} !important;
        border: 1px solid #5c6065 !important;
        border-radius: 18px !important;
        color: #2a2d31 !important;
        box-shadow: inset 0 1px 0 #ffffff, 0 2px 3px rgba(0, 0, 0, 0.55) !important;
      }

      [data-chatbox] button[class*="bg-[#C54445" i],
      [data-chatbox] button[class*="bg-[#e5484d" i] {
        background-color: #c23a3a !important;
        background-image: ${gloss("#d9483f")} !important;
        border: 1px solid #7f1f1f !important;
        border-radius: 18px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 2px 3px rgba(0, 0, 0, 0.55) !important;
      }

      /* ---- Scrollbars: dark leather thumb on an inset track ---- */
      html, [data-chatbox], aside[data-component="sidebar"] {
        scrollbar-width: thin;
        scrollbar-color: #5a5650 rgba(0, 0, 0, 0.22);
      }

      /* ---- Overlay: fine grain, vignette, hanging denim tab ---- */
      #${SKEUO_FX_ID} {
        position: fixed;
        inset: 0;
        z-index: 2147482999;
        pointer-events: none;
      }

      #${SKEUO_FX_ID} .sk-noise {
        position: absolute;
        inset: 0;
        display: none;
      }

      #${SKEUO_FX_ID} .sk-vig {
        display: none;
      } .sk-vig {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at 50% 45%, transparent 62%, rgba(0, 0, 0, 0.28) 100%);
      }

      #${SKEUO_FX_ID} .sk-tab {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        padding: 1px 22px 3px;
        border-radius: 0 0 10px 10px;
        background-color: ${SIDE};
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(0, 0, 0, 0.3));
        border: 1px solid #000;
        border-top: none;
        box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.15), 0 3px 6px rgba(0, 0, 0, 0.55);
        font-family: "Pacifico", "Brush Script MT", cursive;
        font-size: 12px;
        line-height: 16px;
        color: ${cream};
        text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.8);
      }

      #${SKEUO_FX_ID} .sk-tab::after {
        content: "";
        position: absolute;
        left: 6px;
        right: 6px;
        bottom: 2px;
        border-bottom: 1.5px dashed rgba(240, 226, 190, 0.45);
      }
    `;
  }

  function hexToRgb01(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    const h = m ? m[1] : "4a2c19";
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  }

  /* =============================================================
     ARCADE STYLE (settings.arcadeMode): bright 8-bit game look.
     Built on the skeuo layout rules (same hooks) with textures switched off,
     then flattened: thick black outlines, hard offset shadows, brick-block
     sidebar, sky desk, chunky yellow buttons, pixel-font labels.
     Palette: bgColor = sky, sidebarColor = brick, cardColor = cream panel,
     bubbleColor = other bubbles, accentColor = gold, secondaryColor = own bubbles,
     textColor = ink. No characters, logos or game art are used.
     ============================================================= */

  function buildArcadeCss(settings, fontStack) {
    const BG = settings.bgColor;
    const SIDE = settings.sidebarColor;
    const PAPER = settings.cardColor;
    const PB = settings.bubbleColor;
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#e52521";
    const INK = settings.textColor;
    const K = "#1a1a1a";
    const sideLight = inkOn(SIDE) === "#ffffff";
    const sideText = sideLight ? "#ffffff" : "#1a1a1a";
    const sideTitle = sideLight ? A : "#1a1a1a";
    const px = '"Press Start 2P", "Courier New", monospace';
    const body = fontStack || '"Nunito", "Segoe UI", Arial, sans-serif';
    const shade = (c, b) => `color-mix(in srgb, ${c}, black ${b}%)`;
    const gridSlot = '[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]';
    const pill = `html [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]),
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a)`;

    return `
      /* =========================================================
         ARCADE STYLE: chunky 8-bit panels, gold strips, pixel labels
         ========================================================= */

      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${shade(SIDE, 45)} !important;
        --color-call-screen-inchat-bg: ${shade(SIDE, 45)} !important;
        --card-header-in-call-bg: ${shade(SIDE, 45)} !important;
        --msg-date-label-color: ${K} !important;
        --msg-time-label-color: ${K} !important;
        --color-msg-date-label-color: ${K} !important;
        --color-msg-time-label-color: ${K} !important;
        --msg-reply-text-color: ${K} !important;
        --color-msg-reply-text-color: ${K} !important;
      }

      html {
        background-color: ${BG} !important;
      }

      html body,
      [data-component="suggestions-grid"] {
        background-color: ${BG} !important;
        background-image:
          repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.10) 0 14px, transparent 14px 28px) !important;
      }

      [data-component="suggestions-grid"]:not(.fixed):not(.absolute) {
        position: relative !important;
      }

      [data-component="suggestions-grid"] > div:not(.fixed) {
        position: relative;
        z-index: 1;
      }

      [data-component="suggestions-grid"]::before,
      [data-component="suggestions-grid"]::after { display: none !important; }

      ${gridSlot} {
        border-radius: 8px !important;
        background: ${PAPER} !important;
        border: none !important;
        box-shadow: 0 0 0 4px ${K}, 7px 7px 0 4px rgba(0, 0, 0, 0.35) !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        background: ${PAPER} !important;
        box-shadow: 0 0 0 4px ${K}, 0 0 0 8px ${A}, 0 0 0 11px ${K}, 7px 7px 0 11px rgba(0, 0, 0, 0.35) !important;
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 8px !important;
      }

      [data-chatbox] {
        font-family: ${body};
      }

      /* Header: gold strip with pixel font */
      html [data-chatbox] [data-component="group-card-header"],
      html [data-chatbox] header {
        position: relative !important;
        background: ${A} !important;
        border-bottom: 4px solid ${K} !important;
        box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.16) !important;
        border-radius: 6px 6px 0 0 !important;
      }

      [data-chatbox] [data-component="group-card-header"]::before,
      [data-chatbox] header::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        background: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.07) 0 8px, transparent 8px 16px) !important;
        pointer-events: none;
      }

      [data-chatbox] header::after { display: none !important; }

      html [data-chatbox] [data-component="group-card-header"] p,
      html [data-chatbox] header [data-cy-title] {
        font-family: ${px} !important;
        font-size: 10px !important;
        font-weight: 400 !important;
        line-height: 1.6 !important;
        letter-spacing: 0 !important;
        color: ${K} !important;
        text-shadow: none !important;
      }

      html [data-chatbox] header button,
      html [data-chatbox] header svg { color: ${K} !important; filter: none !important; }

      html [data-chatbox] header img {
        border-radius: 4px !important;
        box-shadow: 0 0 0 3px ${K} !important;
      }

      /* Message area: cream panel with a faint dot grid */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background:
          radial-gradient(rgba(0, 0, 0, 0.07) 1.5px, transparent 1.7px) 0 0 / 16px 16px,
          ${PAPER} !important;
        box-shadow: none !important;
      }

      /* Date and time separators inside arcade chat */
      .text-msg-date-label-color,
      .text-msg-time-label-color,
      [data-chatbox] .text-msg-date-label-color,
      [data-chatbox] .text-msg-time-label-color {
        color: ${K} !important;
        font-family: ${px} !important;
        font-size: 8px !important;
        font-weight: 400 !important;
      }

      [data-chatbox] div.text-msg-date-label-color,
      [data-chatbox] div.text-msg-time-label-color {
        background-color: #ffffff !important;
        border: 2px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: 2px 2px 0 ${K} !important;
        padding: 3px 10px !important;
        width: fit-content !important;
        margin: 6px auto !important;
      }

      ${settings.ircMode ? `
        /* Explicit IRC Mode in Arcade */
        [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
        [data-msg-row] img.size-\\[30px\\],
        [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
        [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold,
        [data-msg-row] span.invisible.absolute.right-full {
          display: none !important;
        }

        [data-msg-row] {
          min-height: 24px;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
        }

        [data-msg-row][data-irc-mine="true"] [data-msg-actions].contents {
          display: inline-flex !important;
          order: 10 !important;
          margin-left: auto !important;
        }

        html [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          font-family: ${px};
          font-size: 7px;
          line-height: 1.4;
          padding-top: 6px;
          color: ${K};
          text-shadow: none;
          opacity: 0.75;
        }

        html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          color: #ffffff;
          text-shadow: 1px 1px 0 ${K};
          opacity: 1;
        }
      ` : `
        /* Arcade chat with avatars & right-aligned own bubbles */
        html [data-chatbox] [data-msg-row] img.size-\\[30px\\] {
          border: 2px solid ${K} !important;
          box-shadow: 2px 2px 0 ${K} !important;
          border-radius: 4px !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] p {
          font-family: ${px} !important;
          font-size: 9px !important;
          color: ${K} !important;
          font-weight: 700 !important;
          letter-spacing: 0 !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] span {
          font-family: ${px} !important;
          font-size: 8px !important;
          color: #666666 !important;
        }
      `}

      /* Suppress redundant large link preview cards */
      [data-msg-bubble="true"] > div.flex.max-w-full.flex-col.overflow-hidden,
      [data-msg-bubble="true"] > div.flex.flex-col.items-start.justify-center,
      [data-msg-bubble="true"] div:has(> a[target="_blank"] > img) {
        display: none !important;
      }

      /* Bubbles: flat colour, thick outline, hard shadow */
      html [data-msg-row]:not([data-irc-mine="true"]) [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        border: 3px solid ${K} !important;
        border-radius: 8px !important;
        box-shadow: 3px 3px 0 ${K} !important;
        background-image: none !important;
        background-color: ${PB} !important;
        color: ${K} !important;
        filter: none !important;
      }

      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]),
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        background-color: ${S} !important;
        border-color: ${K} !important;
        box-shadow: 3px 3px 0 ${K} !important;
        color: ${inkOn(S)} !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] > div.block {
        font-family: ${body} !important;
        font-weight: 700 !important;
        text-shadow: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block span {
        color: ${inkOn(S)} !important;
        text-shadow: ${inkOn(S) === "#ffffff" ? `1px 1px 0 ${K}` : "none"} !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] a { color: #1b4fd8 !important; }
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a { color: #ffffff !important; }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: #ffffff !important;
        border: 2px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      [data-msg-reactions],
      .bg-buble-reaction-bg {
        background: #ffffff !important;
        border: 2px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: 2px 2px 0 ${K} !important;
        color: ${K} !important;
      }

      .bg-buble-reacted-bg,
      [data-msg-reactions].bg-buble-reacted-bg {
        background: ${A} !important;
        color: ${K} !important;
      }

      /* Input bar: chunky 8-bit styling */
      [data-component="chat-input"] {
        background: ${PAPER} !important;
        border-top: 4px solid ${K} !important;
        box-shadow: none !important;
        border-radius: 0 0 6px 6px !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        background: #ffffff !important;
        background-image: none !important;
        border: 3px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        color: ${K} !important;
        font-family: ${body} !important;
        font-weight: 700 !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: rgba(0, 0, 0, 0.45) !important;
        font-family: ${body} !important;
      }

      [data-component="chat-input"] svg {
        color: ${K} !important;
      }

      /* Sidebar: brick-block wall */
      html aside[data-component="sidebar"] {
        background-color: ${SIDE} !important;
        background-image:
          linear-gradient(0deg, rgba(0, 0, 0, 0.35) 2px, transparent 2px),
          conic-gradient(rgba(255, 255, 255, 0.08) 25%, transparent 0 50%, rgba(255, 255, 255, 0.08) 0 75%, transparent 0) !important;
        background-size: 100% 16px, 32px 32px !important;
        border-right: 4px solid ${K} !important;
        text-shadow: 1px 1px 0 ${K};
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a {
        background-image: none !important;
        background-color: ${shade(SIDE, 35)} !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      /* Arcade sidebar text: crisp bright titles and text with black drop shadow */
      html body aside[data-component="sidebar"] article.group\\/row :is(span, div, p),
      html body aside[data-component="sidebar"] [data-interest-chip] :is(span, div, p),
      html body aside[data-component="sidebar"] > div.mb-\\[7px\\] > :is(button, a),
      html body aside[data-component="sidebar"] > div.mb-\\[7px\\] > :is(button, a) * {
        color: ${sideText} !important;
        text-shadow: 1px 1px 0 #000000 !important;
      }

      html body aside[data-component="sidebar"] article.group\\/row .text-\\[14px\\].font-bold {
        color: ${sideTitle} !important;
        font-family: ${px} !important;
        font-size: 10px !important;
        letter-spacing: 0 !important;
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a:hover {
        background-image: none !important;
        background-color: ${A} !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      html aside[data-component="sidebar"] article.group\\/row.group\\/row:hover :is(span, div, p),
      html aside[data-component="sidebar"] [data-interest-chip]:hover :is(span, div),
      html aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > :is(button, a):hover,
      html aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > :is(button, a):hover * {
        color: ${K} !important;
        text-shadow: none !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        font-family: ${px} !important;
        font-size: 9px !important;
        font-weight: 400 !important;
        letter-spacing: 0 !important;
        color: ${A} !important;
        text-shadow: 1px 1px 0 #000000 !important;
      }

      html aside[data-component="sidebar"] > div.absolute.bottom-2 {
        background-color: ${shade(SIDE, 55)} !important;
        border-top: 4px solid ${K} !important;
        box-shadow: none !important;
      }

      /* Chunky buttons */
      [data-component="mic-button"],
      [data-component="mic-button"].bg-\\[\\#5865f2\\],
      [data-component="mic-button"]:hover,
      html [data-chatbox] button.bg-primary {
        background: ${A} !important;
        background-image: none !important;
        border: 3px solid ${K} !important;
        border-radius: 8px !important;
        box-shadow: 0 4px 0 ${K} !important;
        color: ${K} !important;
      }

      ${pill} {
        background-color: ${A} !important;
        background-image: none !important;
        border: 3px solid ${K} !important;
        border-radius: 8px !important;
        box-shadow: 0 4px 0 ${K} !important;
        color: ${K} !important;
        text-shadow: none !important;
      }

      html aside[data-component="sidebar"] [data-component="add-interest-input"] *,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a),
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) * {
        color: ${K} !important;
        text-shadow: none !important;
        font-weight: 800 !important;
      }

      aside[data-component="sidebar"] [data-cy-badge] {
        background-image: none !important;
        background-color: ${S} !important;
        border: 2px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      /* Call section */
      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: ${shade(SIDE, 45)} !important;
        border: 3px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
      }

      .bg-\\[\\#599C66\\\\]:not(.rounded-full):not([class*="size-"]),
      [class*="bg-[#599c66" i]:not(.rounded-full):not([class*="size-"]) {
        background-image: none !important;
        background-color: #43b047 !important;
        border: 3px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
        text-shadow: 1px 1px 0 ${K} !important;
      }

      [class*="bg-[#c54445" i],
      .bg-\\[\\#C54445\\] {
        background-image: none !important;
        background-color: ${S} !important;
        border: 3px solid ${K} !important;
        box-shadow: 0 3px 0 ${K} !important;
      }

      html [data-chatbox] button[class*="bg-[#C54445" i],
      html [data-chatbox] button[class*="bg-[#e5484d" i] {
        background-image: none !important;
        background-color: ${S} !important;
        border: 3px solid ${K} !important;
        border-radius: 8px !important;
        box-shadow: 0 4px 0 ${K} !important;
        color: #ffffff !important;
      }

      .audio-seek { --audio-fill: ${K} !important; --audio-rest: rgba(0, 0, 0, 0.25) !important; }
      html [data-msg-row][data-irc-mine="true"] .audio-seek { --audio-fill: #ffffff !important; --audio-rest: rgba(255, 255, 255, 0.4) !important; }

      /* Arcade interest chips */
      [data-interest-chip],
      html [data-interest-chip] {
        background-color: ${shade(PB, 15)} !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      [data-interest-chip] :is(span, div, p, button),
      html [data-interest-chip] :is(span, div, p, button) {
        color: ${K} !important;
      }

      [data-interest-chip]:hover,
      html [data-interest-chip]:hover {
        background-color: ${A} !important;
      }

      [data-interest-chip].bg-interest-selected,
      [data-interest-chip][class*="interest-selected"],
      html [data-interest-chip].bg-interest-selected,
      html [data-interest-chip][class*="interest-selected"] {
        background-color: ${S} !important;
      }

      [data-interest-chip].bg-interest-selected :is(span, div, p, button),
      [data-interest-chip][class*="interest-selected"] :is(span, div, p, button),
      html [data-interest-chip].bg-interest-selected :is(span, div, p, button),
      html [data-interest-chip][class*="interest-selected"] :is(span, div, p, button) {
        color: ${inkOn(S)} !important;
      }

      /* Scrollbars */
      html, [data-chatbox], aside[data-component="sidebar"] {
        scrollbar-width: thin;
        scrollbar-color: ${A} rgba(0, 0, 0, 0.25);
      }
    `;
  }

  /* =============================================================
     SPOOKY STYLE (settings.spookyMode): Halloween.
     Built on the skeuo layout hooks (no textures), then flattened and re-coloured:
     dark purple night, pumpkin-orange outlines, Creepster headings.
     Pumpkins, bats, cobwebs, a spider, a ghost and a moon are inline SVG in a
     fixed overlay (#convose-spooky-fx, top frame only, pointer-events none), so no
     image URLs are needed (CSP safe) and React's tree is never touched.
     Palette: bgColor = night, sidebarColor = crypt, cardColor = chat panel,
     bubbleColor = other bubbles, accentColor = pumpkin, secondaryColor = own bubbles.
     ============================================================= */

  function spookyPumpkin(face) {
    const eyes = face
      ? '<path d="M28 47 L40 47 L34 34 Z" fill="#ffd44a"/><path d="M60 47 L72 47 L66 34 Z" fill="#ffd44a"/>' +
        '<path d="M46 56 L54 56 L50 48 Z" fill="#ffd44a"/>' +
        '<path d="M24 62 Q50 90 76 62 L68 62 L63 70 L56 63 L50 72 L44 63 L37 70 L32 62 Z" fill="#ffd44a"/>'
      : '';
    return '<svg viewBox="0 0 100 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="50" cy="86" rx="38" ry="4" fill="#000" opacity=".35"/>' +
      '<ellipse cx="27" cy="55" rx="25" ry="31" fill="#d9560a" stroke="#6e2a03" stroke-width="2.5"/>' +
      '<ellipse cx="73" cy="55" rx="25" ry="31" fill="#d9560a" stroke="#6e2a03" stroke-width="2.5"/>' +
      '<ellipse cx="38" cy="55" rx="24" ry="33" fill="#f06c14" stroke="#6e2a03" stroke-width="2.5"/>' +
      '<ellipse cx="62" cy="55" rx="24" ry="33" fill="#f06c14" stroke="#6e2a03" stroke-width="2.5"/>' +
      '<ellipse cx="50" cy="55" rx="18" ry="34" fill="#ff8a24" stroke="#6e2a03" stroke-width="2.5"/>' +
      '<path d="M45 22 Q46 9 56 5 L62 10 Q55 14 55 23 Z" fill="#4d7a1c" stroke="#27400c" stroke-width="2"/>' +
      '<path d="M56 12 Q70 6 72 16" fill="none" stroke="#4d7a1c" stroke-width="2.5" stroke-linecap="round"/>' +
      eyes + '</svg>';
  }

  function spookyBat() {
    return '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M30 11 C26 3 14 1 1 8 C8 9 10 14 9 21 C13 16 18 16 21 22 C24 18 27 18 30 25 C33 18 36 18 39 22 C42 16 47 16 51 21 C50 14 52 9 59 8 C46 1 34 3 30 11 Z" fill="#150a20" stroke="#6b3fa0" stroke-width="1"/>' +
      '<circle cx="27" cy="11" r="1.2" fill="#ff5a3c"/><circle cx="33" cy="11" r="1.2" fill="#ff5a3c"/>' +
      '<path d="M27 8 L28 4 L30 8 L32 4 L33 8" fill="#150a20"/></svg>';
  }

  function spookyWeb() {
    let arcs = "";
    [30, 55, 80, 105].forEach((r) => {
      arcs += '<path d="M' + r + ' 0 Q' + (r * 0.5) + ' ' + (r * 0.5) + ' 0 ' + r + '" fill="none"/>';
    });
    return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="#d8d0e6" stroke-width="1" opacity=".55">' +
      '<path d="M0 0 L120 0 M0 0 L112 40 M0 0 L86 86 M0 0 L40 112 M0 0 L0 120" fill="none"/>' + arcs + '</g></svg>';
  }

  function spookySpider() {
    return '<svg viewBox="0 0 40 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<line x1="20" y1="0" x2="20" y2="70" stroke="#d8d0e6" stroke-width="1" opacity=".7"/>' +
      '<g stroke="#120818" stroke-width="2" fill="none" stroke-linecap="round">' +
      '<path d="M14 80 L4 70 L1 78"/><path d="M14 84 L2 84 L0 92"/><path d="M15 88 L5 98 L8 106"/><path d="M17 91 L12 104 L16 108"/>' +
      '<path d="M26 80 L36 70 L39 78"/><path d="M26 84 L38 84 L40 92"/><path d="M25 88 L35 98 L32 106"/><path d="M23 91 L28 104 L24 108"/></g>' +
      '<ellipse cx="20" cy="86" rx="8" ry="9" fill="#1a0c26" stroke="#6b3fa0" stroke-width="1"/>' +
      '<circle cx="20" cy="74" r="5.5" fill="#1a0c26" stroke="#6b3fa0" stroke-width="1"/>' +
      '<circle cx="18" cy="73" r="1.3" fill="#ff3b2f"/><circle cx="22" cy="73" r="1.3" fill="#ff3b2f"/>' +
      '<path d="M17 84 L20 92 L23 84 Z" fill="#ff7a1a" opacity=".8"/></svg>';
  }

  function spookyGhost() {
    return '<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M30 4 C14 4 6 16 6 32 L6 72 L14 64 L22 74 L30 64 L38 74 L46 64 L54 72 L54 32 C54 16 46 4 30 4 Z" fill="#ece7f8" opacity=".92"/>' +
      '<ellipse cx="22" cy="30" rx="4" ry="6" fill="#1c1030"/><ellipse cx="38" cy="30" rx="4" ry="6" fill="#1c1030"/>' +
      '<ellipse cx="30" cy="45" rx="5" ry="7" fill="#1c1030"/></svg>';
  }

  function spookyTomb() {
    return '<svg viewBox="0 0 50 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M4 62 L4 24 C4 8 46 8 46 24 L46 62 Z" fill="#6c6779" stroke="#2c2836" stroke-width="2.5"/>' +
      '<path d="M25 22 L25 42 M17 29 L33 29" stroke="#2c2836" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M4 62 Q10 54 14 62 M30 62 Q36 56 46 62" stroke="#3f7a2a" stroke-width="3" fill="none"/></svg>';
  }

  function spookyEyes() {
    return '<svg viewBox="0 0 50 22" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="13" cy="11" rx="9" ry="6" fill="#b6ff3a"/><ellipse cx="37" cy="11" rx="9" ry="6" fill="#b6ff3a"/>' +
      '<ellipse cx="13" cy="11" rx="2" ry="6" fill="#0b0510"/><ellipse cx="37" cy="11" rx="2" ry="6" fill="#0b0510"/></svg>';
  }

  function spookyDrips() {
    // Blood running down from the top edge of the screen (stretches to the full width).
    const drops = [[3, 38], [9, 70], [14, 26], [21, 52], [27, 90], [33, 34], [41, 60], [47, 24], [54, 78], [61, 40], [68, 56], [74, 28], [81, 84], [88, 36], [94, 62]];
    let p = '<path d="M0 0 H100 V9 ';
    drops.slice().reverse().forEach(([x, h]) => {
      p += 'L' + (x + 1.1) + ' 9 L' + (x + 1.1) + ' ' + (h * 0.5) + ' Q' + x + ' ' + (h * 0.5 + 6) + ' ' + (x - 1.1) + ' ' + (h * 0.5) + ' L' + (x - 1.1) + ' 9 ';
    });
    p += 'Z" fill="#8a0a14"/>';
    let d = "";
    drops.forEach(([x, h]) => { d += '<ellipse cx="' + x + '" cy="' + (h * 0.5 + 3) + '" rx="1.1" ry="2.6" fill="#b30f1d"/>'; });
    return '<svg viewBox="0 0 100 50" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + p + '<path d="M0 0 H100 V2.5 H0 Z" fill="#5c060d"/>' + d + '</svg>';
  }

  function spookySkull() {
    return '<svg viewBox="0 0 60 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M30 4 C12 4 4 18 6 32 C7 40 12 44 14 48 L14 58 L22 58 L22 52 L26 58 L34 58 L38 52 L38 58 L46 58 L46 48 C48 44 53 40 54 32 C56 18 48 4 30 4 Z" fill="#d9d2c0" stroke="#3a3328" stroke-width="2"/>' +
      '<ellipse cx="20" cy="30" rx="7" ry="8" fill="#0a0507"/><ellipse cx="40" cy="30" rx="7" ry="8" fill="#0a0507"/>' +
      '<circle cx="20" cy="31" r="2" fill="#d4121f"/><circle cx="40" cy="31" r="2" fill="#d4121f"/>' +
      '<path d="M30 38 L26 46 L34 46 Z" fill="#0a0507"/>' +
      '<path d="M22 52 V58 M30 52 V58 M38 52 V58" stroke="#3a3328" stroke-width="1.5"/>' +
      '<path d="M44 8 L40 20 L45 28" stroke="#6e0a12" stroke-width="2" fill="none"/>' +
      '<path d="M16 58 Q16 66 18 66 Q20 66 20 58" fill="#a30f1b"/></svg>';
  }

  function spookySplat() {
    return '<svg viewBox="0 0 90 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M45 8 C52 6 56 14 62 12 C70 10 72 22 78 26 C86 30 80 40 74 44 C80 52 70 60 62 56 C58 66 48 64 44 58 C38 66 26 60 28 52 C18 54 12 44 20 38 C10 32 18 22 26 24 C26 14 36 10 45 8 Z" fill="#7a0810"/>' +
      '<circle cx="12" cy="14" r="3" fill="#7a0810"/><circle cx="82" cy="10" r="2.2" fill="#7a0810"/><circle cx="6" cy="52" r="2.5" fill="#7a0810"/>' +
      '<path d="M30 30 C38 26 44 32 52 28" stroke="#b30f1d" stroke-width="2" fill="none" opacity=".6"/></svg>';
  }
  function spookyFxMarkup(blood) {
    const el = (cls, inner) => '<div class="' + cls + '">' + inner + '</div>';
    return el("sp-web sp-web-l", spookyWeb()) +
      el("sp-web sp-web-r", spookyWeb()) +
      el("sp-spider", spookySpider()) +

      el("sp-bat sp-bat-1", spookyBat()) +
      el("sp-bat sp-bat-2", spookyBat()) +
      el("sp-bat sp-bat-3", spookyBat()) +

      el("sp-tomb", spookyTomb()) +
      el("sp-pump sp-pump-a", spookyPumpkin(true)) +
      el("sp-pump sp-pump-b", spookyPumpkin(false)) +
      el("sp-pump sp-pump-c", spookyPumpkin(true)) +
      el("sp-eyes", spookyEyes()) +
      (blood ? el("sp-drips", spookyDrips()) + el("sp-skull", spookySkull()) + el("sp-splat", spookySplat()) : "");
  }

  function buildSpookyCss(settings, fontStack) {
    const BG = settings.bgColor;
    const SIDE = settings.sidebarColor;
    const PAPER = settings.cardColor;
    const PB = settings.bubbleColor;
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#6b2fa0";
    const INK = settings.textColor;
    const fx = settings.cyberFx !== false;
    const K = "#0b0510";
    const crt = '"Creepster", "Chiller", "Papyrus", cursive';
    const body = fontStack || '"Nunito", "Segoe UI", Arial, sans-serif';
    const shade = (c, b) => `color-mix(in srgb, ${c}, black ${b}%)`;
    const tone = (c, w) => `color-mix(in srgb, ${c}, white ${w}%)`;
    const rgba = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;
    const ink = inkOn(A);
    const edge = rgba(A, 50);
    const gridSlot = '[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]';
    const pill = `html [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]),
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a)`;

    return `
      /* =========================================================
         SPOOKY STYLE: gothic night, pumpkin glow, dripping blood
         ========================================================= */

      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${shade(PAPER, 45)} !important;
        --color-call-screen-inchat-bg: ${shade(PAPER, 45)} !important;
        --card-header-in-call-bg: ${shade(PAPER, 45)} !important;
        --msg-date-label-color: ${A} !important;
        --msg-time-label-color: ${A} !important;
        --color-msg-date-label-color: ${A} !important;
        --color-msg-time-label-color: ${A} !important;
      }

      html {
        background-color: ${BG} !important;
      }

      html body,
      [data-component="suggestions-grid"] {
        background-color: ${BG} !important;
        background-image:
          radial-gradient(ellipse at 82% 0%, ${rgba(S, 30)}, transparent 55%),
          radial-gradient(ellipse at 8% 100%, ${rgba(A, 14)}, transparent 50%) !important;
      }

      [data-component="suggestions-grid"]:not(.fixed):not(.absolute) {
        position: relative !important;
      }

      [data-component="suggestions-grid"] > div:not(.fixed) {
        position: relative;
        z-index: 1;
      }

      [data-component="suggestions-grid"]::before,
      [data-component="suggestions-grid"]::after { display: none !important; }

      ${gridSlot} {
        border-radius: 12px !important;
        background: ${PAPER} !important;
        border: none !important;
        box-shadow: 0 0 0 2px ${edge}, 0 4px 0 ${K} !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        background: ${PAPER} !important;
        box-shadow: 0 0 0 2px ${A}, 0 4px 0 ${K} !important;
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 12px !important;
      }

      [data-chatbox] {
        font-family: ${body};
      }

      /* Header */
      html [data-chatbox] [data-component="group-card-header"],
      html [data-chatbox] header {
        position: relative !important;
        background: ${shade(PAPER, 30)} !important;
        border-bottom: 2px solid ${A} !important;
        box-shadow: none !important;
        border-radius: 10px 10px 0 0 !important;
      }

      [data-chatbox] [data-component="group-card-header"]::before,
      [data-chatbox] header::before { background: transparent !important; }

      [data-chatbox] header::after { border-bottom: 1.5px dashed ${rgba(A, 40)} !important; }

      html [data-chatbox] [data-component="group-card-header"] p,
      html [data-chatbox] header [data-cy-title] {
        font-family: ${crt} !important;
        font-size: 18px !important;
        font-weight: 400 !important;
        letter-spacing: 0.05em !important;
        color: ${A} !important;
        text-shadow: none !important;
      }

      html [data-chatbox] header button,
      html [data-chatbox] header svg { color: ${A} !important; filter: none !important; }

      html [data-chatbox] header img {
        border-radius: 50% !important;
        box-shadow: 0 0 0 2px ${A} !important;
      }

      /* Message area */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background: ${PAPER} !important;
        box-shadow: none !important;
      }

      /* Date and time separators inside spooky chat */
      .text-msg-date-label-color,
      .text-msg-time-label-color,
      [data-chatbox] .text-msg-date-label-color,
      [data-chatbox] .text-msg-time-label-color {
        color: ${A} !important;
        font-family: ${crt} !important;
        font-size: 15px !important;
        letter-spacing: 0.05em;
      }

      [data-chatbox] div.text-msg-date-label-color,
      [data-chatbox] div.text-msg-time-label-color {
        background-color: ${shade(PAPER, 20)} !important;
        border: 1.5px solid ${edge} !important;
        border-radius: 99px !important;
        padding: 2px 14px !important;
        width: fit-content !important;
        margin: 6px auto !important;
      }

      ${settings.ircMode ? `
        /* Explicit IRC Mode in Spooky */
        [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
        [data-msg-row] img.size-\\[30px\\],
        [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
        [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold,
        [data-msg-row] span.invisible.absolute.right-full {
          display: none !important;
        }

        [data-msg-row] {
          min-height: 24px;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
        }

        [data-msg-row][data-irc-mine="true"] [data-msg-actions].contents {
          display: inline-flex !important;
          order: 10 !important;
          margin-left: auto !important;
        }

        html [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          font-family: ${crt};
          font-size: 13px;
          letter-spacing: 0.06em;
          color: ${A};
          text-shadow: none;
        }

        html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          color: ${tone(S, 70)};
          text-shadow: none;
        }
      ` : `
        /* Spooky chat with avatars & right-aligned own bubbles */
        html [data-chatbox] [data-msg-row] img.size-\\[30px\\] {
          border: 1px solid ${edge} !important;
          border-radius: 8px !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] p {
          font-family: ${body} !important;
          font-size: 12px !important;
          color: ${A} !important;
          font-weight: 700 !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] span {
          font-family: ${crt} !important;
          font-size: 11px !important;
          color: ${tone(edge, 40)} !important;
        }
      `}

      /* Bubbles */
      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        border: 2px solid ${edge} !important;
        border-radius: 14px !important;
        box-shadow: none !important;
        background-image: none !important;
        background-color: ${PB} !important;
        color: ${INK} !important;
        opacity: 1 !important;
      }

      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]),
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        background-color: ${S} !important;
        border-color: ${rgba(tone(S, 40), 70)} !important;
        color: #ffffff !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] > div.block {
        font-family: ${body} !important;
        font-weight: 600 !important;
        text-shadow: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block span {
        text-shadow: none !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] a { color: ${tone(A, 25)} !important; }
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a { color: #ffffff !important; }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: rgba(0, 0, 0, 0.28) !important;
        border: 1px solid ${edge} !important;
        border-left: 4px solid ${A} !important;
        box-shadow: none !important;
      }

      [data-msg-reactions],
      .bg-buble-reaction-bg,
      .group\\/smart > div > div {
        background: ${PB} !important;
        border: 1px solid ${edge} !important;
        box-shadow: none !important;
        color: ${INK} !important;
      }

      .bg-buble-reacted-bg,
      [data-msg-reactions].bg-buble-reacted-bg {
        background: ${A} !important;
        border-color: ${shade(A, 45)} !important;
        color: ${ink} !important;
      }

      /* Input bar */
      [data-component="chat-input"] {
        background: ${shade(PAPER, 25)} !important;
        border-top: 2px solid ${edge} !important;
        box-shadow: inset 0 1px 0 ${rgba(A, 35)} !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        background: ${PB} !important;
        border: 1.5px solid ${edge} !important;
        box-shadow: none !important;
        border-radius: 10px !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        color: ${INK} !important;
        font-family: ${body} !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: ${rgba(INK, 40)} !important;
      }

      [data-component="chat-input"] svg {
        color: ${A} !important;
      }

      /* Sidebar */
      html aside[data-component="sidebar"] {
        background-color: ${SIDE} !important;
        background-image:
          radial-gradient(ellipse at 50% 0%, ${rgba(S, 20)}, transparent 65%),
          radial-gradient(ellipse at 50% 100%, ${rgba(A, 12)}, transparent 55%) !important;
        border-right: 2px solid ${edge} !important;
        color: ${INK};
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a {
        background-color: ${shade(SIDE, 35)} !important;
        background-image: none !important;
        border: 1px solid ${edge} !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 0 ${K} !important;
        color: ${INK} !important;
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a:hover {
        background-color: ${shade(SIDE, 20)} !important;
        border-color: ${A} !important;
      }

      html aside[data-component="sidebar"] article.group\\/row.group\\/row:hover :is(span, div, p),
      html aside[data-component="sidebar"] [data-interest-chip]:hover :is(span, div) {
        color: ${A} !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        font-family: ${crt} !important;
        font-size: 16px !important;
        letter-spacing: 0.05em !important;
        color: ${A} !important;
      }

      html aside[data-component="sidebar"] > div.absolute.bottom-2 {
        background-color: ${shade(SIDE, 45)} !important;
        border-top: 2px solid ${edge} !important;
        box-shadow: none !important;
      }

      /* Buttons */
      [data-component="mic-button"],
      [data-component="mic-button"].bg-\\[\\#5865f2\\],
      [data-component="mic-button"]:hover,
      html [data-chatbox] button.bg-primary {
        background: ${A} !important;
        background-image: none !important;
        border: 2px solid ${shade(A, 40)} !important;
        border-radius: 8px !important;
        box-shadow: 0 0 10px ${rgba(A, 40)} !important;
        color: ${ink} !important;
      }

      ${pill} {
        background-color: ${shade(SIDE, 30)} !important;
        background-image: none !important;
        border: 1px solid ${edge} !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 0 ${K} !important;
        color: ${A} !important;
      }

      html aside[data-component="sidebar"] [data-component="add-interest-input"] *,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a),
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) * {
        color: ${A} !important;
      }

      aside[data-component="sidebar"] [data-cy-badge] {
        background-image: none !important;
        background-color: ${A} !important;
        color: ${ink} !important;
        border-radius: 50% !important;
      }

      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: ${shade(PAPER, 45)} !important;
        border: 2px solid ${edge} !important;
        border-radius: 8px !important;
      }

      .audio-seek { --audio-fill: ${A} !important; --audio-rest: rgba(255, 255, 255, 0.25) !important; }
      html [data-msg-row][data-irc-mine="true"] .audio-seek { --audio-fill: ${A} !important; --audio-rest: rgba(255, 255, 255, 0.25) !important; }

      /* Scrollbars */
      html, [data-chatbox], aside[data-component="sidebar"] {
        scrollbar-width: thin;
        scrollbar-color: ${A} ${shade(PAPER, 45)};
      }

      ${fx ? `
        #${SPOOKY_FX_ID} {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 10000;
          overflow: hidden;
        }

        #${SPOOKY_FX_ID} .sp-web { position: absolute; width: 140px; height: 140px; }
        #${SPOOKY_FX_ID} .sp-web-l { top: 0; left: 0; }
        #${SPOOKY_FX_ID} .sp-web-r { top: 0; right: 0; }

        #${SPOOKY_FX_ID} .sp-spider {
          position: absolute;
          top: 100px;
          left: 110px;
          width: 32px;
          height: 38px;
          animation: sp-drop 8s ease-in-out infinite;
          transform-origin: top center;
        }

        #${SPOOKY_FX_ID} .sp-bat { position: absolute; width: 44px; height: 26px; }
        #${SPOOKY_FX_ID} .sp-bat-1 { top: 22px; left: 34%; animation: sp-flutter 7s ease-in-out infinite; }
        #${SPOOKY_FX_ID} .sp-bat-2 { top: 48px; right: 28%; animation: sp-flutter 9s ease-in-out infinite 2s; }
        #${SPOOKY_FX_ID} .sp-bat-3 { top: 80px; left: 62%; animation: sp-flutter 8s ease-in-out infinite 4s; }

        #${SPOOKY_FX_ID} .sp-tomb { position: absolute; bottom: 8px; right: 18px; width: 42px; height: 50px; }
        #${SPOOKY_FX_ID} .sp-pump { position: absolute; }
        #${SPOOKY_FX_ID} .sp-pump-a { bottom: 8px; left: 265px; width: 46px; height: 40px; }
        #${SPOOKY_FX_ID} .sp-pump-b { bottom: 8px; right: 65px; width: 38px; height: 32px; }
        #${SPOOKY_FX_ID} .sp-pump-c { bottom: 8px; left: 315px; width: 34px; height: 30px; }

        #${SPOOKY_FX_ID} .sp-eyes {
          position: absolute;
          bottom: 110px;
          left: 18px;
          width: 32px;
          height: 12px;
          animation: sp-blink 5s steps(1) infinite;
        }

        #${SPOOKY_FX_ID} .sp-drips { position: absolute; top: 0; left: 0; right: 0; width: 100%; height: 54px; }
        #${SPOOKY_FX_ID} .sp-skull { position: absolute; top: 8px; right: 12px; width: 40px; height: 46px; }
        #${SPOOKY_FX_ID} .sp-splat { position: absolute; bottom: 12px; right: 120px; width: 60px; height: 46px; }

        @keyframes sp-flutter {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(8px, -6px) rotate(4deg); }
          50% { transform: translate(-6px, 4px) rotate(-3deg); }
          75% { transform: translate(4px, 6px) rotate(2deg); }
        }

        @keyframes sp-drop {
          0%, 100% { transform: translateY(0); }
          40% { transform: translateY(35px); }
          60% { transform: translateY(30px); }
        }

        @keyframes sp-blink {
          0%, 94%, 100% { opacity: 1; }
          95%, 98% { opacity: 0; }
        }
      ` : ""}
    `;
  }

  /* =============================================================
     CHRISTMAS STYLE (settings.xmasMode)
     Look taken from the bundled art packs (img/xmas, exported from assets/*.eps):
     candy-cane frames and glossy red / green buttons (candy UI kit), snow caps with
     icicles on every chat box (snowy signs), hanging fairy lights, gifts on a snow
     mound and a Santa in a random pose (shop and Santa packs).
     Decorations and the snowfall canvas live in one fixed overlay
     (#convose-xmas-fx, top frame only, pointer-events none), never inside React's tree.
     Palette: bgColor = night sky, sidebarColor = sidebar, cardColor = chat panel,
     bubbleColor = other bubbles, accentColor = candy red (stripes, header),
     secondaryColor = own bubbles, textColor = text on dark surfaces.
     ============================================================= */

  const XMAS_SANTAS = ["santa-sack", "santa-sit", "santa-cocoa", "santa-gifts", "santa-wave"];

  function xmasImg(name) {
    try {
      return chrome.runtime.getURL("img/xmas/" + name + ".webp");
    } catch (_) {
      return "";
    }
  }

  function svgUrl(svg) {
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  // Snow cap with icicles, tiled along the top edge of each chat box.
  function xmasSnowCap() {
    const top = "M0 9 Q8 2 18 6 Q28 10 38 5 Q50 0 60 6 Q70 11 82 5 Q94 0 104 6 Q113 10 120 9";
    const icicles = "L120 12 L112 12 L109 19 L106 12 L84 12 L80 22 L76 12 L52 12 L49 17 L46 12 L22 12 L18 21 L14 12 L0 12 Z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 24" width="120" height="24">' +
      '<path d="' + top + ' L120 14 L0 14 Z" fill="#9fcbe8" transform="translate(0 2)"/>' +
      '<path d="' + top + ' ' + icicles + '" fill="#f6fbff"/>' +
      '<path d="M14 12 L18 21 L16 12 Z M76 12 L80 22 L78 12 Z" fill="#cfe8f8"/>' +
      '<path d="M6 7 Q14 3 22 6" stroke="#ffffff" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>';
  }

  // Fairy lights along the top of the screen. glow: 0 = wire and bulbs, 1 / 2 = halo for odd / even bulbs.
  function xmasLights(glow) {
    const bulbs = [[20, 8.4, "#ff3b4a"], [50, 12.3, "#ffd23f"], [90, 12.3, "#3ddc84"], [120, 8.4, "#4cc3ff"]];
    let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 34" width="140" height="34">';
    if (!glow) {
      s += '<path d="M0 4 Q70 22 140 4" stroke="#1d3b22" stroke-width="1.6" fill="none"/>';
      bulbs.forEach(([x, y, c]) => {
        s += '<rect x="' + (x - 2.2) + '" y="' + (y - 1) + '" width="4.4" height="4" rx="1" fill="#2c4a2f"/>' +
          '<ellipse cx="' + x + '" cy="' + (y + 8) + '" rx="3.6" ry="5.4" fill="' + c + '"/>' +
          '<ellipse cx="' + (x - 1.2) + '" cy="' + (y + 6) + '" rx="1" ry="1.8" fill="#ffffff" opacity=".7"/>';
      });
    } else {
      s += '<defs><radialGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff6c8" stop-opacity=".45"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>';
      bulbs.forEach(([x, y], i) => {
        if (i % 2 === glow - 1) s += '<circle cx="' + x + '" cy="' + (y + 8) + '" r="11" fill="url(#g)"/>';
      });
    }
    return s + "</svg>";
  }

  // Santa hat in the style of the hand-drawn Santa pack, worn by avatars on cards and in the profile modal.
  function xmasHat() {
    const line = 'stroke="#6e0d14" stroke-width="2.5" stroke-linejoin="round"';
    let dots = "";
    [[9, 41], [15, 45], [21, 40], [27, 44], [33, 41], [39, 45], [54, 25], [58, 30]].forEach(([x, y]) => {
      dots += '<circle cx="' + x + '" cy="' + y + '" r="1.1" fill="#c9c2c2"/>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 52" width="66" height="52">' +
      '<path d="M10 40 C12 22 22 9 38 6 C50 4 58 12 58 24 C54 18 48 17 44 20 C38 25 36 33 36 40 Z" fill="#e3263b" ' + line + "/>" +
      '<path d="M17 35 C21 22 28 14 39 11" stroke="#ff7682" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>' +
      '<rect x="3" y="35" width="44" height="14" rx="7" fill="#ffffff" ' + line + "/>" +
      '<circle cx="57" cy="27" r="7" fill="#ffffff" ' + line + "/>" + dots + "</svg>";
  }

  // Snowy hills along the bottom of an empty profile banner.
  function xmasHills() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 40" width="240" height="40" preserveAspectRatio="none">' +
      '<path d="M0 22 Q40 6 80 20 Q120 34 160 18 Q200 4 240 22 L240 40 L0 40 Z" fill="#cfe6f6"/>' +
      '<path d="M0 30 Q50 16 100 28 Q150 40 200 26 Q222 20 240 28 L240 40 L0 40 Z" fill="#f6fbff"/></svg>';
  }

  function xmasFxMarkup() {
    const santa = XMAS_SANTAS[Math.floor(Math.random() * XMAS_SANTAS.length)];
    const img = (cls, name) => '<img class="' + cls + '" alt="" draggable="false" src="' + xmasImg(name) + '">';
    return '<div class="xm-lights"></div><div class="xm-lights xm-glow xm-glow-a"></div><div class="xm-lights xm-glow xm-glow-b"></div>' +
      '<div class="xm-left">' + img("xm-post", "signpost") + img("xm-santa", santa) + "</div>" +
      '<div class="xm-pile">' + img("xm-mound", "snow-mound") + img("xm-g1", "gift-purple") + img("xm-g2", "gift-blue") +
      img("xm-g3", "gift-green") + img("xm-g4", "gift-orange") + "</div>";
  }

  // Lightweight canvas snowfall: no library, about 40 fps, pauses in hidden tabs,
  // one still frame when the OS asks for reduced motion, stops itself once the canvas is removed.
  function startSnow(canvas, color) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let w = 0;
    let h = 0;
    let flakes = [];
    let last = 0;
    let clock = 0;

    // Six-armed crystal drawn once, then stamped for the nearest flakes
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sc = sprite.getContext("2d");
    sc.translate(16, 16);
    sc.strokeStyle = color;
    sc.lineCap = "round";
    sc.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      sc.rotate(Math.PI / 3);
      sc.beginPath();
      sc.moveTo(0, 0); sc.lineTo(0, -13);
      sc.moveTo(0, -7); sc.lineTo(-4, -11);
      sc.moveTo(0, -7); sc.lineTo(4, -11);
      sc.stroke();
    }

    const make = (anywhere) => {
      const z = Math.random();
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -12,
        z,
        r: 0.8 + z * 2.4,
        vy: 16 + z * 44,
        sway: 6 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 0.9,
        a: 0.35 + z * 0.55,
        crystal: z > 0.86,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 1.4
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(170, Math.max(45, (w * h) / 10000)));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = target;
      if (reduce) draw(0);
    };

    function draw(dt) {
      clock += dt;
      const wind = Math.sin(clock * 0.13) * 14 + Math.sin(clock * 0.41) * 5;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += wind * (0.3 + f.z) * dt;
        f.phase += f.freq * dt;
        f.rot += f.vr * dt;
        if (f.y > h + 12) Object.assign(f, make(false));
        if (f.x > w + 20) f.x -= w + 40;
        else if (f.x < -20) f.x += w + 40;
        const x = f.x + Math.sin(f.phase) * f.sway;
        ctx.globalAlpha = f.a;
        if (f.crystal) {
          const s = 5 + f.r * 3;
          ctx.save();
          ctx.translate(x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(sprite, -s / 2, -s / 2, s, s);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function frame(t) {
      if (!canvas.isConnected) {
        window.removeEventListener("resize", resize);
        return;
      }
      requestAnimationFrame(frame);
      if (document.hidden || t - last < 24) return;
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
      last = t;
      draw(dt);
    }

    window.addEventListener("resize", resize);
    resize();
    if (!reduce) requestAnimationFrame(frame);
  }

  function buildXmasCss(settings, fontStack) {
    const BG = settings.bgColor;
    const SIDE = settings.sidebarColor;
    const PAPER = settings.cardColor;
    const PB = settings.bubbleColor;
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#1f8a4c";
    const fx = settings.cyberFx !== false;
    const GOLD = "#ffd166";
    const SNOW = "#ffffff";
    const head = '"Chewy", "Fredoka", "Comic Sans MS", cursive';
    const body = fontStack || '"Fredoka", "Nunito", "Segoe UI", Arial, sans-serif';
    const shade = (c, b) => `color-mix(in srgb, ${c}, black ${b}%)`;
    const tone = (c, w) => `color-mix(in srgb, ${c}, white ${w}%)`;
    const rgba = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;
    // Text follows the surface it sits on: textColor on dark surfaces, dark chocolate on bright ones
    const textIsLight = inkOn(settings.textColor) === "#111111";
    const LIGHT = textIsLight ? settings.textColor : "#fff8ef";
    const DARK = textIsLight ? "#2b1b17" : settings.textColor;
    const inkFor = (c) => (inkOn(c) === "#111111" ? DARK : LIGHT);
    const iPaper = inkFor(PAPER);
    const iPB = inkFor(PB);
    const iSide = inkFor(SIDE);
    const iA = inkOnPreferWhite(A);
    const iS = inkOnPreferWhite(S);
    const sideHl = inkOn(SIDE) === "#ffffff" ? GOLD : shade(A, 10);
    const paperHl = inkOn(PAPER) === "#ffffff" ? GOLD : shade(A, 5);
    const stripe = (deg, size) => `repeating-linear-gradient(${deg}, ${SNOW} 0 ${size}px, ${A} ${size}px ${size * 2}px)`;
    const gloss = "linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.1) 46%, rgba(0, 0, 0, 0) 52%, rgba(0, 0, 0, 0.1) 100%)";
    const gridSlot = '[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]';
    const pill = `html [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]),
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a)`;

    return `
      /* =========================================================
         CHRISTMAS STYLE: candy canes, snow caps, fairy lights
         ========================================================= */

      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${shade(PAPER, 35)} !important;
        --color-call-screen-inchat-bg: ${shade(PAPER, 35)} !important;
        --card-header-in-call-bg: ${A} !important;
        --msg-date-label-color: ${iPaper} !important;
        --msg-time-label-color: ${iPaper} !important;
        --color-msg-date-label-color: ${iPaper} !important;
        --color-msg-time-label-color: ${iPaper} !important;
      }

      html {
        background-color: ${BG} !important;
      }

      html body,
      [data-component="suggestions-grid"] {
        background-color: ${BG} !important;
        background-image:
          radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1.6px),
          radial-gradient(ellipse at 50% 115%, rgba(255, 255, 255, 0.14), transparent 55%),
          radial-gradient(ellipse at 88% -5%, ${rgba(S, 26)}, transparent 50%),
          radial-gradient(ellipse at 10% 0%, ${rgba(A, 16)}, transparent 45%) !important;
        background-size: 22px 22px, auto, auto, auto !important;
      }

      [data-component="suggestions-grid"]:not(.fixed):not(.absolute) {
        position: relative !important;
      }

      [data-component="suggestions-grid"] > div:not(.fixed) {
        position: relative;
        z-index: 1;
      }

      [data-component="suggestions-grid"]::before,
      [data-component="suggestions-grid"]::after { display: none !important; }

      /* Chat box: candy-cane frame (border-box stripes behind a padding-box fill) */
      ${gridSlot},
      ${gridSlot}.bg-modal-input-border-focus-color {
        border-radius: 16px !important;
        border: 5px solid transparent !important;
        padding: 0 !important;
        background:
          linear-gradient(${PAPER}, ${PAPER}) padding-box,
          ${stripe("-45deg", 7)} border-box !important;
        box-shadow: 0 5px 0 ${shade(A, 45)}, 0 10px 22px rgba(0, 0, 0, 0.35) !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        box-shadow: 0 5px 0 ${shade(A, 45)}, 0 0 0 2px ${GOLD}, 0 0 22px ${rgba(GOLD, 45)} !important;
      }

      /* Snow cap with icicles resting on top of every chat box */
      ${gridSlot}::before {
        content: "";
        position: absolute;
        left: -8px;
        right: -8px;
        top: -13px;
        height: 24px;
        background: ${svgUrl(xmasSnowCap())} repeat-x 0 0 / 120px 24px;
        filter: drop-shadow(0 2px 1px rgba(0, 0, 0, 0.18));
        pointer-events: none;
        z-index: 6;
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 11px !important;
      }

      [data-chatbox] {
        font-family: ${body};
      }

      /* Header: glossy candy button */
      html [data-chatbox] [data-component="group-card-header"],
      html [data-chatbox] header {
        position: relative !important;
        background-color: ${A} !important;
        background-image: ${gloss} !important;
        border-bottom: 3px solid ${shade(A, 35)} !important;
        box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.35) !important;
        border-radius: 11px 11px 0 0 !important;
      }

      [data-chatbox] [data-component="group-card-header"]::before,
      [data-chatbox] header::before { background: transparent !important; }

      [data-chatbox] header::after { border-bottom: none !important; }

      html [data-chatbox] [data-component="group-card-header"] p,
      html [data-chatbox] header [data-cy-title] {
        font-family: ${head} !important;
        font-size: 19px !important;
        font-weight: 400 !important;
        letter-spacing: 0.03em !important;
        color: ${iA} !important;
        text-shadow: 0 2px 0 ${shade(A, 40)} !important;
      }

      html [data-chatbox] header button,
      html [data-chatbox] header svg { color: ${iA} !important; filter: none !important; }

      html [data-chatbox] header img {
        border-radius: 50% !important;
        box-shadow: 0 0 0 2px ${SNOW}, 0 0 0 4px ${shade(A, 35)} !important;
      }

      /* Message area */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background:
          radial-gradient(ellipse at 50% 0%, ${rgba(A, 10)}, transparent 60%),
          ${PAPER} !important;
        box-shadow: none !important;
      }

      /* Date and time separators: little green-and-red tags */
      .text-msg-date-label-color,
      .text-msg-time-label-color,
      [data-chatbox] .text-msg-date-label-color,
      [data-chatbox] .text-msg-time-label-color {
        color: ${iPaper} !important;
        font-family: ${head} !important;
        font-size: 14px !important;
        letter-spacing: 0.04em;
      }

      [data-chatbox] div.text-msg-date-label-color,
      [data-chatbox] div.text-msg-time-label-color {
        background-color: ${rgba(S, 22)} !important;
        border: 1.5px dashed ${rgba(A, 60)} !important;
        border-radius: 99px !important;
        padding: 1px 14px !important;
        width: fit-content !important;
        margin: 6px auto !important;
      }

      ${settings.ircMode ? `
        /* Explicit IRC Mode in Christmas */
        [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
        [data-msg-row] img.size-\\[30px\\],
        [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
        [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold,
        [data-msg-row] span.invisible.absolute.right-full {
          display: none !important;
        }

        [data-msg-row] {
          min-height: 24px;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
        }

        [data-msg-row][data-irc-mine="true"] [data-msg-actions].contents {
          display: inline-flex !important;
          order: 10 !important;
          margin-left: auto !important;
        }

        html [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          font-family: ${head};
          font-size: 13px;
          letter-spacing: 0.04em;
          color: ${iPB};
          opacity: 0.8;
        }

        html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          color: ${iS};
        }
      ` : `
        /* Christmas chat with avatars and right-aligned own bubbles */
        html [data-chatbox] [data-msg-row] img.size-\\[30px\\] {
          border-radius: 50% !important;
          box-shadow: 0 0 0 2px ${SNOW}, 0 0 0 3.5px ${A} !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] p {
          font-family: ${body} !important;
          font-size: 12px !important;
          color: ${paperHl} !important;
          font-weight: 700 !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] span {
          font-family: ${body} !important;
          font-size: 10px !important;
          color: ${rgba(iPaper, 60)} !important;
        }
      `}

      /* Bubbles: frosted for others, glossy candy for own (fill via background-image beats Convose hover colours) */
      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        border: 2px solid ${rgba(iPB, 14)} !important;
        border-radius: 16px !important;
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.18) !important;
        background-color: ${PB} !important;
        background-image: linear-gradient(${PB}, ${PB}) !important;
        color: ${iPB} !important;
        opacity: 1 !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        background-color: ${S} !important;
        background-image: ${gloss}, linear-gradient(${S}, ${S}) !important;
        border-color: ${shade(S, 30)} !important;
        box-shadow: 0 2px 0 ${shade(S, 45)}, inset 0 1px 0 rgba(255, 255, 255, 0.3) !important;
        color: ${iS} !important;
      }

      html [data-msg-row] [data-msg-bubble="true"][data-message-type="image"] {
        background-image: none !important;
        background-color: transparent !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] > div.block {
        font-family: ${body} !important;
        font-weight: 500 !important;
        text-shadow: none !important;
      }

      html [data-msg-row] [data-msg-bubble="true"] a { color: ${inkOn(PB) === "#111111" ? shade(A, 10) : tone(A, 35)} !important; }
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a { color: ${iS} !important; text-decoration: underline !important; }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: ${rgba(PB, 70)} !important;
        border: 1px solid ${rgba(iPB, 14)} !important;
        border-left: 4px solid ${A} !important;
        box-shadow: none !important;
        color: ${iPB} !important;
      }

      [data-msg-reactions],
      .bg-buble-reaction-bg,
      .group\\/smart > div > div {
        background: ${PB} !important;
        border: 1px solid ${rgba(A, 45)} !important;
        box-shadow: none !important;
        color: ${iPB} !important;
      }

      .bg-buble-reacted-bg,
      [data-msg-reactions].bg-buble-reacted-bg {
        background: ${A} !important;
        border-color: ${shade(A, 35)} !important;
        color: ${iA} !important;
      }

      /* Input bar: candy stripe along the top edge */
      [data-component="chat-input"] {
        background:
          ${stripe("-45deg", 5)} top / 100% 4px no-repeat,
          ${shade(PAPER, 10)} !important;
        border-top: none !important;
        padding-top: 4px !important;
        box-shadow: none !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        background: ${PB} !important;
        border: 2px solid ${rgba(A, 45)} !important;
        box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.12) !important;
        border-radius: 14px !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        color: ${iPB} !important;
        font-family: ${body} !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: ${rgba(iPB, 45)} !important;
      }

      [data-component="chat-input"] svg {
        color: ${inkOn(PB) === "#111111" ? A : tone(A, 30)} !important;
      }

      /* Sidebar: candy-cane edge on the right */
      html aside[data-component="sidebar"] {
        background-color: ${SIDE} !important;
        background-image:
          ${stripe("-45deg", 6)},
          radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1.6px),
          radial-gradient(ellipse at 50% 0%, ${rgba(A, 18)}, transparent 60%) !important;
        background-size: 5px 100%, 18px 18px, auto !important;
        background-position: right top, 0 0, 0 0 !important;
        background-repeat: no-repeat, repeat, no-repeat !important;
        border-right: none !important;
        color: ${iSide};
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a {
        background-color: ${shade(SIDE, 25)} !important;
        background-image: none !important;
        border: 1px solid ${rgba(SNOW, 12)} !important;
        border-radius: 12px !important;
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.25) !important;
        color: ${iSide} !important;
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a:hover {
        background-color: ${shade(SIDE, 12)} !important;
        border-color: ${sideHl} !important;
      }

      html aside[data-component="sidebar"] article.group\\/row.group\\/row:hover :is(span, div, p),
      html aside[data-component="sidebar"] [data-interest-chip]:hover :is(span, div) {
        color: ${sideHl} !important;
      }

      aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        font-family: ${head} !important;
        font-size: 16px !important;
        letter-spacing: 0.04em !important;
        color: ${sideHl} !important;
      }

      html aside[data-component="sidebar"] > div.absolute.bottom-2 {
        background-color: ${shade(SIDE, 30)} !important;
        background-image: ${stripe("-45deg", 5)} !important;
        background-size: 100% 4px !important;
        background-repeat: no-repeat !important;
        box-shadow: none !important;
      }

      /* Buttons: glossy candy */
      [data-component="mic-button"],
      [data-component="mic-button"].bg-\\[\\#5865f2\\],
      [data-component="mic-button"]:hover,
      html [data-chatbox] button.bg-primary {
        background-color: ${A} !important;
        background-image: ${gloss} !important;
        border: 2px solid ${SNOW} !important;
        border-radius: 12px !important;
        box-shadow: 0 3px 0 ${shade(A, 45)} !important;
        color: ${iA} !important;
      }

      ${pill} {
        background-color: ${shade(SIDE, 22)} !important;
        background-image: none !important;
        border: 1px solid ${rgba(A, 50)} !important;
        border-radius: 12px !important;
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.25) !important;
        color: ${sideHl} !important;
      }

      html aside[data-component="sidebar"] [data-component="add-interest-input"] *,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a),
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) * {
        color: ${sideHl} !important;
      }

      aside[data-component="sidebar"] [data-cy-badge] {
        background-image: ${gloss} !important;
        background-color: ${A} !important;
        color: ${iA} !important;
        border-radius: 50% !important;
        box-shadow: 0 0 0 1.5px ${SNOW} !important;
      }

      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: ${shade(PAPER, 35)} !important;
        border: 2px solid ${rgba(A, 50)} !important;
        border-radius: 12px !important;
      }

      .audio-seek { --audio-fill: ${A} !important; --audio-rest: ${rgba(iPB, 25)} !important; }
      html [data-msg-row][data-irc-mine="true"] .audio-seek { --audio-fill: ${iS} !important; --audio-rest: ${rgba(iS, 30)} !important; }

      /* Scrollbars */
      html, [data-chatbox], aside[data-component="sidebar"] {
        scrollbar-width: thin;
        scrollbar-color: ${A} ${shade(PAPER, 25)};
      }

      /* =========================================================
         Suggestion cards: candy frame, snow cap, glossy Wave chip
         ========================================================= */
      html [data-suggestion-card] {
        background:
          radial-gradient(ellipse at 50% 0%, ${rgba(A, 12)}, transparent 65%) padding-box,
          linear-gradient(${PAPER}, ${PAPER}) padding-box,
          ${stripe("-45deg", 6)} border-box !important;
        border: 4px solid transparent !important;
        border-radius: 18px !important;
        box-shadow: 0 4px 0 ${shade(A, 45)}, 0 8px 18px rgba(0, 0, 0, 0.28) !important;
        transition: transform 0.15s ease-out, box-shadow 0.15s ease-out !important;
      }

      html [data-suggestion-card]:hover {
        border-color: transparent !important;
        box-shadow: 0 6px 0 ${shade(A, 45)}, 0 0 0 2px ${GOLD}, 0 0 22px ${rgba(GOLD, 40)} !important;
        transform: translateY(-2px);
      }

      [data-component="suggestions-grid"] div:has(> [data-suggestion-card])::before {
        content: "";
        position: absolute;
        left: -6px;
        right: -6px;
        top: -11px;
        height: 22px;
        background: ${svgUrl(xmasSnowCap())} repeat-x 0 0 / 110px 22px;
        filter: drop-shadow(0 2px 1px rgba(0, 0, 0, 0.18));
        pointer-events: none;
        z-index: 3;
      }

      html [data-suggestion-card] [data-part="card-name"] {
        font-family: ${head} !important;
        font-weight: 400 !important;
        letter-spacing: 0.02em !important;
        color: ${iPaper} !important;
      }

      html [data-suggestion-card] [data-part="chip"] {
        background-color: ${A} !important;
        background-image: ${gloss} !important;
        border: 1.5px solid ${shade(A, 35)} !important;
        box-shadow: 0 2px 0 ${shade(A, 45)} !important;
        color: ${iA} !important;
      }

      html [data-suggestion-card] [data-part="chip"] :is(svg, span, div) { color: ${iA} !important; }

      html [data-suggestion-card] .rounded-\\[11px\\] {
        background-color: ${rgba(PB, 60)} !important;
        border: 1px solid ${rgba(iPaper, 10)} !important;
        border-radius: 12px !important;
      }

      html [data-suggestion-card] .text-text-color { color: ${iPaper} !important; }

      /* Group cards: last message strip */
      html [data-suggestion-card] div.mt-2.h-10 {
        background-color: ${rgba(PB, 55)} !important;
        border: 1px dashed ${rgba(A, 50)} !important;
        border-radius: 12px !important;
        padding: 0 6px !important;
      }

      /* Loading placeholders */
      [data-component="suggestions-grid"] .skeleton-shimmer {
        background-color: ${PB} !important;
        border-radius: 18px !important;
      }

      /* =========================================================
         Profile modal: candy frame, snow cap, glossy controls, winter banner
         ========================================================= */
      html [data-component="my-account"] {
        background:
          radial-gradient(ellipse at 50% 0%, ${rgba(A, 12)}, transparent 55%) padding-box,
          linear-gradient(${PAPER}, ${PAPER}) padding-box,
          ${stripe("-45deg", 8)} border-box !important;
        border: 6px solid transparent !important;
        border-radius: 28px !important;
        box-shadow: 0 6px 0 ${shade(A, 45)}, 0 18px 44px rgba(0, 0, 0, 0.45) !important;
      }

      html [data-component="my-account"]::before {
        content: "";
        position: absolute;
        left: 14px;
        right: 14px;
        top: -17px;
        height: 28px;
        background: ${svgUrl(xmasSnowCap())} repeat-x 0 0 / 140px 28px;
        filter: drop-shadow(0 2px 1px rgba(0, 0, 0, 0.2));
        pointer-events: none;
        z-index: 3;
      }

      html [data-component="my-account"] :is(div.mb-\\[13px\\].font-extrabold, .mb-4.font-bold.text-text-color) {
        font-family: ${head} !important;
        font-size: 17px !important;
        line-height: 1.1 !important;
        font-weight: 400 !important;
        letter-spacing: 0.03em !important;
        color: ${paperHl} !important;
      }

      html [data-component="my-account"] :is(.bg-input-on-surface-bg:not(.absolute), [data-component="my-interests"], [data-component="social-links-input"]) {
        background-color: ${PB} !important;
        background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.12), transparent 16px) !important;
        border: 2.5px solid ${rgba(A, 65)} !important;
        border-radius: 16px !important;
        transition: border-color 0.15s, box-shadow 0.15s;
      }

      html [data-component="my-account"] :is(.bg-input-on-surface-bg:not(.absolute), [data-component="my-interests"], [data-component="social-links-input"]):focus-within {
        border-color: ${GOLD} !important;
        box-shadow: 0 0 0 3px ${rgba(GOLD, 25)} !important;
      }

      html [data-component="my-account"] a.bg-input-on-surface-bg:hover {
        border-color: ${GOLD} !important;
        transform: translateY(-1px);
      }

      html [data-component="my-account"] .bg-input-on-surface-bg.absolute { background: transparent !important; }

      html [data-component="my-account"] :is(input, textarea, h3, h4) { color: ${iPB} !important; }

      html [data-component="my-account"] [data-component="add-interest-input"],
      html [data-component="my-account"] .bg-primary {
        background-color: ${A} !important;
        background-image: ${gloss} !important;
        border: 2px solid ${SNOW} !important;
        box-shadow: 0 3px 0 ${shade(A, 45)} !important;
        color: ${iA} !important;
      }

      html [data-component="my-account"] [data-component="add-interest-input"] *,
      html [data-component="my-account"] .bg-primary * { color: ${iA} !important; }

      /* "All" filter chip: glossy green */
      html [data-component="my-interests"] .bg-\\[\\#171717\\] {
        background-color: ${S} !important;
        background-image: ${gloss} !important;
        border: 2px solid ${SNOW} !important;
        box-shadow: 0 3px 0 ${shade(S, 45)} !important;
      }

      html [data-component="my-interests"] .bg-\\[\\#171717\\] * { color: ${iS} !important; }

      html [data-component="my-account"] [data-interest-chip] {
        background-color: ${shade(PB, 14)} !important;
        background-image: none !important;
        border: 1.5px solid ${rgba(A, 35)} !important;
        border-radius: 12px !important;
      }

      html [data-component="my-account"] [data-interest-chip]:hover { border-color: ${GOLD} !important; }

      html [data-component="my-account"] [data-interest-chip] :is(span, p, div, button) { color: ${iPB} !important; }

      html [data-component="my-account"] .bg-social-link-item-bg {
        background-color: ${shade(PB, 14)} !important;
        border-color: ${rgba(A, 35)} !important;
      }

      /* Empty banners (no uploaded picture): winter night with a sign from the pack */
      html [data-component="my-banner"]:not([style*="url("]):not(:has(img)),
      html [data-component="profile-banner"]:not([style*="url("]):not(:has(img)),
      html [data-component="group-banner"]:not([style*="url("]):not(:has(img)) {
        background:
          url("${xmasImg("sign-north-pole")}") right 7% bottom 10px / auto 78% no-repeat,
          ${svgUrl(xmasHills())} left bottom / 100% 34% no-repeat,
          radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1.6px) 0 0 / 18px 18px,
          radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1.4px) 9px 9px / 18px 18px,
          linear-gradient(180deg, ${shade(BG, 25)} 0%, ${shade(S, 35)} 100%) !important;
      }

      html [data-component="profile-banner"]:not([style*="url("]):not(:has(img)),
      html [data-component="group-banner"]:not([style*="url("]):not(:has(img)) {
        background-image:
          url("${xmasImg("sign-happy-holidays")}"),
          ${svgUrl(xmasHills())},
          radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1.6px),
          radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1.4px),
          linear-gradient(180deg, ${shade(BG, 25)} 0%, ${shade(S, 35)} 100%) !important;
      }

      ${fx ? `
        /* Santa hats on card avatars and on the profile picture */
        html [data-suggestion-card] > div:first-child { overflow: visible !important; }

        html [data-suggestion-card] > div:first-child > div:first-child::after,
        html div:has(> [data-component="my-avatar"])::after {
          content: "";
          position: absolute;
          background: ${svgUrl(xmasHat())} no-repeat center / contain;
          transform: rotate(-22deg);
          pointer-events: none;
          z-index: 11;
        }

        html [data-suggestion-card] > div:first-child > div:first-child::after {
          left: -14px;
          top: -18px;
          width: 46px;
          height: 37px;
        }

        html div:has(> [data-component="my-avatar"])::after {
          left: -18px;
          top: -30px;
          width: 104px;
          height: 82px;
          z-index: 20;
        }
      ` : ""}

      /* Overlay: snowfall canvas always, decorations only with Style FX */
      #${XMAS_FX_ID} {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 10000;
        overflow: hidden;
      }

      #${XMAS_FX_ID} canvas.xm-snow {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }

      ${fx ? `
        #${XMAS_FX_ID} .xm-lights {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 34px;
          background: ${svgUrl(xmasLights(0))} repeat-x 0 0 / 140px 34px;
        }

        #${XMAS_FX_ID} .xm-glow-a { background-image: ${svgUrl(xmasLights(1))}; animation: xm-twinkle 2.4s ease-in-out infinite; }
        #${XMAS_FX_ID} .xm-glow-b { background-image: ${svgUrl(xmasLights(2))}; animation: xm-twinkle 2.4s ease-in-out infinite 1.2s; }

        #${XMAS_FX_ID} img { position: absolute; display: block; user-select: none; }

        #${XMAS_FX_ID} .xm-left { position: absolute; left: 258px; bottom: 0; width: 120px; height: 100px; }
        #${XMAS_FX_ID} .xm-post { left: 0; bottom: 0; height: 96px; }
        #${XMAS_FX_ID} .xm-santa {
          left: 52px;
          bottom: 2px;
          height: 72px;
          transform-origin: 50% 100%;
          animation: xm-bob 3.2s ease-in-out infinite;
        }

        #${XMAS_FX_ID} .xm-pile { position: absolute; right: -6px; bottom: -6px; width: 170px; height: 70px; }
        #${XMAS_FX_ID} .xm-mound { left: 0; bottom: 0; width: 170px; }
        #${XMAS_FX_ID} .xm-g1 { left: 22px; bottom: 18px; height: 42px; }
        #${XMAS_FX_ID} .xm-g2 { left: 60px; bottom: 14px; height: 34px; }
        #${XMAS_FX_ID} .xm-g3 { left: 96px; bottom: 16px; height: 38px; }
        #${XMAS_FX_ID} .xm-g4 { left: 74px; bottom: 44px; height: 24px; transform: rotate(-8deg); }

        @keyframes xm-twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }

        @keyframes xm-bob {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-3deg) translateY(-2px); }
        }

        @media (prefers-reduced-motion: reduce) {
          #${XMAS_FX_ID} .xm-glow, #${XMAS_FX_ID} .xm-santa { animation: none; }
        }
      ` : ""}
    `;
  }

function buildBrutalCss(rawSettings, fontStack) {
    // Text colours follow the surface they sit on, so bright colours always get dark text.
    const settings = { ...rawSettings, textColor: inkOn(rawSettings.bubbleColor) };
    const iA = inkOn(settings.accentColor);
    const iS = inkOn(settings.secondaryColor || "#ff90e8");
    const iP = inkOn(settings.bubbleColor);
    const iSide = inkOn(settings.sidebarColor);
    const iCard = inkOn(settings.cardColor);
    const SIDE = settings.sidebarColor;
    const CARD = settings.cardColor;
    const A = settings.accentColor;
    const S = settings.secondaryColor || "#ff90e8";
    const PB = settings.bubbleColor;
    const K = "#111111";
    const head = '"Bebas Neue", "Impact", "Arial Narrow", sans-serif';
    const mono = '"Space Mono", "Courier New", monospace';
    const body = settings.fontFamily === "default" ? '"Space Grotesk", "Segoe UI", Arial, sans-serif' : fontStack;
    const gridSlot = '[data-component="suggestions-grid"] > div:not(.fixed) > div.relative.block.size-full > div[data-chat-id]';
    const pill = `html [data-chatbox] button.border[class*="rounded"]:not([data-component="mic-button"]),
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a)`;

    return `
      /* =========================================================
         NEO-BRUTALIST STYLE: flat colour, 2px black outlines, 3px hard shadows
         ========================================================= */

      :root,
      :host,
      html,
      html[data-theme="dark"],
      html[data-theme="light"] {
        --call-screen-inchat-bg: ${K} !important;
        --color-call-screen-inchat-bg: ${K} !important;
        --card-header-in-call-bg: ${A} !important;
        --msg-date-label-color: ${K} !important;
        --msg-time-label-color: ${K} !important;
        --color-msg-date-label-color: ${K} !important;
        --color-msg-time-label-color: ${K} !important;
        --msg-reply-text-color: ${K} !important;
        --color-msg-reply-text-color: ${K} !important;
      }

      html {
        background-color: ${settings.bgColor} !important;
      }

      html body,
      [data-component="suggestions-grid"] {
        background-color: ${settings.bgColor} !important;
        background-image: radial-gradient(rgba(0, 0, 0, 0.16) 1px, transparent 1.3px) !important;
        background-size: 18px 18px !important;
      }

      [data-component="suggestions-grid"]:not(.fixed):not(.absolute) {
        position: relative !important;
      }

      [data-component="suggestions-grid"] > div:not(.fixed) {
        position: relative;
        z-index: 1;
      }

      [data-component="suggestions-grid"]::before,
      [data-component="suggestions-grid"]::after { display: none !important; }

      /* Chat container: flat card with crisp 2px border and clean offset shadow */
      ${gridSlot} {
        border-radius: 6px !important;
        background: ${CARD} !important;
        border: 2px solid ${K} !important;
        box-shadow: 4px 4px 0 ${K} !important;
      }

      ${gridSlot}.bg-modal-input-border-focus-color {
        background: ${CARD} !important;
        border: 2px solid ${K} !important;
        box-shadow: 4px 4px 0 ${K}, 0 0 0 2px ${A} !important;
      }

      [data-chatbox],
      [data-chatbox] > div,
      [data-chatbox] > div > div {
        border-radius: 6px !important;
      }

      [data-chatbox] {
        font-family: ${body};
      }

      /* Header: flat solid accent with Bebas Neue typography */
      html [data-chatbox] [data-component="group-card-header"],
      html [data-chatbox] header {
        position: relative !important;
        background: ${A} !important;
        border-bottom: 2px solid ${K} !important;
        box-shadow: none !important;
        border-radius: 4px 4px 0 0 !important;
      }

      [data-chatbox] [data-component="group-card-header"]::before,
      [data-chatbox] header::before { background: none !important; }

      [data-chatbox] header::after { display: none !important; }

      html [data-chatbox] [data-component="group-card-header"] p,
      html [data-chatbox] header [data-cy-title] {
        font-family: ${head} !important;
        font-size: 20px !important;
        line-height: 1.1 !important;
        letter-spacing: 0.03em !important;
        text-transform: uppercase !important;
        color: ${iA} !important;
        text-shadow: none !important;
      }

      html [data-chatbox] header button,
      html [data-chatbox] header svg {
        color: ${iA} !important;
        filter: none !important;
      }

      html [data-chatbox] header img {
        border-radius: 50% !important;
        box-shadow: 0 0 0 2px ${K} !important;
      }

      /* Message screen: clean card background */
      [data-chatbox] .bg-chat-message-list-bg,
      [data-chatbox] .bg-group-card-chat-screen-bg {
        background:
          radial-gradient(rgba(0, 0, 0, 0.09) 1px, transparent 1.3px) 0 0 / 16px 16px,
          ${CARD} !important;
        box-shadow: none !important;
      }

      /* Date and time separators: high-contrast flat badge */
      .text-msg-date-label-color,
      .text-msg-time-label-color,
      [data-chatbox] .text-msg-date-label-color,
      [data-chatbox] .text-msg-time-label-color {
        color: ${K} !important;
        font-family: ${mono} !important;
        font-size: 11px !important;
        font-weight: 700 !important;
        text-shadow: none !important;
      }

      [data-chatbox] div.text-msg-date-label-color,
      [data-chatbox] div.text-msg-time-label-color {
        background-color: #ffffff !important;
        border: 2px solid ${K} !important;
        border-radius: 99px !important;
        box-shadow: 2px 2px 0 ${K} !important;
        padding: 2px 14px !important;
        width: fit-content !important;
        margin: 6px auto !important;
      }

      ${settings.ircMode ? `
        /* Explicit IRC Mode in Neo-Brutalist */
        [data-msg-row] > div.mt-\\[4px\\].h-\\[16px\\],
        [data-msg-row] img.size-\\[30px\\],
        [data-msg-row] > div > div.flex.items-baseline.gap-\\[6px\\],
        [data-msg-row] > div > p.block.w-fit.text-left.text-\\[11px\\].font-bold,
        [data-msg-row] span.invisible.absolute.right-full {
          display: none !important;
        }

        [data-msg-row] {
          min-height: 24px;
          padding-top: 2px !important;
          padding-bottom: 2px !important;
        }

        [data-msg-row][data-irc-mine="true"] [data-msg-actions].contents {
          display: inline-flex !important;
          order: 10 !important;
          margin-left: auto !important;
        }

        html [data-msg-row]:not([data-irc-mine="true"]) [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before { color: ${iP}; }
        html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before { color: ${iS}; }

        html [data-msg-row] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"]):not([data-message-type="intro"])::before,
        html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"][data-cy-first="true"]:not([data-message-type="image"])::before {
          display: block;
          content: attr(data-cy-nick) "   " attr(data-cy-time);
          font-family: ${mono};
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          text-shadow: none;
          opacity: 0.8;
        }
      ` : `
        /* Neo-brutalist chat with avatars & right-aligned own bubbles */
        html [data-chatbox] [data-msg-row] img.size-\\[30px\\] {
          border: 2px solid ${K} !important;
          box-shadow: 2px 2px 0 ${K} !important;
          border-radius: 4px !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] p {
          font-family: ${body} !important;
          font-size: 11px !important;
          color: ${K} !important;
          font-weight: 700 !important;
          letter-spacing: 0.02em !important;
        }

        html [data-chatbox] [data-msg-row] div.flex.items-baseline.gap-\\[6px\\] span {
          font-family: ${mono} !important;
          font-size: 9px !important;
          color: #555555 !important;
          font-weight: 600 !important;
        }
      `}

      /* Suppress redundant large link preview cards */
      [data-msg-bubble="true"] > div.flex.max-w-full.flex-col.overflow-hidden,
      [data-msg-bubble="true"] > div.flex.flex-col.items-start.justify-center,
      [data-msg-bubble="true"] div:has(> a[target="_blank"] > img) {
        display: none !important;
      }

      /* Message bubbles: 2px black outline, 3px solid black offset shadow */
      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
        background-image: none !important;
        background-color: ${PB} !important;
        color: ${iP} !important;
      }

      html [data-msg-row] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]),
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="image"]):not([data-message-type="intro"]) {
        background-image: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"]:not([data-message-type="intro"]) {
        background-color: ${S} !important;
        border-color: ${K} !important;
        box-shadow: 3px 3px 0 ${K} !important;
        color: ${iS} !important;
      }

      /* Bubble text readability */
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] > div.block span,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript],
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] [data-msg-transcript] *,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color,
      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] .text-msg-reply-text-color * {
        color: ${iS} !important;
        text-shadow: none !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] { --msg-reply-text-color: ${iS} !important; }
      html [data-msg-row]:not([data-irc-mine="true"]) [data-msg-bubble="true"],
      html [data-msg-row]:not([data-irc-mine="true"]) [data-msg-bubble="true"] :is(div.block, div.block span, span, p, [data-msg-transcript], .text-msg-reply-text-color, .text-msg-reply-text-color *, [data-msg-transcript] *) {
        --msg-reply-text-color: ${iP};
        color: ${iP} !important;
      }

      html [data-msg-row][data-irc-mine="true"] [data-msg-bubble="true"] a { color: ${iS} !important; }
      html [data-msg-row] [data-msg-bubble="true"] a { color: ${iP} !important; text-decoration: underline !important; font-weight: 700 !important; }

      [data-component="chat-message-reply"] > div.bg-msg-bubble-reply-bg {
        background: #ffffff !important;
        border: 2px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      [data-msg-reactions],
      .bg-buble-reaction-bg {
        background: #ffffff !important;
        border: 2px solid ${K} !important;
        box-shadow: 2px 2px 0 ${K} !important;
        border-radius: 4px !important;
        color: ${K} !important;
      }

      .bg-buble-reacted-bg,
      [data-msg-reactions].bg-buble-reacted-bg {
        background: ${S} !important;
        color: ${iS} !important;
        border: 2px solid ${K} !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      /* FLAT NEO-BRUTALIST INPUT BAR: NO 3D BEVEL, NO CREAM RETRO BACKGROUND */
      [data-component="chat-input"] {
        background: ${CARD} !important;
        border-top: 2px solid ${K} !important;
        box-shadow: none !important;
        border-radius: 0 0 4px 4px !important;
      }

      [data-component="chat-input"] .bg-input-text-msg-form {
        background: #ffffff !important;
        background-image: none !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      [data-component="chat-input"] textarea,
      [data-component="chat-input"] input,
      [data-component="chat-input"] [contenteditable] {
        color: ${K} !important;
        font-family: ${body} !important;
        font-weight: 500 !important;
        caret-color: ${K} !important;
      }

      [data-component="chat-input"] ::placeholder {
        color: #777777 !important;
        font-family: ${body} !important;
      }

      [data-component="chat-input"] svg {
        color: ${K} !important;
        stroke: ${K} !important;
      }

      /* Mic button and auxiliary controls inside the input form: no colliding offset shadows */
      [data-component="chat-input"] [data-component="mic-button"],
      [data-component="chat-input"] [data-component="mic-button"].bg-\\[\\#5865f2\\] {
        background: ${A} !important;
        background-image: none !important;
        border: 1.5px solid ${K} !important;
        border-radius: 4px !important;
        box-shadow: none !important;
        color: ${iA} !important;
        transition: transform 0.08s ease, background-color 0.08s ease !important;
      }

      [data-component="chat-input"] [data-component="mic-button"]:hover {
        background: ${S} !important;
        border-color: ${K} !important;
        box-shadow: none !important;
        transform: none !important;
        color: ${iS} !important;
      }

      [data-component="chat-input"] [data-component="mic-button"]:active {
        box-shadow: none !important;
        transform: scale(0.96) !important;
      }

      [data-component="chat-input"] button:not([data-component="mic-button"]) {
        border: none !important;
        box-shadow: none !important;
        background: transparent !important;
      }

      /* Standalone buttons outside input (e.g. quick call, header buttons) */
      html [data-chatbox] button.bg-primary:not([data-component="chat-input"] button) {
        background: ${A} !important;
        background-image: none !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 2px 2px 0 ${K} !important;
        color: ${iA} !important;
        transition: transform 0.08s ease, box-shadow 0.08s ease !important;
      }

      html [data-chatbox] button.bg-primary:not([data-component="chat-input"] button):hover {
        background: ${S} !important;
        box-shadow: 3px 3px 0 ${K} !important;
        transform: translate(-1px, -1px) !important;
        color: ${iS} !important;
      }

      html [data-chatbox] button.border[class*="rounded"]:not([data-component="chat-input"] *),
      aside[data-component="sidebar"] [data-component="add-interest-input"],
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a) {
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
        background: ${A} !important;
        background-image: none !important;
        color: ${iA} !important;
        text-transform: uppercase;
        font-weight: 700;
        letter-spacing: 0.02em;
        transition: transform 0.08s ease, box-shadow 0.08s ease !important;
      }

      html [data-chatbox] button.border[class*="rounded"]:not([data-component="chat-input"] *):hover,
      aside[data-component="sidebar"] [data-component="add-interest-input"]:hover,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a):hover {
        background: ${S} !important;
        box-shadow: 4px 4px 0 ${K} !important;
        color: ${iS} !important;
        transform: translate(-1px, -1px);
      }

      html [data-chatbox] button.border[class*="rounded"]:not([data-component="chat-input"] *):active,
      aside[data-component="sidebar"] [data-component="add-interest-input"]:active,
      html aside[data-component="sidebar"] > div.absolute.bottom-2 :is(button, a):active {
        box-shadow: 1px 1px 0 ${K} !important;
        transform: translate(2px, 2px);
      }

      /* Sidebar: flat panel, white blocks, black text */
      html aside[data-component="sidebar"] {
        background-color: ${SIDE} !important;
        background-image: radial-gradient(rgba(0, 0, 0, 0.16) 1px, transparent 1.3px) !important;
        background-size: 18px 18px !important;
        border-right: 2px solid ${K} !important;
        color: ${K};
        text-shadow: none;
      }

      aside[data-component="sidebar"] article.group\\/row,
      aside[data-component="sidebar"] [data-interest-chip],
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a {
        background-color: #ffffff !important;
        background-image: none !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 3px 3px 0 ${K} !important;
        color: ${K} !important;
      }

      aside[data-component="sidebar"] article.group\\/row:hover,
      aside[data-component="sidebar"] [data-interest-chip]:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > button:hover,
      aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > a:hover {
        background-color: ${S} !important;
        box-shadow: 4px 4px 0 ${K} !important;
        transform: translate(-1px, -1px);
      }

      html body aside[data-component="sidebar"] article.group\\/row.group\\/row :is(span, div, p),
      html body aside[data-component="sidebar"] [data-interest-chip] :is(span, div),
      html body aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > :is(button, a),
      html body aside[data-component="sidebar"] > div.mb-\\[7px\\].mb-\\[7px\\] > :is(button, a) * {
        color: ${K} !important;
        text-shadow: none !important;
      }

      html body aside[data-component="sidebar"] > div.-mb-0\\.5.mt-1\\.5 > p,
      html body aside[data-component="sidebar"] section > div.-mb-0\\.5 > span {
        font-family: ${head} !important;
        font-size: 17px !important;
        letter-spacing: 0.04em !important;
        color: ${K} !important;
      }

      html aside[data-component="sidebar"] > div.absolute.bottom-2 {
        background-color: #ffffff !important;
        border-top: 2px solid ${K} !important;
        box-shadow: none !important;
      }

      html body aside[data-component="sidebar"] > div.absolute.bottom-2 :is(span, p, div) {
        color: ${K} !important;
        text-shadow: none !important;
      }

      aside[data-component="sidebar"] [data-cy-badge] {
        color: ${K} !important;
        background-color: ${S} !important;
        border: 2px solid ${K} !important;
        border-radius: 50% !important;
        box-shadow: 2px 2px 0 ${K} !important;
      }

      /* Call section */
      .bg-call-screen-inchat-bg,
      .dark\\:bg-call-screen-inchat-bg {
        background: ${K} !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 4px 4px 0 ${K} !important;
      }

      .audio-seek { --audio-fill: ${K} !important; --audio-rest: rgba(0, 0, 0, 0.25) !important; }
      html [data-msg-row][data-irc-mine="true"] .audio-seek { --audio-fill: ${K} !important; --audio-rest: rgba(0, 0, 0, 0.25) !important; }

      /* Interest chips in profile & sidebar: flat white boxes with black borders */
      [data-interest-chip],
      [data-interest-chip].dark\\:bg-black,
      [data-interest-chip].dark\\:hover\\:bg-black,
      html [data-interest-chip],
      html [data-interest-chip].dark\\:bg-black {
        background-color: #ffffff !important;
        background-image: none !important;
        border: 2px solid ${K} !important;
        border-radius: 6px !important;
        box-shadow: 2px 2px 0 ${K} !important;
        color: ${K} !important;
      }

      [data-interest-chip]:hover,
      [data-interest-chip]:active,
      [data-interest-chip]:focus,
      [data-interest-chip].bg-interest-selected,
      [data-interest-chip][class*="interest-selected"],
      html [data-interest-chip]:hover,
      html [data-interest-chip]:active,
      html [data-interest-chip].bg-interest-selected {
        background-color: ${S} !important;
        background-image: none !important;
        border: 2px solid ${K} !important;
        box-shadow: 3px 3px 0 ${K} !important;
        color: ${iS} !important;
      }

      [data-interest-chip] :is(span, p, div, button),
      [data-interest-chip] .dark\\:text-black,
      [data-interest-chip] .dark\\:text-\\[\\#171717\\],
      [data-interest-chip] .text-text-color {
        color: ${K} !important;
        text-shadow: none !important;
      }

      [data-interest-chip]:hover :is(span, p, div, button),
      [data-interest-chip]:active :is(span, p, div, button),
      [data-interest-chip].bg-interest-selected :is(span, p, div, button) {
        color: ${iS} !important;
        text-shadow: none !important;
      }

      /* Scrollbars */
      html, [data-chatbox], aside[data-component="sidebar"] {
        scrollbar-width: thin;
        scrollbar-color: ${K} rgba(0, 0, 0, 0.15);
      }
    `;
  }

function skeuoDefsMarkup() {
    return "";
  }

  function syncSkeuoOverlay() {
    const on = activeMode(currentSettings) === "skeuo";
    const defs = document.getElementById(SKEUO_DEFS_ID);
    const fxEl = document.getElementById(SKEUO_FX_ID);

    if (!on) {
      if (defs) defs.remove();
      if (fxEl) fxEl.remove();
      return;
    }
    if (!document.documentElement || !document.body) return;

    const sig = String(currentSettings.bgColor);
    let svg = defs;
    if (!svg) {
      const holder = document.createElement("div");
      holder.innerHTML = '<svg id="' + SKEUO_DEFS_ID + '" width="0" height="0" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"></svg>';
      svg = holder.firstChild;
      document.documentElement.appendChild(svg);
    }
    if (svg.getAttribute("data-sig") !== sig) {
      svg.innerHTML = skeuoDefsMarkup(currentSettings);
      svg.setAttribute("data-sig", sig);
    }

    if (window.top === window && !fxEl) {
      const fx = document.createElement("div");
      fx.id = SKEUO_FX_ID;
      fx.setAttribute("aria-hidden", "true");
      fx.innerHTML = '<div class="sk-noise"></div><div class="sk-vig"></div><div class="sk-tab">Convose</div>';
      document.documentElement.appendChild(fx);
    }
  }

  // Halloween decorations: one fixed overlay on <html>, top frame only, removed when the style is off.
  function syncSpookyOverlay() {
    const on = activeMode(currentSettings) === "spooky" && window.top === window;
    const existing = document.getElementById(SPOOKY_FX_ID);
    if (!on) {
      if (existing) existing.remove();
      return;
    }
    const blood = currentSettings.spookyBlood ? "1" : "0";
    if (existing && existing.getAttribute("data-blood") === blood) return;
    if (existing) existing.remove();
    if (!document.documentElement || !document.body) return;
    const fx = document.createElement("div");
    fx.id = SPOOKY_FX_ID;
    fx.setAttribute("data-blood", blood);
    fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = spookyFxMarkup(blood === "1");
    document.documentElement.appendChild(fx);
  }

  // Christmas overlay: snowfall canvas (settings.xmasSnow) plus decorations (Style FX).
  // Rebuilt only when one of those switches or the snow colour changes.
  function syncXmasOverlay() {
    const on = activeMode(currentSettings) === "xmas" && window.top === window;
    const existing = document.getElementById(XMAS_FX_ID);
    const snow = currentSettings.xmasSnow !== false;
    const deco = currentSettings.cyberFx !== false;
    if (!on || (!snow && !deco)) {
      if (existing) existing.remove();
      return;
    }
    // White snow disappears on bright backgrounds, so use frosty blue there
    const snowColor = inkOn(currentSettings.bgColor) === "#111111" ? "#9cc3e0" : "#ffffff";
    const sig = (snow ? "s" : "") + (deco ? "d" : "") + snowColor;
    if (existing && existing.getAttribute("data-sig") === sig) return;
    if (existing) existing.remove();
    if (!document.documentElement || !document.body) return;
    const fx = document.createElement("div");
    fx.id = XMAS_FX_ID;
    fx.setAttribute("data-sig", sig);
    fx.setAttribute("aria-hidden", "true");
    if (deco) fx.innerHTML = xmasFxMarkup();
    let canvas = null;
    if (snow) {
      canvas = document.createElement("canvas");
      canvas.className = "xm-snow";
      fx.appendChild(canvas);
    }
    document.documentElement.appendChild(fx);
    if (canvas) startSnow(canvas, snowColor);
  }
  const IRC_NICK_PALETTE = [
    "#5294e2",
    "#2ecc71",
    "#e67e22",
    "#bb86fc",
    "#1abc9c",
    "#ff79c6",
    "#8be9fd",
    "#ffb86c"
  ];

  function hashNickColor(nick) {
    let h = 0;
    for (let i = 0; i < nick.length; i++) {
      h = (h * 31 + nick.charCodeAt(i)) >>> 0;
    }
    return IRC_NICK_PALETTE[h % IRC_NICK_PALETTE.length];
  }

  function syncIrcMetadata() {
    const mode = activeMode(currentSettings);
    if (!mode) return;
    // Cyber and skeuo styles both use the per-bubble tag attributes
    const cyber = mode === "cyber" || mode === "skeuo" || mode === "arcade" || mode === "brutal" || mode === "spooky" || mode === "xmas";

    const myInput = document.querySelector('[data-component="my-username"]');
    const myName = (myInput && myInput.value && myInput.value.trim()) ? myInput.value.trim() : "you";

    const chatboxes = document.querySelectorAll("[data-chatbox]");
    const roots = chatboxes.length > 0 ? chatboxes : [document];

    roots.forEach((container) => {
      const headerTitleEl = container.querySelector?.('[data-component="group-card-header"] p, header p, header span');
      const fallbackPartner = headerTitleEl?.textContent?.trim() || "user";

      let lastPartnerNick = "";
      let lastPartnerColor = "";
      let lastTime = "";
      let prevSpeakerKey = "";

      const rows = container.querySelectorAll?.("[data-msg-row]") || [];
      rows.forEach((row) => {
        const bubble = row.querySelector('[data-msg-bubble="true"]');
        if (!bubble || !bubble.parentElement) return;

        const isMine =
          bubble.classList.contains("bg-msg-bubble-mine") ||
          row.classList.contains("justify-end") ||
          bubble.classList.contains("self-end") ||
          !!row.querySelector(".bg-msg-bubble-mine");

        if (isMine) {
          row.setAttribute("data-irc-mine", "true");
        } else {
          row.removeAttribute("data-irc-mine");
        }

        // Extract timestamp
        let timeStr = "";
        const hiddenTime = bubble.querySelector(":scope > span.hidden");
        if (hiddenTime && hiddenTime.textContent) {
          timeStr = hiddenTime.textContent.trim();
        }
        if (!timeStr) {
          const tooltipTime = bubble.getAttribute("data-tooltip-content");
          if (tooltipTime) timeStr = tooltipTime.trim();
        }
        if (!timeStr) {
          const anyTimeSpan = row.querySelector('span.text-\\[10px\\]');
          if (anyTimeSpan && anyTimeSpan.textContent) {
            timeStr = anyTimeSpan.textContent.trim();
          }
        }
        if (timeStr) {
          lastTime = timeStr;
        } else {
          timeStr = lastTime;
        }

        // Extract sender nickname & color
        let nick = "";
        let nickColor = "";
        if (isMine) {
          nick = myName;
          nickColor = "#f1c40f";
        } else {
          const senderP = row.querySelector("p.cursor-pointer.font-bold");
          const replySenderSpan = row.querySelector('[data-component="chat-message-reply"] span.cursor-pointer.font-bold');
          const senderEl = senderP || replySenderSpan;
          if (senderEl && senderEl.textContent && senderEl.textContent.trim()) {
            lastPartnerNick = senderEl.textContent.trim();
            lastPartnerColor = senderEl.style.color || hashNickColor(lastPartnerNick);
          }
          nick = lastPartnerNick || fallbackPartner;
          nickColor = lastPartnerColor || hashNickColor(nick);
        }

        const formattedNick = `${nick}:`;
        if (bubble.parentElement.getAttribute("data-irc-time") !== timeStr) {
          bubble.parentElement.setAttribute("data-irc-time", timeStr);
        }
        if (bubble.getAttribute("data-irc-nick") !== formattedNick) {
          bubble.setAttribute("data-irc-nick", formattedNick);
        }
        if (bubble.style.getPropertyValue("--irc-nick-color") !== nickColor) {
          bubble.style.setProperty("--irc-nick-color", nickColor);
        }

        if (cyber) {
          // Cyber style: "NICK // HH:MM" tag shown only on the first bubble of each speaker block
          const speakerKey = isMine ? "\u0000me" : nick;
          const isFirst = speakerKey !== prevSpeakerKey;
          prevSpeakerKey = speakerKey;
          const meta = timeStr ? `${nick} // ${timeStr}` : nick;
          if (bubble.getAttribute("data-cy-meta") !== meta) {
            bubble.setAttribute("data-cy-meta", meta);
          }
          if (bubble.getAttribute("data-cy-nick") !== nick) bubble.setAttribute("data-cy-nick", nick);
          if (bubble.getAttribute("data-cy-time") !== timeStr) bubble.setAttribute("data-cy-time", timeStr);
          if (isFirst) {
            if (bubble.getAttribute("data-cy-first") !== "true") bubble.setAttribute("data-cy-first", "true");
          } else if (bubble.hasAttribute("data-cy-first")) {
            bubble.removeAttribute("data-cy-first");
          }
        }
      });
    });
  }

  // Cyber style helpers that need to find elements by content (no stable class names for them):
  //  - data-cy-title on the chat name inside each chat header (works for group and 1-on-1 headers)
  //  - data-cy-badge on unread-count bubbles in the sidebar chat list
  // Only attributes are touched, never DOM nodes.
  function syncCyberTags() {
    const mode = activeMode(currentSettings);
    if (mode !== "cyber" && mode !== "skeuo" && mode !== "arcade" && mode !== "brutal" && mode !== "spooky" && mode !== "xmas") {
      document.querySelectorAll("[data-cy-title]").forEach((el) => el.removeAttribute("data-cy-title"));
      document.querySelectorAll("[data-cy-badge]").forEach((el) => el.removeAttribute("data-cy-badge"));
      return;
    }

    // 1. Chat header titles: first non-empty text node in each <header>
    document.querySelectorAll("[data-chatbox] header").forEach((header) => {
      const walker = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
      let node;
      let titleEl = null;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.trim()) {
          titleEl = node.parentElement;
          break;
        }
      }
      header.querySelectorAll("[data-cy-title]").forEach((el) => {
        if (el !== titleEl) el.removeAttribute("data-cy-title");
      });
      if (titleEl && titleEl !== header && titleEl.getAttribute("data-cy-title") !== "true") {
        titleEl.setAttribute("data-cy-title", "true");
      }
    });

    // 2. Unread badges: leaf element with only digits (e.g. "2", "9+") and a painted background
    const found = new Set();
    document.querySelectorAll('aside[data-component="sidebar"] article.group\\/row *').forEach((el) => {
      if (el.children.length) return;
      const text = el.textContent ? el.textContent.trim() : "";
      if (!/^\d{1,3}\+?$/.test(text)) return;
      const bg = getComputedStyle(el).backgroundColor;
      if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") return;
      found.add(el);
      if (el.getAttribute("data-cy-badge") !== "true") el.setAttribute("data-cy-badge", "true");
    });
    document.querySelectorAll("[data-cy-badge]").forEach((el) => {
      if (!found.has(el)) el.removeAttribute("data-cy-badge");
    });
  }

  // Top-level HUD overlay (corner brackets, title tab, status clock, scan sweep).
  // Lives on <html>, outside React's tree, and never intercepts pointer events.
  function syncCyberOverlay() {
    const wantHud = activeMode(currentSettings) === "cyber" && window.top === window;
    const existing = document.getElementById(CYBER_HUD_ID);

    if (!wantHud) {
      if (existing) existing.remove();
      if (window.__convoseCyberClock) {
        clearInterval(window.__convoseCyberClock);
        window.__convoseCyberClock = null;
      }
      return;
    }

    if (existing || !document.documentElement || !document.body) return;

    const hud = document.createElement("div");
    hud.id = CYBER_HUD_ID;
    hud.setAttribute("aria-hidden", "true");
    hud.innerHTML =
      '<div class="cy-sweep"></div>' +
      '<i class="cy-c cy-tl"></i><i class="cy-c cy-tr"></i><i class="cy-c cy-bl"></i><i class="cy-c cy-br"></i>' +
      '<div class="cy-top"><span class="cy-dot"></span><span>Convose // Uplink</span><span class="cy-clock">--:--:--</span></div>';
    document.documentElement.appendChild(hud);

    const clockEl = hud.querySelector(".cy-clock");
    const textNode = clockEl && clockEl.firstChild;
    const tick = () => {
      if (!textNode) return;
      const d = new Date();
      const p = (n) => String(n).padStart(2, "0");
      // nodeValue (characterData) so the MutationObserver on childList is not triggered every second
      textNode.nodeValue = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
    };
    tick();
    if (window.__convoseCyberClock) clearInterval(window.__convoseCyberClock);
    window.__convoseCyberClock = setInterval(tick, 1000);
  }

  // ---------------------------------------------------------------
  // Runtime: one live instance at a time, build CSS only when settings change
  // ---------------------------------------------------------------
  const MY_GEN = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const MY_STYLE_ID = CUSTOMIZER_STYLE_ID + "-" + MY_GEN;
  const GEN_ATTR = "data-convose-gen";
  let mySheet = null;
  try {
    if ("adoptedStyleSheets" in document) mySheet = new CSSStyleSheet();
  } catch (_) {
    mySheet = null;
  }
  let torn = false;
  let observer = null;
  let throttleTimer = null;
  var lastKeyAt = 0;
  let appliedSig = "";
  let cachedCss = "";

  // After the extension is reloaded, the old script keeps running in already-open tabs but its
  // chrome.* APIs are dead. Detect that so it can clean itself up instead of fighting the new one.
  function contextAlive() {
    try {
      if (typeof chrome === "undefined" || !chrome.runtime) return true;
      return Boolean(chrome.runtime.id);
    } catch (_) {
      return false;
    }
  }

  function isSuperseded() {
    const root = document.documentElement;
    const gen = root && root.getAttribute(GEN_ATTR);
    return Boolean(gen && gen !== MY_GEN);
  }

  function teardown() {
    if (torn) return;
    torn = true;
    if (observer) observer.disconnect();
    if (throttleTimer) clearTimeout(throttleTimer);
    try {
      chrome.storage.onChanged.removeListener(onStorageChanged);
      chrome.runtime.onMessage.removeListener(onRuntimeMessage);
    } catch (_) {
      // context already gone
    }
    window.removeEventListener("DOMContentLoaded", onDomReady);
    window.removeEventListener("keydown", onTypingEvent, true);
    window.removeEventListener("input", onTypingEvent, true);
    window.removeEventListener("load", onWindowLoad);
    try {
      if (mySheet) {
        document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sh) => sh !== mySheet);
      }
    } catch (_) {
      // ignore
    }
    const el = document.getElementById(MY_STYLE_ID);
    if (el) el.remove();
  }

  function ensureStyleEl() {
    const parent = document.head || document.documentElement;
    let el = document.getElementById(MY_STYLE_ID);
    if (!el) {
      el = document.createElement("style");
      el.id = MY_STYLE_ID;
      el.textContent = cachedCss;
      parent.appendChild(el);
    } else if (el.parentElement !== parent || parent.lastElementChild !== el) {
      parent.appendChild(el);
    }
    return el;
  }

  function syncNativeTheme(settings) {
    try {
      const mode = activeMode(settings);
      let targetTheme = "dark";
      if (mode === "brutal") {
        targetTheme = "light";
      } else if (mode === "irc" || mode === "cyber" || mode === "arcade" || mode === "skeuo" || mode === "spooky") {
        targetTheme = "dark";
      } else if (inkOn(settings.bgColor) === "#111111" && inkOn(settings.cardColor) === "#111111") {
        targetTheme = "light";
      } else {
        targetTheme = "dark";
      }

      const currentTheme = document.documentElement.getAttribute("data-theme");
      if (currentTheme !== targetTheme) {
        document.documentElement.setAttribute("data-theme", targetTheme);
      }
      const storedTheme = window.localStorage.getItem("USER_SELECTED_THEME");
      if (storedTheme !== targetTheme) {
        window.localStorage.setItem("USER_SELECTED_THEME", targetTheme);
        window.dispatchEvent(new Event("convose:theme-change"));
      }
    } catch (_) {}
  }

  function applyStylesToDOM() {
    if (torn) return;
    const root = document.documentElement;
    if (!root) return;

    if (!contextAlive() || isSuperseded()) {
      teardown();
      return;
    }
    if (root.getAttribute(GEN_ATTR) !== MY_GEN) root.setAttribute(GEN_ATTR, MY_GEN);

    // Heavy part: only when settings actually changed
    const sig = JSON.stringify(currentSettings);
    if (sig !== appliedSig) {
      appliedSig = sig;
      syncNativeTheme(currentSettings);
      cachedCss = buildStylesheet(currentSettings);

      const mode = activeMode(currentSettings);
      const useDefaultFont = currentSettings.fontFamily === "default";
      const fontKey = (mode === "cyber" && useDefaultFont) ? "cyber"
        : (mode === "skeuo" && useDefaultFont) ? "skeuo"
        : (mode === "arcade" && useDefaultFont) ? "arcade"
        : (mode === "brutal" && useDefaultFont) ? "brutal"
        : (mode === "spooky" && useDefaultFont) ? "spooky"
        : (mode === "xmas" && useDefaultFont) ? "xmas"
        : (mode === "irc" && useDefaultFont) ? "jetbrains-mono"
        : currentSettings.fontFamily;
      ensureGoogleFont(fontKey);

      const vars = getRootVariables(currentSettings);
      for (const [k, v] of Object.entries(vars)) {
        root.style.setProperty(k, v, "important");
      }

      if (mySheet) {
        try {
          mySheet.replaceSync(cachedCss);
        } catch (_) {
          // fall back to the <style> element below
        }
      }
      ensureStyleEl().textContent = cachedCss;
    }

    // Cheap part: make sure our styles are still attached (React / Next.js can drop them)
    try {
      if (mySheet && !document.adoptedStyleSheets.includes(mySheet)) {
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, mySheet];
      }
    } catch (_) {
      // ignore
    }
    ensureStyleEl();

    // Per-chat tags and overlays (each one returns early when its style is off)
    syncIrcMetadata();
    syncCyberTags();
    syncCyberOverlay();
    syncSkeuoOverlay();
    syncSpookyOverlay();
    syncXmasOverlay();
  }

  function updateSettings(settings) {
    currentSettings = { ...defaultSettings, ...settings };
    applyStylesToDOM();
  }

  function onStorageChanged() {
    if (torn || !contextAlive()) return;
    chrome.storage.local.get(defaultSettings, (settings) => {
      updateSettings(settings);
    });
  }

  function onRuntimeMessage(msg, _sender, sendResponse) {
    if (torn) return;
    if (msg && (msg.type === "APPLY_CONVOSE_STYLES" || msg.type === "CONVOSE_APPLY_SETTINGS")) {
      updateSettings(msg.settings);
      sendResponse({ ok: true });
    }
  }

  function onDomReady() {
    startObserver();
    applyStylesToDOM();
  }

  function onWindowLoad() {
    applyStylesToDOM();
  }

  function startObserver() {
    if (torn || !observer || !document.documentElement) return;
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  window.__applyConvoseCustomizer = updateSettings;

  // Claim the page: any older live instance sees a different generation id and shuts itself down
  if (document.documentElement) document.documentElement.setAttribute(GEN_ATTR, MY_GEN);

  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(defaultSettings, (settings) => {
      updateSettings(settings);
    });
    if (chrome.storage.onChanged) chrome.storage.onChanged.addListener(onStorageChanged);
  } else {
    applyStylesToDOM();
  }

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener(onRuntimeMessage);
  }

  // Page changes (new messages, route changes) are frequent: re-check at most ~10 times a second
  // Typing performance: mutations that come from the message input (contenteditable / textarea)
  // never change anything we tag, so they are ignored. While keys are being pressed, the heavy
  // sync is postponed until the user pauses.
  function onTypingEvent() { lastKeyAt = Date.now(); }
  window.addEventListener("keydown", onTypingEvent, true);
  window.addEventListener("input", onTypingEvent, true);

  function isTypingNoise(records) {
    for (const r of records) {
      const t = r.target;
      const el = t && t.nodeType === 1 ? t : (t && t.parentElement);
      if (!el || !el.closest) return false;
      if (!el.closest('[data-component="chat-input"], [contenteditable], textarea, [role="textbox"]')) return false;
    }
    return true;
  }

  function scheduleApply() {
    if (throttleTimer || torn) return;
    const sinceKey = Date.now() - lastKeyAt;
    const delay = sinceKey < 600 ? 650 - sinceKey : 150;
    throttleTimer = setTimeout(() => {
      throttleTimer = null;
      if (Date.now() - lastKeyAt < 600) {
        scheduleApply();
        return;
      }
      const run = () => applyStylesToDOM();
      if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 500 });
      else requestAnimationFrame(run);
    }, delay);
  }

  observer = new MutationObserver((records) => {
    if (torn || throttleTimer) return;
    if (isTypingNoise(records)) return;
    scheduleApply();
  });

  startObserver();
  window.addEventListener("DOMContentLoaded", onDomReady);
  window.addEventListener("load", onWindowLoad);
})();
