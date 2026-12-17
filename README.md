# Metro Line 1 and Asking Prices in Ho Chi Minh City: Interactive Evidence Site

*Bilingual (English / Vietnamese) empirical companion to a Fulbright MPP thesis on urban rail transit, spatial price gradients, and land value capture in Vietnam*

[![Licence: CC BY-NC 4.0](https://img.shields.io/badge/Licence-CC%20BY--NC%204.0-1e40af.svg)](LICENSE)
![Bilingual: EN | VI](https://img.shields.io/badge/Language-English%20%7C%20Ti%E1%BA%BFng%20Vi%E1%BB%87t-0f766e)
![Stack: Leaflet 1.9.4 | Chart.js 4.4.1](https://img.shields.io/badge/Stack-Leaflet%201.9.4%20%7C%20Chart.js%204.4.1-374151)
![Stage: MPP Thesis](https://img.shields.io/badge/Stage-MPP%20Thesis%20(2025--2027)-7c2d12)

| Metadata | Details |
| :--- | :--- |
| **Author** | Trương Nhật Duy — Master in Public Policy (MPP, 2025–2027), Fulbright School of Public Policy and Management (FSPPM) |
| **Live Interactive Site** | https://truong-nhat-duy.github.io/metro1-hcmc-site/ |
| **Spatial Scope** | Ho Chi Minh City (Line 1 & planned network) and Hanoi (comparative benchmark & nationwide connectivity explorer) |

> [!IMPORTANT]
> **Identification & Non-Causal Notice:** This project is a work in progress. All statistics, maps, and regressions presented on the site are **descriptive associations**. Primary listing data consist of asking prices posted after Metro Line 1 commenced commercial operations on **22 December 2024**, with no comparable pre-opening transaction panel; nothing on this site constitutes a causal estimate of the Metro's treatment effect.

**Contents:**
[1. Research Overview & Site Modules](#1-research-overview--site-modules) ·
[2. Empirical Results & Econometric Summary](#2-empirical-results--econometric-summary) ·
[3. Methodology & Identification Strategy](#3-methodology--identification-strategy) ·
[4. Data Scope, Caveats & Limitations](#4-data-scope-caveats--limitations) ·
[5. Privacy, Security & Third-Party Requests](#5-privacy-security--third-party-requests) ·
[6. Repository Architecture & Data Dictionary](#6-repository-architecture--data-dictionary) ·
[7. Spatial Overlays & Visual Asset Index](#7-spatial-overlays--visual-asset-index) ·
[8. Licensing, Attribution & Citation](#8-licensing-attribution--citation)

---

## 1. Research Overview & Site Modules

This bilingual (English/Vietnamese) static web application accompanies a Fulbright MPP thesis examining how residential asking prices around Ho Chi Minh City Metro Line 1 relate to station proximity, and what that empirical evidence implies for **Land Value Capture (LVC)** policy design.

### Interactive Modules & Map Layers

| Thematic Module | Core Content & Analytical Features |
| :--- | :--- |
| **1. Summary, Theory & Narrative** | Policy motivation, research questions, data pipeline architecture, theoretical urban-economics framework, synthesis of prior empirical studies, and stage-by-stage line comparisons. |
| **2. Interactive Theory Diagrams** | Concentric price-gradient rings (city and station scales), adjustable land-value capitalisation simulator, expectation-vs.-operation timeline overlaid on the data window, and an interactive equation walkthrough *(illustrative visuals; only ring bar charts reflect empirical estimates)*. |
| **3. Metro Price Maps & Benchmarks** | Listing map around Line 1 with popups (distance to nearest station, ring premium, local density), distance-ring choropleths, full HCMC planned network, and a Hanoi comparative benchmark. Unified **"M" station badges** denote status (`filled` = operating, `red` = under construction, `dashed` = planned), with toggleable schematic Line 1 east/west extensions. |
| **4. Econometric & ML Evidence** | Hedonic distance-ring coefficients, Random Forest model fit and SHAP feature attributions, station-level spatial discontinuity diagnostics, and supplementary exploratory models. |
| **5. Urban Context & LVC Calculator** | Annual night-time lights (NASA VIIRS, 2019–2026), modelled population density for HCMC and Hanoi (WorldPop, 2015–2026), land-use mix, $800\text{ m}$ station catchments, post-1 July 2025 provincial boundaries ($34$ units), and an illustrative LVC arithmetic calculator. |
| **6. Heterogeneity & Asking Rents** | Unconditional price-percentile gradients, seller-stated asking rents across distance rings, and heterogeneity summaries *(no longitudinal market-rent index exists in the dataset)*. |
| **7. Nationwide Connectivity Explorer** | Positioned directly below the hero banner (`"Where do you want to go?"`, `conn.js`). Select any point across Vietnam via search, province/station menu, or map click to compute: (i) nearest station & walk time (OSM pedestrian network on a $120\text{ m}$ grid up to $3\text{ km}$ from HCMC/Hanoi stations; straight-line $\times$ detour factor beyond $3\text{ km}$); (ii) connecting bus route with estimated ride and wait times (assumed speed; half the OSM `interval` headway tag); and (iii) everyday amenities (schools, healthcare, parks, shops/markets, bus stops) within a $5$-, $10$-, or $15$-minute walk. Includes toggleable layers for $34$ post-merger provinces, $63$ GADM provinces, ring roads/expressways, railways/metro lines, bus routes, $0.5^\circ$ amenity tiles, and key national facilities. |
| **8. Developer & Project Exposure** | Exposure of apartment developers to operating, under-construction, and planned stations within $800\text{ m}$, interactive project map with developer filter, and an exposure scenario calculator *(exposure does not imply realised financial benefit; tracking run is restricted to the former city boundary)*. |

---

## 2. Empirical Results & Econometric Summary

### Table 1. Summary of Empirical Estimates Across Designs and Spatial Scales

| Design / City | Specification & Sample | Point Estimate | Uncertainty / Inference | Empirical Reading |
| :--- | :--- | :---: | :---: | :--- |
| **Panel A: Matched Near-Station Contrasts ($500\text{ m}$ Catchment)** | | | | |
| **Ho Chi Minh City** | Conditional difference within $500\text{ m}$ (labelled `ATT` in code; non-causal) | $+0.204$ ($\approx +22.6\%$) | $\text{SE} = 0.118$ | Only **$8\%$** of spatial placebo ATTs exceed the observed contrast |
| **Hanoi** | Conditional difference within $500\text{ m}$ (`ATT` benchmark) | $+0.052$ | $\text{SE} = 0.069$ | **$62\%$** of placebo ATTs exceed the observed contrast (indistinguishable from noise) |
| **Panel B: Hedonic Distance-to-Station Gradients ($\ln\text{Price/m}^2$ on $\ln\text{Dist}$)** | | | | |
| **HCMC — Coarse FEs** | Baseline sample with $5\text{-km}$ spatial cell fixed effects | $-0.153$ | $\text{SE} = 0.026$ | Statistically strong apparent price decay at coarse spatial scale |
| **HCMC — Fine FEs** | Baseline sample with $2\text{-km}$ spatial cell fixed effects | $-0.059$ | $p_{\text{CR1}} = 0.085$ | Wild cluster bootstrap $p = 0.218$; gradient attenuates sharply once local neighbourhood effects are absorbed |
| **HCMC — Pooled Coarse FEs** | Pooled Chợ Tốt–GuLand sample ($N = 35{,}528$ common support; $34{,}174$ trimmed), $5\text{-km}$ cell FEs | $-0.263$ | $95\%\text{ CI } [-0.302,\; -0.225]$ | Steep raw distance gradient across broad urban zones |
| **HCMC — Pooled Micro FEs** | Pooled Chợ Tốt–GuLand sample ($N = 34{,}174$ trimmed), $500\text{-m}$ cell FEs | $-0.089$ | $95\%\text{ CI } [-0.228,\; +0.049]$ | Indistinguishable from zero within $500\text{-m}$ micro-neighbourhoods |
| **Panel C: Longitudinal Before–After Comparison (2019–2024)** | | | | |
| **HCMC — Ward DiD** | Ward-level Difference-in-Differences using expanded 2019–2024 Wayback listings | $-0.065$ | $\text{SE} = 0.063$ | Bootstrap $p = 0.31$; no widening of the near-station premium post-opening, and pre-trends are non-parallel |

*Notes:* In the `final-s` section of the interactive dashboard, summary panels display these benchmark estimates alongside earlier exploratory iterations.

**Core Empirical Takeaway:** Asking prices exhibit a smooth, continuous spatial gradient with no evidence of a sharp step discontinuity at conventional catchment radii ($500\text{ m}$ or $800\text{ m}$). Most of the raw proximity gradient reflects underlying neighbourhood location rather than an isolated station premium, and the causal effect of Metro Line 1 itself is not identified.

---

## 3. Methodology & Identification Strategy

* **Hedonic & Spatial Econometrics:** Ordinary least squares regressions of $\ln(\text{asking price per m}^2)$ on $\ln(\text{distance to nearest station})$, controlling for structural property attributes, distance to the city centre, and multi-scale spatial fixed effects ($5\text{-km}$, $2\text{-km}$, and $500\text{-m}$ grid cells).
* **Spatial Dependence & Local Diagnostics:** Local-linear regression discontinuity checks at $500\text{ m}$ and $800\text{ m}$ (used strictly as smoothness diagnostics rather than causal RD designs), spatial lag (SAR), spatial error (SEM), and spatial Durbin (SDM) specifications, Geographically Weighted Regression (GWR), and Random Forest models interpreted via SHAP values.
* **Research Governance Discipline:** Automated daily scraping feeds serve strictly for operational monitoring. Any formal paper or thesis draft relies on a single data snapshot frozen on a pre-declared cutoff date; subsequent observations are treated as holdout data, and model specifications are never altered post hoc after inspecting results.

---

## 4. Data Scope, Caveats & Limitations

### Data Composition & Measurement Caveats

1. **Asking Prices vs. Transaction Prices:** Listings are collected from public online portals (**Chợ Tốt** and **GuLand**) after 22 December 2024. Platform names are cited strictly for source attribution and imply no affiliation or endorsement. Asking prices reflect seller offer prices prior to bilateral negotiation rather than realised transaction values.
2. **Cross-Platform Duplication & Spatial Precision:** While map point layers (`sale_*.json`, `rent_*.json`) undergo within-source cleaning and coordinate deduplication, records cannot be reliably deduplicated *across* Chợ Tốt and GuLand due to the absence of a shared property identifier. Multiple listings frequently share building-level or approximate coordinates, so listing counts do not equal unique housing units.
3. **Near-Station Sparsity:** Only a small single-digit percentage of listings fall within $500\text{ m}$ of a station, meaning station-specific estimates rely on a limited number of buildings.
4. **Schematic Transit Alignments:** Station coordinates for lines other than HCMC Metro Line 1 are compiled from OpenStreetMap and public planning documents; they are partially unverified and rendered schematically.

### Methodological & Cartographic Limitations

* **Construction-Phase Pre-Period:** The 2019–2024 Wayback Machine archive used for the ward-level DiD is sparse and falls entirely within Line 1's active construction window; consequently, it contrasts *commercial operation* against *anticipation/construction* rather than capturing the total capitalization effect from pre-announcement baseline.
* **Specification Sensitivity:** Point estimates are sensitive to spatial fixed-effect granularity and spatial weight matrix definitions.
* **Contextual Environmental Layers:** WorldPop population surfaces are modelled estimates whose year-on-year transitions are smooth by construction. VIIRS night-time lights, land-use mix, and OSM amenities provide urban context rather than causal outcomes of rail transit; OSM land-use polygons cover roughly one-third of the urban area.
* **Administrative Boundaries:** HCMC wards and communes reflect an OpenStreetMap extract dated **10 October 2026** ($167$ units) alongside GADM 4.1 boundaries; Hanoi displays the provincial boundary only.
* **Illustrative LVC Calculator:** The Land Value Capture module performs stylized arithmetic sensitivity exercises and is not a municipal fiscal revenue forecast.

---

## 5. Privacy, Security & Third-Party Requests

> [!NOTE]
> **Zero-PII & Zero-Tracking Architecture:** This repository contains no seller names, phone numbers, user accounts, raw listing descriptions, listing URLs, or platform listing IDs. Raw scraped files and econometric estimation scripts are maintained in a separate private repository.

* **Published Listing Samples:** The public sample (`4,782` HCMC points and `5,582` Hanoi points) retains only rounded coordinates ($4$ decimal places, $\approx 11\text{ m}$ spatial resolution), asking price per $\text{m}^2$, property category, distance to the nearest station, and distance-ring assignment.
* **Visitor Privacy:** The website sets no cookies, runs no analytics or tracking scripts, and collects no form submissions. Only UI language and theme preferences are saved locally in the visitor's browser (`localStorage`). In the connectivity explorer, browser geolocation is requested *only* upon explicit button click, processed entirely client-side in memory, and never transmitted or logged.
* **Static Security Posture:** Pure client-side static assets (`HTML`/`CSS`/`JS`/`JSON`/`WebP`) with no backend server, database, authentication, or API keys. Third-party libraries (**Leaflet 1.9.4** and **Chart.js 4.4.1**) are self-hosted in `vendor/` rather than loaded from external CDNs.
* **Third-Party Browser Connections:** Opening the live site triggers standard browser requests to **Esri** and **OpenStreetMap** tile servers (for base maps) and **Google Fonts** (for typography), which receive visitor IP addresses under their respective privacy policies.
* **Takedown & Vulnerability Reporting:** Rights holders or affected individuals requesting record removal—or researchers reporting a security issue—may open a GitHub Issue (omitting personal data or exploit payloads) or use GitHub's private vulnerability reporting channel if enabled.

---

## 6. Repository Architecture & Data Dictionary

### Local Execution

Serve the root directory using any static HTTP server (requires no build step or backend dependencies):

```bash
git clone [https://github.com/truong-nhat-duy/metro1-hcmc-site.git](https://github.com/truong-nhat-duy/metro1-hcmc-site.git)
cd metro1-hcmc-site
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

### Directory & File Structure

```text
metro1-hcmc-site/
├── index.html                  # Main bilingual single-page application
├── style.css                   # Responsive layout and dark/light theme styles
├── app.js                      # Core UI state, language switcher, and section orchestration
├── meth.js                     # Methodology walkthrough and interactive equation reader
├── maps.js                     # Leaflet map initialization, ring overlays, and station symbology
├── net.js                      # Network comparison and line-stage visualizations
├── sale.js                     # Interactive for-sale and for-rent listing layer controller
├── fs.js                       # Full-screen toggle controller across all map panels
├── x.js / x2.js                # Extended empirical charts, ML/SHAP, LVC, and developer modules
├── conn.js                     # Nationwide connectivity & 15-minute walkability explorer
├── ntl_hn.js                   # Hanoi night-light ring index series (2023 = 100)
├── data*.js                    # Embedded station networks, boundaries, and model summary tables
├── data/
│   ├── sale_*.json             # Cleaned for-sale point samples (GuLand markers; HCMC & Hanoi)
│   ├── rent_*.json             # Cleaned asking-rent point samples (Chợ Tốt & GuLand rental lists)
│   ├── projects.json           # Apartment project directory (HCMC, Bình Dương, Vũng Tàu, Hanoi)
│   ├── prov34.json             # Post-1 July 2025 34-province administrative boundaries
│   ├── gadm1.json              # Historical 63-province GADM 4.1 boundaries
│   ├── roads.json / rail.json  # National expressways, ring roads, railways, and metro alignments
│   ├── bus_routes.json         # Bus corridors with OSM `iv` (headway) and `oh` (operating hours) tags
│   ├── poi_vn.json             # Key national facilities across Vietnam
│   ├── walkgrid.json           # 120 m pedestrian network grid (±100 m snapping error; 65/70 HCMC & 20/22 Hanoi stations snapped)
│   └── amen_index.json & amen/ # 0.5° tiled nationwide everyday amenities (OSM 10 Oct 2026 extract)
├── assets/
│   ├── img/                    # Section banners, branding, and UI illustrations
│   ├── ntl/ & ntl_hn/          # VIIRS VNP46A3 night-light WebP overlays (2019–2026) & meta.json
│   └── pop/ & pop_hn/          # WorldPop R2025A population density WebP overlays (2015–2026) & meta.json
├── vendor/                     # Self-hosted Leaflet 1.9.4 and Chart.js 4.4.1 bundles
├── CITATION.cff                # Machine-readable academic citation metadata
├── LICENSE                     # Creative Commons Attribution-NonCommercial 4.0 International
├── THIRD_PARTY_NOTICES.md      # Full upstream attribution and licence inventory
└── README.md                   # Project documentation and data dictionary
```

*Data Dictionary Note on Connectivity Layers:* Bus corridor data (`bus_routes.json`) are incomplete and do not incorporate a full GTFS schedule; `walkgrid.json` approximates pedestrian access at $120\text{ m}$ resolution ($\approx \pm 100\text{ m}$ network snapping tolerance, successfully attaching $65$ of $70$ HCMC stations and $20$ of $22$ Hanoi stations to the walkable street graph).

---

## 7. Spatial Overlays & Visual Asset Index

### 7.1 Georeferenced Raster Overlays (Transparent WebP + Bounds `meta.json`)

> *Note:* Raster overlays are rendered with alpha transparency calibrated for dark/light base maps on the live site; thumbnails may appear faint against GitHub's plain background.

| Layer Series | Directory & File Pattern | Temporal Coverage | Preview (2026) |
| :--- | :--- | :---: | :---: |
| **HCMC Night-Time Lights** (VIIRS VNP46A3) | `assets/ntl/ntl_<year>.webp`, `ntl_change.webp`, `meta.json` | 2019–2026 | <img src="assets/ntl/ntl_2026.webp" width="90" alt="HCMC NTL 2026" /> |
| **Hanoi Night-Time Lights** (VIIRS VNP46A3, 22 OSM stations) | `assets/ntl_hn/ntl_<year>.webp`, `ntl_change.webp`, `meta.json` | 2019–2026 | — |
| **HCMC Population Density** (WorldPop R2025A) | `assets/pop/pop_<year>.webp`, `pop_change.webp`, `meta.json` | 2015–2026 | <img src="assets/pop/pop_2026.webp" width="90" alt="HCMC Pop 2026" /> |
| **Hanoi Population Density** (WorldPop R2025A) | `assets/pop_hn/pop_<year>.webp`, `pop_change.webp`, `meta.json` | 2015–2026 | <img src="assets/pop_hn/pop_2026.webp" width="90" alt="Hanoi Pop 2026" /> |

### 7.2 Section Banners, Branding & UI Illustrations (`assets/`)

| Preview | Path | Dimensions | Placement / Status |
| :---: | :--- | :---: | :--- |
| <img src="assets/img/tod_smartcity.webp" width="72" alt="Summary banner" /> | `assets/img/tod_smartcity.webp` | $755 \times 1100$ | Summary section banner |
| <img src="assets/img/tod_campus.webp" width="96" alt="Theory banner" /> | `assets/img/tod_campus.webp` | $1024 \times 572$ | Theory framework banner |
| <img src="assets/img/quad_panels.webp" width="96" alt="Findings banner" /> | `assets/img/quad_panels.webp` | $1024 \times 559$ | Empirical findings banner |
| <img src="assets/img/gis_robot.webp" width="96" alt="Data and method banner" /> | `assets/img/gis_robot.webp` | $1024 \times 434$ | Data/method & maps/results banners |
| <img src="assets/img/hcmc_banner.webp" width="96" alt="HCMC maps banner" /> | `assets/img/hcmc_banner.webp` | $1584 \times 672$ | Ho Chi Minh City maps banner |
| <img src="assets/img/tod_wide.webp" width="96" alt="Context layers banner" /> | `assets/img/tod_wide.webp` | $1200 \times 734$ | Urban context layers banner |
| <img src="assets/img/fulbright_campus.webp" width="96" alt="Policy banner" /> | `assets/img/fulbright_campus.webp` | $1024 \times 572$ | Policy & LVC section banner |
| <img src="assets/img/hanoi_scene.webp" width="96" alt="Hanoi background" /> | `assets/img/hanoi_scene.webp` | $1024 \times 559$ | Hanoi comparative section background |
| <img src="assets/img/emblem.webp" width="72" alt="About emblem" /> | `assets/img/emblem.webp` | $720 \times 720$ | About block emblem |
| — | `assets/hero.jpg`, `assets/hero_scene.jpg` | $1200 \times 670$, $1375 \times 596$ | Hero section backgrounds |
| — | `assets/logo.png`, `assets/logo_banner.png`, `assets/qr.png` | $256^2$, $1408 \times 768$, $546^2$ | Site logos & live-URL QR code |
| — | `assets/img/p_*.webp`, `assets/banner_photo.png` | $256 \times 559$ | Reserved portrait crops (currently unused) |

---

## 8. Licensing, Attribution & Citation

### Upstream Data Attributions

* **OpenStreetMap Contributors (ODbL 1.0):** Administrative boundaries, street/walking graphs, transit alignments, land use, and amenities.
* **NASA / VIIRS Black Marble (`VNP46A3`):** Annual night-time light composites.
* **WorldPop (`R2025A`, CC BY 4.0) & ESA WorldCover (`2021`, CC BY 4.0):** Gridded population and land-cover layers.
* **Esri:** Base map tiles.
* **GADM 4.1 Administrative Outlines:** GADM data are freely available for academic and non-commercial use only; redistribution or commercial use requires explicit permission from GADM (`gadm.org`). Simplified boundary geometries in this repository are excluded from the repository's licence and provided solely for non-commercial academic visualisation.
* **Listing Portals:** **Chợ Tốt** and **GuLand** are referenced solely to document listing provenance. Full third-party terms appear in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

### Repository Licence

* **Original Content (`CC BY-NC 4.0`):** Original text, tables, charts, analytical summaries, and website code in this repository are licensed under the **Creative Commons Attribution-NonCommercial 4.0 International Licence** ([`LICENSE`](LICENSE)). You may share and adapt the material for non-commercial purposes with appropriate attribution.
* **Exclusions:** Third-party datasets, base maps, fonts, GADM-derived outlines, and photographs/illustrations under `assets/img/` (whose provenance and copyright status are not yet documented in this repository) remain subject to their respective owners' terms. Note that `CC BY-NC 4.0` is a content licence rather than an OSI software licence; please open a GitHub Issue if you require reuse of standalone code modules under MIT or Apache-2.0.

### Disclaimer & Academic Citation

This site presents ongoing academic thesis research and is not an official publication of any government agency. It does not constitute financial, real-estate, tax, legal, or investment advice and must not be used for property valuation or taxation. Provided *"as is"* without warranty of any kind. Machine-readable citation metadata is available in [`CITATION.cff`](CITATION.cff).

> Trương, Nhật Duy (2026). *Metro Line 1 and Asking Prices in Ho Chi Minh City: Interactive Evidence Site* (Work in Progress). Master in Public Policy (2025–2027), Fulbright School of Public Policy and Management (FSPPM). https://truong-nhat-duy.github.io/metro1-hcmc-site/

```bibtex
@misc{truong2026metro1hcmc,
  author       = {Trương, Nhật Duy},
  title        = {Metro Line 1 and Asking Prices in Ho Chi Minh City: Interactive Evidence Site},
  year         = {2026},
  howpublished = {Interactive Evidence Site \& MPP Thesis Companion (2025--2027), Fulbright School of Public Policy and Management (FSPPM)},
  url          = {[https://truong-nhat-duy.github.io/metro1-hcmc-site/](https://truong-nhat-duy.github.io/metro1-hcmc-site/)}
}
```
