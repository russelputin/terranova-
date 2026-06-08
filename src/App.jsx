import { useMemo, useState } from "react";
import {
  FiAperture,
  FiBox,
  FiCpu,
  FiEye,
  FiRadio,
  FiShield,
} from "react-icons/fi";
import Card from "./Components/Card";
import Navbar from "./Components/Navbar";
import TacticalScene from "./Components/TacticalScene";

const profiles = [
  {
    id: "carbine",
    name: "Carbine",
    category: "Compact",
    type: "Short long-arm profile",
    accent: "#ff8a2a",
    image:
      "https://images.unsplash.com/photo-1585589197566-b482772f8831?q=80&w=1400&auto=format&fit=crop",
    description:
      "A carbine is presented here as a compact, lightweight firearm category with a shortened profile. The copy keeps the focus on catalog identity, form, and visual inspection rather than operation.",
    source: "Merriam-Webster carbine definition",
    signal: "Compact silhouette",
    telemetry: ["Short-barreled class", "Light platform profile", "Optic-ready display"],
    specs: [
      { label: "Format", value: "Compact long arm" },
      { label: "Catalog role", value: "Profile reference" },
      { label: "Visual tone", value: "Amber graphite" },
    ],
  },
  {
    id: "handgun",
    name: "Handgun",
    category: "Sidearm",
    type: "One-hand firearm profile",
    accent: "#41d6a4",
    image:
      "https://images.unsplash.com/photo-1581955957646-b5a446b6100a?q=80&w=1400&auto=format&fit=crop",
    description:
      "A handgun is a small firearm category designed around one-hand handling. This profile treats it as a compact object with restrained lighting, clear labeling, and safety-neutral reference text.",
    source: "Britannica handgun definition",
    signal: "Low-volume form",
    telemetry: ["Small-arm class", "Magazine or cylinder context", "Reference only"],
    specs: [
      { label: "Format", value: "Sidearm" },
      { label: "Catalog role", value: "Compact profile" },
      { label: "Visual tone", value: "Sensor green" },
    ],
  },
  {
    id: "assault-rifle",
    name: "Assault Rifle",
    category: "Infantry",
    type: "Military firearm category",
    accent: "#1fb6c9",
    image:
      "https://images.unsplash.com/photo-1585589266882-2cb137ba7db6?q=80&w=1400&auto=format&fit=crop",
    description:
      "This category is described at a high level as a military firearm class associated with portable infantry weapons. The interface avoids operational guidance and emphasizes classification, material mood, and display fidelity.",
    source: "Britannica assault rifle overview",
    signal: "Infantry-class profile",
    telemetry: ["Military taxonomy", "Portable class", "Historical reference"],
    specs: [
      { label: "Format", value: "Rifle class" },
      { label: "Catalog role", value: "Taxonomy profile" },
      { label: "Visual tone", value: "Thermal cyan" },
    ],
  },
  {
    id: "thermal-sight",
    name: "Thermal Sight",
    category: "Sensor",
    type: "Imaging accessory profile",
    accent: "#d8d8d8",
    image:
      "https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=1400&auto=format&fit=crop",
    description:
      "Inspired by tactical imaging portfolios, this profile frames sensors as modular day and night observation equipment across visible and infrared contexts, with a clean product-grid treatment.",
    source: "Tonbo tactical imaging page",
    signal: "Multi-spectrum context",
    telemetry: ["Visible spectrum", "Infrared context", "Modular profile"],
    specs: [
      { label: "Format", value: "Imaging unit" },
      { label: "Catalog role", value: "Sensor profile" },
      { label: "Visual tone", value: "Soft grey" },
    ],
  },
  {
    id: "shotgun",
    name: "Shotgun",
    category: "Close Range",
    type: "Smoothbore firearm profile",
    accent: "#f0b35a",
    image:
      "https://images.unsplash.com/photo-1585589197566-b482772f8831?q=80&w=1400&auto=format&fit=crop&sat=-35",
    description:
      "A shotgun profile is treated as a broad firearm category often recognized by its larger frame and field-oriented visual language. The page keeps the emphasis on catalog presentation, material tone, and object identity.",
    source: "General firearm taxonomy reference",
    signal: "Broad-frame profile",
    telemetry: ["Field class", "Large-frame silhouette", "Catalog reference"],
    specs: [
      { label: "Format", value: "Long arm" },
      { label: "Catalog role", value: "Close-range category" },
      { label: "Visual tone", value: "Burnished amber" },
    ],
  },
  {
    id: "sniper-rifle",
    name: "Sniper Rifle",
    category: "Precision",
    type: "Precision rifle profile",
    accent: "#9fb7ff",
    image:
      "https://images.unsplash.com/photo-1585589266882-2cb137ba7db6?q=80&w=1400&auto=format&fit=crop&sat=-25",
    description:
      "This precision rifle profile focuses on long-form silhouette, optics-forward styling, and measured technical presentation. It stays descriptive and avoids any usage or performance instruction.",
    source: "General rifle category reference",
    signal: "Long precision form",
    telemetry: ["Optic-forward profile", "Extended silhouette", "Display reference"],
    specs: [
      { label: "Format", value: "Precision long arm" },
      { label: "Catalog role", value: "Visual profile" },
      { label: "Visual tone", value: "Cold steel blue" },
    ],
  },
  {
    id: "submachine-gun",
    name: "Submachine Gun",
    category: "Compact",
    type: "Compact automatic firearm category",
    accent: "#61e7c5",
    image:
      "https://images.unsplash.com/photo-1581955957646-b5a446b6100a?q=80&w=1400&auto=format&fit=crop&sat=-45",
    description:
      "A submachine gun is represented here as a compact firearm category with a shorter visual footprint. The treatment is strictly informational, centered on taxonomy and interface polish.",
    source: "General small-arm category reference",
    signal: "Compact tactical class",
    telemetry: ["Compact frame", "Small-arm taxonomy", "Reference profile"],
    specs: [
      { label: "Format", value: "Compact firearm" },
      { label: "Catalog role", value: "Taxonomy card" },
      { label: "Visual tone", value: "Signal mint" },
    ],
  },
  {
    id: "marksman-rifle",
    name: "Marksman Rifle",
    category: "Precision",
    type: "Designated rifle profile",
    accent: "#c6d56f",
    image:
      "https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=1400&auto=format&fit=crop&sat=-30",
    description:
      "The marksman rifle profile bridges standard rifle classification and precision-oriented presentation. It is written as a visual catalog entry with sensor-inspired labeling and no operational detail.",
    source: "General rifle category reference",
    signal: "Hybrid precision class",
    telemetry: ["Rifle taxonomy", "Precision context", "Interface reference"],
    specs: [
      { label: "Format", value: "Rifle class" },
      { label: "Catalog role", value: "Hybrid profile" },
      { label: "Visual tone", value: "Olive signal" },
    ],
  },
  {
    id: "revolver",
    name: "Revolver",
    category: "Sidearm",
    type: "Cylinder sidearm profile",
    accent: "#ff6b6b",
    image:
      "https://images.unsplash.com/photo-1581955957646-b5a446b6100a?q=80&w=1400&auto=format&fit=crop&sat=-20",
    description:
      "A revolver is shown as a distinct sidearm category with a compact frame and recognizable cylinder-based silhouette. The description stays at catalog level for a clean, safety-neutral presentation.",
    source: "General handgun category reference",
    signal: "Cylinder sidearm form",
    telemetry: ["Sidearm class", "Compact silhouette", "Reference only"],
    specs: [
      { label: "Format", value: "Sidearm" },
      { label: "Catalog role", value: "Classic profile" },
      { label: "Visual tone", value: "Red oxide" },
    ],
  },
  {
    id: "light-machine-gun",
    name: "Light Machine Gun",
    category: "Support",
    type: "Support firearm category",
    accent: "#f7d86a",
    image:
      "https://images.unsplash.com/photo-1585589266882-2cb137ba7db6?q=80&w=1400&auto=format&fit=crop&sat=-55",
    description:
      "This support-class firearm profile is presented as a heavier catalog entry with a strong horizontal silhouette and equipment-focused language. It remains a non-operational visual reference.",
    source: "General firearm taxonomy reference",
    signal: "Support-class silhouette",
    telemetry: ["Support category", "Heavy profile", "Catalog reference"],
    specs: [
      { label: "Format", value: "Support firearm" },
      { label: "Catalog role", value: "Heavy profile" },
      { label: "Visual tone", value: "Muted brass" },
    ],
  },
];

const categories = [
  "All",
  "Compact",
  "Sidearm",
  "Infantry",
  "Close Range",
  "Precision",
  "Support",
  "Sensor",
];

const capabilityCards = [
  {
    icon: FiAperture,
    title: "Imaging First",
    text: "Product copy and layout borrow from tactical optics pages: dense labels, sensor language, and restrained contrast.",
  },
  {
    icon: FiCpu,
    title: "3D Ambient Layer",
    text: "A Three.js silhouette adds motion, glow, and depth without turning the page into a heavy model viewer.",
  },
  {
    icon: FiRadio,
    title: "Profile Metadata",
    text: "Each card carries classification, source context, and visual telemetry instead of stock placeholder text.",
  },
];

function App() {
  const [selectedId, setSelectedId] = useState(profiles[0].id);
  const [activeCategory, setActiveCategory] = useState("All");

  const selectedProfile =
    profiles.find((profile) => profile.id === selectedId) ?? profiles[0];
  const profileCount = profiles.length.toString().padStart(2, "0");

  const filteredProfiles = useMemo(() => {
    if (activeCategory === "All") {
      return profiles;
    }

    return profiles.filter((profile) => profile.category === activeCategory);
  }, [activeCategory]);

  const inspectProfiles = () => {
    document.getElementById("profiles")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);

    if (category === "All") {
      return;
    }

    const firstMatch = profiles.find((profile) => profile.category === category);

    if (firstMatch) {
      setSelectedId(firstMatch.id);
    }
  };

  return (
    <main className="app-shell">
      <section className="hero-section" id="top">
        <TacticalScene
          activeColor={selectedProfile.accent}
          profileKey={selectedProfile.id}
        />
        <Navbar profileCount={profiles.length} />

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Tactical Profile Interface</p>
            <h1>Terranova defense profiles with a live 3D tactical layer.</h1>
            <p className="hero-lede">
              A polished catalog experience for firearm and sensor categories,
              shaped by dark product grids, imaging-system language, and
              source-backed reference descriptions.
            </p>

            <div className="hero-actions">
              <button type="button" className="primary-action" onClick={inspectProfiles}>
                <FiEye aria-hidden="true" />
                <span>Inspect Profiles</span>
              </button>
              <a className="secondary-action" href="#details">
                <FiBox aria-hidden="true" />
                <span>Compare Detail</span>
              </a>
            </div>

            <div className="hero-metrics" aria-label="Interface highlights">
              <div>
                <span>{profileCount}</span>
                <p>Profiles</p>
              </div>
              <div>
                <span>3D</span>
                <p>Scene</p>
              </div>
              <div>
                <span>IR</span>
                <p>Ambient</p>
              </div>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Selected profile">
            <div className="panel-topline">
              <FiShield aria-hidden="true" />
              <span>{selectedProfile.category}</span>
            </div>
            <h2>{selectedProfile.name}</h2>
            <p>{selectedProfile.description}</p>
            <div className="signal-strip">
              <span style={{ "--accent": selectedProfile.accent }} />
              <div>
                <small>Active Signal</small>
                <strong>{selectedProfile.signal}</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="content-section" id="profiles">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Profile Grid</p>
            <h2>Catalog-grade cards with ambient tactical color.</h2>
          </div>
          <div className="category-tabs" aria-label="Profile categories">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "active" : ""}
                key={category}
                onClick={() => handleCategoryChange(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="profile-layout">
          <div className="card-grid">
            {filteredProfiles.map((profile) => (
              <Card
                isActive={selectedProfile.id === profile.id}
                key={profile.id}
                onSelect={() => setSelectedId(profile.id)}
                profile={profile}
              />
            ))}
          </div>

          <aside className="detail-dock" id="details">
            <div className="dock-header">
              <span style={{ "--accent": selectedProfile.accent }} />
              <div>
                <p>{selectedProfile.type}</p>
                <h3>{selectedProfile.name}</h3>
              </div>
            </div>

            <div className="spec-list">
              {selectedProfile.specs.map((spec) => (
                <div key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>

            <div className="telemetry-list">
              {selectedProfile.telemetry.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <p className="source-note">Reference: {selectedProfile.source}</p>
          </aside>
        </div>
      </section>

      <section className="capability-section" aria-label="Design capabilities">
        {capabilityCards.map((item) => {
          const Icon = item.icon;

          return (
            <article className="capability-card" key={item.title}>
              <Icon aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </section>

      <footer className="site-footer" id="sources">
        <span>Terranova tactical profile</span>
        <span>Sources: Tonbo, Britannica, Merriam-Webster</span>
      </footer>
    </main>
  );
}

export default App;
