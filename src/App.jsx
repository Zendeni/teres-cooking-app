// src/App.jsx
import { useEffect, useState } from "react";
import "./style.css";
import { supabase } from "./lib/supabaseClient";

const BASE_SERVINGS = 4;

const copy = {
  en: {
    introKitchenTitle: "Tere's Kitchen",
    introTagline: "Family recipes for slow, happy meals.",
    introDescription:
      "Welcome to Tere’s kitchen. Here we keep the recipes that make Sundays slower and the table fuller.",
    introTodayLabel: "Today we're cooking",
    introTodayRecipe: "Grandma's Lentils",
    introStartButton: "Enter the kitchen",

    title: "Grandma's Lentils",
    subtitle: "Comforting Spanish lentil stew for slow, happy afternoons.",
    servingsLabel: "Servings",
    servingsHint: "Adjust servings and I’ll recalculate everything for you ✨",
    ingredientsTitle: "Ingredients",
    stepsTitle: "Steps",
    familyCornerTitle: "Family Corner",
    familyCornerIntro: "Leave a message for Abuela or the next cook.",
    namePlaceholder: "Your name",
    messagePlaceholder: "Write a loving note about these lentejas…",
    addMessage: "Add message",
    photoTitle: "Your lentejas photo",
    photoHint:
      "Upload a photo of your own lentejas to make this page truly yours.",
    noMessages: "No messages yet. Be the first to say something nice 💚",
    introSmallNote:
      "This is just the beginning. More of Tere’s recipes will arrive little by little.",
    backToKitchen: "Back to kitchen",
    categoriesTitle: "Kitchen categories",
    categoriesHint:
      "Soon this will be a small collection of Tere’s favorite recipes.",
    comingSoon: "Coming soon",
  },
  es: {
    introKitchenTitle: "La Cocina de Tere",
    introTagline: "Recetas familiares para comidas lentas y felices.",
    introDescription:
      "Bienvenida a la cocina de Tere. Aquí guardamos las recetas que hacen los domingos más lentos y la mesa más llena.",
    introTodayLabel: "Hoy cocinamos",
    introTodayRecipe: "Lentejas de la Abuela",
    introStartButton: "Entrar en la cocina",

    title: "Lentejas de la Abuela",
    subtitle: "Guiso de lentejas español para tardes lentas y felices.",
    servingsLabel: "Raciones",
    servingsHint: "Ajusta las raciones y recalculo todo por ti ✨",
    ingredientsTitle: "Ingredientes",
    stepsTitle: "Pasos",
    familyCornerTitle: "Rincón de la Familia",
    familyCornerIntro: "Deja un mensaje para la abuela o el próximo cocinero.",
    namePlaceholder: "Tu nombre",
    messagePlaceholder: "Escribe una nota bonita sobre estas lentejas…",
    addMessage: "Añadir mensaje",
    photoTitle: "Tu foto de lentejas",
    photoHint:
      "Sube una foto de tus lentejas para hacer esta página tuya.",
    noMessages:
      "Todavía no hay mensajes. ¡Sé la primera persona en escribir algo bonito! 💚",
    introSmallNote:
      "Esto es solo el principio. Poco a poco irán llegando más recetas de Tere.",
    backToKitchen: "Volver a la cocina",
    categoriesTitle: "Categorías de la cocina",
    categoriesHint:
      "Pronto será una pequeña colección de las recetas favoritas de Tere.",
    comingSoon: "Próximamente",
  },
};

const ingredients = [
  {
    id: 1,
    amount: 300,
    unit: { en: "g", es: "g" },
    name: { en: "brown lentils", es: "lentejas pardinas" },
  },
  {
    id: 2,
    amount: 1,
    unit: { en: "pc", es: "ud" },
    name: { en: "onion", es: "cebolla" },
  },
  {
    id: 3,
    amount: 2,
    unit: { en: "cloves", es: "dientes" },
    name: { en: "garlic", es: "ajo" },
  },
  {
    id: 4,
    amount: 1,
    unit: { en: "pc", es: "ud" },
    name: { en: "carrot", es: "zanahoria" },
  },
  {
    id: 5,
    amount: 1,
    unit: { en: "pc", es: "ud" },
    name: { en: "green pepper", es: "pimiento verde" },
  },
  {
    id: 6,
    amount: 1,
    unit: { en: "tsp", es: "cdta" },
    name: { en: "sweet paprika", es: "pimentón dulce" },
  },
  {
    id: 7,
    amount: 2,
    unit: { en: "tbsp", es: "cda" },
    name: { en: "olive oil", es: "aceite de oliva" },
  },
  {
    id: 8,
    amount: 1,
    unit: { en: "L", es: "L" },
    name: { en: "water or stock", es: "agua o caldo" },
  },
  {
    id: 9,
    amount: 1,
    unit: { en: "pc", es: "ud" },
    name: { en: "bay leaf", es: "hoja de laurel" },
  },
];

const steps = {
  en: [
    "Chop the onion, garlic, and pepper.",
    "Warm some olive oil in a pot and sauté the vegetables until soft.",
    "Add the chopped potatoes and carrot.",
    "Stir in the washed lentils.",
    "Cover with water or stock, add bay leaf and salt to taste.",
    "Cook on medium heat until the potatoes and lentils are tender.",
    "Serve warm and enjoy with family.",
  ],
  es: [
    "Pica la cebolla, el ajo y el pimiento.",
    "Calienta un poco de aceite de oliva en una olla y sofríe las verduras hasta que estén tiernas.",
    "Añade las patatas y la zanahoria cortadas en trozos.",
    "Incorpora las lentejas previamente lavadas.",
    "Cubre con agua o caldo, añade laurel y sal al gusto.",
    "Cocina a fuego medio hasta que las patatas y las lentejas estén tiernas.",
    "Sirve caliente y disfruta en familia.",
  ],
};

const categories = [
  {
    id: "spoon",
    icon: "🍲",
    label: { es: "Platos de cuchara", en: "Spoon dishes" },
  },
  {
    id: "meat",
    icon: "🍖",
    label: { es: "Carnes y guisos", en: "Meat & stews" },
  },
  {
    id: "salad",
    icon: "🥗",
    label: { es: "Ensaladas y frescos", en: "Salads & fresh" },
  },
  {
    id: "eggs",
    icon: "🍳",
    label: { es: "Huevos y tortillas", en: "Eggs & tortillas" },
  },
  {
    id: "fish",
    icon: "🐟",
    label: { es: "Pescados y mariscos", en: "Fish & seafood" },
  },
  {
    id: "dessert",
    icon: "🧁",
    label: { es: "Postres caseros", en: "Homemade desserts" },
  },
];

function formatAmount(amount) {
  return amount % 1 === 0 ? amount.toString() : amount.toFixed(1);
}

export default function App() {
  const [language, setLanguage] = useState("es");
  const [showIntro, setShowIntro] = useState(true);
  const [servings, setServings] = useState(BASE_SERVINGS);

  const [photoUrl, setPhotoUrl] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newName, setNewName] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const t = copy[language];
  const factor = servings / BASE_SERVINGS;

  // Load shared messages and photo
  useEffect(() => {
    const loadData = async () => {
      try {
        const { data: msgData, error: msgError } = await supabase
          .from("messages")
          .select("*")
          .order("created_at", { ascending: false });

        if (msgError) {
          console.error("Error loading messages:", msgError);
        } else if (msgData) {
          setMessages(msgData);
        }

        const { data: publicData } = supabase.storage
          .from("photos")
          .getPublicUrl("lentejas/latest.jpg");

        if (publicData?.publicUrl) {
          setPhotoUrl(publicData.publicUrl);
        }
      } catch (err) {
        console.error("Error loading data:", err);
      }
    };

    loadData();
  }, []);

  const handleServingsChange = (delta) => {
    setServings((prev) => Math.max(1, Math.min(12, prev + delta)));
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { data, error } = await supabase.storage
        .from("photos")
        .upload("lentejas/latest.jpg", file, {
          cacheControl: "0",
          upsert: true,
        });

      console.log("UPLOAD RESULT:", { data, error });

      if (error) {
        console.error("Error uploading photo:", error);
        alert("Upload failed");
        return;
      }

      const { data: publicData } = supabase.storage
        .from("photos")
        .getPublicUrl("lentejas/latest.jpg");

      if (publicData?.publicUrl) {
        setPhotoUrl(publicData.publicUrl);
      }
    } catch (err) {
      console.error("Unexpected photo error:", err);
    }
  };

  const handleAddMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const payload = {
      name: newName.trim() || (language === "es" ? "Anónimo" : "Anonymous"),
      text: newMessage.trim(),
    };

    try {
      const { data, error } = await supabase
        .from("messages")
        .insert(payload)
        .select("*")
        .single();

      if (error) {
        console.error("Error inserting message:", error);
        return;
      }

      if (data) {
        setMessages((prev) => [data, ...prev].slice(0, 50));
        setNewName("");
        setNewMessage("");
      }
    } catch (err) {
      console.error("Unexpected message error:", err);
    }
  };

  if (showIntro) {
    return (
      <div className="app fade-in">
        <IntroScreen
          language={language}
          onChangeLanguage={setLanguage}
          onEnter={() => setShowIntro(false)}
        />
      </div>
    );
  }

  return (
    <div className="app fade-in">
      <header className="app-header">
        <button
          type="button"
          className="back-button"
          onClick={() => setShowIntro(true)}
        >
          ← {t.backToKitchen}
        </button>

        <div className="app-title-block">
          <h1 className="app-title">{t.title}</h1>
          <p className="app-subtitle">{t.subtitle}</p>
        </div>

        <div className="app-header-controls">
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>
      </header>

      <main className="app-main">
        <section className="recipe-layout">
          <article className="recipe-card soft-rise">
            <div className="recipe-top">
              <div className="servings">
                <div className="servings-header">
                  <span className="servings-label">{t.servingsLabel}</span>
                  <span className="servings-value">{servings}</span>
                </div>

                <div className="servings-controls">
                  <button
                    className="button round-button"
                    onClick={() => handleServingsChange(-1)}
                  >
                    –
                  </button>
                  <button
                    className="button round-button"
                    onClick={() => handleServingsChange(1)}
                  >
                    +
                  </button>
                </div>

                <p className="servings-hint">{t.servingsHint}</p>
              </div>

              <PlateIllustration />
            </div>

            <div className="recipe-content">
              <div className="recipe-column">
                <h2 className="section-title">{t.ingredientsTitle}</h2>
                <ul className="ingredients-list">
                  {ingredients.map((item) => (
                    <li key={item.id} className="ingredient-item">
                      <span className="ingredient-amount">
                        {formatAmount(item.amount * factor)}{" "}
                        {item.unit[language]}
                      </span>
                      <span className="ingredient-name">
                        {item.name[language]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="recipe-column">
                <h2 className="section-title">{t.stepsTitle}</h2>
                <ol className="steps-list">
                  {steps[language].map((step, index) => (
                    <li key={index} className="step-item soft-rise">
                      <span className="step-number">{index + 1}</span>
                      <span className="step-text">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>

          <aside className="side-panel soft-rise">
            <section className="side-section">
              <h2 className="section-title">{t.photoTitle}</h2>
              <p className="section-hint">{t.photoHint}</p>
              <label className="upload-label">
                <span>
                  📷 {language === "es" ? "Elegir foto" : "Choose photo"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="upload-input"
                />
              </label>

              {photoUrl && (
                <div className="photo-preview-wrapper fade-in">
                  <img
                    src={photoUrl}
                    alt="Family lentejas"
                    className="photo-preview"
                  />
                </div>
              )}
            </section>

            <section className="side-section family-corner">
              <h2 className="section-title">{t.familyCornerTitle}</h2>
              <p className="section-hint">{t.familyCornerIntro}</p>

              <form className="message-form" onSubmit={handleAddMessage}>
                <div className="message-form-row">
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    className="input"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                </div>

                <div className="message-form-row">
                  <textarea
                    placeholder={t.messagePlaceholder}
                    className="textarea"
                    rows={3}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                </div>

                <button
                  className="button primary-button soft-rise"
                  type="submit"
                >
                  {t.addMessage}
                </button>
              </form>

              <div className="message-list">
                {messages.length === 0 && (
                  <p className="section-hint">{t.noMessages}</p>
                )}

                {messages.map((msg) => (
                  <article key={msg.id} className="message-card soft-rise">
                    <div className="message-header">
                      <span className="message-name">{msg.name}</span>
                    </div>
                    <p className="message-text">{msg.text}</p>
                  </article>
                ))}
              </div>
            </section>
          </aside>
        </section>
      </main>
    </div>
  );
}

function LanguageToggle({ language, onChange }) {
  return (
    <div className="language-toggle">
      <button
        type="button"
        className={`chip ${language === "es" ? "chip--active" : ""}`}
        onClick={() => onChange("es")}
      >
        🇪🇸 ES
      </button>
      <button
        type="button"
        className={`chip ${language === "en" ? "chip--active" : ""}`}
        onClick={() => onChange("en")}
      >
        🇬🇧 EN
      </button>
    </div>
  );
}

function PlateIllustration() {
  return (
    <div className="plate-wrapper">
      <div className="plate">
        <div className="plate-inner">
          <div className="soup-surface" />
          <div className="soup-garnish soup-garnish--1" />
          <div className="soup-garnish soup-garnish--2" />
          <div className="soup-garnish soup-garnish--3" />
        </div>
      </div>
      <div className="steam steam--1" />
      <div className="steam steam--2" />
    </div>
  );
}

function IntroScreen({ language, onChangeLanguage, onEnter }) {
  const t = copy[language];
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    if (!showPhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowPhoto(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPhoto]);

  const handleCategoryClick = (cat) => {
    alert(
      language === "es"
        ? `Próximamente: más recetas de "${cat.label.es}".`
        : `Coming soon: more recipes for "${cat.label.en}".`
    );
  };

  return (
    <>
      <section className="intro">
        <div className="intro-inner soft-rise">
          <div className="intro-header-row">
            <div>
              <span className="intro-badge">🍲 {t.introKitchenTitle}</span>
              <h1 className="intro-title">{t.introKitchenTitle}</h1>
              <p className="intro-tagline">{t.introTagline}</p>
            </div>
            <LanguageToggle
              language={language}
              onChange={onChangeLanguage}
            />
          </div>

          <div className="intro-main">
            <div className="intro-photo-column">
              <button
                type="button"
                className="intro-photo-circle intro-photo-button"
                onClick={() => setShowPhoto(true)}
              >
                <img
                  src="/tere.jpg"
                  alt="Tere"
                  className="intro-photo-img"
                />
              </button>
              <span className="intro-signature">Tere</span>
            </div>

            <div className="intro-text-column">
              <p className="intro-description">{t.introDescription}</p>

              <div className="intro-today-card soft-rise">
                <span className="intro-today-label">{t.introTodayLabel}</span>
                <span className="intro-today-recipe">
                  {t.introTodayRecipe}
                </span>
              </div>

              <button
                className="button primary-button intro-button"
                type="button"
                onClick={onEnter}
              >
                {t.introStartButton}
              </button>
            </div>
          </div>

          <div className="intro-categories">
            <h2 className="intro-categories-title">{t.categoriesTitle}</h2>
            <p className="intro-categories-hint">{t.categoriesHint}</p>

            <div className="intro-categories-grid">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="intro-category-tile soft-rise"
                  onClick={() => handleCategoryClick(cat)}
                >
                  <span className="intro-category-icon">{cat.icon}</span>
                  <span className="intro-category-label">
                    {cat.label[language]}
                  </span>
                  <span className="intro-category-badge">
                    {t.comingSoon}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="intro-small-note">{t.introSmallNote}</p>
        </div>
      </section>

      {showPhoto && (
        <div
          className="intro-photo-overlay"
          onClick={() => setShowPhoto(false)}
        >
          <div
            className="intro-photo-overlay-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/tere.jpg"
              alt="Tere"
              className="intro-photo-overlay-img"
            />
          </div>
        </div>
      )}
    </>
  );
}
