const GITHUB_OWNER = "esQmo";
const GITHUB_REPO = "kuzu-releases";
const LATEST_APK_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest/download/kuzu-release.apk`;
const ALL_RELEASES_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases`;
const LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;

const TRANSLATIONS = {
  fr: {
    nav_features: "Fonctionnalités",
    nav_screenshots: "Aperçu",
    nav_install: "Installation",
    nav_faq: "FAQ",
    nav_download: "Télécharger",

    hero_badge_fallback: "Bêta Android disponible",
    hero_title: "Trouvez et réservez hôtels, motels et passages près de vous.",
    hero_subtitle:
      "Kuzu vous aide à découvrir des hébergements abordables sur la carte, consulter les tarifs nuitée ou passage, payer par Mobile Money ou sur place, et réserver en quelques gestes.",
    hero_cta_download: "Télécharger l'APK Android",
    hero_cta_install: "Guide d'installation",
    hero_cta_github: "Notes de version",
    hero_chip_android: "Android 5.0+",
    hero_chip_payment: "M-Pesa, Orange, Airtel, Afrimoney & Sur place",
    hero_chip_offline: "Carte interactive & mode hors ligne",

    mock_card_badge: "HÔTEL • PASSAGE",
    mock_card_sub: "à 1.4 km • 6 min • Mobile Money & Sur place",
    mock_card_cta: "Voir détails & réserver",

    feat_kicker: "Pourquoi Kuzu",
    feat_title: "Pensé pour trouver vite, comparer clairement, et réserver sans friction.",
    feat_desc: "Tout ce dont vous avez besoin pour un séjour d'une nuit ou un passage de quelques heures.",
    feat_1_title: "Carte & itinéraire réel",
    feat_1_desc: "Repérez les établissements autour de vous, avec distance routière réelle, temps de trajet et aperçu rapide.",
    feat_2_title: "Nuitées & Passages",
    feat_2_desc: "Choisissez une nuitée complète, une catégorie de chambre ou un passage court séjour au tarif affiché.",
    feat_3_title: "Paiement flexible",
    feat_3_desc: "Réglez via Mobile Money (M-Pesa, Orange Money, Airtel Money, Afrimoney) ou directement sur place.",
    feat_4_title: "Ajoutez ou revendiquez votre lieu",
    feat_4_desc: "Propriétaires et communauté peuvent ajouter un établissement ou le revendiquer pour gérer réservations et tarifs.",

    shots_kicker: "Aperçu de l'application",
    shots_title: "Une interface claire, fluide et conçue pour le mobile.",
    shots_desc: "Remplacez les emplacements ci-dessous par vos captures dans website/assets/screenshots/ à tout moment.",
    shot_1_badge: "1 • Carte",
    shot_1_title: "Carte & fiche rapide",
    shot_1_desc: "Photos, équipements, distance et tarif dès le toucher d'un marqueur.",
    shot_2_badge: "2 • Fiche lieu",
    shot_2_title: "Galerie & équipements",
    shot_2_desc: "Galerie plein écran, avis vérifiés et contact direct.",
    shot_3_badge: "3 • Réservation",
    shot_3_title: "Nuitée ou Passage",
    shot_3_desc: "Choix des dates, type de chambre et paiement en 3 étapes.",
    shot_4_badge: "4 • Gérance",
    shot_4_title: "Mes établissements",
    shot_4_desc: "Gérez réservations, photos, disponibilités et statut.",

    install_kicker: "Installation APK en 30 secondes",
    install_title: "Comment installer Kuzu sur votre téléphone Android",
    install_desc: "En attendant la sortie sur Google Play, l'application est distribuée directement via APK officiel signé.",
    step_1_title: "Téléchargez l'APK",
    step_1_desc: "Appuyez sur « Télécharger l'APK Android » ci-dessus pour récupérer le fichier officiel kuzu-release.apk.",
    step_2_title: "Autorisez votre navigateur",
    step_2_desc: "À l'ouverture du fichier, Android demande d'autoriser l'installation depuis cette source (Paramètres → Autoriser).",
    step_3_title: "Installez et profitez",
    step_3_desc: "Touchez Installer puis ouvrez Kuzu pour découvrir les établissements autour de vous.",

    ios_title: "Sur iPhone (iOS) ou propriétaire d'hôtel ?",
    ios_desc: "La version iOS est en préparation. En attendant, les testeurs Android peuvent installer l'APK dès maintenant et les propriétaires peuvent nous contacter pour référencer leur établissement.",
    ios_cta: "Télécharger la dernière version",

    faq_kicker: "Questions fréquentes",
    faq_title: "Réponses rapides pour les testeurs et utilisateurs",
    faq_1_q: "Pourquoi Android affiche-t-il un avertissement lors de l'installation ?",
    faq_1_a: "C'est le message standard d'Android pour toute application téléchargée en dehors du Google Play Store. L'APK officiel de Kuzu est compilé automatiquement sur GitHub Actions et signé numériquement.",
    faq_2_q: "Comment mettre à jour Kuzu quand une nouvelle version sort ?",
    faq_2_a: "Téléchargez simplement la nouvelle version depuis ce site et installez-la par-dessus l'ancienne : vos favoris et votre compte restent conservés.",
    faq_3_q: "Puis-je réserver sans payer en ligne ?",
    faq_3_a: "Oui, de nombreux établissements acceptent le paiement sur place à l'arrivée, en plus des options Mobile Money.",
    faq_4_q: "Comment signaler un bug ou proposer un hôtel ?",
    faq_4_a: "Vous pouvez ajouter un hôtel directement depuis le bouton + sur la carte dans l'application, ou ouvrir un retour via GitHub / support.",

    footer_copy: "© 2026 Kuzu. Découverte et réservation d'hébergements.",
    footer_privacy: "Confidentialité & Conditions",
    footer_releases: "Versions GitHub",
    footer_contact: "Support & Testeurs"
  },
  en: {
    nav_features: "Features",
    nav_screenshots: "Preview",
    nav_install: "Install Guide",
    nav_faq: "FAQ",
    nav_download: "Download",

    hero_badge_fallback: "Android Beta Available",
    hero_title: "Find & book nearby hotels, motels, and short passage stays.",
    hero_subtitle:
      "Kuzu helps you discover affordable places right on the map, compare overnight and passage rates, pay with Mobile Money or on arrival, and book in seconds.",
    hero_cta_download: "Download Android APK",
    hero_cta_install: "How to install",
    hero_cta_github: "Release notes",
    hero_chip_android: "Android 5.0+",
    hero_chip_payment: "M-Pesa, Orange, Airtel, Afrimoney & Pay on arrival",
    hero_chip_offline: "Interactive map & offline cache",

    mock_card_badge: "HOTEL • PASSAGE",
    mock_card_sub: "1.4 km away • 6 min • Mobile Money & On arrival",
    mock_card_cta: "View details & book",

    feat_kicker: "Why Kuzu",
    feat_title: "Built to discover fast, compare clearly, and book with zero friction.",
    feat_desc: "Everything you need for an overnight stay or a short passage booking.",
    feat_1_title: "Map & real road distance",
    feat_1_desc: "Browse nearby stays directly on the map with actual road distance, drive time, and instant previews.",
    feat_2_title: "Nightly & Passage stays",
    feat_2_desc: "Choose an overnight room or an affordable short-hour passage stay with transparent pricing.",
    feat_3_title: "Flexible payments",
    feat_3_desc: "Pay via Mobile Money (M-Pesa, Orange Money, Airtel Money, Afrimoney) or pay on arrival.",
    feat_4_title: "Community & owner tools",
    feat_4_desc: "Anyone can submit a place, and hotel owners can claim listings to manage rooms, photos, and bookings.",

    shots_kicker: "Inside the app",
    shots_title: "Clean, fast, and designed for mobile discovery.",
    shots_desc: "Drop real PNGs inside website/assets/screenshots/ anytime to replace these placeholders automatically.",
    shot_1_badge: "1 • Map",
    shot_1_title: "Map & quick preview",
    shot_1_desc: "Cover photos, amenities, distance, and rates the moment you tap a pin.",
    shot_2_badge: "2 • Details",
    shot_2_title: "Gallery & amenities",
    shot_2_desc: "Fullscreen photos, guest reviews, and direct property contact.",
    shot_3_badge: "3 • Booking",
    shot_3_title: "Overnight or Passage",
    shot_3_desc: "Pick dates, room tier, and payment method in 3 steps.",
    shot_4_badge: "4 • Owners",
    shot_4_title: "My Places",
    shot_4_desc: "Manage bookings, photos, blocked dates, and listing status.",

    install_kicker: "30-second APK setup",
    install_title: "How to install Kuzu on your Android phone",
    install_desc: "While Google Play release is pending, Kuzu is distributed as an official signed APK directly from GitHub Releases.",
    step_1_title: "Download the APK",
    step_1_desc: "Tap \"Download Android APK\" above to fetch the official signed kuzu-release.apk file.",
    step_2_title: "Allow your browser",
    step_2_desc: "When opening the file, Android will ask permission to install from this source (Settings → Allow).",
    step_3_title: "Install & explore",
    step_3_desc: "Tap Install and open Kuzu to discover nearby hotels and passages.",

    ios_title: "Using iPhone (iOS) or managing a hotel?",
    ios_desc: "iOS support is on the roadmap. Meanwhile, Android testers can install the APK today, and property owners can submit or claim their hotels directly in the app.",
    ios_cta: "Get the latest APK",

    faq_kicker: "FAQ",
    faq_title: "Quick answers for testers and travelers",
    faq_1_q: "Why does Android show a warning when installing an APK?",
    faq_1_a: "Android shows that standard prompt for any app installed outside Google Play. Kuzu's APK is compiled automatically via GitHub Actions and digitally signed.",
    faq_2_q: "How do I update to newer releases?",
    faq_2_a: "Just download the latest APK from this page and install it over the existing app — your account and saved favorites stay intact.",
    faq_3_q: "Can I book without paying online upfront?",
    faq_3_a: "Yes. Many properties support Pay on arrival alongside Mobile Money options.",
    faq_4_q: "How can I report a bug or add a missing hotel?",
    faq_4_a: "Tap the + button directly on the map inside Kuzu to submit a place, or leave feedback on our GitHub repository.",

    footer_copy: "© 2026 Kuzu. Discover & book stays.",
    footer_privacy: "Privacy & Terms",
    footer_releases: "GitHub Releases",
    footer_contact: "Support & Testers"
  }
};

let currentLang = "fr";
let latestReleaseInfo = null;

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "en" || queryLang === "fr") return queryLang;

  const saved = localStorage.getItem("kuzu_site_lang");
  if (saved === "en" || saved === "fr") return saved;

  const navLang = (navigator.language || "fr").toLowerCase();
  return navLang.startsWith("en") ? "en" : "fr";
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("kuzu_site_lang", currentLang);
  document.documentElement.lang = currentLang;

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  renderReleaseMetadata();
}

function formatBytes(bytes) {
  if (!bytes || Number.isNaN(bytes)) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function renderReleaseMetadata() {
  const pillText = document.getElementById("release-pill-text");
  const metaLine = document.getElementById("apk-meta-line");
  const downloadBtns = document.querySelectorAll("[data-download-apk]");
  const releaseNotesLink = document.getElementById("release-notes-link");

  if (!latestReleaseInfo) {
    if (pillText) pillText.textContent = TRANSLATIONS[currentLang].hero_badge_fallback;
    downloadBtns.forEach((btn) => {
      btn.setAttribute("href", LATEST_APK_URL);
    });
    if (releaseNotesLink) releaseNotesLink.setAttribute("href", ALL_RELEASES_URL);
    return;
  }

  const { tagName, sizeText, dateText, downloadUrl, htmlUrl } = latestReleaseInfo;
  if (pillText) {
    pillText.textContent = currentLang === "fr"
      ? `Dernière version ${tagName}`
      : `Latest release ${tagName}`;
  }

  if (metaLine) {
    const parts = [tagName, sizeText, dateText].filter(Boolean);
    metaLine.textContent = parts.join(" • ");
  }

  downloadBtns.forEach((btn) => {
    btn.setAttribute("href", downloadUrl || LATEST_APK_URL);
  });
  if (releaseNotesLink) {
    releaseNotesLink.setAttribute("href", htmlUrl || ALL_RELEASES_URL);
  }
}

async function fetchLatestRelease() {
  try {
    const response = await fetch(LATEST_RELEASE_API, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) return;
    const data = await response.json();
    const assets = Array.isArray(data.assets) ? data.assets : [];
    const apkAsset =
      assets.find((a) => a.name === "kuzu-release.apk") ||
      assets.find((a) => typeof a.name === "string" && a.name.endsWith(".apk"));

    const publishedDate = data.published_at
      ? new Date(data.published_at).toLocaleDateString(currentLang === "fr" ? "fr-FR" : "en-US", {
          year: "numeric",
          month: "short",
          day: "numeric"
        })
      : null;

    latestReleaseInfo = {
      tagName: data.tag_name || "Latest",
      sizeText: apkAsset ? formatBytes(apkAsset.size) : null,
      dateText: publishedDate,
      downloadUrl: apkAsset?.browser_download_url || LATEST_APK_URL,
      htmlUrl: data.html_url || ALL_RELEASES_URL
    };

    renderReleaseMetadata();
  } catch {
    // Keep graceful static fallback URLs if GitHub API is unreachable or rate-limited
  }
}

function wireScreenshotFallbacks() {
  document.querySelectorAll("img[data-screenshot]").forEach((img) => {
    const fallback = img.parentElement?.querySelector("[data-fallback]");
    const showFallback = () => {
      img.style.display = "none";
      if (fallback) fallback.style.display = "";
    };
    const showImage = () => {
      img.style.display = "block";
      if (fallback) fallback.style.display = "none";
    };
    img.addEventListener("error", showFallback);
    img.addEventListener("load", showImage);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  wireScreenshotFallbacks();
  applyLanguage(detectInitialLang());
  fetchLatestRelease();
});
