export interface AdrEntry {
  id: string;
  title: { es: string; en: string };
  date: string;
  context: { es: string; en: string };
  decision: { es: string; en: string };
  alternatives: { es: string[]; en: string[] };
  consequences: { es: string[]; en: string[] };
}

export interface ReleaseEntry {
  version: string;
  date: string;
  added: { es: string[]; en: string[] };
  changed: { es: string[]; en: string[] };
  fixed: { es: string[]; en: string[] };
}

export const adrs: AdrEntry[] = [
  {
    id: "ADR-001",
    title: {
      es: "Modelo de tokens en tres niveles (primitivos, semánticos y componentes)",
      en: "Three-tier token model (primitives, semantics, and components)",
    },
    date: "2026-08-12",
    context: {
      es: "Los componentes usaban valores hexadecimales directos y helpers como darken(color, 15). Cada ajuste visual requería recorrer múltiples repositorios y hacía inviable soportar modo oscuro o cambios de marca.",
      en: "Components relied on hardcoded hex values and runtime helpers like darken(color, 15). Any visual update required edits across multiple repos and blocked dark mode or rebranding.",
    },
    decision: {
      es: "Adoptar tres capas estrictas: Primitivos (paleta cruda), Semánticos por función (bg, text, border, action, feedback con pares claro/oscuro) y Tokens de componente. Ningún componente puede importar primitivos de color directamente.",
      en: "Adopt three strict layers: Primitives (raw scales), Semantic roles (bg, text, border, action, feedback with light/dark pairs), and Component tokens. Components must never reference raw color primitives.",
    },
    alternatives: {
      es: [
        "Usar solo la paleta por defecto de MUI — descartado porque no sirve para React Native ni expresa roles funcionales claros.",
        "Tokens planos sin capa semántica — descartado porque obliga a tocar componentes para habilitar modo oscuro.",
      ],
      en: [
        "Rely solely on MUI's default palette — rejected because it does not map to React Native or express clear functional roles.",
        "Flat tokens without a semantic layer — rejected because dark mode would require editing every component.",
      ],
    },
    consequences: {
      es: [
        "El modo oscuro se habilita desde el theme provider sin tocar ningún componente.",
        "Cambiar la identidad visual (marca) se reduce a intercambiar la escala primaria en Tier 1.",
        "Los PRs se revisan validando que no existan hexadecimales nuevos en packages/web o packages/mobile.",
      ],
      en: [
        "Dark mode ships from the theme provider with zero component changes.",
        "Rebranding is reduced to swapping the Tier 1 brand scale.",
        "PR reviews enforce zero raw hex colors inside packages/web and packages/mobile.",
      ],
    },
  },
  {
    id: "ADR-002",
    title: {
      es: "Dos bibliotecas separadas (Web en MUI 7 y Mobile en React Native) con tokens compartidos",
      en: "Two platform libraries (Web on MUI 7, Mobile on React Native) sharing one token contract",
    },
    date: "2026-08-19",
    context: {
      es: "El ecosistema incluye micro-frontends web densos en datos (tablas, filtros, formularios) y tres apps mobile con bibliotecas previamente duplicadas e inconsistentes.",
      en: "The product spans data-heavy web micro-frontends (tables, filters, forms) and three mobile apps that previously maintained three divergent UI libraries.",
    },
    decision: {
      es: "Unificar las apps mobile en una única biblioteca propia de React Native (@ds/mobile) y mantener una biblioteca web dedicada sobre MUI 7 (@ds/web). Ambas consumen @ds/tokens como única fuente de verdad.",
      en: "Consolidate mobile apps into one custom React Native library (@ds/mobile) and maintain a dedicated Web library on top of MUI 7 (@ds/web). Both consume @ds/tokens as their single source of truth.",
    },
    alternatives: {
      es: [
        "Una sola biblioteca universal con react-native-web — descartada porque penaliza tablas complejas de backoffice, accesibilidad web y teclado.",
        "Mantener una biblioteca por cada app mobile — descartada por duplicación de trabajo e inconsistencias de estados.",
      ],
      en: [
        "Single universal library via react-native-web — rejected due to poor ergonomics for dense web tables, keyboard navigation, and desktop accessibility.",
        "Keep separate libraries per mobile app — rejected due to duplicated fixes and drifting states.",
      ],
    },
    consequences: {
      es: [
        "En mobile, 3 bibliotecas se consolidaron en 1 con targets táctiles consistentes (≥ 44px).",
        "En web, se aprovecha la madurez accesible de MUI 7 para controles complejos sin reinventar popovers ni foco.",
        "El equipo comparte vocabulario de tokens y guías de uso aunque los binarios estén separados.",
      ],
      en: [
        "Mobile consolidated 3 libraries into 1 with consistent touch targets (≥ 44px).",
        "Web leverages MUI 7's mature accessibility primitives for complex controls.",
        "Design and engineering share one token vocabulary while respecting platform-native behavior.",
      ],
    },
  },
  {
    id: "ADR-003",
    title: {
      es: "Releases versionados por Git tag y adopción controlada por micro-frontend",
      en: "Tag-based versioned releases and opt-in adoption per frontend",
    },
    date: "2026-09-02",
    context: {
      es: "Al compartir bibliotecas entre 8 frontends con distintos calendarios de despliegue, empujar cambios en vivo a la rama principal rompía pantallas en equipos que estaban en medio de un release.",
      en: "With 8 consumer frontends shipping on independent schedules, pushing unversioned changes to main broke screens for teams mid-release.",
    },
    decision: {
      es: "Publicar cada release como un tag semántico de Git acompañado de notas estructuradas en Added / Changed / Fixed. Cada frontend apunta explícitamente a un tag en su package.json y actualiza mediante su propio PR.",
      en: "Ship every release as a semantic Git tag paired with Added / Changed / Fixed release notes. Consumer frontends pin an exact tag in package.json and upgrade in their own PR.",
    },
    alternatives: {
      es: [
        "Apuntar siempre a main / latest — descartado por riesgo de regresiones silenciosas antes de un despliegue.",
      ],
      en: [
        "Pin to main / latest — rejected due to silent visual regressions right before a product release.",
      ],
    },
    consequences: {
      es: [
        "Ninguna versión nueva rompe a ningún equipo sin su consentimiento explícito.",
        "El rollback es inmediato volviendo al tag anterior en package.json.",
        "Las migraciones grandes (como MUI 7) se validan pantalla por pantalla junto a QA antes de subir el tag.",
      ],
      en: [
        "No release breaks a consumer team unexpectedly.",
        "Rollback is a one-line tag revert in package.json.",
        "Major migrations (such as MUI 7) can be verified screen-by-screen with QA before bumping.",
      ],
    },
  },
];

export const releases: ReleaseEntry[] = [
  {
    version: "v1.1.0",
    date: "2026-11-18",
    added: {
      es: [
        "Soporte multi-brand en @ds/tokens (escalas Indigo, Emerald y Amber intercambiables en Tier 1).",
        "Componente DsTable en @ds/web con densidad comfortable y compact, y su contraparte táctil DsListItem en @ds/mobile.",
        "DsDialog con variante danger y tokens de overlay dedicados.",
      ],
      en: [
        "Multi-brand support in @ds/tokens (swappable Indigo, Emerald, and Amber Tier 1 scales).",
        "DsTable in @ds/web with comfortable/compact density and its touch counterpart DsListItem in @ds/mobile.",
        "DsDialog with danger tone and dedicated overlay semantic tokens.",
      ],
    },
    changed: {
      es: [
        "DsButton unifica estados loading y disabled usando tokens.action.primaryDisabled en web y mobile.",
        "Contraste de texto en modo oscuro ajustado a WCAG 2.2 AA en los tres temas de marca.",
      ],
      en: [
        "DsButton aligns loading and disabled states via tokens.action.primaryDisabled across web and mobile.",
        "Dark mode foreground contrast tuned to WCAG 2.2 AA across all three brand scales.",
      ],
    },
    fixed: {
      es: [
        "Anillo de foco visible (:focus-visible) en DsButton ghost y botón de cierre de DsAlert.",
        "Alineación vertical de helperText en DsInput cuando convive con estado de error.",
      ],
      en: [
        "Visible focus ring (:focus-visible) on ghost DsButton and DsAlert dismiss action.",
        "Helper text alignment on DsInput when toggling between helper and error states.",
      ],
    },
  },
  {
    version: "v1.0.0",
    date: "2026-10-01",
    added: {
      es: [
        "Release inicial de @ds/tokens con arquitectura de 3 niveles y pares Light / Dark.",
        "Biblioteca @ds/web sobre MUI 7 con componentes core: DsButton, DsInput, DsSelect, DsBadge, DsAlert, DsCard, DsSwitch y DsTabs.",
        "Biblioteca @ds/mobile en React Native consumiendo el mismo contrato @ds/tokens.",
      ],
      en: [
        "Initial @ds/tokens release with 3-tier architecture and Light / Dark semantic pairs.",
        "@ds/web library built on MUI 7 with core components: DsButton, DsInput, DsSelect, DsBadge, DsAlert, DsCard, DsSwitch, and DsTabs.",
        "@ds/mobile React Native library consuming the identical @ds/tokens contract.",
      ],
    },
    changed: {
      es: [
        "Se deprecan las referencias estáticas de estilo; el código versionado pasa a ser la única fuente de verdad.",
      ],
      en: [
        "Static design specs deprecated as source of truth in favor of versioned component code.",
      ],
    },
    fixed: {
      es: [
        "Normalización de radios de borde y altura mínima táctil (44px) en todas las interacciones mobile.",
      ],
      en: [
        "Normalized border radii and 44px minimum touch target height across all mobile controls.",
      ],
    },
  },
];

export const prChecklist = {
  es: [
    "Cero colores hexadecimales o rgb() escritos a mano dentro de packages/web o packages/mobile.",
    "Validado en modo Claro y modo Oscuro, y con al menos dos escalas de marca.",
    "Estados completos cubiertos: default, hover/pressed, focus-visible, disabled y error (si aplica).",
    "Accesibilidad verificada: contraste ≥ 4.5:1 en texto, roles ARIA / accessibilityRole y navegación por teclado en web.",
    "Entrada agregada en CHANGELOG.md bajo Added / Changed / Fixed y documentación actualizada en apps/docs.",
  ],
  en: [
    "Zero hardcoded hex or rgb() colors inside packages/web or packages/mobile.",
    "Verified in both Light and Dark mode, plus at least two brand scales.",
    "All states covered: default, hover/pressed, focus-visible, disabled, and error (when applicable).",
    "Accessibility checked: ≥ 4.5:1 text contrast, ARIA / accessibilityRole, and full keyboard support on web.",
    "CHANGELOG.md entry added under Added / Changed / Fixed and live docs updated in apps/docs.",
  ],
};
