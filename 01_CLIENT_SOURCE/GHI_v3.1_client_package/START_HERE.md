# GHI Website Master Implementation Package — Version 3.1
**11 December 2026 | Clean-start handoff | Glonari Housing Initiative**

Do not repair or extend the previous prototype or website. Version 3.1 supersedes Version 3.0 completely. Create a new application repository and implement this package. The previous prototype and its screenshots are retired as implementation authorities. This package contains no older prototype or legacy pricing.

## Read in this order
1. `AGENTS.md` — controlling implementation rules and approval gates.
2. `GHI_Master_Implementation_v3.1.pdf` — movement, visual, functional, and engineering blueprint. Editable Word version is included.
3. `content/Glonari_Marketing_Legend_v1.0.docx` — approved naming and messaging. Financial and governing documents control their respective terms.
4. `content/route_contracts.csv` and `content/PAGE_CONTENT_AND_ACCEPTANCE.md` — 86 individually identified route requirements; mandatory sections and acceptance tests. `route_contracts.json` is the machine-readable equivalent.
5. `design/index.html` — unzip the entire directory and open the index to view the new responsive design references; local image and script assets are required. See `reference/` for captured views. These are new design proposals, not deployed services. The product owner must sign off on them; do not substitute them for mandatory page contracts.
6. `engineering/WALL_FIRST_GATE.md`, `engineering/BUILD_SPEC.md`, `engineering/ACCEPTANCE_MATRIX.csv`, `engineering/financial_test_vectors.json` and `engineering/design_tokens.json` — implementation contracts and release gates.

## P0: Wall-first acceptance
Wall-first launch gate: desktop 1440x900 shows the mission, explicit Global Dream Wall heading, portrait mosaic or founding invitation, and Join the Movement CTA in the first viewport; mobile 390x844 shows the explicit Wall heading, at least the first portrait row or founding invitation, and the principal action in the first viewport; Wall begins immediately with mission, before First Million, no intervening large hero or blank space. Direct labeled primary navigation to /people; the actual Wall experience cannot be replaced by a footer link, generic gallery or separate route alone. Verify populated, empty, loading and error states.

## Design-to-build workflow
Review H01 and P01 first, at desktop/mobile and populated/founding states. The explicit Global Dream Wall title, mosaic/invitation and join action must lead the opening viewport. Only then review P02, J02, S01/S02, B01 and G01. Resolve every discrepancy against the master requirements before approval. Then create the remaining page designs and sign them off. Implement and test the routes by ID. Production uses verified data and approved content; no sample portraits, unverified profiles, placeholder legal policies or demonstration replies may be published. The reference calculators are executable educational examples, not a backend or approved offer.

A route inventory is not a deployed site. A design screenshot is not a functional test. A scripted preview is not Gia. A full section may not be removed because data is unavailable: implement an honest empty state. The visual references cover 31 routes (plus two founding-state variations), with the other 55 specified for individual design approval; all 86 require page-level acceptance. Do not assert completion of those 55 designs before they are reviewed.
