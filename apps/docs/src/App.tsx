import React, { useEffect, useState } from "react";
import {
  createTokens,
  primitives,
  toCssVariables,
  type BrandId,
  type ThemeMode,
} from "@ds/tokens";
import { DsThemeProvider, useDsTokens } from "@ds/web";
import {
  BookOpen,
  ExternalLink,
  FileCode2,
  GitBranch,
  Layers,
  Moon,
  Palette,
  Sun,
} from "lucide-react";
import { componentDocs, type ComponentId } from "./data/componentsData.js";
import { copy, type Lang } from "./i18n.js";
import { ComponentPage } from "./pages/ComponentPage.js";
import { GovernancePage } from "./pages/GovernancePage.js";
import { OverviewPage } from "./pages/OverviewPage.js";
import { TokensPage } from "./pages/TokensPage.js";

const GITHUB_URL = "https://github.com/juanseruani-bit/multiplatform-design-system";
const PORTFOLIO_CASE_URL =
  "https://portfolio-plum-delta-el2gvdcqib.vercel.app/proyectos/design-system";

const BRAND_OPTIONS: { id: BrandId; label: string; dot: string }[] = [
  { id: "indigo", label: "Indigo", dot: primitives.brands.indigo[600] },
  { id: "emerald", label: "Emerald", dot: primitives.brands.emerald[600] },
  { id: "amber", label: "Amber", dot: primitives.brands.amber[600] },
];

function DocsShell({
  mode,
  setMode,
  brand,
  setBrand,
  lang,
  setLang,
}: {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  brand: BrandId;
  setBrand: (b: BrandId) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  const tokens = useDsTokens();
  const t = copy[lang];

  const [page, setPage] = useState<string>(() => {
    const hash = window.location.hash.replace(/^#/, "");
    return hash || "overview";
  });

  const navigate = (next: string) => {
    setPage(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash) setPage(hash);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navBtn = (id: string, label: string, icon?: React.ReactNode) => {
    const active = page === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => navigate(id)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "7px 10px",
          borderRadius: tokens.radii.sm,
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          fontSize: 13,
          fontWeight: active ? 600 : 500,
          backgroundColor: active ? tokens.action.secondaryBg : "transparent",
          color: active ? tokens.action.secondaryText : tokens.text.secondary,
          transition: "background-color 120ms ease",
        }}
      >
        {icon}
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: tokens.bg.canvas, color: tokens.text.primary }}>
      {/* Top sticky header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          height: 60,
          borderBottom: `1px solid ${tokens.border.default}`,
          backgroundColor: tokens.bg.canvas,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={() => navigate("overview")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 0,
              color: tokens.text.primary,
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                backgroundColor: tokens.action.primary,
                color: tokens.action.primaryText,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              Ds
            </span>
            <span style={{ fontWeight: 700, fontSize: 14 }}>{t.appTitle}</span>
          </button>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "2px 7px",
              borderRadius: 99,
              backgroundColor: tokens.bg.subtle,
              color: tokens.text.muted,
            }}
          >
            v1.1.0
          </span>
        </div>

        {/* Controls: Brand switcher, Light/Dark, ES/EN, Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div
            role="group"
            aria-label={t.brandLabel}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
              padding: 3,
              borderRadius: tokens.radii.md,
              border: `1px solid ${tokens.border.default}`,
              backgroundColor: tokens.bg.surface,
            }}
          >
            {BRAND_OPTIONS.map((opt) => {
              const active = brand === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBrand(opt.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 8px",
                    borderRadius: tokens.radii.sm,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? tokens.bg.canvas : "transparent",
                    color: active ? tokens.text.primary : tokens.text.muted,
                    boxShadow: active ? tokens.elevation.sm : "none",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: opt.dot,
                    }}
                  />
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMode(mode === "light" ? "dark" : "light")}
            aria-label="Toggle color theme"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 10px",
              borderRadius: tokens.radii.md,
              border: `1px solid ${tokens.border.default}`,
              backgroundColor: tokens.bg.surface,
              color: tokens.text.primary,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {mode === "light" ? <Moon size={14} /> : <Sun size={14} />}
            {mode === "light" ? t.modeDark : t.modeLight}
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            style={{
              padding: "6px 9px",
              borderRadius: tokens.radii.md,
              border: `1px solid ${tokens.border.default}`,
              backgroundColor: tokens.bg.surface,
              color: tokens.text.primary,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {lang.toUpperCase()}
          </button>

          <a
            href={PORTFOLIO_CASE_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: tokens.action.link,
              padding: "6px 8px",
            }}
          >
            {t.portfolioLink} <ExternalLink size={12} />
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              fontWeight: 600,
              color: tokens.text.secondary,
              padding: "6px 8px",
            }}
          >
            {t.githubLink} <ExternalLink size={12} />
          </a>
        </div>
      </header>

      {/* Main Layout */}
      <div className="docs-layout">
        <aside className="docs-sidebar">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: tokens.text.muted,
                  padding: "0 10px 6px",
                }}
              >
                {t.navFoundations}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {navBtn("overview", t.navOverview, <Layers size={14} />)}
                {navBtn("tokens", t.navTokens, <Palette size={14} />)}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: tokens.text.muted,
                  padding: "0 10px 6px",
                }}
              >
                {t.navComponents}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {componentDocs.map((c) =>
                  navBtn(`comp:${c.id}`, c.name, <FileCode2 size={14} />)
                )}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: tokens.text.muted,
                  padding: "0 10px 6px",
                }}
              >
                {t.navGovernance}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {navBtn("adrs", t.navAdrs, <BookOpen size={14} />)}
                {navBtn("releases", t.navReleases, <GitBranch size={14} />)}
              </div>
            </div>
          </div>
        </aside>

        <main className="docs-main">
          {page === "overview" && <OverviewPage lang={lang} onNavigate={navigate} />}
          {page === "tokens" && <TokensPage lang={lang} />}
          {page.startsWith("comp:") && (
            <ComponentPage
              componentId={page.replace("comp:", "") as ComponentId}
              lang={lang}
            />
          )}
          {page === "adrs" && <GovernancePage section="adrs" lang={lang} />}
          {page === "releases" && <GovernancePage section="releases" lang={lang} />}
        </main>
      </div>
    </div>
  );
}

export function App() {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [brand, setBrand] = useState<BrandId>("indigo");
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const tokens = createTokens({ mode, brand });
    const vars = toCssVariables(tokens);
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    root.style.colorScheme = mode;
  }, [mode, brand]);

  return (
    <DsThemeProvider mode={mode} brand={brand}>
      <DocsShell
        mode={mode}
        setMode={setMode}
        brand={brand}
        setBrand={setBrand}
        lang={lang}
        setLang={setLang}
      />
    </DsThemeProvider>
  );
}
