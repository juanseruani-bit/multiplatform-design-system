export type ComponentId =
  | "button"
  | "input"
  | "select"
  | "badge"
  | "alert"
  | "card"
  | "switch"
  | "tabs"
  | "dialog"
  | "table";

export interface PropSpec {
  name: string;
  type: string;
  defaultVal: string;
  description: { es: string; en: string };
}

export interface ComponentDoc {
  id: ComponentId;
  name: string;
  mobileName: string;
  category: "Actions" | "Inputs" | "Feedback" | "Data & Layout";
  summary: { es: string; en: string };
  tokensUsed: string[];
  webCode: string;
  mobileCode: string;
  doItems: { es: string[]; en: string[] };
  dontItems: { es: string[]; en: string[] };
  a11yNotes: { es: string[]; en: string[] };
  props: PropSpec[];
}

export const componentDocs: ComponentDoc[] = [
  {
    id: "button",
    name: "DsButton",
    mobileName: "DsButton (React Native)",
    category: "Actions",
    summary: {
      es: "Disparador de acciones primarias, secundarias, sutiles o destructivas. Consume tokens de acción y adapta la altura mínima según la plataforma.",
      en: "Trigger for primary, secondary, subtle, or destructive actions. Consumes action tokens and adapts minimum height per platform.",
    },
    tokensUsed: [
      "tokens.action.primary",
      "tokens.action.primaryHover",
      "tokens.action.primaryText",
      "tokens.action.primaryDisabled",
      "tokens.feedback.danger.solid",
      "tokens.border.focus",
    ],
    webCode: `import { DsButton } from "@ds/web";

export function Actions() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <DsButton variant="contained">Save changes</DsButton>
      <DsButton variant="outlined">Cancel</DsButton>
      <DsButton variant="danger">Delete item</DsButton>
    </div>
  );
}`,
    mobileCode: `import { DsButton } from "@ds/mobile";

export function Actions() {
  return (
    <>
      <DsButton label="Save changes" variant="contained" onPress={onSave} />
      <DsButton label="Cancel" variant="outlined" onPress={onCancel} />
      <DsButton label="Delete item" variant="danger" onPress={onDelete} />
    </>
  );
}`,
    doItems: {
      es: [
        "Usar una sola acción `contained` por vista o diálogo para marcar la jerarquía principal.",
        "Usar `loading` durante envíos asincrónicos para evitar dobles clics sin mover el layout.",
      ],
      en: [
        "Use a single `contained` button per view or dialog to establish clear hierarchy.",
        "Enable `loading` during async submissions to prevent duplicate requests without layout shift.",
      ],
    },
    dontItems: {
      es: [
        "No usar `danger` para cancelar formularios; reservarlo solo para acciones destructivas.",
        "No sobrescribir `backgroundColor` con colores hexadecimales fuera del contrato de tokens.",
      ],
      en: [
        "Do not use `danger` for passive cancel actions; reserve it for destructive operations.",
        "Do not override `backgroundColor` with raw hex values outside the token contract.",
      ],
    },
    a11yNotes: {
      es: [
        "Web: foco visible con anillo de 2px usando `tokens.border.focus` y `aria-busy` durante `loading`.",
        "Mobile: `minHeight: 44px` en tamaño `md`, `hitSlop={4}` y `accessibilityState={{ disabled, busy }}`.",
      ],
      en: [
        "Web: 2px `:focus-visible` ring via `tokens.border.focus` and `aria-busy` while loading.",
        "Mobile: 44px minimum height on `md`, `hitSlop={4}`, and `accessibilityState={{ disabled, busy }}`.",
      ],
    },
    props: [
      {
        name: "variant",
        type: '"contained" | "outlined" | "ghost" | "danger"',
        defaultVal: '"contained"',
        description: { es: "Jerarquía visual de la acción.", en: "Visual hierarchy of the action." },
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultVal: '"md"',
        description: { es: "Escala de altura (32/40/46 web · 40/44/52 mobile).", en: "Height scale (32/40/46 web · 40/44/52 mobile)." },
      },
      {
        name: "loading",
        type: "boolean",
        defaultVal: "false",
        description: { es: "Muestra spinner y deshabilita interacciones.", en: "Shows inline spinner and disables input." },
      },
      {
        name: "disabled",
        type: "boolean",
        defaultVal: "false",
        description: { es: "Aplica tokens de estado deshabilitado.", en: "Applies semantic disabled tokens." },
      },
    ],
  },
  {
    id: "input",
    name: "DsInput",
    mobileName: "DsInput (React Native)",
    category: "Inputs",
    summary: {
      es: "Campo de texto con etiqueta asociada, texto de ayuda y validación semántica de error compartida entre web y mobile.",
      en: "Text input with linked label, helper text, and semantic error validation shared across web and mobile.",
    },
    tokensUsed: [
      "tokens.bg.canvas",
      "tokens.bg.subtle",
      "tokens.border.strong",
      "tokens.border.focus",
      "tokens.border.error",
      "tokens.feedback.danger.text",
    ],
    webCode: `import { DsInput } from "@ds/web";

<DsInput
  label="Workspace slug"
  value={slug}
  onChange={setSlug}
  placeholder="design-ops"
  helperText="Lowercase letters and hyphens only."
/>`,
    mobileCode: `import { DsInput } from "@ds/mobile";

<DsInput
  label="Workspace slug"
  value={slug}
  onChangeText={setSlug}
  placeholder="design-ops"
  helperText="Lowercase letters and hyphens only."
/>`,
    doItems: {
      es: [
        "Incluir siempre un `label` visible; no depender solo del `placeholder`.",
        "Reemplazar el `helperText` por un mensaje de error accionable cuando falla la validación.",
      ],
      en: [
        "Always render a visible `label`; never rely solely on `placeholder` text.",
        "Replace `helperText` with a specific, actionable `error` message when validation fails.",
      ],
    },
    dontItems: {
      es: [
        "No marcar error solo cambiando el color del borde; acompañar siempre con texto.",
      ],
      en: [
        "Never signal an error with border color alone; always pair with text.",
      ],
    },
    a11yNotes: {
      es: [
        "Web: `htmlFor` + `aria-describedby` + `aria-invalid` generados automáticamente con `useId()`.",
        "Mobile: `minHeight: 44`, `placeholderTextColor` con contraste controlado y `accessibilityLabel`.",
      ],
      en: [
        "Web: `htmlFor`, `aria-describedby`, and `aria-invalid` wired automatically via `useId()`.",
        "Mobile: 44px minimum height, contrast-checked `placeholderTextColor`, and `accessibilityLabel`.",
      ],
    },
    props: [
      { name: "label", type: "string", defaultVal: "—", description: { es: "Etiqueta visible del campo.", en: "Visible field label." } },
      { name: "helperText", type: "string", defaultVal: "—", description: { es: "Guía breve bajo el campo.", en: "Short hint below the input." } },
      { name: "error", type: "string | boolean", defaultVal: "false", description: { es: "Estado y mensaje de error.", en: "Error state and message." } },
      { name: "disabled", type: "boolean", defaultVal: "false", description: { es: "Bloquea edición con `bg.subtle`.", en: "Locks input with `bg.subtle`." } },
    ],
  },
  {
    id: "select",
    name: "DsSelect",
    mobileName: "DsSelect (Action Sheet / Picker)",
    category: "Inputs",
    summary: {
      es: "Selector de opciones cerradas sobre MUI Select en web. En mobile, el patrón equivalente usa un bottom sheet táctil con los mismos tokens de superficie y borde.",
      en: "Controlled option picker built on MUI Select for web. On mobile, the equivalent pattern uses a touch bottom sheet with the exact same surface and border tokens.",
    },
    tokensUsed: [
      "tokens.bg.elevated",
      "tokens.border.default",
      "tokens.border.focus",
      "tokens.text.primary",
      "tokens.text.muted",
    ],
    webCode: `import { DsSelect } from "@ds/web";

<DsSelect
  label="Release channel"
  value={channel}
  onChange={setChannel}
  options={[
    { value: "stable", label: "Stable (recommended)" },
    { value: "canary", label: "Canary" },
  ]}
/>`,
    mobileCode: `// Mobile uses a native bottom-sheet picker styled
// with the same tokens.bg.elevated & tokens.border.default
import { DsListItem } from "@ds/mobile";

<DsListItem
  title="Release channel"
  subtitle={selectedLabel}
  onPress={openChannelSheet}
/>`,
    doItems: {
      es: [
        "Usar cuando existen entre 4 y 12 opciones conocidas.",
        "Mantener etiquetas cortas que no se corten en anchos reducidos.",
      ],
      en: [
        "Use when users pick from 4 to 12 known options.",
        "Keep option labels concise so they fit narrow containers.",
      ],
    },
    dontItems: {
      es: [
        "Para 2 o 3 opciones mutuamente excluyentes, preferir `DsTabs` o un grupo de radios.",
      ],
      en: [
        "For 2–3 mutually exclusive options, prefer `DsTabs` or radio buttons.",
      ],
    },
    a11yNotes: {
      es: [
        "Web: navegación completa con flechas, Enter y Escape provista por MUI 7.",
        "Mobile: evita dropdowns flotantes pequeños; abre selector nativo o sheet con filas de 56px.",
      ],
      en: [
        "Web: full keyboard navigation (Arrows, Enter, Escape) inherited from MUI 7.",
        "Mobile: avoids tiny floating popovers in favor of 56px touch rows in a sheet.",
      ],
    },
    props: [
      { name: "options", type: "DsSelectOption[]", defaultVal: "[]", description: { es: "Lista de `{ value, label, disabled? }`.", en: "Array of `{ value, label, disabled? }`." } },
      { name: "value", type: "string", defaultVal: '""', description: { es: "Valor seleccionado.", en: "Selected value." } },
      { name: "placeholder", type: "string", defaultVal: '"Select an option"', description: { es: "Texto cuando no hay selección.", en: "Placeholder text." } },
    ],
  },
  {
    id: "badge",
    name: "DsBadge",
    mobileName: "DsBadge (React Native)",
    category: "Feedback",
    summary: {
      es: "Indicador compacto de estado o categoría. Mapea directamente los 4 tonos de feedback más `brand` y `neutral`.",
      en: "Compact status or category indicator. Maps directly onto the 4 semantic feedback tones plus `brand` and `neutral`.",
    },
    tokensUsed: [
      "tokens.feedback.success.*",
      "tokens.feedback.warning.*",
      "tokens.feedback.danger.*",
      "tokens.feedback.info.*",
      "tokens.action.secondaryBg",
    ],
    webCode: `import { DsBadge } from "@ds/web";

<DsBadge tone="success" dot>Published</DsBadge>
<DsBadge tone="warning" variant="soft">Pending QA</DsBadge>
<DsBadge tone="brand" variant="solid">v1.1.0</DsBadge>`,
    mobileCode: `import { DsBadge } from "@ds/mobile";

<DsBadge label="Published" tone="success" dot />
<DsBadge label="Pending QA" tone="warning" variant="soft" />
<DsBadge label="v1.1.0" tone="brand" variant="solid" />`,
    doItems: {
      es: ["Usar 1 o 2 palabras claras para estados de lectura rápida."],
      en: ["Use 1–2 scannable words for quick status recognition."],
    },
    dontItems: {
      es: ["No usar `DsBadge` como botón interactivo; usar `DsButton` o filtros dedicados."],
      en: ["Do not use `DsBadge` as a clickable button; use `DsButton` instead."],
    },
    a11yNotes: {
      es: ["Todos los pares `surface / text` y `solid / onSolid` cumplen contraste ≥ 4.5:1 en claro y oscuro."],
      en: ["All `surface / text` and `solid / onSolid` pairs meet ≥ 4.5:1 contrast in both light and dark modes."],
    },
    props: [
      { name: "tone", type: '"neutral" | "brand" | "success" | "warning" | "danger" | "info"', defaultVal: '"neutral"', description: { es: "Significado semántico.", en: "Semantic meaning." } },
      { name: "variant", type: '"soft" | "solid" | "outlined"', defaultVal: '"soft"', description: { es: "Énfasis visual.", en: "Visual emphasis." } },
      { name: "dot", type: "boolean", defaultVal: "false", description: { es: "Punto de estado decorativo.", en: "Decorative status dot." } },
    ],
  },
  {
    id: "alert",
    name: "DsAlert",
    mobileName: "DsAlert (React Native)",
    category: "Feedback",
    summary: {
      es: "Banner contextual para comunicar validaciones, advertencias o cambios de estado sin bloquear el flujo principal.",
      en: "Contextual banner communicating status updates, warnings, or errors without blocking the workflow.",
    },
    tokensUsed: [
      "tokens.feedback.*.surface",
      "tokens.feedback.*.border",
      "tokens.feedback.*.text",
      "tokens.feedback.*.solid",
    ],
    webCode: `import { DsAlert } from "@ds/web";

<DsAlert
  tone="info"
  title="Release v1.1.0 available"
  description="Review the changelog before updating package.json."
/>`,
    mobileCode: `import { DsAlert } from "@ds/mobile";

<DsAlert
  tone="info"
  title="Release v1.1.0 available"
  description="Review the changelog before updating."
/>`,
    doItems: {
      es: ["Ubicar cerca de la sección afectada y explicar qué hacer a continuación."],
      en: ["Place near the relevant section and state the clear next step."],
    },
    dontItems: {
      es: ["No apilar más de dos alertas simultáneas en una misma pantalla."],
      en: ["Avoid stacking more than two alerts on screen at once."],
    },
    a11yNotes: {
      es: ["Web usa `role=\"status\"`; Mobile usa `accessibilityRole=\"alert\"` con botón de cierre con `hitSlop={8}`."],
      en: ["Web uses `role=\"status\"`; Mobile uses `accessibilityRole=\"alert\"` with an expanded dismiss `hitSlop={8}`."],
    },
    props: [
      { name: "tone", type: '"info" | "success" | "warning" | "danger"', defaultVal: '"info"', description: { es: "Severidad del mensaje.", en: "Message severity." } },
      { name: "title", type: "string", defaultVal: "—", description: { es: "Encabezado principal.", en: "Primary headline." } },
      { name: "onDismiss", type: "() => void", defaultVal: "—", description: { es: "Muestra botón de cierre.", en: "Renders dismiss button." } },
    ],
  },
  {
    id: "card",
    name: "DsCard",
    mobileName: "DsCard (React Native)",
    category: "Data & Layout",
    summary: {
      es: "Contenedor estructurado para agrupar información relacionada con cabecera, cuerpo y pie opcionales.",
      en: "Structured surface container grouping related data with optional header, body, and footer slots.",
    },
    tokensUsed: [
      "tokens.bg.elevated",
      "tokens.bg.surface",
      "tokens.border.default",
      "tokens.elevation.md",
    ],
    webCode: `import { DsCard, DsBadge } from "@ds/web";

<DsCard
  title="Web Backoffice"
  subtitle="5 micro-frontends"
  headerAction={<DsBadge tone="success">v1.1.0</DsBadge>}
>
  Pinned to git tag v1.1.0 with zero breaking changes.
</DsCard>`,
    mobileCode: `import { DsCard } from "@ds/mobile";

<DsCard title="Mobile Apps" subtitle="3 apps · 1 shared library">
  <Text>All apps share @ds/mobile and @ds/tokens.</Text>
</DsCard>`,
    doItems: {
      es: ["Usar `outlined` por defecto en interfaces densas y reservar `elevated` para bloques destacados."],
      en: ["Default to `outlined` on dense surfaces; reserve `elevated` for focal blocks."],
    },
    dontItems: {
      es: ["No anidar cards dentro de cards; usar divisores o `bg.surface` en su lugar."],
      en: ["Avoid nesting cards inside cards; use dividers or `bg.surface` instead."],
    },
    a11yNotes: {
      es: ["En modo oscuro las fronteras `border.default` mantienen separación clara donde las sombras pierden contraste."],
      en: ["In dark mode, `border.default` maintains clear surface separation where shadows are subtle."],
    },
    props: [
      { name: "variant", type: '"outlined" | "elevated" | "subtle"', defaultVal: '"outlined"', description: { es: "Estilo de superficie.", en: "Surface treatment." } },
      { name: "title", type: "string", defaultVal: "—", description: { es: "Título de la tarjeta.", en: "Card heading." } },
      { name: "footer", type: "ReactNode", defaultVal: "—", description: { es: "Zona inferior de acciones.", en: "Optional bottom action bar." } },
    ],
  },
  {
    id: "switch",
    name: "DsSwitch",
    mobileName: "DsSwitch (React Native)",
    category: "Inputs",
    summary: {
      es: "Control booleano de efecto inmediato para preferencias y configuraciones.",
      en: "Immediate-effect boolean toggle for preferences and feature settings.",
    },
    tokensUsed: [
      "tokens.action.primary",
      "tokens.action.primaryText",
      "tokens.border.strong",
      "tokens.text.primary",
    ],
    webCode: `import { DsSwitch } from "@ds/web";

<DsSwitch
  label="Strict token linting"
  description="Block PRs that introduce raw hex colors."
  checked={enabled}
  onChange={setEnabled}
/>`,
    mobileCode: `import { DsSwitch } from "@ds/mobile";

<DsSwitch
  label="Push notifications"
  description="Receive updates when a release tag ships."
  value={enabled}
  onValueChange={setEnabled}
/>`,
    doItems: {
      es: ["Usar cuando el cambio aplica inmediatamente sin requerir un botón Guardar."],
      en: ["Use when toggling takes immediate effect without a separate Save button."],
    },
    dontItems: {
      es: ["No usar en formularios con confirmación diferida; en esos casos usar checkbox."],
      en: ["Avoid inside deferred submit forms; use a checkbox instead."],
    },
    a11yNotes: {
      es: ["Toda la fila es clickeable/táctil (`minHeight: 44` en mobile) con `accessibilityRole=\"switch\"`."],
      en: ["Full row is interactive (44px min height on mobile) with `accessibilityRole=\"switch\"`."],
    },
    props: [
      { name: "label", type: "string", defaultVal: "—", description: { es: "Texto principal de la opción.", en: "Primary option label." } },
      { name: "checked / value", type: "boolean", defaultVal: "false", description: { es: "Estado activo.", en: "Checked state." } },
      { name: "disabled", type: "boolean", defaultVal: "false", description: { es: "Bloquea interacción.", en: "Disables toggle." } },
    ],
  },
  {
    id: "tabs",
    name: "DsTabs",
    mobileName: "DsTabs (React Native)",
    category: "Data & Layout",
    summary: {
      es: "Navegación horizontal entre vistas hermanas dentro de un mismo contexto.",
      en: "Horizontal navigation between sibling views within the same context.",
    },
    tokensUsed: [
      "tokens.components.tabs.indicator",
      "tokens.components.tabs.activeText",
      "tokens.components.tabs.inactiveText",
      "tokens.border.default",
    ],
    webCode: `import { DsTabs } from "@ds/web";

<DsTabs
  value={tab}
  onChange={setTab}
  items={[
    { id: "tokens", label: "Tokens", badge: "32" },
    { id: "props", label: "Props" },
    { id: "a11y", label: "Accessibility" },
  ]}
/>`,
    mobileCode: `import { DsTabs } from "@ds/mobile";

<DsTabs
  value={tab}
  onChange={setTab}
  items={[
    { id: "tokens", label: "Tokens" },
    { id: "props", label: "Props" },
  ]}
/>`,
    doItems: {
      es: ["Mantener entre 2 y 5 pestañas con etiquetas cortas de una o dos palabras."],
      en: ["Keep between 2 and 5 tabs with concise 1–2 word labels."],
    },
    dontItems: {
      es: ["No usar pestañas para pasos secuenciales obligatorios; usar un Stepper."],
      en: ["Do not use tabs for mandatory sequential steps; use a Stepper."],
    },
    a11yNotes: {
      es: ["Web implementa `tablist` con soporte de flechas; Mobile expone `accessibilityRole=\"tab\"` y `selected`."],
      en: ["Web implements arrow-key `tablist`; Mobile exposes `accessibilityRole=\"tab\"` and `selected` state."],
    },
    props: [
      { name: "items", type: "DsTabItem[]", defaultVal: "[]", description: { es: "Definición de pestañas.", en: "Tab items array." } },
      { name: "value", type: "string", defaultVal: "—", description: { es: "ID de la pestaña activa.", en: "Active tab ID." } },
    ],
  },
  {
    id: "dialog",
    name: "DsDialog",
    mobileName: "DsDialog (React Native Modal)",
    category: "Feedback",
    summary: {
      es: "Diálogo modal para confirmaciones críticas o tareas breves que requieren foco exclusivo.",
      en: "Modal dialog for critical confirmations or short focused tasks.",
    },
    tokensUsed: [
      "tokens.bg.elevated",
      "tokens.bg.overlay",
      "tokens.border.default",
      "tokens.feedback.danger.solid",
    ],
    webCode: `import { DsDialog } from "@ds/web";

<DsDialog
  open={open}
  onClose={() => setOpen(false)}
  tone="danger"
  title="Deprecate v1.0.0 tag?"
  description="Consumers pinned to v1.0.0 will see a warning."
  confirmLabel="Deprecate"
  onConfirm={handleDeprecate}
/>`,
    mobileCode: `import { DsDialog } from "@ds/mobile";

<DsDialog
  visible={visible}
  onClose={() => setVisible(false)}
  tone="danger"
  title="Sign out of session?"
  description="Unsaved drafts on this device will be cleared."
  confirmLabel="Sign out"
  onConfirm={handleSignOut}
/>`,
    doItems: {
      es: ["Usar verbos concretos en el botón de confirmación (`Publicar`, `Eliminar`) en vez de `Aceptar`."],
      en: ["Use specific verbs for the confirm button (`Publish`, `Delete`) rather than generic `OK`."],
    },
    dontItems: {
      es: ["No abrir diálogos desde otros diálogos ni meter formularios largos."],
      en: ["Avoid nested dialogs or multi-section forms inside a modal."],
    },
    a11yNotes: {
      es: ["Web atrapa el foco y cierra con `Escape` vía MUI Dialog; Mobile soporta `onRequestClose` para el botón atrás de Android."],
      en: ["Web traps focus and handles `Escape` via MUI Dialog; Mobile wires `onRequestClose` for Android back navigation."],
    },
    props: [
      { name: "open / visible", type: "boolean", defaultVal: "false", description: { es: "Controla visibilidad.", en: "Controls modal visibility." } },
      { name: "tone", type: '"default" | "danger"', defaultVal: '"default"', description: { es: "Tono del botón de confirmación.", en: "Confirm action tone." } },
    ],
  },
  {
    id: "table",
    name: "DsTable",
    mobileName: "DsListItem (Mobile Pattern)",
    category: "Data & Layout",
    summary: {
      es: "Ejemplo claro de ADR-002: en backoffice web los datos viven en `DsTable` (densidad configurable); en mobile se adaptan a filas táctiles `DsListItem` compartiendo los mismos tokens.",
      en: "A textbook example of ADR-002: web backoffice renders dense `DsTable` rows with configurable density, while mobile adapts to 56px touch-friendly `DsListItem` rows using the exact same tokens.",
    },
    tokensUsed: [
      "tokens.components.table.headerBg",
      "tokens.components.table.rowHoverBg",
      "tokens.border.default",
      "tokens.text.primary",
      "tokens.text.secondary",
    ],
    webCode: `import { DsTable, DsBadge } from "@ds/web";

<DsTable
  density="comfortable"
  rowKey={(r) => r.name}
  rows={frontends}
  columns={[
    { key: "name", header: "Frontend", render: (r) => r.name },
    { key: "tag", header: "Pinned tag", render: (r) => r.tag },
    { key: "status", header: "Status", render: (r) => <DsBadge tone="success">{r.status}</DsBadge> },
  ]}
/>`,
    mobileCode: `import { DsListItem, DsBadge } from "@ds/mobile";

{frontends.map((item) => (
  <DsListItem
    key={item.name}
    title={item.name}
    subtitle={item.tag}
    trailing={<DsBadge label={item.status} tone="success" />}
    onPress={() => openDetail(item)}
  />
))}`,
    doItems: {
      es: ["Usar densidad `compact` solo en pantallas operativas con alta densidad de columnas."],
      en: ["Use `compact` density only on high-density operational views."],
    },
    dontItems: {
      es: ["No forzar tablas de 6 columnas con scroll horizontal en pantallas mobile; mapear a `DsListItem`."],
      en: ["Never force 6-column horizontal-scroll tables on mobile; map to `DsListItem`."],
    },
    a11yNotes: {
      es: ["Usa marcado semántico `<table>`, `<thead>`, `<th>` en web; `DsListItem` garantiza altura mínima de 56px en mobile."],
      en: ["Uses semantic `<table>`, `<thead>`, `<th>` markup on web; `DsListItem` guarantees 56px touch rows on mobile."],
    },
    props: [
      { name: "columns", type: "DsTableColumn<T>[]", defaultVal: "[]", description: { es: "Definición tipada de columnas.", en: "Typed column definitions." } },
      { name: "density", type: '"comfortable" | "compact"', defaultVal: '"comfortable"', description: { es: "Padding vertical de filas.", en: "Row vertical density." } },
    ],
  },
];
