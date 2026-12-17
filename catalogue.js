// ForestNavigator Deliverable D3.5 · thematic file catalogue.
//
// Sources of truth:
// - README.md of this repository: table descriptions, Δ and unit definitions,
//   parameter-set naming and the citation.
// - The CSV files themselves: row counts (data rows, header excluded), column
//   counts, byte sizes and column headers below were checked against
//   tables/*.csv. The 12 species, 3 regimes and 4 climates generate all 144
//   parameter sets; each set has one coefficients file and one MAI-class file.
// - tables/table19_calibration_all_parameter_sets.csv is fetched at startup and
//   enriches the 144 generated sets with their fit scores and acceptance.

const REPO_URL = "https://github.com/iiasa/ForestNavigator_D3.5";
const BLOB_URL = `${REPO_URL}/blob/main/`;
const ACCELERATOR_BASE =
  "https://recon.iiasa.ac.at/forest-navigator/Model_outputs/Public_Outputs/ForestNavigator_D3.5/";
const TABLE19_PATH = "tables/table19_calibration_all_parameter_sets.csv";

function fileUrl(path) {
  return `${ACCELERATOR_BASE}${path}`;
}
const COEFFICIENTS_DIR = "g4m_parameter_sets/coefficients/";
const MAI_DIR = "g4m_parameter_sets/mai_class_levels/";
const PREVIEW_ROWS = 8;
const CITATION = document.querySelector("#citation-text").textContent.trim().replace(/\s+/g, " ");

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
  { id: "performance", label: "G4M Performance & Baseline" },
  { id: "route1", label: "Route 1 · Stand Scaling" },
  { id: "route2", label: "Route 2 · G4M & Synthesis" },
  { id: "calibration", label: "Calibration Diagnostics" },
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
      "Estimation method, fit scores, Very High level and acceptance of each of the 144 parameter sets. This table drives the parameter-set cards of this catalogue.",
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
// G4M parameter sets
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
].map((species) => ({ ...species, slug: species.latin.replace(" ", "_") }));

// `csv` is the label used in table19.
const MANAGEMENTS = [
  { id: "noman", label: "No management", csv: "No management", phrase: "no management" },
  { id: "bau", label: "BAU", csv: "BAU", phrase: "business as usual (BAU) management" },
  { id: "am", label: "Adaptive management", csv: "AM", phrase: "adaptive management (AM)" },
];
const CLIMATES = [
  { id: "detrended", label: "Reference", csv: "Reference", phrase: "the detrended reference climate" },
  { id: "gwl2", label: "+2 °C", csv: "+2 °C", phrase: "the +2 °C warming level" },
  { id: "gwl3", label: "+3 °C", csv: "+3 °C", phrase: "the +3 °C warming level" },
  { id: "gwl4", label: "+4 °C", csv: "+4 °C", phrase: "the +4 °C warming level" },
];

const PARAM_SETS = SPECIES.flatMap((species) =>
  MANAGEMENTS.flatMap((management) =>
    CLIMATES.map((climate) => {
      const slug = `${species.slug}__${management.id}__${climate.id}`;
      return {
        id: slug,
        slug,
        species,
        management,
        climate,
        coefficientsPath: `${COEFFICIENTS_DIR}G4M_56_Parameters_${slug}.csv`,
        maiPath: `${MAI_DIR}MAI_Productivity_Levels_${slug}.csv`,
      };
    }),
  ),
);

// Adds the table19 values to every generated parameter set.
function enrichParamSets(rows) {
  const [header, ...records] = rows;
  const byKey = new Map(
    records.map((record) => {
      const row = Object.fromEntries(header.map((name, index) => [name, record[index]]));
      return [`${row.Species}|${row.Management}|${row.Climate}`, row];
    }),
  );
  for (const set of PARAM_SETS) {
    const row = byKey.get(`${set.species.latin}|${set.management.csv}|${set.climate.csv}`);
    set.estimation = row.Estimation;
    set.maiFit = Number(row["MAI fit score"]);
    set.caiFit = Number(row["CAI fit score"]);
    set.dbhFit = Number(row["DBH fit score"]);
    set.heightFit = Number(row["Height fit score"]);
    set.veryHighLevel = Number(row["Very High level"]);
    set.levelBound = Number(row["Level / bound"]);
    set.accepted = row.Accepted;
    set.heldOutR2 = row["Held-out MAI R²"];
  }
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

function formatBytes(bytes) {
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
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

function meanFit(set) {
  return (set.maiFit + set.caiFit + set.dbhFit + set.heightFit) / 4;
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
const paramFilters = document.querySelector("#param-filters");
const speciesSelect = document.querySelector("#filter-species");
const resultCount = document.querySelector("#result-count");

const SORTS = {
  tables: [
    { value: "number", label: "Table no." },
    { value: "name", label: "Name A–Z" },
    { value: "rows", label: "Most rows" },
  ],
  params: [
    { value: "name", label: "Species A–Z" },
    { value: "fit", label: "Best fit" },
    { value: "mai", label: "Very High MAI" },
  ],
};

const state = {
  collection: "tables",
  theme: "all",
  group: "all",
  species: "all",
  mgmt: "all",
  climate: "all",
  accepted: "all",
  query: "",
  sorts: { tables: "number", params: "name" },
  selected: { tables: TABLES[0].id, params: PARAM_SETS[0].id },
};
let paramsLoaded = false;
let paramsError = null;
let detailRequestId = 0;
let renderedDetailKey = null;
let renderedSortCollection = null;
let renderedSpeciesGroup = null;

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
  ).sort((a, b) => {
    if (sort === "name") return a.title.localeCompare(b.title);
    if (sort === "rows") return b.rows - a.rows || a.number - b.number;
    return a.number - b.number;
  });
}

function visibleParamSets() {
  const sort = state.sorts.params;
  return PARAM_SETS.filter(
    (set) =>
      (state.group === "all" || set.species.group === state.group) &&
      (state.species === "all" || set.species.slug === state.species) &&
      (state.mgmt === "all" || set.management.id === state.mgmt) &&
      (state.climate === "all" || set.climate.id === state.climate) &&
      (state.accepted === "all" || set.accepted === state.accepted) &&
      matchesQuery([
        set.species.latin,
        set.species.common,
        set.species.group,
        set.management.label,
        set.management.id,
        set.climate.label,
        set.climate.id,
        set.slug,
        set.estimation,
        set.accepted === "Yes" ? "accepted" : "flagged",
      ]),
  ).sort((a, b) => {
    if (sort === "fit") return meanFit(b) - meanFit(a);
    if (sort === "mai") return b.veryHighLevel - a.veryHighLevel;
    return 0;
  });
}

function isGroupedView() {
  return state.collection === "tables" && state.theme === "all" && !state.query && state.sorts.tables === "number";
}

// ---------------------------------------------------------------------------
// Chrome: nav, collection switch, sort pills, filters
// ---------------------------------------------------------------------------

function renderChrome() {
  for (const button of themeNav.querySelectorAll(".category")) {
    const active =
      button.dataset.collection === state.collection &&
      (state.collection === "tables"
        ? button.dataset.theme === state.theme
        : button.dataset.group === state.group);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  }
  collectionSwitch.querySelector(`input[value="${state.collection}"]`).checked = true;
  search.placeholder =
    state.collection === "tables"
      ? "Search tables, columns or themes…"
      : "Search species, regimes, climates or estimation…";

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

  paramFilters.hidden = state.collection !== "params";
  if (renderedSpeciesGroup !== state.group) {
    const options = SPECIES.filter((species) => state.group === "all" || species.group === state.group);
    if (!options.some((species) => species.slug === state.species)) state.species = "all";
    speciesSelect.innerHTML =
      `<option value="all">All species</option>` +
      options
        .map(
          (species) =>
            `<option value="${escapeHtml(species.slug)}">${escapeHtml(species.latin)} — ${escapeHtml(species.common)}</option>`,
        )
        .join("");
    renderedSpeciesGroup = state.group;
  }
  speciesSelect.value = state.species;
  for (const pills of paramFilters.querySelectorAll(".filter-pills")) {
    for (const pill of pills.querySelectorAll(".filter-pill")) {
      pill.setAttribute("aria-pressed", pill.dataset.value === state[pills.dataset.filter]);
    }
  }
}

// ---------------------------------------------------------------------------
// List
// ---------------------------------------------------------------------------

function tableCard(table, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      <button class="dataset-select" data-key="${escapeHtml(table.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon" aria-hidden="true">.csv</span>
        <span class="file-copy">
          <span class="file-title"><span class="table-badge">Table ${pad2(table.number)}</span>${escapeHtml(table.title)}</span>
          <span class="file-description">${escapeHtml(table.summary)}</span>
          <span class="file-tags"><span>${formatInt(table.rows)} rows</span><span>${table.cols} cols</span><span>${formatBytes(table.bytes)}</span></span>
        </span>
      </button>
      <a class="row-download" href="${escapeHtml(fileUrl(table.path))}" aria-label="Download ${escapeHtml(table.file)}" title="Download CSV">↓</a>
    </div>`;
}

function statusBadge(set) {
  return set.accepted === "Yes"
    ? `<span class="status-badge status-badge--accepted">Accepted</span>`
    : `<span class="status-badge status-badge--flagged">Flagged</span>`;
}

function paramCard(set, selected) {
  return `
    <div class="dataset ${selected ? "selected" : ""}">
      <button class="dataset-select" data-key="${escapeHtml(set.id)}" aria-pressed="${selected}" aria-controls="detail-panel">
        <span class="file-icon" aria-hidden="true">.csv</span>
        <span class="file-copy">
          <span class="file-title">${escapeHtml(set.species.latin)}<span class="species-group-tag">${escapeHtml(set.species.group)}</span></span>
          <span class="file-description">${escapeHtml(set.management.label)} · ${escapeHtml(set.climate.label)} climate · ${escapeHtml(set.estimation)}</span>
          <span class="file-tags">${statusBadge(set)}<span>MAI fit ${set.maiFit.toFixed(2)}</span><span>Very High ${set.veryHighLevel.toFixed(2)}</span></span>
        </span>
      </button>
      <a class="row-download" href="${escapeHtml(fileUrl(set.coefficientsPath))}" aria-label="Download the 56 coefficients CSV of ${escapeHtml(set.slug)}" title="Download 56 coefficients CSV">↓</a>
    </div>`;
}

function emptyState() {
  return '<div class="empty"><h2>No files found</h2><p>Try another search or filter.</p><button type="button" id="reset">Clear filters</button></div>';
}

function render() {
  renderChrome();
  const isParams = state.collection === "params";

  if (isParams && !paramsLoaded) {
    resultCount.textContent = "144 parameter sets";
    list.innerHTML = paramsError
      ? errorNotice(paramsError)
      : '<p class="notice">Loading parameter-set metadata…</p>';
    panel.hidden = true;
    renderedDetailKey = null;
    detailRequestId++;
    return;
  }

  const items = isParams ? visibleParamSets() : visibleTables();
  const total = isParams ? PARAM_SETS.length : TABLES.length;
  resultCount.textContent = `${items.length} of ${total} ${isParams ? "parameter sets" : "result tables"}`;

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
  const card = isParams ? paramCard : tableCard;

  if (isGroupedView()) {
    list.innerHTML = THEMES.map((theme) => {
      const themed = items.filter((table) => table.theme === theme.id);
      return `<h3 class="theme-group-heading"><span>${escapeHtml(theme.label)}</span><span>${pad2(themed.length)} tables</span></h3>${themed
        .map((table) => card(table, table.id === selectedId))
        .join("")}`;
    }).join("");
  } else {
    list.innerHTML = items.map((item) => card(item, item.id === selectedId)).join("");
  }

  const detailKey = `${state.collection}:${selectedId}`;
  if (detailKey !== renderedDetailKey) {
    renderedDetailKey = detailKey;
    renderDetail();
  }
  syncHash();
}

// ---------------------------------------------------------------------------
// Detail panel
// ---------------------------------------------------------------------------

function previewTable(header, body, { numericFrom = body } = {}) {
  const numeric = header.map((_, index) => isNumericColumn(numericFrom, index));
  return `<div class="preview-table-wrap" tabindex="0"><table class="preview-table">
    <thead><tr>${header.map((name, index) => `<th scope="col" class="${numeric[index] ? "num" : ""}">${escapeHtml(name)}</th>`).join("")}</tr></thead>
    <tbody>${body
      .map(
        (row) =>
          `<tr>${row.map((cell, index) => `<td class="${numeric[index] ? "num" : ""}">${escapeHtml(cell)}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody></table></div>`;
}

function inspectButton(label, path, title) {
  return `<button type="button" class="detail-btn" data-modal-path="${escapeHtml(path)}" data-modal-title="${escapeHtml(title)}">${escapeHtml(label)} <span aria-hidden="true">⤢</span></button>`;
}

function githubLink(path, label = "View on GitHub") {
  return `<a class="detail-link" href="${escapeHtml(BLOB_URL + path)}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`;
}

function detailsBlock(summary, content) {
  return `<details class="detail-extra"><summary>${escapeHtml(summary)}</summary>${content}</details>`;
}

function renderDetail() {
  if (state.collection === "tables") {
    renderTableDetail(TABLES.find((table) => table.id === state.selected.tables));
  } else {
    renderParamDetail(PARAM_SETS.find((set) => set.id === state.selected.params));
  }
}

async function renderTableDetail(table) {
  const requestId = ++detailRequestId;
  const title = `Table ${pad2(table.number)} · ${table.title}`;
  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>Result table · ${escapeHtml(themeLabel(table.theme))}</span><span class="format">CSV</span></div>
      <h3>${escapeHtml(table.title)}</h3>
      <code class="filename">${escapeHtml(table.path)}</code>
      <p class="detail-description">${escapeHtml(table.description)}</p>
    </div>
    <div class="detail-body">
      <dl class="metadata">
        <div><dt>Report table</dt><dd>Table ${pad2(table.number)}</dd></div>
        <div><dt>Theme</dt><dd>${escapeHtml(themeLabel(table.theme))}</dd></div>
        <div><dt>Data rows</dt><dd>${formatInt(table.rows)}</dd></div>
        <div><dt>Columns</dt><dd>${table.cols}</dd></div>
        <div><dt>File size</dt><dd>${formatInt(table.bytes)} bytes</dd></div>
        <div><dt>Encoding</dt><dd>UTF-8 · LF</dd></div>
      </dl>
      <div class="preview-block" id="preview-slot"><p class="notice">Loading preview…</p></div>
      <div class="detail-actions">
        <a class="download-button" href="${escapeHtml(fileUrl(table.path))}" aria-label="Download ${escapeHtml(table.file)}">Download CSV <span aria-hidden="true">↓</span></a>
        ${inspectButton(`Inspect full table (${formatInt(table.rows)} rows)`, table.path, title)}
        ${githubLink(table.path)}
      </div>
      ${detailsBlock("Columns", `<ul class="column-list">${table.columns.map((name) => `<li><code>${escapeHtml(name)}</code></li>`).join("")}</ul>`)}
      ${detailsBlock("Definitions & notes", table.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join(""))}
      ${detailsBlock("Citation", `<p>${escapeHtml(CITATION)}</p>`)}
    </div>`;

  let slotHtml;
  try {
    const [header, ...body] = await loadCsv(table.path);
    slotHtml = `<div class="preview-label"><span>Live CSV preview</span><span>first ${Math.min(PREVIEW_ROWS, body.length)} of ${formatInt(body.length)} rows</span></div>${previewTable(header, body.slice(0, PREVIEW_ROWS), { numericFrom: body })}`;
  } catch (error) {
    slotHtml = errorNotice(error);
  }
  if (requestId !== detailRequestId) return;
  panel.querySelector("#preview-slot").innerHTML = slotHtml;
}

function fitRow(label, value) {
  return `<div class="fit-row"><span class="fit-label">${label}</span><span class="fit-track"><span class="fit-bar" style="width: ${Math.round(value * 100)}%"></span></span><span class="fit-value">${value.toFixed(2)}</span></div>`;
}

function maiBlock(records) {
  const levels = records.map((record) => Number(record.MAI_tC_ha_yr));
  const max = Math.max(...levels);
  const bars = records
    .map(
      (record, index) =>
        `<div class="mai-row"><span class="mai-class">${escapeHtml(record.Productivity_Class)}</span><span class="mai-track"><span class="mai-bar" style="width: ${((levels[index] / max) * 100).toFixed(1)}%"></span></span><span class="mai-value">${compactNumber(record.MAI_tC_ha_yr)}</span></div>`,
    )
    .join("");
  const table = previewTable(
    ["Class", "t C ha⁻¹ yr⁻¹", "t DM ha⁻¹ yr⁻¹", "m³ ha⁻¹ yr⁻¹"],
    records.map((record) => [
      record.Productivity_Class,
      compactNumber(record.MAI_tC_ha_yr),
      compactNumber(record.MAI_tDM_ha_yr),
      compactNumber(record.MAI_m3_ha_yr),
    ]),
  );
  return `<div class="mai-bars"><div class="mai-head"><span>Productivity class</span><span>MAI, t C ha⁻¹ yr⁻¹</span></div>${bars}</div>${table}`;
}

function coefficientBlock(records, set) {
  const counts = { Fitted: 0, Fixed: 0, Updated: 0 };
  for (const record of records) counts[record.Fitting_Status]++;
  const fitted = records.filter((record) => record.Fitting_Status === "Fitted").slice(0, PREVIEW_ROWS);
  const title = `${set.species.latin} · ${set.management.label} · ${set.climate.label} — ${records.length} coefficients`;
  return `
    <ul class="status-summary" aria-label="Coefficient fitting status">
      ${Object.entries(counts)
        .map(([status, count]) => `<li class="status-chip status-chip--${status.toLowerCase()}"><strong>${count}</strong>${status}</li>`)
        .join("")}
    </ul>
    ${previewTable(
      ["Parameter", "Value", "Default", "Group"],
      fitted.map((record) => [
        record.Parameter_Name,
        compactNumber(record.Value),
        compactNumber(record.Default_Value),
        record.Description,
      ]),
    )}
    <div class="preview-label preview-label--after"><span>first ${fitted.length} of ${counts.Fitted} fitted coefficients</span></div>
    ${inspectButton(`Inspect all ${records.length} coefficients`, set.coefficientsPath, title)}`;
}

async function renderParamDetail(set) {
  const requestId = ++detailRequestId;
  const accepted = set.accepted === "Yes";
  panel.innerHTML = `
    <div class="detail-top">
      <div class="detail-label"><span>G4M parameter set · ${escapeHtml(set.species.group)}</span>${statusBadge(set)}</div>
      <h3>${escapeHtml(set.species.latin)}</h3>
      <code class="filename">${escapeHtml(set.coefficientsPath)}</code>
      <code class="filename">${escapeHtml(set.maiPath)}</code>
      <p class="detail-description">Calibrated G4M growth parameters for ${escapeHtml(set.species.common)} (${escapeHtml(set.species.latin)}) under ${escapeHtml(set.management.phrase)} and ${escapeHtml(set.climate.phrase)}. Estimation: ${escapeHtml(set.estimation)}.</p>
    </div>
    <div class="detail-body">
      <div class="fit-scores" aria-label="Fit scores on a 0 to 1 scale">
        ${fitRow("MAI", set.maiFit)}${fitRow("CAI", set.caiFit)}${fitRow("DBH", set.dbhFit)}${fitRow("Height", set.heightFit)}
      </div>
      <dl class="metadata">
        <div><dt>Botanical group</dt><dd>${escapeHtml(set.species.group)} · ${escapeHtml(set.species.common)}</dd></div>
        <div><dt>Management</dt><dd>${escapeHtml(set.management.label)}</dd></div>
        <div><dt>Climate</dt><dd>${escapeHtml(set.climate.label)}</dd></div>
        <div><dt>Estimation</dt><dd>${escapeHtml(set.estimation)}</dd></div>
        <div><dt>Very High MAI</dt><dd>${set.veryHighLevel.toFixed(2)} t C ha⁻¹ yr⁻¹</dd></div>
        <div><dt>Level / bound</dt><dd>${set.levelBound.toFixed(2)}</dd></div>
        <div><dt>Held-out MAI R²</dt><dd>${escapeHtml(set.heldOutR2)}</dd></div>
        <div><dt>Acceptance</dt><dd>${accepted ? "Accepted" : "Flagged · not accepted"}</dd></div>
      </dl>
      <div class="preview-block">
        <div class="preview-label"><span>MAI productivity classes</span><span>live from CSV</span></div>
        <div id="mai-slot"><p class="notice">Loading MAI class levels…</p></div>
      </div>
      <div class="preview-block">
        <div class="preview-label"><span>56 growth coefficients</span><span>live from CSV</span></div>
        <div id="coef-slot"><p class="notice">Loading coefficients…</p></div>
      </div>
      <div class="detail-actions">
        <a class="download-button" href="${escapeHtml(fileUrl(set.coefficientsPath))}">Download 56 Coefficients CSV <span aria-hidden="true">↓</span></a>
        <a class="detail-btn" href="${escapeHtml(fileUrl(set.maiPath))}">Download MAI Class Levels CSV <span aria-hidden="true">↓</span></a>
        ${githubLink(set.coefficientsPath, "Coefficients on GitHub")}${githubLink(set.maiPath, "MAI class levels on GitHub")}
      </div>
      ${detailsBlock(
        "Files & definitions",
        `<p><code>coefficients/G4M_56_Parameters_*.csv</code> gives the 56 coefficients of the G4M growth functions. <code>Value</code> is the calibrated value and <code>Default_Value</code> the value of the original G4M. <code>Fitting_Status</code> tells whether a coefficient was fitted, kept fixed or updated.</p>
         <p><code>mai_class_levels/MAI_Productivity_Levels_*.csv</code> gives the MAI of the five productivity classes (Very Low to Very High) in t C ha⁻¹ yr⁻¹, t dry matter ha⁻¹ yr⁻¹ and m³ ha⁻¹ yr⁻¹.</p>
         <p>${escapeHtml(CLIMATE_DEFINITION)}</p><p>${escapeHtml(FIT_DEFINITION)}</p>
         <p>The estimation method and acceptance of every set are given in ${githubLink(TABLE19_PATH, "Table 19")}.</p>`,
      )}
      ${detailsBlock("Citation", `<p>${escapeHtml(CITATION)}</p>`)}
    </div>`;

  const [mai, coefficients] = await Promise.allSettled([loadCsv(set.maiPath), loadCsv(set.coefficientsPath)]);
  if (requestId !== detailRequestId) return;
  panel.querySelector("#mai-slot").innerHTML =
    mai.status === "fulfilled" ? maiBlock(toRecords(mai.value)) : errorNotice(mai.reason);
  panel.querySelector("#coef-slot").innerHTML =
    coefficients.status === "fulfilled"
      ? coefficientBlock(toRecords(coefficients.value), set)
      : errorNotice(coefficients.reason);
}

// ---------------------------------------------------------------------------
// Modal: full CSV inspector
// ---------------------------------------------------------------------------

const modal = document.querySelector("#table-modal");
const modalSearch = document.querySelector("#modal-search");
const modalStatus = document.querySelector("#modal-status-filters");
const modalWrap = document.querySelector("#modal-table-wrap");
const modalCount = document.querySelector("#modal-count");
const modalState = { header: [], body: [], numeric: [], sortCol: -1, sortDir: 1, query: "", status: "all", statusCol: -1 };

async function openModal(path, title) {
  const [header, ...body] = await loadCsv(path);
  Object.assign(modalState, {
    header,
    body,
    numeric: header.map((_, index) => isNumericColumn(body, index)),
    sortCol: -1,
    sortDir: 1,
    query: "",
    status: "all",
    statusCol: header.indexOf("Fitting_Status"),
  });
  modalSearch.value = "";
  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-path").textContent = path;
  document.querySelector("#modal-dims").textContent = `${formatInt(body.length)} rows × ${header.length} cols`;
  document.querySelector("#modal-download").setAttribute("href", fileUrl(path));
  modalStatus.hidden = modalState.statusCol === -1;
  renderModalTable();
  modal.showModal();
  modalWrap.scrollTop = 0;
}

function renderModalTable() {
  const { header, body, numeric, sortCol, sortDir, query, status, statusCol } = modalState;
  const needle = query.trim().toLowerCase();
  let rows = body.filter(
    (row) =>
      (!needle || row.some((cell) => cell.toLowerCase().includes(needle))) &&
      (status === "all" || row[statusCol] === status),
  );
  if (sortCol !== -1) {
    rows = [...rows].sort((a, b) => {
      if (a[sortCol] === "" || b[sortCol] === "") return (a[sortCol] === "") - (b[sortCol] === "");
      return sortDir * compareCells(a[sortCol], b[sortCol]);
    });
  }
  for (const pill of modalStatus.querySelectorAll(".filter-pill")) {
    pill.setAttribute("aria-pressed", pill.dataset.status === status);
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
modalStatus.addEventListener("click", (event) => {
  const pill = event.target.closest("[data-status]");
  if (!pill) return;
  modalState.status = pill.dataset.status;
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
panel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-modal-path]");
  if (button) openModal(button.dataset.modalPath, button.dataset.modalTitle);
});

// ---------------------------------------------------------------------------
// Hash deep links: #table=<file> and #set=<Species_slug>__<mgmt>__<climate>
// ---------------------------------------------------------------------------

function resetFilters() {
  Object.assign(state, { theme: "all", group: "all", species: "all", mgmt: "all", climate: "all", accepted: "all", query: "" });
  search.value = "";
}

function applyHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const file = params.get("table");
  const slug = params.get("set");
  if (TABLES.some((table) => table.id === file)) {
    if (state.collection === "tables" && state.selected.tables === file) return;
    resetFilters();
    state.collection = "tables";
    state.selected.tables = file;
  } else if (PARAM_SETS.some((set) => set.id === slug)) {
    if (state.collection === "params" && state.selected.params === slug) return;
    resetFilters();
    state.collection = "params";
    state.selected.params = slug;
  }
}

function syncHash() {
  const hash =
    state.collection === "tables"
      ? `#table=${state.selected.tables}`
      : `#set=${state.selected.params}`;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

themeNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-collection]");
  if (!button) return;
  state.collection = button.dataset.collection;
  if (state.collection === "tables") state.theme = button.dataset.theme;
  else state.group = button.dataset.group;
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

speciesSelect.addEventListener("change", () => {
  state.species = speciesSelect.value;
  render();
});

paramFilters.addEventListener("click", (event) => {
  const pill = event.target.closest(".filter-pill");
  if (!pill) return;
  state[pill.closest("[data-filter]").dataset.filter] = pill.dataset.value;
  render();
});

list.addEventListener("click", (event) => {
  if (event.target.closest("#reset")) {
    resetFilters();
    render();
    search.focus();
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
  renderedDetailKey = `${state.collection}:${button.dataset.key}`;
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

document.querySelector("#copy-citation").addEventListener("click", async (event) => {
  const button = event.currentTarget;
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
});

// ---------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------

applyHash();
render();
loadCsv(TABLE19_PATH)
  .then((rows) => {
    enrichParamSets(rows);
    paramsLoaded = true;
  })
  .catch((error) => {
    paramsError = error;
  })
  .finally(render);
