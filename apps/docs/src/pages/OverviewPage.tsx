import React from "react";
import { DsAlert, DsBadge, DsButton, DsCard, useDsTokens } from "@ds/web";
import { ArrowRight, GitBranch, Layers, Smartphone, Monitor } from "lucide-react";
import { copy, type Lang } from "../i18n.js";

interface OverviewPageProps {
  lang: Lang;
  onNavigate: (page: string) => void;
}

export function OverviewPage({ lang, onNavigate }: OverviewPageProps) {
  const t = copy[lang];
  const tokens = useDsTokens();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
      {/* Hero */}
      <section>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
          <DsBadge tone="brand" dot>
            {t.heroBadge}
          </DsBadge>
          <DsBadge tone="neutral" variant="outlined">
            v1.1.0
          </DsBadge>
        </div>

        <h1
          style={{
            margin: "0 0 12px",
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: tokens.text.primary,
          }}
        >
          {t.heroTitle}
        </h1>
        <p
          style={{
            margin: "0 0 24px",
            fontSize: 16,
            lineHeight: 1.65,
            color: tokens.text.secondary,
            maxWidth: 720,
          }}
        >
          {t.heroDesc}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <DsButton variant="contained" onClick={() => onNavigate("tokens")}>
            {t.navTokens} <ArrowRight size={15} />
          </DsButton>
          <DsButton variant="outlined" onClick={() => onNavigate("comp:button")}>
            {t.navComponents}
          </DsButton>
          <DsButton variant="ghost" onClick={() => onNavigate("adrs")}>
            {t.navAdrs}
          </DsButton>
        </div>
      </section>

      {/* Metrics */}
      <section className="docs-grid-3">
        {[
          { value: "2", label: t.statLibraries, sub: t.statLibrariesSub },
          { value: "3", label: t.statTokens, sub: t.statTokensSub },
          { value: "10", label: t.statComponents, sub: t.statComponentsSub },
        ].map((item) => (
          <DsCard key={item.label} variant="subtle">
            <div style={{ fontSize: 30, fontWeight: 700, color: tokens.action.link, lineHeight: 1.1 }}>
              {item.value}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text.primary, marginTop: 6 }}>
              {item.label}
            </div>
            <div style={{ fontSize: 12, color: tokens.text.muted, marginTop: 2 }}>{item.sub}</div>
          </DsCard>
        ))}
      </section>

      {/* Architecture diagram */}
      <section>
        <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: tokens.text.primary }}>
          {t.archTitle}
        </h2>
        <p style={{ margin: "0 0 20px", fontSize: 14, color: tokens.text.secondary, maxWidth: 720, lineHeight: 1.6 }}>
          {t.archDesc}
        </p>

        <div
          style={{
            border: `1px solid ${tokens.border.default}`,
            borderRadius: tokens.radii.lg,
            padding: 20,
            backgroundColor: tokens.bg.surface,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Shared token contract */}
          <div
            style={{
              padding: 16,
              borderRadius: tokens.radii.md,
              backgroundColor: tokens.action.secondaryBg,
              border: `1px solid ${tokens.action.primary}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Layers size={18} color={tokens.action.secondaryText} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: tokens.text.primary }}>
                  @ds/tokens (Tier 1 Primitives → Tier 2 Semantics → Tier 3 Components)
                </div>
                <div style={{ fontSize: 12, color: tokens.text.secondary }}>
                  bg · text · border · action · feedback · Light/Dark · Multi-brand
                </div>
              </div>
            </div>
            <DsBadge tone="brand" variant="solid">
              Single source of truth
            </DsBadge>
          </div>

          {/* Platform branches */}
          <div className="docs-grid-2">
            <DsCard
              title="@ds/web"
              subtitle={lang === "es" ? "Base: MUI 7 + CSS Variables" : "Base: MUI 7 + CSS Variables"}
              headerAction={<Monitor size={18} color={tokens.action.link} />}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: tokens.text.secondary }}>
                  {lang === "es"
                    ? "Pensada para backoffices densos (tablas, filtros, diálogos y teclado completo). Usada por 5 micro-frontends web."
                    : "Built for data-dense backoffice views (tables, filters, dialogs, full keyboard support). Consumed by 5 web micro-frontends."}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["MFE-1 Operations", "MFE-2 Billing", "MFE-3 Routing", "MFE-4 Analytics", "MFE-5 Admin"].map((mfe) => (
                    <DsBadge key={mfe} tone="neutral">
                      {mfe}
                    </DsBadge>
                  ))}
                </div>
              </div>
            </DsCard>

            <DsCard
              title="@ds/mobile"
              subtitle={lang === "es" ? "Base: React Native puro (3 → 1)" : "Base: Pure React Native (3 → 1)"}
              headerAction={<Smartphone size={18} color={tokens.action.link} />}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: tokens.text.secondary }}>
                  {lang === "es"
                    ? "Consolida 3 bibliotecas divergentes en 1 sola con control nativo de rendimiento y targets táctiles ≥ 44px."
                    : "Consolidates 3 divergent mobile libraries into 1 with native performance control and ≥ 44px touch targets."}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["App 1 · End-User", "App 2 · Field Staff", "App 3 · Logistics"].map((app) => (
                    <DsBadge key={app} tone="neutral">
                      {app}
                    </DsBadge>
                  ))}
                </div>
              </div>
            </DsCard>
          </div>
        </div>
      </section>

      {/* Live 3-tier token demonstration */}
      <section>
        <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: tokens.text.primary }}>
          {t.tierTitle}
        </h2>
        <p style={{ margin: "0 0 18px", fontSize: 14, color: tokens.text.secondary, maxWidth: 720, lineHeight: 1.6 }}>
          {t.tierDesc}
        </p>

        <div className="docs-grid-3" style={{ marginBottom: 16 }}>
          <DsCard title="1. Primitives" subtitle={`brand = "${tokens.brand}"`}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  backgroundColor: tokens.action.primary,
                  border: `1px solid ${tokens.border.default}`,
                  flexShrink: 0,
                }}
              />
              <code style={{ fontSize: 12, color: tokens.text.primary }}>
                {tokens.brand}[{tokens.mode === "light" ? "600" : "400"}] = {tokens.action.primary}
              </code>
            </div>
          </DsCard>

          <DsCard title="2. Semantics" subtitle={`mode = "${tokens.mode}"`}>
            <code style={{ fontSize: 12, color: tokens.action.link, display: "block", marginBottom: 4 }}>
              tokens.action.primary
            </code>
            <span style={{ fontSize: 12, color: tokens.text.muted }}>
              {lang === "es" ? "Describe la función, no el color." : "Describes intent, not raw color."}
            </span>
          </DsCard>

          <DsCard title="3. Component" subtitle="Web + Mobile">
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <DsButton size="sm" variant="contained">
                Primary
              </DsButton>
              <DsBadge tone="brand" dot>
                Synced
              </DsBadge>
            </div>
          </DsCard>
        </div>

        <DsAlert
          tone="info"
          title={
            lang === "es"
              ? "Gobernanza incluida en este repositorio"
              : "Governance included in this repository"
          }
          description={
            lang === "es"
              ? "Revisá la sección Decisiones (ADRs) y Releases para ver cómo se versiona y adopta cada cambio en los frontends."
              : "Explore the Decisions (ADRs) and Releases sections to see how changes are reviewed, tagged, and adopted safely."
          }
          action={
            <DsButton size="sm" variant="outlined" onClick={() => onNavigate("releases")}>
              <GitBranch size={14} /> {t.navReleases}
            </DsButton>
          }
        />
      </section>
    </div>
  );
}
