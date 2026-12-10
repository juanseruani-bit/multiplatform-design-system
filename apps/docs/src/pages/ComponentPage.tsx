import React, { useState } from "react";
import {
  DsAlert,
  DsBadge,
  DsButton,
  DsCard,
  DsDialog,
  DsInput,
  DsSelect,
  DsSwitch,
  DsTable,
  DsTabs,
  useDsTokens,
  type DsButtonSize,
  type DsButtonVariant,
} from "@ds/web";
import { Check, Copy, Monitor, Smartphone, X } from "lucide-react";
import { componentDocs, type ComponentId } from "../data/componentsData.js";
import { copy, type Lang } from "../i18n.js";

interface ComponentPageProps {
  componentId: ComponentId;
  lang: Lang;
}

const sampleFrontends = [
  { name: "Operations MFE", platform: "Web", tag: "v1.1.0", status: "Synced" },
  { name: "Billing MFE", platform: "Web", tag: "v1.1.0", status: "Synced" },
  { name: "Field Staff App", platform: "Mobile", tag: "v1.0.4", status: "Upgrade PR" },
];

export function ComponentPage({ componentId, lang }: ComponentPageProps) {
  const t = copy[lang];
  const tokens = useDsTokens();
  const doc = componentDocs.find((c) => c.id === componentId) ?? componentDocs[0];

  // Interactive playground states
  const [btnVariant, setBtnVariant] = useState<DsButtonVariant>("contained");
  const [btnSize, setBtnSize] = useState<DsButtonSize>("md");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);

  const [inputVal, setInputVal] = useState("design-ops");
  const [inputError, setInputError] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);

  const [selectVal, setSelectVal] = useState("stable");
  const [badgeVariant, setBadgeVariant] = useState<"soft" | "solid" | "outlined">("soft");
  const [badgeDot, setBadgeDot] = useState(true);

  const [alertDismissed, setAlertDismissed] = useState(false);
  const [switchOn, setSwitchOn] = useState(true);
  const [activeTab, setActiveTab] = useState("tokens");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTone, setDialogTone] = useState<"default" | "danger">("default");
  const [tableDensity, setTableDensity] = useState<"comfortable" | "compact">("comfortable");

  const [codeTab, setCodeTab] = useState("web");
  const [copiedCode, setCopiedCode] = useState(false);

  const activeCode = codeTab === "web" ? doc.webCode : doc.mobileCode;

  const copyCode = () => {
    navigator.clipboard?.writeText(activeCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1400);
  };

  const renderWebPlayground = () => {
    switch (doc.id) {
      case "button":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <DsButton
                variant={btnVariant}
                size={btnSize}
                loading={btnLoading}
                disabled={btnDisabled}
              >
                {lang === "es" ? "Guardar cambios" : "Save changes"}
              </DsButton>
              <DsButton variant="outlined" size={btnSize} disabled={btnDisabled}>
                {lang === "es" ? "Cancelar" : "Cancel"}
              </DsButton>
              <DsButton variant="ghost" size={btnSize} disabled={btnDisabled}>
                {lang === "es" ? "Ver diff" : "View diff"}
              </DsButton>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                paddingTop: 14,
                borderTop: `1px solid ${tokens.border.subtle}`,
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                {(["contained", "outlined", "ghost", "danger"] as DsButtonVariant[]).map((v) => (
                  <DsButton
                    key={v}
                    size="sm"
                    variant={btnVariant === v ? "contained" : "outlined"}
                    onClick={() => setBtnVariant(v)}
                  >
                    {v}
                  </DsButton>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {(["sm", "md", "lg"] as DsButtonSize[]).map((s) => (
                  <DsButton
                    key={s}
                    size="sm"
                    variant={btnSize === s ? "contained" : "ghost"}
                    onClick={() => setBtnSize(s)}
                  >
                    {s}
                  </DsButton>
                ))}
              </div>
              <DsSwitch label="loading" checked={btnLoading} onChange={setBtnLoading} />
              <DsSwitch label="disabled" checked={btnDisabled} onChange={setBtnDisabled} />
            </div>
          </div>
        );

      case "input":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 420 }}>
            <DsInput
              label={lang === "es" ? "Slug del workspace" : "Workspace slug"}
              value={inputVal}
              onChange={setInputVal}
              placeholder="design-ops"
              helperText={
                lang === "es"
                  ? "Solo letras minúsculas y guiones."
                  : "Lowercase letters and hyphens only."
              }
              error={
                inputError
                  ? lang === "es"
                    ? "El slug ya está en uso en otro frontend."
                    : "This slug is already used by another frontend."
                  : false
              }
              disabled={inputDisabled}
              required
            />
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <DsSwitch label="error" checked={inputError} onChange={setInputError} />
              <DsSwitch label="disabled" checked={inputDisabled} onChange={setInputDisabled} />
            </div>
          </div>
        );

      case "select":
        return (
          <div style={{ maxWidth: 360 }}>
            <DsSelect
              label={lang === "es" ? "Canal de release" : "Release channel"}
              value={selectVal}
              onChange={setSelectVal}
              helperText={
                lang === "es"
                  ? "Cada frontend fija su tag explícito en package.json."
                  : "Each frontend pins an explicit tag in package.json."
              }
              options={[
                { value: "stable", label: "v1.1.0 — Stable (Recommended)" },
                { value: "v1.0.4", label: "v1.0.4 — Maintenance" },
                { value: "canary", label: "v1.2.0-rc.1 — Canary" },
              ]}
            />
          </div>
        );

      case "badge":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <DsBadge tone="neutral" variant={badgeVariant} dot={badgeDot}>Neutral</DsBadge>
              <DsBadge tone="brand" variant={badgeVariant} dot={badgeDot}>Brand</DsBadge>
              <DsBadge tone="success" variant={badgeVariant} dot={badgeDot}>Synced</DsBadge>
              <DsBadge tone="warning" variant={badgeVariant} dot={badgeDot}>Pending QA</DsBadge>
              <DsBadge tone="danger" variant={badgeVariant} dot={badgeDot}>Deprecated</DsBadge>
              <DsBadge tone="info" variant={badgeVariant} dot={badgeDot}>v1.1.0</DsBadge>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              {(["soft", "solid", "outlined"] as const).map((v) => (
                <DsButton
                  key={v}
                  size="sm"
                  variant={badgeVariant === v ? "contained" : "outlined"}
                  onClick={() => setBadgeVariant(v)}
                >
                  {v}
                </DsButton>
              ))}
              <DsSwitch label="dot" checked={badgeDot} onChange={setBadgeDot} />
            </div>
          </div>
        );

      case "alert":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {!alertDismissed ? (
              <DsAlert
                tone="info"
                title={lang === "es" ? "Nueva versión v1.1.0 publicada" : "Release v1.1.0 published"}
                description={
                  lang === "es"
                    ? "Incluye soporte multi-brand sin cambios disruptivos."
                    : "Adds multi-brand support with zero breaking changes."
                }
                onDismiss={() => setAlertDismissed(true)}
              />
            ) : (
              <DsButton size="sm" variant="outlined" onClick={() => setAlertDismissed(false)}>
                {lang === "es" ? "Restaurar alerta" : "Restore alert"}
              </DsButton>
            )}
            <DsAlert
              tone="success"
              title={lang === "es" ? "Validación de tokens aprobada" : "Token lint check passed"}
            />
            <DsAlert
              tone="warning"
              title={lang === "es" ? "2 frontends aún en v1.0.4" : "2 frontends still on v1.0.4"}
            />
            <DsAlert
              tone="danger"
              title={lang === "es" ? "Color hexadecimal detectado en PR #48" : "Hardcoded hex detected in PR #48"}
            />
          </div>
        );

      case "card":
        return (
          <div className="docs-grid-2">
            <DsCard
              variant="outlined"
              title="Web Backoffice"
              subtitle="5 micro-frontends"
              headerAction={<DsBadge tone="success" dot>v1.1.0</DsBadge>}
              footer={<DsButton size="sm" variant="outlined">Inspect tag</DsButton>}
            >
              {lang === "es"
                ? "Consume @ds/web sobre MUI 7 con tokens semánticos."
                : "Consumes @ds/web on MUI 7 with semantic tokens."}
            </DsCard>
            <DsCard
              variant="elevated"
              title="Mobile Apps"
              subtitle="3 apps · 1 library"
              headerAction={<DsBadge tone="brand">React Native</DsBadge>}
              footer={<DsButton size="sm" variant="contained">Open spec</DsButton>}
            >
              {lang === "es"
                ? "Consume @ds/mobile con el mismo contrato de tokens."
                : "Consumes @ds/mobile with the identical token contract."}
            </DsCard>
          </div>
        );

      case "switch":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <DsSwitch
              label={lang === "es" ? "Bloqueo de colores hexadecimales en CI" : "Enforce zero-hex token rule in CI"}
              description={
                lang === "es"
                  ? "Rechaza automáticamente PRs con valores fuera de @ds/tokens."
                  : "Automatically flags PRs introducing raw colors outside @ds/tokens."
              }
              checked={switchOn}
              onChange={setSwitchOn}
            />
            <DsSwitch
              label={lang === "es" ? "Modo solo lectura (deshabilitado)" : "Read-only mode (disabled)"}
              checked={false}
              disabled
              onChange={() => {}}
            />
          </div>
        );

      case "tabs":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <DsTabs
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { id: "tokens", label: "Tokens", badge: "28" },
                { id: "web", label: "Web (MUI 7)" },
                { id: "mobile", label: "Mobile (RN)" },
              ]}
            />
            <div style={{ fontSize: 13, color: tokens.text.secondary, padding: "4px 2px" }}>
              {lang === "es" ? `Pestaña activa: ` : `Active tab: `}
              <strong>{activeTab}</strong>
            </div>
          </div>
        );

      case "dialog":
        return (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <DsButton
              variant="contained"
              onClick={() => {
                setDialogTone("default");
                setDialogOpen(true);
              }}
            >
              {lang === "es" ? "Abrir diálogo estándar" : "Open standard dialog"}
            </DsButton>
            <DsButton
              variant="danger"
              onClick={() => {
                setDialogTone("danger");
                setDialogOpen(true);
              }}
            >
              {lang === "es" ? "Abrir diálogo destructivo" : "Open destructive dialog"}
            </DsButton>
            <DsDialog
              open={dialogOpen}
              onClose={() => setDialogOpen(false)}
              tone={dialogTone}
              title={
                dialogTone === "danger"
                  ? lang === "es"
                    ? "¿Deprecar el tag v1.0.0?"
                    : "Deprecate tag v1.0.0?"
                  : lang === "es"
                    ? "Publicar release v1.1.0"
                    : "Publish release v1.1.0"
              }
              description={
                dialogTone === "danger"
                  ? lang === "es"
                    ? "Los frontends que apunten a v1.0.0 recibirán un aviso en el próximo build."
                    : "Frontends still pinned to v1.0.0 will receive a deprecation warning."
                  : lang === "es"
                    ? "Se generará el tag de Git y las notas de versión sin afectar a consumidores hasta que actualicen."
                    : "Creates the Git tag and release notes without breaking consumers until they opt in."
              }
              confirmLabel={dialogTone === "danger" ? "Deprecate" : "Publish"}
              onConfirm={() => setDialogOpen(false)}
            />
          </div>
        );

      case "table":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <DsButton
                size="sm"
                variant={tableDensity === "comfortable" ? "contained" : "outlined"}
                onClick={() => setTableDensity("comfortable")}
              >
                comfortable
              </DsButton>
              <DsButton
                size="sm"
                variant={tableDensity === "compact" ? "contained" : "outlined"}
                onClick={() => setTableDensity("compact")}
              >
                compact
              </DsButton>
            </div>
            <DsTable
              density={tableDensity}
              rowKey={(r) => r.name}
              rows={sampleFrontends}
              columns={[
                { key: "name", header: "Frontend", render: (r) => <strong>{r.name}</strong> },
                { key: "platform", header: "Platform", render: (r) => r.platform },
                { key: "tag", header: "Pinned tag", render: (r) => <code>{r.tag}</code> },
                {
                  key: "status",
                  header: "Status",
                  render: (r) => (
                    <DsBadge tone={r.status === "Synced" ? "success" : "warning"} dot>
                      {r.status}
                    </DsBadge>
                  ),
                },
              ]}
            />
          </div>
        );
    }
  };

  /**
   * Realistic mobile preview styled purely from the exact same @ds/tokens
   * values consumed by packages/mobile (React Native).
   */
  const renderMobilePreview = () => {
    const btn = tokens.components.button;
    return (
      <div
        style={{
          width: "100%",
          maxWidth: 320,
          margin: "0 auto",
          borderRadius: 26,
          border: `3px solid ${tokens.border.strong}`,
          backgroundColor: tokens.bg.canvas,
          padding: "14px 16px 18px",
          boxShadow: tokens.elevation.md,
        }}
      >
        {/* Status bar notch */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
            fontSize: 11,
            fontWeight: 600,
            color: tokens.text.muted,
          }}
        >
          <span>9:41</span>
          <span
            style={{
              width: 56,
              height: 5,
              borderRadius: 99,
              backgroundColor: tokens.border.default,
            }}
          />
          <span>@ds/mobile</span>
        </div>

        {/* Mobile component preview matching packages/mobile tokens */}
        {doc.id === "button" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                minHeight: btn.minHeightMobile.md,
                borderRadius: btn.radius,
                backgroundColor: btn.containedBg,
                color: btn.containedText,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Save changes (44px)
            </div>
            <div
              style={{
                minHeight: btn.minHeightMobile.md,
                borderRadius: btn.radius,
                border: `1px solid ${btn.outlinedBorder}`,
                color: btn.outlinedText,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Cancel
            </div>
          </div>
        )}

        {doc.id === "input" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: tokens.text.primary }}>
              Workspace slug
            </span>
            <div
              style={{
                minHeight: 44,
                borderRadius: tokens.components.input.radius,
                border: `2px solid ${tokens.border.focus}`,
                backgroundColor: tokens.bg.canvas,
                color: tokens.text.primary,
                display: "flex",
                alignItems: "center",
                padding: "0 12px",
                fontSize: 14,
              }}
            >
              {inputVal || "design-ops"}
            </div>
            <span style={{ fontSize: 11, color: tokens.text.muted }}>
              minHeight: 44dp · borderFocus
            </span>
          </div>
        )}

        {doc.id === "table" && (
          <div style={{ border: `1px solid ${tokens.border.default}`, borderRadius: 10, overflow: "hidden" }}>
            {sampleFrontends.map((r, idx) => (
              <div
                key={r.name}
                style={{
                  minHeight: 56,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: idx < sampleFrontends.length - 1 ? `1px solid ${tokens.border.default}` : "none",
                  backgroundColor: tokens.bg.canvas,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: tokens.text.primary }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: tokens.text.muted }}>{r.tag} · DsListItem</div>
                </div>
                <DsBadge tone={r.status === "Synced" ? "success" : "warning"} dot>
                  {r.status}
                </DsBadge>
              </div>
            ))}
          </div>
        )}

        {doc.id !== "button" && doc.id !== "input" && doc.id !== "table" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                padding: 12,
                borderRadius: tokens.radii.md,
                backgroundColor: tokens.bg.surface,
                border: `1px solid ${tokens.border.default}`,
                fontSize: 12,
                color: tokens.text.secondary,
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 600, color: tokens.text.primary, marginBottom: 4 }}>
                {doc.mobileName}
              </div>
              {lang === "es"
                ? "Usa useDsMobileTokens() con los mismos valores activos en pantalla."
                : "Consumes useDsMobileTokens() with the exact active tokens shown on screen."}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <DsBadge tone="brand">{tokens.brand}</DsBadge>
              <DsBadge tone="neutral">{tokens.mode}</DsBadge>
              <DsBadge tone="success">≥ 44px touch</DsBadge>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Header */}
      <div>
        <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
          <DsBadge tone="brand">{doc.category}</DsBadge>
          <DsBadge tone="neutral" variant="outlined">@ds/web</DsBadge>
          <DsBadge tone="neutral" variant="outlined">@ds/mobile</DsBadge>
        </div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: tokens.text.primary }}>
          {doc.name}
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: tokens.text.secondary, maxWidth: 740, lineHeight: 1.6 }}>
          {doc.summary[lang]}
        </p>
      </div>

      {/* Live Web Playground */}
      <DsCard title={t.playgroundTitle} variant="outlined">
        {renderWebPlayground()}
      </DsCard>

      {/* Platform Parity: Web vs Mobile + Tokens */}
      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: tokens.text.primary }}>
            {t.parityTitle}
          </h2>
          <DsBadge tone="info">{t.mobileNoteBadge}</DsBadge>
        </div>
        <p style={{ margin: "0 0 16px", fontSize: 14, color: tokens.text.secondary, lineHeight: 1.6 }}>
          {t.parityDesc}
        </p>

        <div className="docs-grid-2">
          <DsCard
            title={t.mobilePreview}
            subtitle={doc.mobileName}
            headerAction={<Smartphone size={16} color={tokens.action.link} />}
            variant="subtle"
          >
            {renderMobilePreview()}
          </DsCard>

          <DsCard
            title={lang === "es" ? "Código por plataforma" : "Platform Code"}
            headerAction={
              <DsButton size="sm" variant="ghost" onClick={copyCode}>
                {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                {copiedCode ? t.copied : t.copy}
              </DsButton>
            }
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <DsTabs
                value={codeTab}
                onChange={setCodeTab}
                items={[
                  { id: "web", label: t.codeWeb },
                  { id: "mobile", label: t.codeMobile },
                ]}
              />
              <pre
                style={{
                  padding: 14,
                  borderRadius: tokens.radii.md,
                  backgroundColor: tokens.bg.surface,
                  border: `1px solid ${tokens.border.default}`,
                  fontSize: 12,
                  lineHeight: 1.6,
                  color: tokens.text.primary,
                }}
              >
                <code>{activeCode}</code>
              </pre>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {doc.tokensUsed.map((tk) => (
                  <code
                    key={tk}
                    style={{
                      fontSize: 11,
                      padding: "2px 7px",
                      borderRadius: 5,
                      backgroundColor: tokens.action.secondaryBg,
                      color: tokens.action.secondaryText,
                    }}
                  >
                    {tk}
                  </code>
                ))}
              </div>
            </div>
          </DsCard>
        </div>
      </section>

      {/* Usage Guidelines */}
      <section>
        <h2 style={{ margin: "0 0 14px", fontSize: 20, fontWeight: 700, color: tokens.text.primary }}>
          {t.usageTitle}
        </h2>
        <div className="docs-grid-2">
          <DsCard variant="outlined" title={t.doLabel} headerAction={<Check size={16} color={tokens.feedback.success.solid} />}>
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8, lineHeight: 1.55 }}>
              {doc.doItems[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </DsCard>
          <DsCard variant="outlined" title={t.dontLabel} headerAction={<X size={16} color={tokens.feedback.danger.solid} />}>
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8, lineHeight: 1.55 }}>
              {doc.dontItems[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </DsCard>
        </div>
      </section>

      {/* Props & Accessibility */}
      <section className="docs-grid-2">
        <div>
          <h2 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 700, color: tokens.text.primary }}>
            {t.propsTitle}
          </h2>
          <DsTable
            density="compact"
            rowKey={(p) => p.name}
            rows={doc.props}
            columns={[
              { key: "name", header: "Prop", render: (p) => <code>{p.name}</code> },
              { key: "type", header: "Type", render: (p) => <code style={{ fontSize: 11 }}>{p.type}</code> },
              { key: "def", header: "Default", render: (p) => <code>{p.defaultVal}</code> },
            ]}
          />
        </div>

        <div>
          <h2 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 700, color: tokens.text.primary }}>
            {t.a11yTitle}
          </h2>
          <DsCard variant="subtle" headerAction={<Monitor size={16} color={tokens.text.muted} />}>
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8, lineHeight: 1.6 }}>
              {doc.a11yNotes[lang].map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </DsCard>
        </div>
      </section>
    </div>
  );
}
