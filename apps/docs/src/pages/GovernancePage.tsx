import React from "react";
import { DsBadge, DsCard, useDsTokens } from "@ds/web";
import { Check, GitPullRequest, Tag } from "lucide-react";
import { adrs, prChecklist, releases } from "../data/governanceData.js";
import { copy, type Lang } from "../i18n.js";

interface GovernancePageProps {
  section: "adrs" | "releases";
  lang: Lang;
}

export function GovernancePage({ section, lang }: GovernancePageProps) {
  const t = copy[lang];
  const tokens = useDsTokens();

  if (section === "adrs") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: tokens.text.primary }}>
            {t.adrsTitle}
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: tokens.text.secondary, maxWidth: 740, lineHeight: 1.6 }}>
            {t.adrsDesc}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {adrs.map((adr) => (
            <DsCard
              key={adr.id}
              title={`${adr.id} — ${adr.title[lang]}`}
              subtitle={adr.date}
              headerAction={<DsBadge tone="success" dot>{t.statusAccepted}</DsBadge>}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 14, lineHeight: 1.6 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: tokens.text.muted, marginBottom: 4 }}>
                    {lang === "es" ? "Contexto" : "Context"}
                  </div>
                  <p style={{ margin: 0 }}>{adr.context[lang]}</p>
                </div>

                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: tokens.action.link, marginBottom: 4 }}>
                    {lang === "es" ? "Decisión" : "Decision"}
                  </div>
                  <p style={{ margin: 0, color: tokens.text.primary, fontWeight: 500 }}>{adr.decision[lang]}</p>
                </div>

                <div className="docs-grid-2">
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: tokens.text.muted, marginBottom: 4 }}>
                      {lang === "es" ? "Alternativas descartadas" : "Rejected alternatives"}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
                      {adr.alternatives[lang].map((alt) => (
                        <li key={alt}>{alt}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: tokens.text.muted, marginBottom: 4 }}>
                      {lang === "es" ? "Consecuencias" : "Consequences"}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4 }}>
                      {adr.consequences[lang].map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </DsCard>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div>
        <h1 style={{ margin: "0 0 8px", fontSize: 28, fontWeight: 700, color: tokens.text.primary }}>
          {t.releasesTitle}
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: tokens.text.secondary, maxWidth: 740, lineHeight: 1.6 }}>
          {t.releasesDesc}
        </p>
      </div>

      {/* Consumer package.json pinning */}
      <DsCard
        title={t.consumptionTitle}
        subtitle="package.json"
        headerAction={<Tag size={16} color={tokens.action.link} />}
        variant="subtle"
      >
        <pre
          style={{
            padding: 14,
            borderRadius: tokens.radii.md,
            backgroundColor: tokens.bg.canvas,
            border: `1px solid ${tokens.border.default}`,
            fontSize: 12,
            lineHeight: 1.6,
            color: tokens.text.primary,
          }}
        >
          <code>{`{
  "name": "@product/web-operations-mfe",
  "dependencies": {
    "@ds/tokens": "git+https://github.com/org/multiplatform-design-system.git#v1.1.0",
    "@ds/web":    "git+https://github.com/org/multiplatform-design-system.git#v1.1.0"
  }
}`}</code>
        </pre>
      </DsCard>

      {/* Changelog */}
      <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: tokens.text.primary }}>
          {t.changelogTitle}
        </h2>
        {releases.map((rel) => (
          <DsCard
            key={rel.version}
            title={rel.version}
            subtitle={rel.date}
            headerAction={
              <DsBadge tone={rel.version === "v1.1.0" ? "brand" : "neutral"}>
                {rel.version === "v1.1.0" ? "Latest tag" : "Archived tag"}
              </DsBadge>
            }
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Added", tone: "success" as const, items: rel.added[lang] },
                { label: "Changed", tone: "info" as const, items: rel.changed[lang] },
                { label: "Fixed", tone: "warning" as const, items: rel.fixed[lang] },
              ].map((group) => (
                <div key={group.label}>
                  <div style={{ marginBottom: 6 }}>
                    <DsBadge tone={group.tone}>{group.label}</DsBadge>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 4, lineHeight: 1.55 }}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </DsCard>
        ))}
      </section>

      {/* PR Checklist */}
      <DsCard
        title={t.prTitle}
        subtitle=".github/pull_request_template.md"
        headerAction={<GitPullRequest size={16} color={tokens.action.link} />}
      >
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {prChecklist[lang].map((item) => (
            <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, lineHeight: 1.55 }}>
              <Check size={16} color={tokens.feedback.success.solid} style={{ marginTop: 3, flexShrink: 0 }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </DsCard>
    </div>
  );
}
