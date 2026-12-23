# Unit 5: Changes to Earth's Surface

8th grade Earth Science. Weathering, erosion, deposition and the rock cycle. Standard: MS-ESS2-2.

**Working on this unit?** Start with the [plan and build spec](PLAN.md). It has the design, all 15 planned sites, test results and next steps.

## Activities

| Activity | Students | Status |
| --- | --- | --- |
| [Break, Move or Drop?](break-move-or-drop/break-move-or-drop-source.html) (W9) | Look at 15 scenes, choose the evidence, then name the process | English draft approved; Chromebook check needed |
| [Weathering Chamber](weathering-chamber/weathering-chamber-source.html) (W4) | Choose a rock, climate and years, then compare the results | English draft approved; Chromebook check needed |
| [Stream Table Lab](stream-table-lab/stream-table-lab-source.html) (W2) | Plan a fair test, change slope or water flow, then explain where the sand settles | English draft approved; Chromebook check needed |
| [Sediment Drop](sediment-drop/sediment-drop-source.html) (W7) | Send floods into a lake, see where each size settles, then decode mystery layers | English draft approved; Chromebook check needed |
| [Rock Cycle Lab](rock-cycle-lab/rock-cycle-lab-source.html) (W1) | Change rocks with five processes, reach targets in the fewest steps, and compare two paths | English draft approved; rock photos and Chromebook check needed |
| [Crystal Cooler](crystal-cooler/crystal-cooler-source.html) (W5) | Cool melted rock in three places, find the crystal size pattern, then solve three mystery rocks | Chromebook check needed |
| [Ice Over Michigan](ice-over-michigan/ice-over-michigan-source.html) (W3) | Move, pause and melt a glacier, match each landform to its cause, then explain a real Michigan landform | English and paper sheets approved; Chromebook check needed |
| [Rain to River Delta](rain-to-river-delta/rain-to-river-delta-source.html) (W16) | Change the rain, rock or time, run trials, and compare every trial in a table | English approved; Chromebook check needed |

## Worksheets

All student worksheets are PDFs in the [worksheets](worksheets) folder. Print on letter paper, black and white, both sides (flip on the long edge).

| Activity | Gen Ed (2 pages) | ML (4 pages) |
| --- | --- | --- |
| Break, Move or Drop? | [PDF](worksheets/W9_Break_Move_or_Drop_Gen_Ed.pdf) | [PDF](worksheets/W9_Break_Move_or_Drop_ML.pdf) |
| Weathering Chamber | [PDF](worksheets/W4_Weathering_Chamber_Gen_Ed.pdf) | [PDF](worksheets/W4_Weathering_Chamber_ML.pdf) |
| Stream Table Lab | [PDF](worksheets/W2_Stream_Table_Lab_Gen_Ed.pdf) | [PDF](worksheets/W2_Stream_Table_Lab_ML.pdf) |
| Sediment Drop | [PDF](worksheets/W7_Sediment_Drop_Gen_Ed.pdf) | [PDF](worksheets/W7_Sediment_Drop_ML.pdf) |
| Rock Cycle Lab | [PDF](worksheets/W1_Rock_Cycle_Lab_Gen_Ed.pdf) | [PDF](worksheets/W1_Rock_Cycle_Lab_ML.pdf) |
| Crystal Cooler | [PDF](worksheets/W5_Crystal_Cooler_Gen_Ed.pdf) | [PDF](worksheets/W5_Crystal_Cooler_ML.pdf) |
| Ice Over Michigan (3 pages, ML 4) | [PDF](worksheets/W3_Ice_Over_Michigan_Gen_Ed.pdf) | [PDF](worksheets/W3_Ice_Over_Michigan_ML.pdf) |
| Rain to River Delta | [PDF](worksheets/W16_Rain_to_River_Delta_Gen_Ed.pdf) | [PDF](worksheets/W16_Rain_to_River_Delta_ML.pdf) |

The ML key word translations still need a fluent speaker's check before printing. The Ice Over Michigan, Rain to River Delta and Crystal Cooler ML sheets have a blank “My language” column instead, until the translations are checked. Ice Over Michigan and Crystal Cooler also have Spanish, Haitian Creole and Arabic drafts, hidden from students until each language is added to `REVIEWED` in `src/text.js`.

Answer keys are not stored here, because this repository is public. To rebuild the sheets, run `node paper-sheets/build.js` from the activity's folder. The PDFs go to `worksheets`.

## Add one to Google Sites

1. Open the file that ends in `-source.html` and copy all of its code.
2. In Google Sites, choose **Insert > Embed > Embed code** and paste it.
3. Check it on a student Chromebook. Google Sites has not been tested with these files yet.

Each page is one file. It needs no login and saves nothing.

## Change one

Edit the files in the activity's `src` folder, then run `python3 src/build.py` from the activity's folder. This rebuilds the `-source.html` file. Do not edit the `-source.html` file directly. Tests are in the [tests](tests) folder.

## Design

- [Unit 5 site design](design/unit-5-site-design.html): the shared layout plan. Its "Pictures" rule is out of date, because the sites now use realistic scenes.
- [Realistic scene test](design/realistic-scene-test.html): the comparison that led to that change.

## Credits

The river model in Rain to River Delta is adapted from [delta-sim](https://github.com/chasebuilds/delta-sim) (MIT License, copied in the lab file). Surface textures are from [Poly Haven](https://polyhaven.com/license) and [ambientCG](https://docs.ambientcg.com/license/) (CC0). The paper sheets use Atkinson Hyperlegible Next and Noto Naskh Arabic (SIL Open Font License).
