import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Gem, Leaf, Palette, Scissors } from "lucide-react";

// Palette inspirée de la maquette : vert sauge, citron, noir-vert
const C = {
  frame: "#DCEBD2",
  sage: "#C6DBB8",
  sageDark: "#1E3A2A",
  lime: "#DDF58A",
  grey: "#F1F1EF",
  ink: "#121A15",
};

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        background: C.frame,
        padding: "84px 12px 12px",
        marginTop: -72, // le header se pose sur le hero
        fontFamily: "'General Sans', sans-serif",
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          background: "#fff",
          borderRadius: 32,
          padding: "40px 4% 28px",
          textAlign: "center",
        }}
      >
        {/* Pastilles décoratives (desktop) */}
        <Bubble className="left-[5%] top-[40px]" bg={C.lime} fg={C.ink}>
          <Leaf size={16} />
        </Bubble>
        <Bubble className="left-[11%] top-[120px]" bg="#fff" fg={C.sageDark} ring>
          <Scissors size={14} />
        </Bubble>
        <Bubble className="right-[9%] top-[50px]" bg={C.sageDark} fg="#fff" size={40}>
          <Palette size={16} />
        </Bubble>
        <Bubble className="right-[4%] top-[120px]" bg={C.lime} fg={C.ink}>
          <Gem size={14} />
        </Bubble>

        <h1
          style={{
            fontFamily: "'General Sans', sans-serif",
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: C.ink,
            maxWidth: 760,
            margin: "0 auto",
          }}
        >
          Offrez à votre savoir-faire la vitrine qu'il mérite.
        </h1>

        <p
          style={{
            color: "#6b716c",
            fontSize: 16,
            lineHeight: 1.6,
            maxWidth: 520,
            margin: "16px auto 22px",
          }}
        >
          Ne vous cachez plus derrière WhatsApp. Créez votre catalogue
          professionnel en 2 minutes et présentez vos créations au monde entier.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => navigate("/register")}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-[14px] font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: C.lime, color: C.ink, border: "none", cursor: "pointer" }}
          >
            Rejoindre la communauté
            <ArrowRight size={15} />
          </button>
          <button
            onClick={() => navigate("/explorer")}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-[14px] font-medium transition-colors hover:bg-stone-50"
            style={{ background: "#fff", color: C.ink, border: "1px solid #dcdcd8", cursor: "pointer" }}
          >
            Explorer les créations
          </button>
        </div>

        {/* Bento : uniquement des images */}
        <div className="mx-auto mt-8 grid max-w-[1040px] grid-cols-2 items-end gap-3 lg:grid-cols-[1fr_.62fr_1.4fr_.62fr_1fr]">
          <Photo
            src="/images/hero/tissage.jpg"
            alt="Tissu kenté aux motifs géométriques"
            className="col-span-2 h-[220px] lg:col-span-1 lg:h-[260px]"
            radius={24}
          />
          <Photo
            src="/images/hero/vannerie.jpg"
            alt="Détail de paniers en raphia tressé"
            className="h-[185px]"
            radius={24}
            zoom={2.2}
            position="50% 38%"
          />
          <Photo
            src="/images/hero/poterie.jpg"
            alt="Poteries en terre cuite et objets sculptés en bois"
            className="order-first col-span-2 h-[225px] cursor-pointer lg:order-none lg:col-span-1"
            radius={24}
            onClick={() => navigate("/explorer")}
          />
          <Photo
            src="/images/hero/poterie.jpg"
            alt="Détail d'une poterie ornée"
            className="h-[185px]"
            radius={24}
            zoom={2.4}
            position="85% 62%"
          />
          <Photo
            src="/images/hero/savoir-faire.jpg"
            alt="Mains d'un artisan tressant un panier"
            className="col-span-2 h-[220px] lg:col-span-1 lg:h-[260px]"
            radius="140px 140px 24px 24px"
          />
        </div>
      </div>
    </section>
  );
}

function Photo({ src, alt, className = "", radius, zoom = 1, position = "50% 50%", onClick }) {
  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{ borderRadius: radius }}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{
          objectPosition: position,
          transform: zoom > 1 ? `scale(${zoom})` : undefined,
          transformOrigin: position,
        }}
      />
    </div>
  );
}

function Bubble({ children, className = "", bg, fg, size = 34, ring = false }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute hidden items-center justify-center rounded-full lg:flex ${className}`}
      style={{
        width: size,
        height: size,
        background: bg,
        color: fg,
        boxShadow: ring ? "0 0 0 1px #d8e4d0" : "0 6px 16px rgba(30,58,42,0.15)",
      }}
    >
      {children}
    </div>
  );
}
