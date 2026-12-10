import React, { useState } from "react";
import { primitives } from "@ds/tokens";
import { DsBadge, DsCard, DsTabs, useDsTokens } from "@ds/web";
import { Check, Copy } from "lucide-react";
import { copy, type Lang } from "../i18n.js";

interface TokensPageProps {
  lang: Lang;
}

interface TokenRow {
  path: string;
  cssVar: string;
  value: string;
  group: string;
}

export function TokensPage({ lang }: TokensPageProps) {
  const t = copy[lang];
  const tokens = useDsTokens();
  const [tier, setTier] = useState("semantics");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(text);
    setTimeout(() => setCopiedKey(null), 1400);
  };

  const semanticRows: TokenRow[] = [
    // bg
    { group: "bg", path: "tokens.bg.canvas", cssVar: "--ds-bg-canvas", value: tokens.bg.canvas },
    { group: "bg", path: "tokens.bg.surface", cssVar: "--ds-bg-surface", value: tokens.bg.surface },
    { group: "bg", path: "tokens.bg.subtle", cssVar: "--ds-bg-subtle", value: tokens.bg.subtle },
    { group: "bg", path: "tokens.bg.elevated", cssVar: "--ds-bg-elevated", value: tokens.bg.elevated },
    { group: "bg", path: "tokens.bg.overlay", cssVar: "--ds-bg-overlay", value: tokens.bg.overlay },
    // text
    { group: "text", path: "tokens.text.primary", cssVar: "--ds-text-primary", value: tokens.text.primary },
    { group: "text", path: "tokens.text.secondary", cssVar: "--ds-text-secondary", value: tokens.text.secondary },
    { group: "text", path: "tokens.text.muted", cssVar: "--ds-text-muted", value: tokens.text.muted },
    { group: "text", path: "tokens.text.inverse", cssVar: "--ds-text-inverse", value: tokens.text.inverse },
    { group: "text", path: "tokens.text.brand", cssVar: "--ds-text-brand", value: tokens.text.brand },
    // border
    { group: "border", path: "tokens.border.default", cssVar: "--ds-border-default", value: tokens.border.default },
    { group: "border", path: "tokens.border.strong", cssVar: "--ds-border-strong", value: tokens.border.strong },
    { group: "border", path: "tokens.border.focus", cssVar: "--ds-border-focus", value: tokens.border.focus },
    { group: "border", path: "tokens.border.error", cssVar: "--ds-border-error", value: tokens.border.error },
    // action
    { group: "action", path: "tokens.action.primary", cssVar: "--ds-action-primary", value: tokens.action.primary },
    { group: "action", path: "tokens.action.primaryHover", cssVar: "--ds-action-primary-hover", value: tokens.action.primaryHover },
    { group: "action", path: "tokens.action.primaryActive", cssVar: "--ds-action-primary-active", value: tokens.action.primaryActive },
    { group: "action", path: "tokens.action.primaryDisabled", cssVar: "--ds-action-primary-disabled", value: tokens.action.primaryDisabled },
    { group: "action", path: "tokens.action.secondaryBg", cssVar: "--ds-action-secondary-bg", value: tokens.action.secondaryBg },
    { group: "action", path: "tokens.action.link", cssVar: "--ds-action-link", value: tokens.action.link },
    // feedback
    { group: "feedback", path: "tokens.feedback.success.solid", cssVar: "--ds-feedback-success-solid", value: tokens.feedback.success.solid },
    { group: "feedback", path: "tokens.feedback.success.surface", cssVar: "--ds-feedback-success-surface", value: tokens.feedback.success.surface },
    { group: "feedback", path: "tokens.feedback.warning.solid", cssVar: "--ds-feedback-warning-solid", value: tokens.feedback.warning.solid },
    { group: "feedback", path: "tokens.feedback.warning.surface", cssVar: "--ds-feedback-warning-surface", value: tokens.feedback.warning.surface },
    { group: "feedback", path: "tokens.feedback.danger.solid", cssVar: "--ds-feedback-danger-solid", value: tokens.feedback.danger.solid },
    { group: "feedback", path: "tokens.feedback.danger.surface", cssVar: "--ds-feedback-danger-surface", value: tokens.feedback.danger.surface },
    { group: "feedback", path: "tokens.feedback.info.solid", cssVar: "--ds-feedback-info-solid", value: tokens.feedback.info.solid },
    { group: "feedback", path: "tokens.feedback.info.surface", cssVar: "--ds-feedback-info-surface", value: tokens.feedback.info.surface },
  ];

  const groups = ["bg", "text", "border", "action", "feedback"];
  const activeBrandScale = primitives.brands[tokens.brand];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <DsBadge tone="brand">{tokens.brand}</DsBadge>
          <DsBadge tone="neutral">{tokens.mode}</DsBadge>
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: tokens.text.primary }}>
          {t.tokensTitle}
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: tokens.text.secondary, maxWidth: 720, lineHeight: 1.6 }}>
          {t.tokensDesc}
        </p>
      </div>

      <DsTabs
        value={tier}
        onChange={setTier}
        items={[
          { id: "semantics", label: t.tabSemantics, badge: String(semanticRows.length) },
          { id: "primitives", label: t.tabPrimitives },
          { id: "components", label: t.tabComponents },
        ]}
      />

      {tier === "semantics" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {groups.map((grp) => (
            <div key={grp}>
              <h3
                style={{
                  margin: "0 0 10px",
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: tokens.text.muted,
                }}
              >
                {grp}
              </h3>
              <div
                style={{
                  border: `1px solid ${tokens.border.default}`,
                  borderRadius: tokens.radii.lg,
                  overflow: "hidden",
                  backgroundColor: tokens.bg.elevated,
                }}
              >
                {semanticRows
                  .filter((r) => r.group === grp)
                  .map((row, idx, arr) => {
                    const isCopied = copiedKey === row.path;
                    return (
                      <button
                        key={row.path}
                        type="button"
                        onClick={() => handleCopy(row.path)}
                        style={{
                          width: "100%",
                          display: "grid",
                          gridTemplateColumns: "36px minmax(0, 1.4fr) minmax(0, 1.2fr) auto auto",
                          alignItems: "center",
                          gap: 12,
                          padding: "10px 14px",
                          background: "transparent",
                          border: "none",
                          borderBottom:
                            idx < arr.length - 1 ? `1px solid ${tokens.border.subtle}` : "none",
                          cursor: "pointer",
                          textAlign: "left",
                          color: tokens.text.primary,
                        }}
                      >
                        <span
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 6,
                            backgroundColor: row.value,
                            border: `1px solid ${tokens.border.strong}`,
                            display: "inline-block",
                          }}
                        />
                        <code style={{ fontSize: 12, fontWeight: 600 }}>{row.path}</code>
                        <code style={{ fontSize: 11, color: tokens.text.muted }}>{row.cssVar}</code>
                        <code style={{ fontSize: 12, color: tokens.text.secondary }}>{row.value}</code>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 11,
                            color: isCopied ? tokens.feedback.success.text : tokens.text.muted,
                          }}
                        >
                          {isCopied ? <Check size={13} /> : <Copy size={13} />}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      )}

      {tier === "primitives" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <DsCard title={`Brand Scale — ${activeBrandScale.label}`} subtitle="Tier 1 · Swapped by the top brand switcher">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 10 }}>
              {(["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"] as const).map((step) => {
                const hex = activeBrandScale[Number(step) as keyof typeof activeBrandScale] as string;
                return (
                  <div
                    key={step}
                    style={{
                      border: `1px solid ${tokens.border.default}`,
                      borderRadius: tokens.radii.md,
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ height: 42, backgroundColor: hex }} />
                    <div style={{ padding: "6px 8px", fontSize: 11 }}>
                      <div style={{ fontWeight: 600, color: tokens.text.primary }}>
                        {tokens.brand}.{step}
                      </div>
                      <code style={{ color: tokens.text.muted }}>{hex}</code>
                    </div>
                  </div>
                );
              })}
            </div>
          </DsCard>

          <DsCard title="Spacing & Radii" subtitle="Shared numeric scale (px in web, dp in React Native)">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {Object.entries(primitives.spacing).map(([k, v]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12 }}>
                  <code style={{ width: 90, color: tokens.text.secondary }}>spacing[{k}]</code>
                  <code style={{ width: 48, color: tokens.text.muted }}>{v}px</code>
                  <div
                    style={{
                      height: 10,
                      width: Math.max(v * 3, 2),
                      borderRadius: 4,
                      backgroundColor: tokens.action.primary,
                    }}
                  />
                </div>
              ))}
            </div>
          </DsCard>
        </div>
      )}

      {tier === "components" && (
        <div className="docs-grid-2">
          <DsCard title="tokens.components.button" subtitle="Derived strictly from Tier 2">
            <pre style={{ fontSize: 12, color: tokens.text.secondary, lineHeight: 1.55 }}>
              {JSON.stringify(tokens.components.button, null, 2)}
            </pre>
          </DsCard>
          <DsCard title="tokens.components.input" subtitle="Shared by @ds/web & @ds/mobile">
            <pre style={{ fontSize: 12, color: tokens.text.secondary, lineHeight: 1.55 }}>
              {JSON.stringify(tokens.components.input, null, 2)}
            </pre>
          </DsCard>
        </div>
      )}
    </div>
  );
}
