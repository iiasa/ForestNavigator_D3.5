# ForestNavigator D3.5 results

> **Interactive File Catalogue:** Browse, filter, preview, and download all 12 result tables and 144 calibrated G4M parameter sets at [https://iiasa.github.io/ForestNavigator_D3.5/](https://iiasa.github.io/ForestNavigator_D3.5/).
> **IIASA Accelerator Archive:** Data files are also mirrored in the [ForestNavigator Accelerator project space](https://accelerator.iiasa.ac.at/projects/forest-navigator/file-explorer?created_by_user_id=all&show_hidden=false&folder=Model_outputs/Public_Outputs/ForestNavigator_D3.5).

Results of ForestNavigator Deliverable D3.5 "Spatially explicit mitigation potential from afforestation, restoration, and management in the EU" (Horizon Europe, grant agreement 101056875).

D3.5 quantifies the carbon effect of the adaptive forest management (AM) options of the Adapt4Model database in 18 EU Member States and Norway. PICUS, 3D-CMCC-FEM and PREBAS simulated up to four AM options and business as usual management (BAU) on the same stands, under a detrended reference climate and at +2, +3 and +4 °C. Two routes scale the stand results to the national level. Route 1 scales the stand level difference to the mapped area of the forest types. Route 2 calibrates 144 growth parameter sets of the Global Forest Model (G4M) for 12 tree species, three management regimes and four climates, and compares paired AM and BAU runs of G4M.

This repository holds the result tables of the report and the calibrated G4M parameter sets. The management tables of the national experts and the stand level model outputs are in the Adapt4Model repository (https://github.com/andrenakhavali/Adapt4Model).

## Contents

```
tables/                        result tables of the report, one CSV file per table
g4m_parameter_sets/
  coefficients/                56 growth function coefficients per species, management and climate
  mai_class_levels/            mean annual increment of the five productivity classes per species, management and climate
```

## Definitions

Δ is the combined carbon difference between an AM option and BAU. It is the difference in living biomass carbon at the end of the simulation period plus the difference in carbon harvested over the period. Harvested carbon is counted when it leaves the forest. Deadwood, litter and soil carbon are not part of Δ.

A unit is one forest type, stratum and BAU regime. The stratum is the elevation zone for PICUS and 3D-CMCC-FEM. PREBAS pools the zones and splits Finland at 64° N.

The climates are the detrended reference climate (`Ref.`, `detrended`) and the +2, +3 and +4 °C warming levels (`gwl2`, `gwl3`, `gwl4`). The management regimes of the parameter sets are no management (`noman`), BAU (`bau`) and AM (`am`).

## Tables

The tables keep the numbering, column names and values of the report. Plain numbers have no plus sign and no thousands separator. Cells that hold a range or a note are kept as printed.

| File | Content |
|---|---|
| `table05_g4m_performance.csv` | the original G4M (8 species) and the calibrated G4M (12 species) against FRA 2025, the national inventories and the process based MAI data |
| `table06_g4m_living_biomass_change_by_category.csv` | change in living biomass carbon from 2020 to 2100 by forest category and climate, BAU runs of G4M (Gt C) |
| `table11_route1_am_minus_bau_by_country.csv` | Route 1, AM minus BAU in 2099 by country and option (Mt C, reference climate also in t C ha⁻¹). `excl.` marks runs excluded by the forcing check and `-` marks no simulation |
| `table12_calibration_reference_set_levels.csv` | class MAI levels and fit scores of the no management reference climate set |
| `table13_calibration_acceptance_by_regime.csv` | accepted sets and fit scores by management regime and climate, median and range over the 12 species |
| `table14_calibration_very_high_level.csv` | MAI level of the Very High class of every set (t C ha⁻¹ yr⁻¹) |
| `table15_route2_am_minus_bau_by_country.csv` | Route 2, AM minus BAU in 2100 by country, living trees, harvested wood (cumulative over 2021–2100) and total |
| `table16_route_comparison_per_hectare.csv` | per hectare estimates of the two routes in the baseline climates and their agreement (t C ha⁻¹) |
| `table17_stand_common_set_check.csv` | mean Δ in 2099 of the common stand set and of the remaining stands |
| `table18_route1_by_model_country_option.csv` | Δ in 2099 scaled to the mapped area by model, country and option (Mt C), with the interval of a cluster bootstrap over the sampling cells |
| `table19_calibration_all_parameter_sets.csv` | estimation method, fit scores, Very High level and acceptance of each of the 144 parameter sets |
| `table21_stand_delta_by_unit.csv` | mean Δ in 2099 under the reference climate for every unit and option (t C ha⁻¹). Blank cells mean that no estimate is reported |

MAI is the mean annual increment and CAI the current annual increment. Fit scores compare the calibrated G4M curves with the process based trajectories of MAI, CAI, diameter at breast height and height.

## G4M parameter sets

There is one set for each of the 12 species (Abies alba, Betula pubescens, Castanea sativa, Fagus sylvatica, Larix decidua, Picea abies, Pinus halepensis, Pinus radiata, Pinus sylvestris, Populus tremula, Quercus cerris, Quercus robur), three management regimes and four climates. Each set was fitted to the process based model data of its own management regime and climate. The estimation method of each set is given in Table 19. The file names follow `<name>_<Species>__<management>__<climate>.csv`.

`coefficients/G4M_56_Parameters_*.csv` gives the 56 coefficients of the G4M growth functions. `Value` is the calibrated value and `Default_Value` the value of the original G4M. `Fitting_Status` tells whether a coefficient was fitted, kept fixed or updated.

`mai_class_levels/MAI_Productivity_Levels_*.csv` gives the MAI of the five productivity classes (Very Low to Very High) in t C ha⁻¹ yr⁻¹, t dry matter ha⁻¹ yr⁻¹ and m³ ha⁻¹ yr⁻¹.

The acceptance of each set is given in `tables/table19_calibration_all_parameter_sets.csv`.

## Citation

When using these results, please cite

Nakhavali, A., Lexer, M., Di Fulvio, F., Lessa Derci Augustynczik, A., Havlík, P., Minunno, F., Carter, S., Dalmonech, D., Collalti, A., Vangi, E., Hochhauer, C. and Pucher, C. (2026) D3.5 Spatially explicit mitigation potential from afforestation, restoration, and management in the EU. ForestNavigator Deliverable D3.5, grant agreement 101056875.

## Acknowledgement

This work received funding from the European Union's Horizon Europe research and innovation programme under grant agreement No 101056875 (ForestNavigator, https://doi.org/10.3030/101056875).
