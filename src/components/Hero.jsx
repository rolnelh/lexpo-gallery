import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Palette, Scissors, Sparkles } from "lucide-react";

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
        padding: "0 12px 12px",
        fontFamily: "'General Sans', sans-serif",
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          background: "#fff",
          borderRadius: 32,
          padding: "72px 4% 40px",
          textAlign: "center",
        }}
      >
        {/* Pastilles décoratives (desktop) */}
        <Bubble className="left-[5%] top-[60px]" bg={C.lime} fg={C.ink}>
          <Sparkles size={16} />
        </Bubble>
        <Bubble className="left-[11%] top-[170px]" bg="#fff" fg={C.sageDark} ring>
          <Scissors size={14} />
        </Bubble>
        <Bubble className="right-[9%] top-[70px]" bg={C.sageDark} fg="#fff" size={40}>
          <Palette size={16} />
        </Bubble>
        <Bubble className="right-[4%] top-[170px]" bg={C.lime} fg={C.ink}>
          <Sparkles size={14} />
        </Bubble>

        <h1
          style={{
            fontFamily: "'General Sans', sans-serif",
            fontSize: "clamp(2.3rem, 5.6vw, 4.2rem)",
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
            margin: "22px auto 30px",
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

        {/* Bento */}
        <div className="mx-auto mt-14 grid max-w-[1040px] grid-cols-2 items-end gap-3 text-left lg:grid-cols-[1fr_.62fr_1.4fr_.62fr_1fr]">
          {/* Carte mission */}
          <div
            className="col-span-2 flex flex-col justify-between overflow-hidden lg:col-span-1 lg:h-[300px]"
            style={{ background: C.sage, borderRadius: 24, color: C.sageDark }}
          >
            <img
              src="/images/hero/tissage.jpg"
              alt="Tissu kenté aux motifs géométriques"
              loading="lazy"
              className="h-[84px] w-full object-cover"
            />
            <div style={{ padding: 20 }}>
              <div style={{ width: 44, height: 2, background: C.sageDark, marginBottom: 14 }} />
              <p style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.35, margin: 0 }}>
                Notre mission : donner à chaque artisan une vitrine
                professionnelle, simple et durable.
              </p>
            </div>
          </div>

          {/* Stat 1 */}
          <Stat
            value="+500"
            label="artisans africains nous font confiance"
            bg={C.grey}
            fg={C.ink}
            className="h-[210px]"
          />

          {/* Image centrale */}
          <div
            className="relative order-first col-span-2 h-[250px] overflow-hidden lg:order-none lg:col-span-1"
            style={{ borderRadius: 24 }}
          >
            <div className="grid h-full grid-cols-2">
              <img
                src="/images/hero/poterie.jpg"
                alt="Poteries en terre cuite"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <img
                src="/images/hero/vannerie.jpg"
                alt="Paniers en raphia tressé"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <button
              onClick={() => navigate("/explorer")}
              className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold backdrop-blur-md"
              style={{ background: "rgba(255,255,255,0.78)", color: C.ink, border: "none", cursor: "pointer" }}
            >
              Voir les créations
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Stat 2 */}
          <Stat
            value="2 min"
            label="pour créer votre catalogue en ligne"
            bg={C.sage}
            fg={C.sageDark}
            className="h-[210px]"
          />

          {/* Portrait en arche */}
          <div
            className="col-span-2 h-[300px] overflow-hidden lg:col-span-1"
            style={{ borderRadius: "140px 140px 24px 24px" }}
          >
            <img
              src="/images/hero/savoir-faire.jpg"
              alt="Mains d'un artisan tressant un panier"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, bg, fg, className = "" }) {
  return (
    <div
      className={`flex flex-col justify-end ${className}`}
      style={{ background: bg, color: fg, borderRadius: 24, padding: 18 }}
    >
      <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, lineHeight: 1.35, opacity: 0.7, marginTop: 8 }}>{label}</div>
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
