import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Menu, X, ArrowRight, User, Sparkles, LogOut } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Charger les données de l'utilisateur au montage du composant
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Erreur de lecture du profil", e);
      }
    }
  }, []);

  // Handler Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="font-generalsans sticky top-0 z-[1000] h-[72px] w-full bg-[#DCEBD2]/90 backdrop-blur-md px-[4%]">
      <div className="relative mx-auto my-2 flex h-[56px] max-w-7xl items-center justify-between rounded-full bg-white px-4 shadow-[0_2px_14px_rgba(30,58,42,0.06)] md:px-6">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-80"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A2A] text-[13px] font-bold text-[#DDF58A]">
            E
          </span>
          <span className="text-base font-semibold tracking-tight text-[#121A15]">
            L'Expo
          </span>
        </div>

        {/* Navigation Desktop */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 tracking-tight text-black lg:flex">
          <NavLink to="/explorer">Découvrir les créations</NavLink>
          <NavLink to="/artisans">Nos Artisans</NavLink>
        </nav>

        {/* Actions à droite */}
        <div className="flex items-center gap-3 md:gap-6">
          {user ? (
            /* Utilisateur Connecté */
            <div className="hidden sm:flex items-center gap-3 bg-stone-50 py-1.5 px-3 rounded-full border border-stone-200">
              <div
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full object-cover border border-stone-200"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
                <span className="text-sm font-medium text-stone-800 max-w-[120px] truncate">
                  {user.name}
                </span>
              </div>

              {/* Bouton déconnexion rapide */}
              <button
                onClick={handleLogout}
                title="Se déconnecter"
                className="text-stone-400 hover:text-red-500 transition-colors p-1"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            /* Utilisateur Non-Connecté */
            <button
              onClick={() => navigate("/login")}
              className="hidden sm:flex items-center gap-2 text-[15px] font-normal tracking-tight text-black hover:text-stone-950 transition-colors cursor-pointer"
            >
              <span>Se connecter</span>
            </button>
          )}

          <button
            onClick={() => navigate("/dashboard")}
            className="group flex items-center gap-2 rounded-full bg-[#121A15] px-5 py-2 text-[14px] font-medium text-white transition-all cursor-pointer hover:bg-[#1E3A2A]"
          >
            {/* <span className="hidden xs:inline">Exposer mon travail</span> */}
            <span className="xs:hidden">Créer ma catalogue</span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-stone-50 text-stone-900 transition-colors hover:bg-stone-100"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        className={`absolute left-0 top-[72px] w-full bg-white p-6 shadow-xl transition-all duration-300 lg:hidden ${isMenuOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-10 opacity-0 pointer-events-none"
          }`}
      >
        <div className="flex flex-col gap-6">
          <NavLink to="/explorer" onClick={() => setIsMenuOpen(false)}>
            Découvrir les créations
          </NavLink>
          <NavLink to="/artisans" onClick={() => setIsMenuOpen(false)}>
            Nos Artisans
          </NavLink>

          <hr className="border-stone-100" />

          {user ? (
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 font-bold text-white">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-stone-900">
                    {user.name}
                  </span>
                  <span className="text-xs text-stone-400">{user.email}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="text-xs font-semibold text-red-500 uppercase tracking-wider"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                navigate("/login");
                setIsMenuOpen(false);
              }}
              className="text-left text-[15px] font-normal uppercase tracking-tight text-orange-600"
            >
              Se connecter
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, children, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      // style={{
      //   textDecoration: "none",
      //   color: "#666",
      //   fontSize: "15px",
      //   fontWeight: "500",
      //   transition: "color 0.2s",
      //   fontFamily: "'Quicksand', sans-serif",
      // }}
      className="text-[15px] font-normal tracking-tight text-black hover:text-stone-950"
    >
      {children}
    </Link>
  );
}