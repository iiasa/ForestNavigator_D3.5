// ForestNavigator Deliverable D3.5 · data explorer.
//
// Sources of truth:
// - README.md of this repository: table descriptions, Δ and unit definitions,
//   parameter-set naming and the citation.
// - The CSV files themselves: row counts (data rows, header excluded), column
//   counts, byte sizes and column headers below were checked against
//   tables/*.csv. The 12 species, 3 regimes and 4 climates generate all 144
//   parameter sets; each set has one coefficients file and one MAI-class file.
// - tables/table19_calibration_all_parameter_sets.csv is fetched when a species
//   is opened and supplies the estimation, fit scores and acceptance of the
//   selected (management, climate) set.

const ACCELERATOR_BASE =
  "https://recon.iiasa.ac.at/forest-navigator/Model_outputs/Public_Outputs/ForestNavigator_D3.5/";
const ACCELERATOR_EXPLORER_BASE =
  "https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?created_by_user_id=all&show_hidden=false&folder=Model_outputs/Public_Outputs/ForestNavigator_D3.5";
const TABLE19_PATH = "tables/table19_calibration_all_parameter_sets.csv";

function fileUrl(path) {
  return `${ACCELERATOR_BASE}${path}`;
}

function acceleratorFolderUrl(path) {
  const dir = path.includes("/") ? `/${path.slice(0, path.lastIndexOf("/"))}` : "";
  return `${ACCELERATOR_EXPLORER_BASE}${dir}`;
}
const COEFFICIENTS_DIR = "g4m_parameter_sets/coefficients/";
const MAI_DIR = "g4m_parameter_sets/mai_class_levels/";
const CITATION =
  "Nakhavali, A., Lexer, M., Di Fulvio, F., Lessa Derci Augustynczik, A., Havlík, P., Minunno, F., Carter, S., Dalmonech, D., Collalti, A., Vangi, E., Hochhauer, C. and Pucher, C. (2026) D3.5 Spatially explicit mitigation potential from afforestation, restoration, and management in the EU. ForestNavigator Deliverable D3.5, grant agreement 101056875.";

const DELTA_DEFINITION =
  "Δ is the combined carbon difference between an AM option and BAU. It is the difference in living biomass carbon at the end of the simulation period plus the difference in carbon harvested over the period. Harvested carbon is counted when it leaves the forest. Deadwood, litter and soil carbon are not part of Δ.";
const UNIT_DEFINITION =
  "A unit is one forest type, stratum and BAU regime. The stratum is the elevation zone for PICUS and 3D-CMCC-FEM. PREBAS pools the zones and splits Finland at 64° N.";
const CLIMATE_DEFINITION =
  "The climates are the detrended reference climate (Ref., detrended) and the +2, +3 and +4 °C warming levels (gwl2, gwl3, gwl4). The management regimes of the parameter sets are no management (noman), BAU (bau) and AM (am).";
const FIT_DEFINITION =
  "MAI is the mean annual increment and CAI the current annual increment. Fit scores compare the calibrated G4M curves with the process based trajectories of MAI, CAI, diameter at breast height and height.";

// ---------------------------------------------------------------------------
// Result tables
// ---------------------------------------------------------------------------

const THEMES = [
  { id: "performance", label: "Performance", icon: "◎" },
  { id: "route1", label: "Route 1", icon: "♧" },
  { id: "route2", label: "Route 2", icon: "⇄" },
  { id: "calibration", label: "Calibration", icon: "◇" },
];

const TABLES = [
  {
    number: 5,
    file: "table05_g4m_performance.csv",
    theme: "performance",
    title: "G4M performance",
    summary:
      "Original (8 species) and calibrated (12 species) G4M against FRA 2025, inventories and process-based MAI.",
    description:
      "The original G4M (8 species) and the calibrated G4M (12 species) against FRA 2025, the national inventories and the process based MAI data.",
    rows: 9,
    cols: 3,
    bytes: 707,
    columns: [
      "Measure",
      "G4M 8 species, original parameters",
      "G4M 12 species, calibrated parameters",
    ],
    notes: [
      "Each row is one performance measure. The two value columns give the original G4M with 8 species and the calibrated G4M with 12 species. Units, where relevant, are given in the measure name.",
      FIT_DEFINITION,
    ],
  },
  {
    number: 6,
    file: "table06_g4m_living_biomass_change_by_category.csv",
    theme: "performance",
    title: "Living biomass change by category",
    summary:
      "Change in living biomass carbon 2020–2100 by forest category and climate, BAU runs of G4M (Gt C).",
    description:
      "Change in living biomass carbon from 2020 to 2100 by forest category and climate, BAU runs of G4M (Gt C).",
    rows: 4,
    cols: 7,
    bytes: 311,
    columns: [
      "Climate",
      "Existing managed forest",
      "New forest (afforestation)",
      "Set aside (10 %)",
      "30 % target",
      "Primary forest",
      "Total",
    ],
    notes: [
      "Rows are the present-day climate and the +2 °C (SSP1-2.6), +3 °C (SSP3-7.0) and +4 °C (SSP5-8.5) warming levels. Columns are the forest categories and their total.",
    ],
  },
  {
    number: 11,
    file: "table11_route1_am_minus_bau_by_country.csv",
    theme: "route1",
    title: "Route 1 · AM minus BAU by country",
    summary:
      "AM minus BAU in 2099 by country and option (Mt C), reference climate also in t C ha⁻¹.",
    description:
      "Route 1, AM minus BAU in 2099 by country and option (Mt C, reference climate also in t C ha⁻¹). excl. marks runs excluded by the forcing check and - marks no simulation.",
    rows: 75,
    cols: 9,
    bytes: 3637,
    columns: [
      "Country",
      "Option",
      "Stands",
      "Area (1,000 ha)",
      "Reference climate (Mt C)",
      "Reference climate (t C ha-1)",
      "+2 °C (Mt C)",
      "+3 °C (Mt C)",
      "+4 °C (Mt C)",
    ],
    notes: [
      "Route 1 scales the stand level difference to the mapped area of the forest types.",
      "excl. marks runs excluded by the forcing check and - marks no simulation.",
      DELTA_DEFINITION,
    ],
  },
  {
    number: 12,
    file: "table12_calibration_reference_set_levels.csv",
    theme: "calibration",
    title: "Reference-set MAI levels & fit",
    summary:
      "Class MAI levels and fit scores of the no management reference climate set, per species.",
    description:
      "Class MAI levels and fit scores of the no management reference climate set.",
    rows: 12,
    cols: 10,
    bytes: 821,
    columns: [
      "Species",
      "Very Low",
      "Low",
      "Medium",
      "High",
      "Very High",
      "MAI fit score",
      "CAI fit score",
      "DBH fit score",
      "Height fit score",
    ],
    notes: [
      "One row per species. The five class columns are MAI levels in t C ha⁻¹ yr⁻¹, from Very Low to Very High.",
      FIT_DEFINITION,
    ],
  },
  {
    number: 13,
    file: "table13_calibration_acceptance_by_regime.csv",
    theme: "calibration",
    title: "Acceptance by regime",
    summary:
      "Accepted sets and fit scores by management regime and climate, median and range over 12 species.",
    description:
      "Accepted sets and fit scores by management regime and climate, median and range over the 12 species.",
    rows: 12,
    cols: 7,
    bytes: 1332,
    columns: [
      "Management",
      "Climate",
      "Accepted",
      "MAI fit score",
      "CAI fit score",
      "DBH fit score",
      "Height fit score",
    ],
    notes: [
      "One row per management regime and climate. Accepted counts the accepted sets out of 12 species. Fit scores give the median, with the range over the 12 species in brackets.",
      CLIMATE_DEFINITION,
      FIT_DEFINITION,
    ],
  },
  {
    number: 14,
    file: "table14_calibration_very_high_level.csv",
    theme: "calibration",
    title: "Very High MAI level",
    summary:
      "MAI level of the Very High class of every set (t C ha⁻¹ yr⁻¹), by species, regime and climate.",
    description:
      "MAI level of the Very High class of every set (t C ha⁻¹ yr⁻¹).",
    rows: 12,
    cols: 13,
    bytes: 1105,
    columns: [
      "Species",
      "No management, Ref.",
      "No management, +2 °C",
      "No management, +3 °C",
      "No management, +4 °C",
      "BAU, Ref.",
      "BAU, +2 °C",
      "BAU, +3 °C",
      "BAU, +4 °C",
      "AM, Ref.",
      "AM, +2 °C",
      "AM, +3 °C",
      "AM, +4 °C",
    ],
    notes: [
      "One row per species and one column per management regime and climate, so the table covers all 144 sets.",
      CLIMATE_DEFINITION,
    ],
  },
  {
    number: 15,
    file: "table15_route2_am_minus_bau_by_country.csv",
    theme: "route2",
    title: "Route 2 · AM minus BAU by country",
    summary:
      "AM minus BAU in 2100 by country: living trees, harvested wood and total.",
    description:
      "Route 2, AM minus BAU in 2100 by country, living trees, harvested wood (cumulative over 2021–2100) and total.",
    rows: 19,
    cols: 10,
    bytes: 1193,
    columns: [
      "Country",
      "Managed area (Mha)",
      "Living trees (Mt C)",
      "Harvested wood (Mt C)",
      "Total (Mt C)",
      "Total (t C ha-1)",
      "All forest (Mt C)",
      "+2 °C (Mt C)",
      "+3 °C (Mt C)",
      "+4 °C (Mt C)",
    ],
    notes: [
      "Route 2 calibrates 144 growth parameter sets of the Global Forest Model (G4M) and compares paired AM and BAU runs of G4M.",
      "Harvested wood is cumulative over 2021–2100.",
    ],
  },
  {
    number: 16,
    file: "table16_route_comparison_per_hectare.csv",
    theme: "route2",
    title: "Route comparison per hectare",
    summary:
      "Per hectare estimates of the two routes in the baseline climates and their agreement (t C ha⁻¹).",
    description:
      "Per hectare estimates of the two routes in the baseline climates and their agreement (t C ha⁻¹).",
    rows: 18,
    cols: 8,
    bytes: 911,
    columns: [
      "Country",
      "Route 1, total",
      "Route 1, living trees",
      "Route 1, harvested wood",
      "Route 2, total",
      "Route 2, living trees",
      "Route 2, harvested wood",
      "Agreement",
    ],
    notes: [
      "Route 1 scales the stand level difference to the mapped area of the forest types. Route 2 calibrates 144 growth parameter sets of G4M and compares paired AM and BAU runs.",
      "Values are in t C ha⁻¹. Agreement says whether the two routes agree.",
    ],
  },
  {
    number: 17,
    file: "table17_stand_common_set_check.csv",
    theme: "route1",
    title: "Stand common-set check",
    summary:
      "Mean Δ in 2099 of the common stand set and of the remaining stands.",
    description:
      "Mean Δ in 2099 of the common stand set and of the remaining stands. The table covers 3D-CMCC-FEM in Italy under +2, +3 and +4 °C for the options AM1 to AM4.",
    rows: 12,
    cols: 8,
    bytes: 614,
    columns: [
      "Model",
      "Country",
      "Climate",
      "Option",
      "All stands",
      "Included",
      "Excluded",
      "Share excluded",
    ],
    notes: [DELTA_DEFINITION],
  },
  {
    number: 18,
    file: "table18_route1_by_model_country_option.csv",
    theme: "route1",
    title: "Route 1 by model, country & option",
    summary:
      "Δ in 2099 scaled to the mapped area by model, country and option (Mt C), with bootstrap interval.",
    description:
      "Δ in 2099 scaled to the mapped area by model, country and option (Mt C), with the interval of a cluster bootstrap over the sampling cells.",
    rows: 63,
    cols: 7,
    bytes: 3697,
    columns: [
      "Model",
      "Country",
      "Option",
      "Area (1,000 ha)",
      "Stands",
      "Reference climate",
      "+4 °C",
    ],
    notes: [
      "The climate columns give Δ in Mt C with the interval of a cluster bootstrap over the sampling cells in brackets. n.a. appears where no value is given.",
      DELTA_DEFINITION,
    ],
  },
  {
    number: 19,
    file: "table19_calibration_all_parameter_sets.csv",
    theme: "calibration",
    title: "All 144 parameter sets",
    summary:
      "Estimation method, fit scores, Very High level and acceptance of each of the 144 parameter sets.",
    description:
      "Estimation method, fit scores, Very High level and acceptance of each of the 144 parameter sets. This table supplies the fit and acceptance values shown for each parameter set.",
    rows: 144,
    cols: 12,
    bytes: 12500,
    columns: [
      "Species",
      "Management",
      "Climate",
      "Estimation",
      "MAI fit score",
      "CAI fit score",
      "DBH fit score",
      "Height fit score",
      "Very High level",
      "Level / bound",
      "Accepted",
      "Held-out MAI R²",
    ],
    notes: [
      "One row per parameter set: 12 species × 3 management regimes × 4 climates. Accepted is Yes for 142 sets and No for 2 sets. Held-out MAI R² is n.a. where no value is given.",
      CLIMATE_DEFINITION,
      FIT_DEFINITION,
    ],
  },
  {
    number: 21,
    file: "table21_stand_delta_by_unit.csv",
    theme: "route1",
    title: "Stand Δ by unit",
    summary:
      "Mean Δ in 2099 under the reference climate for every unit and option (t C ha⁻¹).",
    description:
      "Mean Δ in 2099 under the reference climate for every unit and option (t C ha⁻¹). Blank cells mean that no estimate is reported.",
    rows: 604,
    cols: 10,
    bytes: 37748,
    columns: [
      "Model",
      "Country",
      "Forest type",
      "Stratum",
      "BAU",
      "Stands",
      "AM1",
      "AM2",
      "AM3",
      "AM4",
    ],
    notes: [UNIT_DEFINITION, DELTA_DEFINITION],
  },
].map((table) => ({
  ...table,
  id: table.file,
  path: `tables/${table.file}`,
}));

// ---------------------------------------------------------------------------
// G4M parameter sets: 12 species × 3 management regimes × 4 climates
// ---------------------------------------------------------------------------

const SPECIES = [
  { latin: "Abies alba", common: "Silver fir", group: "Conifer" },
  { latin: "Betula pubescens", common: "Downy birch", group: "Broadleaf" },
  { latin: "Castanea sativa", common: "Sweet chestnut", group: "Broadleaf" },
  { latin: "Fagus sylvatica", common: "European beech", group: "Broadleaf" },
  { latin: "Larix decidua", common: "European larch", group: "Conifer" },
  { latin: "Picea abies", common: "Norway spruce", group: "Conifer" },
  { latin: "Pinus halepensis", common: "Aleppo pine", group: "Conifer" },
  { latin: "Pinus radiata", common: "Monterey pine", group: "Conifer" },
  { latin: "Pinus sylvestris", common: "Scots pine", group: "Conifer" },
  { latin: "Populus tremula", common: "European aspen", group: "Broadleaf" },
  { latin: "Quercus cerris", common: "Turkey oak", group: "Broadleaf" },
  { latin: "Quercus robur", common: "Pedunculate oak", group: "Broadleaf" },
].map((species) => {
  const slug = species.latin.replace(" ", "_");
  return { ...species, slug, id: slug };
});

const GROUPS = [
  { id: "Conifer", label: "Conifers", icon: "▲" },
  { id: "Broadleaf", label: "Broadleaves", icon: "❀" },
];

// `csv` is the label used in table19.
const MANAGEMENTS = [
  { id: "noman", label: "No management", csv: "No management" },
  { id: "bau", label: "BAU", csv: "BAU" },
  { id: "am", label: "Adaptive management", csv: "AM" },
];
const CLIMATES = [
  { id: "detrended", label: "Reference", csv: "Reference" },
  { id: "gwl2", label: "+2 °C", csv: "+2 °C" },
  { id: "gwl3", label: "+3 °C", csv: "+3 °C" },
  { id: "gwl4", label: "+4 °C", csv: "+4 °C" },
];

function paramSet(species, management, climate) {
  const slug = `${species.slug}__${management.id}__${climate.id}`;
  return {
    slug,
    species,
    management,
    climate,
    coefficientsPath: `${COEFFICIENTS_DIR}G4M_56_Parameters_${slug}.csv`,
    maiPath: `${MAI_DIR}MAI_Productivity_Levels_${slug}.csv`,
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

// RFC 4180 state machine: quoted fields may contain commas, line breaks and
// doubled quotes; records end with \n or \r\n; a trailing newline adds no record.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char !== '"') field += char;
      else if (text[i + 1] === '"') {
        field += '"';
        i++;
      } else inQuotes = false;
    } else if (char === '"' && field === "") inQuotes = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (inQuotes) throw new Error("unterminated quoted field");
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const csvCache = new Map();
function loadCsv(path) {
  if (!csvCache.has(path)) {
    const url = fileUrl(path);
    const request = fetch(url).then(async (res) => {
      if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
      return parseCsv(await res.text());
    });
    request.catch(() => csvCache.delete(path));
    csvCache.set(path, request);
  }
  return csvCache.get(path);
}

function toRecords(rows) {
  const [header, ...body] = rows;
  return body.map((row) => Object.fromEntries(header.map((name, index) => [name, row[index]])));
}

const LEADING_NUMBER = /^\s*([+-]?\d+(?:\.\d+)?)/;
const PLAIN_NUMBER = /^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i;

function leadingNumber(value) {
  const match = LEADING_NUMBER.exec(value);
  return match ? Number(match[1]) : null;
}

function isNumericColumn(body, index) {
  const cells = body.map((row) => row[index]).filter((cell) => cell !== "");
  return cells.length > 0 && cells.filter((cell) => PLAIN_NUMBER.test(cell)).length / cells.length >= 0.6;
}

function compareCells(a, b) {
  const numberA = leadingNumber(a);
  const numberB = leadingNumber(b);
  if (numberA !== null && numberB !== null) {
    return numberA - numberB || a.localeCompare(b, undefined, { numeric: true });
  }
  if (numberA !== null) return -1;
  if (numberB !== null) return 1;
  return a.localeCompare(b, undefined, { numeric: true });
}

function compactNumber(value) {
  return String(Number(Number(value).toPrecision(5)));
}

function formatInt(value) {
  return value.toLocaleString("en-US");
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function errorNotice(error) {
  return `<p class="notice notice--error" role="alert">Could not load the CSV file. ${escapeHtml(error.message)}</p>`;
}

function themeLabel(id) {
  return THEMES.find((theme) => theme.id === id).label;
}

function tableTitle(table) {
  return `Table ${pad2(table.number)} · ${table.title}`;
}

// ---------------------------------------------------------------------------
// State and DOM
// ---------------------------------------------------------------------------

const list = document.querySelector("#file-list");
const panel = document.querySelector("#detail-panel");
const search = document.querySelector("#search");
const themeNav = document.querySelector("#theme-nav");
const collectionSwitch = document.querySelector("#collection-switch");
const sortGroup = document.querySelector("#sort-group");
const resultCount = document.querySelector("#result-count");
const batchDownload = document.querySelector("#batch-download");
const batchSelectToggle = document.querySelector("#batch-select-toggle");
const batchClear = document.querySelector("#batch-clear");
const batchError = document.querySelector("#batch-error");
const archiveDownload = document.querySelector("#archive-download");

const SORTS = {
  tables: [
    { value: "number", label: "Table no." },
    { value: "name", label: "Name A–Z" },
  ],
  params: [
    { value: "name", label: "Name A–Z" },
    { value: "group", label: "Group" },
  ],
};

const state = {
  collection: "tables",
  theme: "all",
  group: "all",
  query: "",
  mgmt: "noman",
  climate: "detrended",
  sorts: { tables: "number", params: "name" },
  selected: { tables: TABLES[0].id, params: SPECIES[0].id },
  picked: { tables: new Set(), params: new Set() },
  selecting: false,
};
let detailRequestId = 0;
let renderedDetailKey = null;
let renderedSortCollection = null;
let renderedNavCollection = null;

function matchesQuery(haystack) {
  const text = haystack.join(" ").toLowerCase();
  return state.query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => text.includes(token));
}

function visibleTables() {
  const sort = state.sorts.tables;
  return TABLES.filter(
    (table) =>
      (state.theme === "all" || table.theme === state.theme) &&
      matchesQuery([
        `table ${table.number}`,
        table.title,
        table.file,
        table.summary,
        table.description,
        themeLabel(table.theme),
        ...table.columns,
      ]),
  ).sort((a, b) => (sort === "name" ? a.title.localeCompare(b.title) : a.number - b.number));
}

function visibleSpecies() {
  const sort = state.sorts.params;
  const groupIndex = (species) => GROUPS.findIndex((group) => group.id === species.group);
  return SPECIES.filter(
    (species) =>
      (state.group === "all" || species.group === state.group) &&
      matchesQuery([species.latin, species.common, species.group, species.slug]),
  ).sort((a, b) =>
    sort === "group"
      ? groupIndex(a) - groupIndex(b) || a.latin.localeCompare(b.latin)
      : a.latin.localeCompare(b.latin),
  );
}

function selectedSpecies() {
  return SPECIES.find((species) => species.id === state.selected.params);
}

function currentSet(species) {
  return paramSet(
    species,
    MANAGEMENTS.find((management) => management.id === state.mgmt),
    CLIMATES.find((climate) => climate.id === state.climate),
  );
}

function detailKey() {
  return state.collection === "tables"
    ? `tables:${state.selected.tables}`
    : `params:${state.selected.params}:${state.mgmt}:${state.climate}`;
}

// ---------------------------------------------------------------------------
// Chrome: sidebar nav (active collection only), sort pills
// ---------------------------------------------------------------------------

function navModel() {
  if (state.collection === "tables") {
    return {
      eyebrow: "Result tables",
      active: state.theme,
      items: [
        { value: "all", label: "All tables", icon: "▦", count: TABLES.length },
        ...THEMES.map((theme) => ({
          value: theme.id,
          label: theme.label,
          icon: theme.icon,
          count: TABLES.filter((table) => table.theme === theme.id).length,
        })),
      ],
    };
  }
  return {
    eyebrow: "G4M parameter sets",
    active: state.group,
    items: [
      { value: "all", label: "All species", icon: "▤", count: SPECIES.length },
      ...GROUPS.map((group) => ({
        value: group.id,
        label: group.label,
        icon: group.icon,
        count: SPECIES.filter((species) => species.group === group.id).length,
      })),
    ],
  };
}

function renderChrome() {
  const nav = navModel();
  if (renderedNavCollection !== state.collection) {
    themeNav.innerHTML =
      `<p class="eyebrow">${escapeHtml(nav.eyebrow)}</p>` +
      nav.items
        .map(
          (item) =>
            `<button type="button" class="category" data-filter="${escapeHtml(item.value)}"><span><span class="nav-icon">${item.icon}</span>${escapeHtml(item.label)}</span><span>${pad2(item.count)}</span></button>`,
        )
        .join("");
    renderedNavCollection = state.collection;
  }
  for (const button of themeNav.querySelectorAll(".category")) {
    const active = button.dataset.filter === nav.active;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  }

  collectionSwitch.querySelector(`input[value="${state.collection}"]`).checked = true;
  search.placeholder =
    state.collection === "tables" ? "Search tables, columns or themes…" : "Search species or groups…";

  if (renderedSortCollection !== state.collection) {
    sortGroup.innerHTML = `<legend>Sort</legend>${SORTS[state.collection]
      .map(
        ({ value, label }) =>
          `<label class="pill"><input type="radio" name="sort" value="${escapeHtml(value)}" /><span>${escapeHtml(label)}</span></label>`,
      )
      .join("")}`;
    renderedSortCollection = state.collection;
  }
  sortGroup.querySelector(`input[value="${state.sorts[state.collection]}"]`).checked = true;
}

// ---------------------------------------------------------------------------
// List
// ---------------------------------------------------------------------------

// Checkbox shown only in Select mode, at the left edge of a card.
function batchCheck(id, label) {
  if (!state.selecting) return "";
  const checked = state.picked[state.collection].has(id);
  return `<label class="batch-check"><input type="checkbox" data-pick="${escapeHtml(id)}" ${checked ? "checked" : ""} aria-label="Select ${escapeHtml(label)}" /></label>`;
}

function tableCard(table, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      ${batchCheck(table.id, tableTitle(table))}
      <button class="dataset-select" data-key="${escapeHtml(table.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon" aria-hidden="true">.csv</span>
        <span class="file-copy">
          <span class="file-title">${escapeHtml(tableTitle(table))}</span>
          <span class="file-description">${escapeHtml(table.summary)}</span>
          <span class="file-tags"><span>${escapeHtml(themeLabel(table.theme))}</span><span>${formatInt(table.rows)} rows</span><span>${table.cols} cols</span></span>
        </span>
      </button>
      <a class="row-download" href="${escapeHtml(fileUrl(table.path))}" aria-label="Download ${escapeHtml(table.file)}" title="Download CSV">↓</a>
    </div>`;
}

function speciesCard(species, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      ${batchCheck(species.id, species.latin)}
      <button class="dataset-select" data-key="${escapeHtml(species.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon file-icon--bundle" aria-hidden="true">.csv</span>
        <span class="file-copy">
          <span class="file-title"><em>${escapeHtml(species.latin)}</em> · ${escapeHtml(species.common)}</span>
          <span class="file-description">${escapeHtml(species.group)} · 3 management regimes × 4 climates</span>
          <span class="file-tags"><span>12 coefficients CSVs</span><span>12 MAI class CSVs</span></span>
        </span>
      </button>
      <button type="button" class="row-download" data-species-zip="${escapeHtml(species.id)}" aria-label="Download all 24 CSVs for ${escapeHtml(species.latin)} (.zip)" title="Download all 24 CSVs (.zip)">↓</button>
    </div>`;
}

function emptyState() {
  return '<div class="empty"><h2>No files found</h2><p>Try another search or category.</p><button type="button" id="reset">Clear filters</button></div>';
}

function render() {
  renderChrome();
  const isParams = state.collection === "params";
  const items = isParams ? visibleSpecies() : visibleTables();
  const total = isParams ? SPECIES.length : TABLES.length;
  resultCount.textContent = `${items.length} of ${total} ${isParams ? "species" : "result tables"}`;
  renderBatchBar();

  if (!items.length) {
    list.innerHTML = emptyState();
    panel.hidden = true;
    renderedDetailKey = null;
    detailRequestId++;
    return;
  }

  panel.hidden = false;
  if (!items.some((item) => item.id === state.selected[state.collection])) {
    state.selected[state.collection] = items[0].id;
  }
  const selectedId = state.selected[state.collection];
  const card = isParams ? speciesCard : tableCard;
  list.innerHTML = items.map((item) => card(item, item.id === selectedId)).join("");

  if (detailKey() !== renderedDetailKey) {
    renderedDetailKey = detailKey();
    renderDetail();
  }
  syncHash();
}

// ---------------------------------------------------------------------------
// Detail panel
// ---------------------------------------------------------------------------

function previewTable(header, body) {
  const numeric = header.map((_, index) => isNumericColumn(body, index));
  return `<div class="preview-table-wrap" tabindex="0"><table class="preview-table">
    <thead><tr>${header.map((name, index) => `<th scope="col" class="${numeric[index] ? "num" : ""}">${escapeHtml(name)}</th>`).join("")}</tr></thead>
    <tbody>${body
      .map(
        (row) =>
          `<tr>${row.map((cell, index) => `<td class="${numeric[index] ? "num" : ""}">${escapeHtml(cell)}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody></table></div>`;
}

function previewButton(label, path, title) {
  return `<button type="button" class="link-btn" data-modal-path="${escapeHtml(path)}" data-modal-title="${escapeHtml(title)}">${escapeHtml(label)} <span aria-hidden="true">⤢</span></button>`;
}

function acceleratorFolderLink(path, label = "View in Accelerator") {
  return `<a href="${escapeHtml(acceleratorFolderUrl(path))}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
}

function acceleratorFileLink(path, label) {
  return `<a href="${escapeHtml(fileUrl(path))}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
}

function linkRow(...links) {
  return `<div class="detail-link-row">${links.join('<span aria-hidden="true">·</span>')}</div>`;
}

function detailsBlock(summary, content, attributes = "") {
  return `<details class="detail-extra" ${attributes}><summary>${escapeHtml(summary)}</summary>${content}</details>`;
}

function citationBlock() {
  return detailsBlock(
    "Citation",
    `<p>${escapeHtml(CITATION)}</p><button type="button" class="link-btn" data-copy-citation>Copy citation</button>`,
  );
}

function metadataList(items) {
  return `<dl class="metadata">${items.map(([term, value]) => `<div><dt>${escapeHtml(term)}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function renderDetail() {
  if (state.collection === "tables") {
    renderTableDetail(TABLES.find((table) => table.id === state.selected.tables));
  } else {
    renderSpeciesDetail(selectedSpecies());
  }
}

function renderTableDetail(table) {
  detailRequestId++;
  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>Result table · ${escapeHtml(themeLabel(table.theme))}</span><span class="format">CSV</span></div>
      <h3>${escapeHtml(table.title)}</h3>
      <code class="filename">${escapeHtml(table.path)}</code>
      <p class="detail-description">${escapeHtml(table.description)}</p>
    </div>
    <div class="detail-body">
      ${metadataList([
        ["Report table", `Table ${pad2(table.number)}`],
        ["Dimensions", `${formatInt(table.rows)} rows × ${table.cols} cols`],
        ["File size", `${formatInt(table.bytes)} bytes`],
        ["Theme", escapeHtml(themeLabel(table.theme))],
      ])}
      ${detailsBlock("Columns", `<p>${escapeHtml(table.columns.join(", "))}</p>`)}
      ${detailsBlock("Definitions & notes", table.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join(""))}
      ${citationBlock()}
      <div class="detail-actions">
        <a class="download-button" href="${escapeHtml(fileUrl(table.path))}" aria-label="Download ${escapeHtml(table.file)}">Download CSV <span aria-hidden="true">↓</span></a>
      </div>
      ${linkRow(previewButton("Preview table", table.path, tableTitle(table)), acceleratorFolderLink(table.path, "View in Accelerator"))}
    </div>`;
}

function optionsHtml(options, selectedId) {
  return options
    .map(
      (option) =>
        `<option value="${escapeHtml(option.id)}" ${option.id === selectedId ? "selected" : ""}>${escapeHtml(option.label)}</option>`,
    )
    .join("");
}

function renderSpeciesDetail(species) {
  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>G4M species bundle · ${escapeHtml(species.group)}</span><span class="format">24 CSVs</span></div>
      <h3>${escapeHtml(species.latin)}</h3>
      <p class="detail-subtitle">${escapeHtml(species.common)} · 12 regime × climate combinations (2 CSVs each)</p>
    </div>
    <div class="detail-body">
      <div class="set-picker">
        <label>Management<select id="pick-mgmt">${optionsHtml(MANAGEMENTS, state.mgmt)}</select></label>
        <label>Climate<select id="pick-climate">${optionsHtml(CLIMATES, state.climate)}</select></label>
      </div>
      <div id="set-info"></div>
      ${citationBlock()}
      <div id="set-actions"></div>
    </div>`;
  renderSetSlots(currentSet(species));
}

const LOADING = "Loading…";

function setMetrics(values) {
  return metadataList([
    ["Estimation", values.estimation],
    ["Very High MAI", values.veryHigh],
    ["Fit (MAI · CAI · DBH · H)", values.fit],
    ["Status", values.status],
  ]);
}

// Fills everything that depends on the selected (management, climate) pair.
function renderSetSlots(set) {
  const requestId = ++detailRequestId;
  panel.querySelector("#set-info").innerHTML = `
    <div id="set-metrics">${setMetrics({ estimation: LOADING, veryHigh: LOADING, fit: LOADING, status: LOADING })}</div>
    ${detailsBlock(
      "MAI productivity classes",
      '<div id="mai-slot"><p class="notice">Loading MAI class levels…</p></div>',
      `id="mai-details" data-path="${escapeHtml(set.maiPath)}"`,
    )}
    ${detailsBlock(
      "Files & definitions",
      `<p><code>${escapeHtml(set.coefficientsPath)}</code><br />${acceleratorFileLink(set.coefficientsPath, "Coefficients on Accelerator")}</p>
       <p><code>${escapeHtml(set.maiPath)}</code><br />${acceleratorFileLink(set.maiPath, "MAI classes on Accelerator")}</p>
       <p>The coefficients file gives the 56 coefficients of the G4M growth functions. <code>Value</code> is the calibrated value and <code>Default_Value</code> the value of the original G4M. <code>Fitting_Status</code> tells whether a coefficient was fitted, kept fixed or updated.</p>
       <p>The MAI file gives the mean annual increment of the five productivity classes, Very Low to Very High, in t C ha⁻¹ yr⁻¹, t dry matter ha⁻¹ yr⁻¹ and m³ ha⁻¹ yr⁻¹.</p>`,
    )}`;
  panel.querySelector("#set-actions").innerHTML = `
    <div class="detail-actions">
      <a class="download-button" href="${escapeHtml(fileUrl(set.coefficientsPath))}">Download coefficients CSV <span aria-hidden="true">↓</span></a>
      <a class="detail-btn" href="${escapeHtml(fileUrl(set.maiPath))}">Download MAI class levels CSV <span aria-hidden="true">↓</span></a>
    </div>
    ${linkRow(
      previewButton("Preview coefficients", set.coefficientsPath, `${set.species.latin} · ${set.management.label} · ${set.climate.label} — coefficients`),
      previewButton("Preview MAI classes", set.maiPath, `${set.species.latin} · ${set.management.label} · ${set.climate.label} — MAI classes`),
      `<button type="button" class="link-btn" data-species-zip="${escapeHtml(set.species.id)}">Download all 24 CSVs (.zip) ↓</button>`,
    )}`;
  showSetMetrics(set, requestId);
}

async function showSetMetrics(set, requestId) {
  let html;
  try {
    const rows = await loadCsv(TABLE19_PATH);
    const row = toRecords(rows).find(
      (record) =>
        record.Species === set.species.latin &&
        record.Management === set.management.csv &&
        record.Climate === set.climate.csv,
    );
    const fit = [row["MAI fit score"], row["CAI fit score"], row["DBH fit score"], row["Height fit score"]];
    html = setMetrics({
      estimation: escapeHtml(row.Estimation),
      veryHigh: `${escapeHtml(Number(row["Very High level"]).toFixed(2))} t C ha⁻¹ yr⁻¹`,
      fit: fit.map((score) => escapeHtml(Number(score).toFixed(2))).join(" · "),
      status: row.Accepted === "Yes" ? "Accepted" : '<span class="status-no">Not accepted</span>',
    });
  } catch (error) {
    html = errorNotice(error);
  }
  if (requestId !== detailRequestId) return;
  panel.querySelector("#set-metrics").innerHTML = html;
}

function maiTable(records) {
  return previewTable(
    ["Class", "t C ha⁻¹ yr⁻¹", "t DM ha⁻¹ yr⁻¹", "m³ ha⁻¹ yr⁻¹"],
    records.map((record) => [
      record.Productivity_Class,
      compactNumber(record.MAI_tC_ha_yr),
      compactNumber(record.MAI_tDM_ha_yr),
      compactNumber(record.MAI_m3_ha_yr),
    ]),
  );
}

// The MAI class file is fetched only when the section is opened.
panel.addEventListener(
  "toggle",
  async (event) => {
    const details = event.target;
    if (details.id !== "mai-details" || !details.open || details.dataset.loaded) return;
    const requestId = detailRequestId;
    let html;
    try {
      html = maiTable(toRecords(await loadCsv(details.dataset.path)));
    } catch (error) {
      html = errorNotice(error);
    }
    if (requestId !== detailRequestId) return;
    details.querySelector("#mai-slot").innerHTML = html;
    details.dataset.loaded = "true";
  },
  true,
);

panel.addEventListener("change", (event) => {
  if (!event.target.matches(".set-picker select")) return;
  state.mgmt = panel.querySelector("#pick-mgmt").value;
  state.climate = panel.querySelector("#pick-climate").value;
  renderedDetailKey = detailKey();
  renderSetSlots(currentSet(selectedSpecies()));
  syncHash();
});

// ---------------------------------------------------------------------------
// Modal: full CSV preview
// ---------------------------------------------------------------------------

const modal = document.querySelector("#table-modal");
const modalSearch = document.querySelector("#modal-search");
const modalWrap = document.querySelector("#modal-table-wrap");
const modalCount = document.querySelector("#modal-count");
const modalState = { header: [], body: [], numeric: [], sortCol: -1, sortDir: 1, query: "" };
let modalRequestId = 0;

async function openModal(path, title) {
  const requestId = ++modalRequestId;
  modalSearch.value = "";
  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-path").textContent = path;
  document.querySelector("#modal-dims").textContent = LOADING;
  document.querySelector("#modal-download").setAttribute("href", fileUrl(path));
  modalCount.textContent = "";
  modalWrap.innerHTML = '<p class="notice">Loading CSV…</p>';
  if (!modal.open) modal.showModal();
  modalWrap.scrollTop = 0;

  let rows;
  try {
    rows = await loadCsv(path);
  } catch (error) {
    if (requestId !== modalRequestId) return;
    document.querySelector("#modal-dims").textContent = "";
    modalWrap.innerHTML = errorNotice(error);
    return;
  }
  if (requestId !== modalRequestId) return;
  const [header, ...body] = rows;
  Object.assign(modalState, {
    header,
    body,
    numeric: header.map((_, index) => isNumericColumn(body, index)),
    sortCol: -1,
    sortDir: 1,
    query: "",
  });
  document.querySelector("#modal-dims").textContent = `${formatInt(body.length)} rows × ${header.length} cols`;
  renderModalTable();
}

function renderModalTable() {
  const { header, body, numeric, sortCol, sortDir, query } = modalState;
  const needle = query.trim().toLowerCase();
  let rows = body.filter((row) => !needle || row.some((cell) => cell.toLowerCase().includes(needle)));
  if (sortCol !== -1) {
    rows = [...rows].sort((a, b) => {
      if (a[sortCol] === "" || b[sortCol] === "") return (a[sortCol] === "") - (b[sortCol] === "");
      return sortDir * compareCells(a[sortCol], b[sortCol]);
    });
  }
  modalCount.textContent = `${formatInt(rows.length)} of ${formatInt(body.length)} rows`;
  modalWrap.innerHTML = `<table class="data-table">
    <thead><tr>${header
      .map((name, index) => {
        const sorted = index === sortCol;
        const ariaSort = sorted ? (sortDir === 1 ? "ascending" : "descending") : "none";
        return `<th scope="col" class="${numeric[index] ? "num" : ""}" aria-sort="${ariaSort}"><button type="button" class="th-sort" data-col="${index}">${escapeHtml(name)}<span class="sort-ind" aria-hidden="true">${sorted ? (sortDir === 1 ? "▲" : "▼") : "↕"}</span></button></th>`;
      })
      .join("")}</tr></thead>
    <tbody>${rows
      .map((row) => `<tr>${row.map((cell, index) => `<td class="${numeric[index] ? "num" : ""}">${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>${rows.length ? "" : '<p class="notice">No rows match.</p>'}`;
}

modalSearch.addEventListener("input", () => {
  modalState.query = modalSearch.value;
  renderModalTable();
});
modalWrap.addEventListener("click", (event) => {
  const button = event.target.closest("[data-col]");
  if (!button) return;
  const column = Number(button.dataset.col);
  modalState.sortDir = modalState.sortCol === column ? -modalState.sortDir : 1;
  modalState.sortCol = column;
  renderModalTable();
  modalWrap.querySelector(`[data-col="${column}"]`).focus();
});
document.querySelector("#modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

async function copyCitation(button) {
  try {
    await navigator.clipboard.writeText(CITATION);
    button.textContent = "Copied ✓";
  } catch {
    // The browser refuses clipboard writes when the permission is denied.
    button.textContent = "Copy failed";
  }
  setTimeout(() => {
    button.textContent = "Copy citation";
  }, 1800);
}

panel.addEventListener("click", (event) => {
  const preview = event.target.closest("[data-modal-path]");
  if (preview) openModal(preview.dataset.modalPath, preview.dataset.modalTitle);
  const copy = event.target.closest("[data-copy-citation]");
  if (copy) copyCitation(copy);
  const zip = event.target.closest("[data-species-zip]");
  if (zip) downloadSpeciesZip(zip);
});

// ---------------------------------------------------------------------------
// Batch ZIP downloads: files are fetched from Accelerator and zipped in the browser
// ---------------------------------------------------------------------------

const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let bit = 0; bit < 8; bit++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(data) {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) crc = CRC_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

// PKZIP 2.0 archive with every entry stored (method 0) and UTF-8 names.
// entries: [{ path: string, data: Uint8Array }]
function buildZip(entries) {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const files = entries.map(({ path, data }) => ({
    name: encoder.encode(path),
    data,
    crc: crc32(data),
  }));

  const localSize = files.reduce((sum, file) => sum + 30 + file.name.length + file.data.length, 0);
  const centralSize = files.reduce((sum, file) => sum + 46 + file.name.length, 0);
  const out = new Uint8Array(localSize + centralSize + 22);
  const view = new DataView(out.buffer);

  let offset = 0;
  for (const file of files) {
    file.offset = offset;
    view.setUint32(offset, 0x04034b50, true);
    view.setUint16(offset + 4, 20, true); // version needed
    view.setUint16(offset + 6, 0x0800, true); // UTF-8 file names
    view.setUint16(offset + 8, 0, true); // method: store
    view.setUint16(offset + 10, dosTime, true);
    view.setUint16(offset + 12, dosDate, true);
    view.setUint32(offset + 14, file.crc, true);
    view.setUint32(offset + 18, file.data.length, true); // compressed size
    view.setUint32(offset + 22, file.data.length, true); // uncompressed size
    view.setUint16(offset + 26, file.name.length, true);
    view.setUint16(offset + 28, 0, true); // extra field length
    out.set(file.name, offset + 30);
    out.set(file.data, offset + 30 + file.name.length);
    offset += 30 + file.name.length + file.data.length;
  }

  const centralOffset = offset;
  for (const file of files) {
    view.setUint32(offset, 0x02014b50, true);
    view.setUint16(offset + 4, 20, true); // version made by
    view.setUint16(offset + 6, 20, true); // version needed
    view.setUint16(offset + 8, 0x0800, true);
    view.setUint16(offset + 10, 0, true);
    view.setUint16(offset + 12, dosTime, true);
    view.setUint16(offset + 14, dosDate, true);
    view.setUint32(offset + 16, file.crc, true);
    view.setUint32(offset + 20, file.data.length, true);
    view.setUint32(offset + 24, file.data.length, true);
    view.setUint16(offset + 28, file.name.length, true);
    view.setUint16(offset + 30, 0, true); // extra field length
    view.setUint16(offset + 32, 0, true); // comment length
    view.setUint16(offset + 34, 0, true); // disk number start
    view.setUint16(offset + 36, 0, true); // internal attributes
    view.setUint32(offset + 38, 0, true); // external attributes
    view.setUint32(offset + 42, file.offset, true);
    out.set(file.name, offset + 46);
    offset += 46 + file.name.length;
  }

  view.setUint32(offset, 0x06054b50, true);
  view.setUint16(offset + 4, 0, true); // this disk
  view.setUint16(offset + 6, 0, true); // disk with the central directory
  view.setUint16(offset + 8, files.length, true);
  view.setUint16(offset + 10, files.length, true);
  view.setUint32(offset + 12, offset - centralOffset, true);
  view.setUint32(offset + 16, centralOffset, true);
  view.setUint16(offset + 20, 0, true); // comment length

  return new Blob([out], { type: "application/zip" });
}

const BATCH_CONCURRENCY = 8;

async function downloadBatch(paths, zipName, button) {
  const compact = button.classList.contains("row-download");
  const label = button.innerHTML;
  const show = (text) => {
    button.textContent = text;
  };
  const progress = (done) => show(compact ? `${done}/${paths.length}` : `Fetching ${done}/${paths.length}…`);

  batchError.hidden = true;
  batchError.innerHTML = "";
  button.disabled = true;
  button.dataset.busy = "true";
  button.classList.toggle("row-download--busy", compact);
  progress(0);

  let next = 0;
  let done = 0;
  let aborted = false;
  const entries = new Array(paths.length);
  async function worker() {
    while (!aborted && next < paths.length) {
      const index = next++;
      const url = fileUrl(paths[index]);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
      const data = new Uint8Array(await res.arrayBuffer());
      if (aborted) return; // another request failed; the button is already restored
      entries[index] = { path: paths[index], data };
      progress(++done);
    }
  }

  try {
    await Promise.all(Array.from({ length: Math.min(BATCH_CONCURRENCY, paths.length) }, worker));
    show(compact ? "…" : "Building ZIP…");
    const url = URL.createObjectURL(buildZip(entries));
    const link = document.createElement("a");
    link.href = url;
    link.download = zipName;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    aborted = true;
    batchError.innerHTML = errorNotice(error);
    batchError.hidden = false;
  } finally {
    button.innerHTML = label;
    button.classList.remove("row-download--busy");
    delete button.dataset.busy;
    button.disabled = false;
  }
}

function speciesPaths(species) {
  return MANAGEMENTS.flatMap((management) =>
    CLIMATES.flatMap((climate) => {
      const set = paramSet(species, management, climate);
      return [set.coefficientsPath, set.maiPath];
    }),
  );
}

function downloadSpeciesZip(button) {
  const species = SPECIES.find((item) => item.id === button.dataset.speciesZip);
  return downloadBatch(speciesPaths(species), `ForestNavigator_D3.5_${species.slug}.zip`, button);
}

// Items covered by the batch button: the checked ones in Select mode, otherwise
// everything the active filter and search show.
function batchItems() {
  const isParams = state.collection === "params";
  if (!state.selecting) return isParams ? visibleSpecies() : visibleTables();
  const picked = state.picked[state.collection];
  return (isParams ? SPECIES : TABLES).filter((item) => picked.has(item.id));
}

function renderBatchBar() {
  const isParams = state.collection === "params";
  const count = batchItems().length;
  const picked = state.picked[state.collection];
  if (!batchDownload.dataset.busy) {
    batchDownload.textContent = isParams
      ? state.selecting
        ? `Download ${count} species · ${count * 24} CSVs (.zip) ↓`
        : `Download ${count * 24} CSVs (.zip) ↓`
      : `Download ${count} ${count === 1 ? "table" : "tables"} (.zip) ↓`;
    batchDownload.disabled = count === 0;
  }
  batchSelectToggle.textContent = state.selecting ? "Done" : "Select";
  batchSelectToggle.setAttribute("aria-pressed", state.selecting);
  batchClear.hidden = !(state.selecting && picked.size > 0);
}

batchDownload.addEventListener("click", async () => {
  const isParams = state.collection === "params";
  const items = batchItems();
  await downloadBatch(
    isParams ? items.flatMap(speciesPaths) : items.map((table) => table.path),
    isParams ? "ForestNavigator_D3.5_g4m_species.zip" : "ForestNavigator_D3.5_tables.zip",
    batchDownload,
  );
  renderBatchBar();
});

batchSelectToggle.addEventListener("click", () => {
  state.selecting = !state.selecting;
  render();
});

batchClear.addEventListener("click", () => {
  state.picked[state.collection].clear();
  render();
});

archiveDownload.addEventListener("click", () =>
  downloadBatch(
    ["README.md", ...TABLES.map((table) => table.path), ...SPECIES.flatMap(speciesPaths)],
    "ForestNavigator_D3.5_all.zip",
    archiveDownload,
  ),
);

// ---------------------------------------------------------------------------
// Hash deep links: #table=<file> and #set=<Species_slug>__<mgmt>__<climate>
// ---------------------------------------------------------------------------

function resetFilters() {
  Object.assign(state, { theme: "all", group: "all", query: "" });
  search.value = "";
}

function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const file = params.get("table");
  const [speciesSlug, mgmt, climate] = (params.get("set") ?? "").split("__");
  if (TABLES.some((table) => table.id === file)) {
    resetFilters();
    state.collection = "tables";
    state.selected.tables = file;
  } else if (
    SPECIES.some((species) => species.id === speciesSlug) &&
    MANAGEMENTS.some((management) => management.id === mgmt) &&
    CLIMATES.some((item) => item.id === climate)
  ) {
    resetFilters();
    Object.assign(state, { collection: "params", mgmt, climate });
    state.selected.params = speciesSlug;
  }
}

function syncHash() {
  const hash =
    state.collection === "tables"
      ? `#table=${state.selected.tables}`
      : `#set=${currentSet(selectedSpecies()).slug}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

themeNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state[state.collection === "tables" ? "theme" : "group"] = button.dataset.filter;
  render();
});

collectionSwitch.addEventListener("change", (event) => {
  state.collection = event.target.value;
  render();
});

sortGroup.addEventListener("change", (event) => {
  state.sorts[state.collection] = event.target.value;
  render();
});

search.addEventListener("input", () => {
  state.query = search.value;
  render();
});

list.addEventListener("change", (event) => {
  if (!event.target.matches("[data-pick]")) return;
  const picked = state.picked[state.collection];
  if (event.target.checked) picked.add(event.target.dataset.pick);
  else picked.delete(event.target.dataset.pick);
  renderBatchBar();
});

list.addEventListener("click", (event) => {
  if (event.target.closest("#reset")) {
    resetFilters();
    render();
    search.focus();
    return;
  }
  const zip = event.target.closest("[data-species-zip]");
  if (zip) {
    downloadSpeciesZip(zip);
    return;
  }
  const button = event.target.closest("[data-key]");
  if (!button) return;
  state.selected[state.collection] = button.dataset.key;
  for (const item of list.querySelectorAll(".dataset-select")) {
    const selected = item.dataset.key === button.dataset.key;
    item.setAttribute("aria-pressed", selected);
    item.closest(".dataset").classList.toggle("selected", selected);
  }
  renderedDetailKey = detailKey();
  renderDetail();
  syncHash();
  if (window.matchMedia("(max-width: 900px)").matches) {
    panel.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }
});

window.addEventListener("hashchange", () => {
  applyHash();
  render();
});

// ---------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------

applyHash();
render();
