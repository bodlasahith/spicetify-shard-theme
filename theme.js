function waitForElement(els, func, timeout = 100) {
  const queries = els.map((el) => document.querySelector(el));
  if (queries.every((a) => a)) {
    func(queries);
  } else if (timeout > 0) {
    setTimeout(waitForElement, 300, els, func, --timeout);
  }
}

waitForElement([".Root__top-container"], ([root]) => {
  let bg = document.querySelector(".shard-bg");
  if (bg) return;

  bg = document.createElement("div");
  bg.className = "shard-bg";

  const shardLayer = document.createElement("div");
  shardLayer.className = "shard-layer";

  const glowLayer = document.createElement("div");
  glowLayer.className = "shard-glow-layer";

  bg.appendChild(glowLayer);
  bg.appendChild(shardLayer);
  root.prepend(bg);

  const shardCount = Math.min(28, Math.floor((window.innerWidth * window.innerHeight) / 45000));

  for (let i = 0; i < shardCount; i++) {
    const shard = document.createElement("div");
    shard.className = "shard";

    const size = 120 + Math.random() * 360;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const rot = Math.random() * 360;
    const delay = Math.random() * 10;
    const duration = 10 + Math.random() * 18;

    shard.style.width = `${size}px`;
    shard.style.height = `${size}px`;
    shard.style.left = `${x}%`;
    shard.style.top = `${y}%`;
    shard.style.transform = `rotate(${rot}deg)`;
    shard.style.animationDelay = `${delay}s`;
    shard.style.animationDuration = `${duration}s`;

    shardLayer.appendChild(shard);
  }

  for (let i = 0; i < 6; i++) {
    const glow = document.createElement("div");
    glow.className = "shard-glow";

    glow.style.left = `${Math.random() * 100}%`;
    glow.style.top = `${Math.random() * 100}%`;
    glow.style.animationDelay = `${Math.random() * 12}s`;
    glowLayer.appendChild(glow);
  }
});

// Detect active theme from button color
function detectActiveTheme() {
  const style = getComputedStyle(document.documentElement);
  const buttonColor = style.getPropertyValue("--spice-button").trim();

  // Theme detection based on button color signatures
  if (buttonColor.includes("d4a960") || buttonColor.includes("212, 169, 96")) {
    return "Obsidian";
  } else if (buttonColor.includes("a46bff") || buttonColor.includes("164, 107, 255")) {
    return "Aurora";
  } else if (buttonColor.includes("5865f2") || buttonColor.includes("88, 101, 242")) {
    return "Frost";
  } else {
    return "Crystal";
  }
}

// Theme → hue mapping for distinct visual styles
function applyShardTheme() {
  const root = document.documentElement;
  const activeTheme = detectActiveTheme();

  // Hardcoded theme mappings for distinct background appearances
  const themeMap = {
    Crystal: {
      primary: 265, // Purple
      secondary: 195, // Cyan
      saturation: "85%",
      lightness: "55%",
      opacity: 0.45,
    },
    Obsidian: {
      primary: 40, // Gold
      secondary: 25, // Amber
      saturation: "75%",
      lightness: "50%",
      opacity: 0.35,
    },
    Aurora: {
      primary: 285, // Deep purple
      secondary: 190, // Bright cyan
      saturation: "90%",
      lightness: "60%",
      opacity: 0.5,
    },
    Frost: {
      primary: 220, // Blue
      secondary: 185, // Light cyan
      saturation: "70%",
      lightness: "65%",
      opacity: 0.4,
    },
  };

  const config = themeMap[activeTheme] || themeMap.Crystal;

  // Apply theme-specific values to CSS variables
  root.style.setProperty("--shard-hue-primary", config.primary.toString());
  root.style.setProperty("--shard-hue-secondary", config.secondary.toString());
  root.style.setProperty("--shard-crack-hue-primary", config.primary.toString());
  root.style.setProperty("--shard-crack-hue-secondary", config.secondary.toString());
  root.style.setProperty("--shard-crack-saturation", config.saturation);
  root.style.setProperty("--shard-crack-lightness", config.lightness);
  root.style.setProperty("--shard-crack-opacity", config.opacity.toString());

  console.log(
    `Active Theme: ${activeTheme} - Primary: ${config.primary}°, Secondary: ${config.secondary}°`,
  );
}

applyShardTheme();

// Create background container for cracks if not present
waitForElement([".Root__top-container"], ([topContainer]) => {
  let backgroundContainer = document.querySelector(".shard-bg-container");
  if (!backgroundContainer) {
    backgroundContainer = document.createElement("div");
    backgroundContainer.className = "shard-bg-container";
    topContainer.appendChild(backgroundContainer);
  }

  const rootElement = document.querySelector(".Root__top-container");
  rootElement.style.zIndex = "0";

  const viewportArea = backgroundContainer.clientWidth * backgroundContainer.clientHeight;
  const baseCracks = 12;
  const extraCracks = Math.min(12, Math.floor(viewportArea / (1200 * 800)));
  const crackCount = baseCracks + extraCracks;

  for (let i = 0; i < crackCount; i++) {
    const crack = document.createElement("div");
    crack.className = "glass-crack";

    const left = Math.random() * 100;
    const top = Math.random() * 100;
    crack.style.left = left + "%";
    crack.style.top = top + "%";

    const angle = Math.floor(Math.random() * 360);
    const length = Math.floor(120 + Math.random() * 480);
    crack.style.setProperty("--crack-length", length + "px");
    crack.style.transform = `rotate(${angle}deg)`;

    // Get theme-specific hues from CSS variables
    const rootStyle = getComputedStyle(document.documentElement);
    const hue1 = parseInt(rootStyle.getPropertyValue("--shard-crack-hue-primary").trim());
    const hue2 = parseInt(rootStyle.getPropertyValue("--shard-crack-hue-secondary").trim());
    const saturation = rootStyle.getPropertyValue("--shard-crack-saturation").trim();
    const lightness = rootStyle.getPropertyValue("--shard-crack-lightness").trim();
    const opacity = rootStyle.getPropertyValue("--shard-crack-opacity").trim();

    const hue = Math.random() < 0.5 ? hue1 + Math.random() * 30 : hue2 + Math.random() * 30;
    const color = `hsla(${Math.round(hue)}, ${saturation}, ${lightness}, ${opacity})`;
    crack.style.setProperty("--crack-color", color);

    const duration = (3 + Math.random() * 12).toFixed(2) + "s";
    const delay = (Math.random() * 8).toFixed(2) + "s";
    crack.style.setProperty("--crack-duration", duration);
    crack.style.setProperty("--crack-delay", delay);

    backgroundContainer.appendChild(crack);
  }
});

// Apply animated gradient text to key headings
waitForElement(["body"], () => {
  const candidates = document.querySelectorAll(
    "h1, h2, .main-entityHeader-title, .main-type-canon, .main-type-balladBold",
  );

  candidates.forEach((el) => {
    if (!el.classList.contains("shard-hero-text")) {
      const delay = (Math.random() * 4).toFixed(2) + "s";
      el.style.setProperty("--shard-hero-delay", delay);
      el.classList.add("shard-hero-text");
    }
  });
});
