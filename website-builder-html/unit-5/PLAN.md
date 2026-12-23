# Unit 5 websites: plan and build spec

Updated Dec 22, 2026 · the teacher · Replaces the Dec 21 build plan

Fifteen student sites for weathering, erosion, deposition and the rock cycle. Each one has a spec to approve before building and tests to pass before students use it.

## Start here in a new session

Say: “Read `website-builder-html/unit-5/PLAN.md` and continue with Next steps.” Then attach the teacher-only zip if the work needs an answer key.

- **Rules of the road:** one site at a time, five checkpoints, and nothing moves on without the teacher’s approval. Student Chromebooks only. Short, plain sentences.
- **This repository is public.** Never add answer keys, student information or the full build spec. `.gitignore` blocks the key files.
- **Change a page:** edit its `src` folder, run `python3 src/build.py` from the activity folder, then run its tests.
- **Test a page:** from this folder, run `node tests/break-move-or-drop.test.js chromebook` (also `keyboard`, `narrow`, `calm`, `rules`, `speed`) and `node tests/weathering-chamber.test.js` or `node tests/stream-table-lab.test.js` (add `slow` for speed). They need Playwright with Chromium.
- **Build paper sheets:** run `node paper-sheets/build.js` from the activity folder. It makes the student sheets and puts the PDFs in the `worksheets` folder. It also makes the key if that activity’s `teacher-key.js` from the teacher-only zip is in its `paper-sheets` folder. Move the key files out again before you commit. W1, W2 and W7 are different: their keys stay outside the repo. Run `KEY=/path/to/teacher-key.js node stream-table-lab/paper-sheets/build.js` (or `sediment-drop` or `rock-cycle-lab`).
- **New paper sheets:** use the shared layout in `paper-kit/kit.js`. See `break-move-or-drop/paper-sheets/build.js` for an example.
- **Private previews:** all three pages also have private claude.ai links in the teacher’s account: “Break, Move or Drop?”, “Weathering Chamber” and “Stream Table Lab.” Update those when a page changes.

## What changed since Dec 21

| Change | Status |
| --- | --- |
| Student Chromebooks are the only target. No phone version. | Decided |
| W9 asks for evidence first, then the process name. | Decided |
| W9 rules table, with new hints for wrong names and the final story. | Decided |
| W9 uses realistic animated scenes. | Decided and built |
| Realistic scenes for the other landscape and lab sites. | Decided |
| Photos of classroom samples for rock types. | Decided |
| One shared design with five page layouts. | Decided; used in W9 |
| New build order, with the hub built after four sites are ready. | Decided |

## Where things stand

- **W9:** built in English. The scenes are approved and the rusting note is in. It passed 50 of 50 automated checks. The paper sheets and key are made and waiting for review. It still needs the school checks.
- **W4:** the spec, rules and English draft are approved. It passed 96 of 96 automated checks. The paper sheet and answer key are made and waiting for review. Checkpoint 4 still needs the school checks.
- **W2:** the spec, rules and English draft are approved (sand only for now). It passed 95 of 95 page checks, plus 6 speed checks. The paper sheets are approved. It still needs the school checks.
- **W7:** the spec and rules are approved. The English draft passed 136 of 136 page checks, plus 6 speed checks, and is approved. The paper sheets are approved. It still needs the school checks.
- **All other sites:** not started.
- **Biggest open question:** W9 is about 350 KB. Test it in a Google Sites embed on a student Chromebook before converting other sites to realistic scenes.

## Build order

The first five sites include all four must-finish sites, plus W7, which reuses the river and lake pictures from W9. W7 has its own rules for gravel, sand, silt and clay.

| Order | Site | Needed by | Depends on | Last checkpoint passed |
| --- | --- | --- | --- | --- |
| 1 | W9 Break, Move or Drop? | Jan 11 | Nothing | 3. Draft (tests in progress) |
| 2 | W4 Weathering Chamber | Jan 11 | W9 look, embed test | 3. Draft (tests in progress) |
| 3 | W2 Stream Table Lab | Jan 18 | Tray lab settings (found) | 3. Draft (tests in progress) |
| 4 | W7 Sediment Drop | Jan 25 | W9 river and lake pictures | 3. Draft (tests in progress) |
| 5 | W1 Rock Cycle Lab | Feb 8 | Sample photos | 3. Draft (tests in progress) |
| 6 | W15 Unit 5 Hub | When four sites are ready | Four class-ready sites | Not started |
| Next | W3 Ice Over Michigan | Jan 25 | Spec approval; sources checked | 1. Spec (in review) |
| 8 | W5 Crystal Cooler | Feb 1 | Sample photos | Not started |
| 9 | W8 Rock Detective | Feb 1 | Rock sample list and photos | Not started |
| 10 | W6 Squeeze and Heat | Feb 8 | W1 look, sample photos | Not started |
| 11 | W11 Save the Shoreline | Feb 15 | Debate roles (T6) | Not started |
| 12 | W14 Roger’s Next Trip | Flexible | W1 rules | Not started |
| 13 | W10 Time Machine | Flexible | Fast or Slow cards (G4) | Not started |
| 14 | W12 Tombstone Data Lab | Flexible | Nothing | Not started |
| 15 | W13 Before and After | Flexible | Chosen NASA images | Not started |

If time runs short, finish W9, W2, W1 and W4, then add the rest as they pass.

**Two trade-offs in this order:**

- The hub misses its first date of Jan 11. Until it is ready, use a list of links on the class site.
- W3 and W5 come after W1, so they are the most likely to miss their dates. If they matter more than finishing W1 early, move them ahead of it.

## Shared design

**Screen:** the main work fits in 1366 × 600, the estimated space left on a 1366 × 768 Chromebook. It also works at 1000 wide inside Google Sites.

| Layout | Students | Sites |
| --- | --- | --- |
| Decide | Look at evidence, choose an answer, get a hint | W9, W8, W13 |
| Lab | Set the controls, run it, read the results | W2, W3, W4, W5, W6, W7, W11, W12 |
| Path | Choose a process and watch the rock change | W1, W14 |
| Timeline | Move the slider, then place event cards | W10 |
| Hub | Choose a week, then one activity | W15 |

- **Frame:** picture on the left, work on the right. Timeline and Hub use the full width.
- **Main button:** one filled blue button for each step. Hints appear directly under it.
- **Feedback:** “Yes.” or “Not yet.” comes first, then one hint.
- **Process icons:** a cracked rock (weathering), pieces with an arrow (erosion) and a pile (deposition). The word always appears too. The same icons go on paper sheets.
- **Text:** 17 px or larger for reading, 15 px or larger for small labels. Short sentences, one action each.
- **Speaker button:** beside each block of text.
- **Languages:** English on top, the student’s language under it.

## Realistic visuals

| Use | Visual |
| --- | --- |
| Landscapes and labs: W2, W3, W4, W7, W9, W11 | Animated scenes made with scanned rock, sand, ice and soil |
| Rock types: W1, W5, W6, W8, W14 | Photos of the actual classroom samples |
| Satellite views: W13 | NASA images with date, place and credit |
| Graphs, time and links: W10, W12, W15 | Matching style, kept simple; no photos of real graves |
| Icons, buttons and paper sheets | Simple black and white |

- **Motion:** a scene plays once for about 5 seconds, then stops. Reduced motion shows three still pictures: start, middle and end.
- **Look here:** a dashed ring marks the part to study.
- **Honest size and time:** if something is drawn large, sped up or simplified in a way that could mislead, the page says so in one short sentence.
- **Rock names:** never name a rock from a texture that only looks similar. Use a labeled sample or a labeled source.
- **Sources:** textures come from Poly Haven and ambientCG. Both are free to use, with no credit required (CC0).

### Photos needed from the teacher

One clear photo of each sample, in daylight on a plain background. If a sample is missing, use a labeled public domain photo instead.

| Site | Samples |
| --- | --- |
| W1 and W14 | Granite, sandstone, gneiss and quartzite, plus loose sand |
| W5 | Granite, rhyolite, obsidian |
| W6 | Shale, slate, schist, gneiss, limestone, marble, sandstone, quartzite |
| W8 | Every numbered sample students will classify |

## How each site is built

- One self-contained page per site, with no logins, saved answers or outside downloads.
- One set of rules drives the picture, the feedback and the answer key.
- Each page goes on its own Google Sites page through **Insert → Embed → Embed code**.
- **If the embed box refuses W9:** host the pages at a web address and embed the link. W4’s draft is 176 KB, about half of W9, and works either way.

## Checkpoints

Every site stops at five checkpoints. Work does not move on until the pass rule is met, so a wrong idea gets caught before it is built.

| Checkpoint | What Claude shows | What the teacher decides | Pass rule |
| --- | --- | --- | --- |
| 1. Spec | Goal, controls, screens and what is left out | Is this the activity I want? | Every spec line approved or changed |
| 2. Rules | A plain table of every input and its result, before any artwork | Is the science right for 8th grade? | No wrong or arguable rows |
| 3. Draft | A working page in English | Does it match the spec? Is it clear? | Each spec line marked yes; changes listed |
| 4. Tests | Results of the shared tests and the site’s own tests | Are any failures acceptable? | All pass, or the teacher accepts the exception in writing |
| 5. Class-ready | Final page, paper sheet (Gen Ed and ML versions) and key | Does it work on a student Chromebook in the class site? | Chromebook check done; translations reviewed or turned off |

**Change rule:** a new idea after checkpoint 2 goes on a “next version” list unless it fixes an error. A change to the rules sends the site back to checkpoint 2.

## Tests every site must pass

One set of rules drives the picture, the feedback and the answer key on each site, so they cannot disagree.

| Area | Test | Pass rule |
| --- | --- | --- |
| Match to spec | Compare the page with its approved spec, line by line | Nothing missing and nothing extra |
| Science | Run every input combination, or a full grid of slider values | Every result matches the approved rules table |
| Feedback | Give a wrong answer to every question | Names the likely mistake, gives a next step, never reveals the answer |
| Answer key | Generate the key from the site’s rules and compare it with the paper sheet | No differences |
| Student path | Complete the activity start to finish, with mistakes, then reset | No dead ends or errors |
| Reading level | Review all English text | Short sentences, one action each, same term every time |
| Languages | For each reviewed language, switch to it on every screen | No missing text; Arabic reads right to left; numbers stay correct |
| Read-aloud | Press every speaker button | Correct text is sent; a missing voice shows a note |
| Keyboard | Finish the activity without a mouse | Every control reachable, with a visible focus outline |
| Color | View in grayscale | Nothing depends on color alone |
| Screen fit | Check at 1366 × 600, at 1000 × 600 and inside a strict embed frame | No sideways scrolling; main button visible without scrolling |
| Motion | Turn on reduced motion | Same information without animation |
| Privacy | Watch network traffic and browser storage | No names collected; no answers sent or saved |
| Connection loss | Load the page, then disconnect | Activity still finishes |
| Speed | Run every scene on a simulated slow computer (4× slower) | Each scene starts in about 1 second and shows about 20 or more frames per second |
| Visual honesty | Compare each picture with the rules table at start, middle and end | The picture shows the approved answer; large or sped-up parts are noted |

Claude can run these in a test browser. The student Chromebook, the Google Sites embed and the sound of each voice need a check at school. Haitian Creole may have no Chromebook voice, so plan on text only.

## Weathering sites

### W9 Break, Move or Drop?

**Goal:** tell weathering, erosion and deposition apart from evidence.

**Status:** spec, rules and English draft approved Dec 22; checkpoint 4 tests in progress.

- **Layout:** Decide.
- **Students control:** the evidence they see, then the process name, for each short animated scene.
- **Flow:** try three examples, sort 12 scenes, then put a three-step story in order.
- **Buttons:** replay, check, next and start over. Students can retry as often as they need.
- **Left out:** timers, points and leaderboards.

**Approved rules**

Students choose the evidence first, then the name. **A** = “The rock broke or changed in place.” **B** = “The pieces are moving to a new place.” **C** = “The pieces stopped and settled.”

| Scene | What students see | Cause |
| --- | --- | --- |
| Example 1 | Salt crystals grow in sandstone. Thin flakes break off. | Salt |
| Example 2 | Waves pull sand off a beach. | Water |
| Example 3 | A flood leaves mud on a field. | Water |
| Boulder | Water freezes in a boulder crack. The crack gets wider. | Ice |
| Tree root | A tree root grows in a crack. The rock splits. | Living thing |
| Iron rock | Iron in a rock reacts with air and water. The rock turns red-brown and crumbles. | Air and water |
| Limestone wall | Acidic rain falls on a limestone wall. Small holes form. | Water |
| River | A river carries sand downstream. | Water |
| Windy beach | Wind lifts dry sand off a beach. | Wind |
| Glacier | A glacier drags rocks across the land. | Ice |
| Hillside | Loose rock and soil slide down a hill. | Gravity |
| River and lake | A river enters a lake and slows. Sand drops to the bottom. | Water |
| Beach grass | Wind slows behind beach grass. Sand piles up. | Wind |
| Melting glacier | A glacier melts. It leaves a pile of rocks. | Ice |
| Cliff | Falling rocks stop at the bottom of a cliff and pile up. | Gravity |

The approved evidence and answers are in `break-move-or-drop/src/page.html` (look for `SCENES`).

Students choose only weathering, erosion or deposition. “Physical” and “chemical” appear in the message after a correct answer. The paper sheet uses scene names, because numbers would give away the groups.

| Correct evidence | Student chose | Hint |
| --- | --- | --- |
| A | B | Did the pieces move away? Look at where they are now. |
| A | C | Did something carry pieces here? Look at the rock itself. |
| B | A | Look at the pieces when the scene starts. Are they already loose? |
| B | C | Watch the end. What are the pieces doing? |
| C | A | Where did these pieces come from? Watch from the start. |
| C | B | Watch the end. Do the pieces keep moving? |

| Right evidence, wrong name | Hint |
| --- | --- |
| Weathering | Weathering means rock breaks or changes in place. Does your evidence say that? |
| Erosion | Erosion means pieces move to a new place. Does your evidence say that? |
| Deposition | Deposition means pieces stop and settle. Does your evidence say that? |

| Story order | Response |
| --- | --- |
| Crack, settle, carry | How did the pieces get to the lake? Check your last two cards. |
| Starts with carry | What is the stream carrying? Where did those pieces come from? |
| Starts with settle | Look at your first card. What had to happen before the pieces could settle? |

**Picture rules:** erosion scenes end with the pieces still moving. Broken pieces stay beside the rock in weathering scenes.

**Site tests**

- [x] Four scenes for each process, shuffled each time.
- [x] Scenes cover water, wind, ice and gravity.
- [ ] Two reviewers would give each scene the same single answer.
- [x] Choosing “moving” for a cracking rock prompts “Did the pieces move away?”

**Shared test results, Dec 22**

| Area | Result |
| --- | --- |
| Every answer and hint, all six story orders, start over | Pass |
| Keyboard only, reduced motion, offline, privacy | Pass |
| Chromebook size, 1000 wide and strict embed frame | Pass |
| Grayscale | Pass, checked by eye |
| Speed | Needs the Chromebook check. On a simulated slow computer, scenes started in up to 1.3 seconds. River, Hillside and Windy beach ran slowest, at about 12 frames per second |
| Read-aloud | Correct text is sent for a scene, and a missing voice shows a note; the other buttons need a check on the final version |
| Reading level and visual honesty | The teacher’s review |
| Answer key and paper sheet | Made. The key matches the page for all 15 scenes; Gen Ed and ML have the same 5 items. Waiting for review |
| Languages | Not translated yet; off |
| Student Chromebook, Google Sites and voice sound | Needs a check at school |

**Check closely**

- **Limestone wall:** rain also carries dissolved limestone away. The scene shows only the holes forming, so weathering stays the one best answer. The holes are drawn large.
- **Iron rock:** it rusts in five seconds, so the page says “Real rusting takes much longer.”
- **Hillside:** some textbooks call this mass movement. W9 uses erosion caused by gravity.
- **Glacier:** the rocks show through the ice so students can see them move.

### W4 Weathering Chamber

**Status:** spec, rules and English draft approved Dec 22; checkpoint 4 tests in progress.

**Goal:** explain how rock type, climate and time change the rate of weathering.

- **Layout:** Lab.
- **Pictures:** a glass chamber with a realistic rock. Cracks, holes and crumbling match the settings.
- **Students control:** rock, climate and years.
- **Left out:** moving sediment away (that is erosion), acid rain, living things, exact temperatures, real measurements, timers and points.

**Controls**

| Control | Choices |
| --- | --- |
| Rock | Limestone, sandstone, granite |
| Climate | Warm and wet, freeze and thaw, hot and dry, always frozen |
| Years | 0, 100, 1,000, 10,000 |
| Buttons | Run the chamber, replay, next, start over |

**What students see after a run**

- The rock changes for about 5 seconds while a year counter moves.
- Two bars show the result: **chemical weathering** and **physical weathering**. Each bar also has words: none, very little, some or a lot.
- One sentence names the cause, such as “Water froze in the cracks and pushed them wider.”
- A note stays on screen: “These amounts are simplified. They are not real measurements.”

**Flow**

| Step | Students do | They move on when |
| --- | --- | --- |
| 1. Predict | See three rocks in a warm, wet chamber for 10,000 years. Choose the rock that will change most, then run all three. | They have run it and compared the result with their prediction |
| 2. Run | Choose one rock, one climate and a number of years. Read the bars. | They have finished three different runs |
| 3. Compare | Keep one run as Chamber A. Change **one** setting for Chamber B. Run both side by side, then choose which setting caused the difference. | They have made one fair comparison and named the setting |
| 4. Build | Choose a rock and climate to meet each goal. Years stay at 10,000. | They have met all three goals |

**Build goals:** most ice wedging, most chemical weathering, and least total weathering.

**Feedback**

- A prediction is never marked wrong. The page says whether it matches the result, then asks what is different about the rock.
- Changing two settings in Compare shows a fair-test hint and does not run.
- If Chambers A and B come out the same, the page says that is a real result and asks students to try another setting.
- A missed Build goal gets a hint about water, temperature or the rock. It never names the answer.

**Key words, explained where they first appear**

- **Climate:** the usual weather in a place over many years.
- **Chemical weathering:** water and air change what the rock is made of.
- **Physical weathering:** rock breaks into smaller pieces.
- **Ice wedging:** water freezes in a crack and pushes it wider.

**Paper sheet:** a prediction, a table for three runs, one fair comparison, and a claim: “___ changed the amount of weathering because ___.” Students use evidence from two runs. The sheet also has a short table for the Build answers, because the site saves nothing.

**Science ideas the rules table must follow**

- Chemical weathering is fastest where it is warm and wet, and limestone changes faster than granite there.
- Ice wedging needs water and repeated freezing and thawing.
- Hot and dry, and always frozen, both weather slowly because there is little liquid water.
- More years never means less weathering.

**Decided:** the page says this sandstone has many tiny spaces that hold water. The years are 0, 100, 1,000 and 10,000, and the page says the steps are not even.

**Approved rules**

Each bar runs from 0 to 20. Students see the bar and the word, never the number. None = 0, very little = under 5, some = 5 to under 13, a lot = 13 to 20.

**Results, sentences and Build answers:** the approved values are in `weathering-chamber/src/rules.js`. The page, the paper key and the tests all read that file.

**Predict** (warm and wet, 10,000 years)

The result comes from `rules.js`.

| Student predicted | Message |
| --- | --- |
| The rock that changed most | Your prediction matches the result. What is different about this rock? |
| Another rock | The result is different from your prediction. Which rock changed most? What is different about it? |

**Run**

| Student does | Message |
| --- | --- |
| Leaves a setting empty | Choose a rock, a climate and the years first. |
| Repeats a setup | You already ran this. Change one setting. |

**Compare**

| Student does | Message |
| --- | --- |
| Changes nothing | Change one setting for Chamber B first. |
| Changes two or three settings | You changed more than one setting. How will you know which one caused the difference? Change only one. |
| Gets the same result in both | Both chambers changed the same amount. That is a real result. Try another setting. |
| Names the wrong setting | Look at both chambers. Which setting is not the same? |
| Names the right setting | Yes. Only the rock (or climate, or years) was different, so it caused the difference. |

**Build** (10,000 years)

Goals, best answers and hints are in `rules.js` (look for `GOALS`).

A correct answer shows “Yes.” and the sentence for that rock and climate. For ice wedging, only the freeze and thaw chamber counts, because other physical weathering is not ice wedging.

**Picture rules**

- Chemical weathering shows as holes, worn edges and dull color. Physical weathering shows as cracks and broken pieces.
- The amount shown always follows the bars. Broken pieces stay beside the rock.

**Check closely**

- **Speed over time:** the bars reach 10% at 100 years and 40% at 1,000 years, so students can see early change. A steady rate would give 1% and 10%, which would look like no change. The note about simplified amounts covers this.
- **Rainwater:** “a little acidic” means natural rain, not acid rain from pollution.
- **Limestone:** some of it dissolves and leaves in water. The page shows only the holes, as in W9.
- **Sandstone in warm, wet climates:** the real rate depends on what holds its grains together. Some sandstones last longer than granite.
- **Hot and dry:** small physical change comes from heating and cooling. Scientists still study how much this does alone.

**Site tests**

- [x] Zero years gives zero damage, and more years never gives less.
- [x] Limestone weathers chemically faster than granite in the warm, wet chamber.
- [x] Ice wedging needs water and repeated freezing and thawing; always frozen shows very little.
- [x] Broken pieces stay beside the rock.
- [x] The page says the amounts are simplified, not real measurements.
- [x] All 48 combinations of rock, climate and years match the approved rules table.
- [ ] The picture, the bars and the sentence agree for every run.
- [x] Compare runs only when exactly one setting is different.
- [x] Each Build goal has one best answer, or accepts every tied answer.
- [x] Both chambers and the main button fit on the Chromebook screen without scrolling.

**Shared test results, Dec 22**

| Area | Result |
| --- | --- |
| All 48 combinations, every Build setup and the main hints | Pass |
| Keyboard only, reduced motion, offline, privacy | Pass |
| Chromebook size, 1000 wide and strict embed frame | Pass |
| Grayscale | Pass, checked by eye |
| Speed | About 20 or more frames per second; up to a 0.7-second pause at the start of Predict |
| Read-aloud | Correct text is sent, and a missing voice shows a note |
| Answer key and paper sheet | Made. The key matches the page for all 48 combinations; Gen Ed and ML have the same 8 items. Waiting for the teacher’s review |
| Languages | Not translated yet; off |
| Student Chromebook, Google Sites and voice sound | Needs a check at school |

**Draft notes, Dec 22**

- The freeze and thaw chamber says “Three freezes stand for many.” It is hidden with reduced motion, because no freezes play.

- Rock surfaces come from images labeled limestone, sandstone and granite at the source. The sandstone layers are drawn on.
- The rocks are one drawn shape, so only the rock type, climate and years change what students see.
- **Still to check:** a student Chromebook, Google Sites, voice sound, reading level, and the ML key word translations (Arabic and Haitian Creole most of all). Other languages are off.

### W12 Tombstone Data Lab

**Goal:** use a graph to compare weathering rates and support a claim.

- **Layout:** Lab.
- **Pictures:** clean graphs and simple drawn markers.
- **Students control:** which markers to plot, the comparison and the claim.
- **Flow:** read one marker, graph a set, calculate a rate, then write a claim with two data points.
- **Left out:** real names, real cemeteries and photos of real graves.

**Site tests**

- [ ] Data is labeled as invented for practice on the graph and paper sheet.
- [ ] Rate equals depth lost divided by years for every marker.
- [ ] Marble shows a higher rate than granite in the same climate.
- [ ] Comparing different rocks with different ages triggers a fair-comparison hint.
- [ ] Marker dates and ages agree everywhere, unlike item 10 on the current exam.

## Erosion and deposition sites

### W2 Stream Table Lab

**Status:** spec and rules approved Dec 22. English draft approved Dec 22; checkpoint 4 tests in progress.

**Changed Dec 22: sand only.** The tray starts with sand already on it. Students test slope and water flow, and both are required. Grain size is built but switched off. Where this section mentions grain size, a third variable, or a test where nothing moves, it describes the later version.

**Pour point:** in the picture, the water lands on the back of the sand pile, just behind the tape line. Distance is still measured from the tape line.

**Ideas to add later** (each needs its own rules first, except grain size)

- **Other grain sizes:** small gravel, pebbles and stone. Add `'grain'` to `READY` in `rules.js`, then change “sand” back to “grains” in the page text and check the messages for three variables.
- **Ways to limit erosion:** for example, plants, a rock barrier or a fence across the slope. W11 Save the Shoreline also covers this.

**Goal:** plan a fair test and explain how water speed affects what moves and what drops.

- **Layout:** Lab.
- **When to use it:** after the class tray lab. The site starts with the same tray, then lets students test what the class tray cannot.
- **Pictures:** a realistic tray from the side, propped on books. Water flows down it into a pan. Grains slide, stop and pile up.
- **Students control:** slope, water flow and grain size.
- **Left out:** clay and silt (clay sticks together, so it does not follow the simple size pattern), mixed grain sizes, stream bends, real measurements, timers and points.

**Controls**

| Control | Choices | In the class lab? |
| --- | --- | --- |
| Slope | 1 book, 2 books, 3 books | Yes |
| Water flow (how fast the cup is poured) | None, slow, medium, fast | Only one pour. Medium stands for it |
| Grain size | Sand, small gravel, pebbles, stone | Sand, with a handful of pebbles |
| Buttons | Run the trial, replay, next, start over | |

**What students see after a trial**

- The grains move for about 5 seconds, then stop. A ruler on the tray shows **distance moved** in cm.
- **Water speed** shows as a bar and a word: none, slow, medium or fast. It drops to “almost still” before the grains stop.
- One sentence names the cause, such as “The steeper tray made the water faster. It carried the sand farther.”
- A note stays on screen: “This is a model. Your class tray will give different numbers.”
- A second note says the grains are drawn larger than real life.

**Flow**

| Step | Students do | They move on when |
| --- | --- | --- |
| 1. Plan | Choose **one** variable to test: slope, water flow or grain size. Set the other two, which stay the same. | They have one variable to test and two set |
| 2. Predict | Finish a sentence: “When the ___ increases, the grains will move ___.” Choose farther, less far or the same distance. | They have made a prediction |
| 3. Test | Run three trials. Change only the test variable. The table fills in. | They have three fair trials |
| 4. Results | Read the table and bar graph. Choose the pattern. Then find where the grains settled, and choose why. | They have named the pattern and the reason |

Students do all four steps **twice**, with a different variable each time. A third test is optional. Then they write their conclusion on paper.

**Feedback**

- A prediction is never marked wrong. The page says whether it matches the results.
- If students change a second variable, the trial still runs. It is marked **Not a fair test**, does not count, and shows a hint: “Two things changed. How will you know which one moved the grains?”
- If nothing moves, the page says that 0 cm is a real result.
- A wrong pattern gets a hint to compare the first and last bars. A wrong reason gets a hint to look at the speed bar when the grains stopped. Hints never name the answer.

**Key words, explained where they first appear**

- **Variable:** something you can change in a test.
- **Fair test:** a test that changes only one variable.
- **Sediment:** small pieces of rock, such as sand and gravel.
- **Slope:** how steep the tray is.

**Paper sheet:** the plan (test variable and two that stay the same), a prediction, a three-trial table for each of the two tests, one bar graph to draw, and a claim with evidence and reasoning: “When ___ increases, sediment moves ___ because the water ___.”

**Science ideas the rules table must follow**

- A steeper slope or more flow makes the water faster. Faster water moves sediment farther and can move larger grains.
- At the same setting, larger grains never move farther than smaller ones. Some do not move at all.
- With no water flow, nothing moves at any slope.
- Sediment settles where the water slows, on the tray or in the pan. This is deposition.

**Decided Dec 22:** sand with medium flow matches the class lab’s sample data. Each student must test **two** variables, and the third is optional. The grain names are sand, small gravel, pebbles and stone.

**Rules table:** approved Dec 22. The full table is in the teacher-only build spec, because it holds the answers.

**Draft test results, Dec 22**

| Area | Result |
| --- | --- |
| All 12 sand setups, all 15 fair tests, every hint | Pass |
| Keyboard only, reduced motion, offline, privacy, strict embed frame | Pass |
| 1366 × 600 and 1000 × 600, no scrolling | Pass |
| Spacing on 20 screens at both sizes | Pass |
| Speed on a simulated slow computer | About 30 frames per second or better |
| Student Chromebook, Google Sites and voice sound | Needs a check at school |

**Paper sheets:** made Dec 22. Gen Ed is 2 pages and ML is 4, with the same 11 questions.

**Site tests**

- [ ] With flow at zero, nothing moves at any slope.
- [ ] Raising slope or flow never moves less sediment.
- [ ] At the same setting, smaller grains move at least as far as larger ones.
- [ ] Changing two variables shows a fair-test hint and marks the trial.
- [ ] Sediment drops where the water slows.
- [ ] Slope settings and grain names match the tray lab sheet.
- [ ] The page says when grains are drawn larger than real life.
- [ ] All 48 combinations of slope, flow and grain size match the approved rules table.
- [ ] The picture, distance, water speed and sentence agree for every trial.
- [ ] The table and graph show only the three fair trials.
- [ ] Students must finish two tests with different variables. A test where nothing moved does not count.
- [ ] The tray, table and main button fit on the Chromebook screen without scrolling.

### W3 Ice Over Michigan

**Status:** spec written Dec 23, waiting for approval.

**Goal:** connect glacial erosion and deposition to landforms in Michigan.

- **Layout:** Lab.
- **When to use it:** the week of Jan 25, after the glacier scrape lab. The lab shows that gritty ice scratches clay. This site shows what that does to a whole state.
- **Standard:** MS-ESS2-2.
- **Pictures:** a realistic side view of land and ice, with north on the left and south on the right. A simple map of Michigan appears in the last step.
- **Students control:** the climate, which moves the front of the ice.
- **Left out:** ice positions by year, names of ice lobes, earlier ice ages, drumlins, outwash, the rise of the land after the ice, timers and points.

**Proposed changes from the first plan**

| First plan | Now | Why |
| --- | --- | --- |
| Students slide the ice front | Students choose **colder, steady** or **warmer**, and the front moves | Students see the cause. A ridge forms when flow and melting balance, not because someone stopped the ice |
| Landforms not listed | Four: **scratches, lake basin, moraine, kettle lake** | Two come from erosion and two from deposition |
| Explain one Michigan feature | Match four real Michigan places, then explain one on paper | Every place has a state or university source |

**Controls**

| Control | Choices |
| --- | --- |
| Climate | Colder (the front moves south), steady (the front stays in place), warmer (the front melts back north) |
| Buttons | Run, replay, look under the ice, next, start over |

**What students see**

- Rocks inside the ice always move south, toward the front. This is true even while the front melts back north.
- **Colder:** the ice covers the land. Rocks stuck in the bottom scratch the bedrock. The ice deepens an old river valley.
- **Steady:** the ice keeps bringing rock to the front and drops it there. A ridge grows.
- **Warmer:** the front melts back. A block of ice breaks off and is buried. Later it melts, the ground sinks, and water fills the hole. Meltwater also helps fill the deep basin.
- Notes stay on screen: “This is a model. It is not to scale. Real ice took thousands of years.”

**Flow**

| Step | Students do | They move on when |
| --- | --- | --- |
| 1. Predict | Answer one question: “The front melts back north. Which way does the ice inside move?” | They have chosen an answer |
| 2. Move the ice | Run all three climates. Watch the rocks in the ice and check the prediction. | The ice has covered the land, stayed in place once, and melted away |
| 3. Read the land | Choose each of the four landforms. Name the process (erosion or deposition), then the cause. | All four are matched |
| 4. Find it in Michigan | Match four real places on the map to the four landforms. | All four are matched |

**Feedback**

- A prediction is never marked wrong. The page says whether it matches what happened.
- If the ice melts back before it ever stays in place, no ridge forms. A hint asks what the ice does when the front stays still. Students can run it again.
- A wrong process gets a hint: “Did the ice take rock away here, or drop it here?” A wrong cause gets a hint to replay that moment.
- A wrong place gets one more clue about what people see there. It never names the landform.

**Michigan places**

| Place | What people see there | Source |
| --- | --- | --- |
| The Great Lakes | Deep, wide basins full of water | S1, S4 |
| Calumet, Upper Peninsula | Long, straight lines in solid rock, all pointing about the same way | S5 |
| Tekonsha | A long, low ridge of mixed rock and soil | S2 |
| Irish Hills | Many small lakes in hilly land | S3 |

**Sources to cite on the page**

- **S1:** Michigan Geological Survey, [A Glacier Passed This Way](https://www.michigan.gov/-/media/Project/Websites/egle/Documents/Programs/GRMD/Catalog/10/NSAGLAC.pdf). Ice covered all of Michigan, and moved into old river valleys and made them deeper and wider.
- **S2:** Michigan State University, [Moraines](https://project.geo.msu.edu/geogmich/moraines.html). Ridges form where the front stays in place while the ice keeps bringing sediment. Names the Sturgis, Tekonsha and Kalamazoo moraines.
- **S3:** State of Michigan, Bergquist, [The Glacial History and Development of Michigan](https://www.michigan.gov/-/media/Project/Websites/egle/Documents/Programs/GRMD/Catalog/09/Glacial-History-Bergquist.pdf). Buried ice blocks melt and leave kettles, as in the Irish Hills.
- **S4:** Larson and Schaetzl, 2001, [Origin and Evolution of the Great Lakes](https://people.geo.msu.edu/schaetzl/PDFs/Larson-Great_lakes.pdf). The basins come from repeated ice erosion along older valleys and weaker rock.
- **S5:** Michigan Tech, [Calumet Glacial Striations](https://www.geo.mtu.edu/MiTEP/EarthCache/CalumetStriations/).
- **S6:** Michigan State University, [Wisconsin Ice](https://project.geo.msu.edu/geogmich/wisconsin_ice.html). The last ice melted back from Michigan about 15,000 to 9,500 years ago. Scratches show the direction the ice moved.

The page will use its own words and drawings. The two MSU web pages do not allow copying.

**Key words, explained where they first appear**

- **Glacier:** a large mass of ice that moves slowly over land.
- **Striations:** scratches in rock made by rocks dragged under a glacier.
- **Basin:** a large, low bowl in the land where water collects.
- **Moraine:** a ridge of rock and soil dropped by a glacier.
- **Kettle lake:** a lake in a hole left by a melted block of ice.

**Last screen:** “Ice shaped the land here. Next time you see a hill or a small lake, ask what left it there.”

**Paper sheet:** the prediction, a before and after drawing of the land, a table of four landforms with process and cause, and a claim with evidence and reasoning about one Michigan place: “The ___ formed because ___.”

**Science ideas the rules table must follow**

- Ice flows from north to south the whole time. Only the front moves back, because it melts faster than new ice arrives.
- Scratches run in the direction the ice moved, and only where ice has been.
- A moraine needs time with the front in one place. A longer stay makes a larger ridge.
- A kettle lake needs three things in order: a block breaks off, sediment buries it, and it melts.
- The basin was a low river valley before the ice came. The ice made it deeper, and meltwater helped fill it.
- Rock is counted: what the ice drops came from land it passed over.

**Check closely**

- **“The glacier moved back north.”** This is the main mix-up. The front melts back, but ice never flows backward.
- **Scratches and weathering:** the unit word list puts abrasion under weathering. Here, scratches are matched to erosion, because the ice wears rock away and carries it off. The teacher key will explain both.
- **Scratches are often hidden.** In much of Michigan, about 200 to 300 feet of loose sediment covers the bedrock (S1). The model leaves some bedrock bare so students can see it.
- **One ice sheet in the model.** The real ice advanced and melted back many times.

**Site tests**

- [ ] Rocks in the ice move south in all three climates.
- [ ] Scratches appear only where ice has been, and line up with the ice movement.
- [ ] A moraine forms only where the front stays in place, and grows with time.
- [ ] A kettle lake appears only after a buried ice block melts.
- [ ] Great Lakes text says ice deepened existing low areas and meltwater helped fill them.
- [ ] No hint names the answer.
- [ ] Every Michigan place and date has a source on the page.
- [ ] The map has no ice positions by year.

### W7 Sediment Drop

**Status:** spec approved Dec 22, rules, English draft and paper sheets approved Dec 23. It still needs the school checks.

**Goal:** predict where different sediments settle, and use layers as evidence of how fast a river was moving.

- **Layout:** Lab.
- **When to use it:** the week of Jan 25, with the settling jar. The jar sorts sediment from bottom to top. The lake sorts it from near to far.
- **Pictures:** a realistic river entering a lake, cut away from the side. Four sizes of sediment drop to the lake floor and build up in layers. The W9 river and lake is the starting point.
- **Students control:** river speed, and the order of three floods.
- **Left out:** tides, waves, salt water, clay clumping, exact speeds and distances, real measurements, timers and points.

**Approved changes from the first plan**

| First plan | Now | Why |
| --- | --- | --- |
| Pebbles, sand, silt, clay | **Gravel**, sand, silt, clay | Matches the unit vocabulary list and the sediment slide |
| Students change the sediment mix | Every flood carries the same mix | With only speed changing, each layer is clear evidence of river speed |
| Students choose the number of floods | Always three floods | Three layers are enough to compare and fit on the screen |

**Controls**

| Control | Choices |
| --- | --- |
| River speed | Slow, medium, fast |
| Flood order (Layers step) | A speed for flood 1, flood 2 and flood 3 |
| Buttons | Start the flood, replay, see from above, next, start over |

**What students see after a flood**

- Muddy water flows into the lake and slows down. Grains drop for about 5 seconds.
- The lake floor has labeled places: **near the river, middle** and **far**. Some gravel may stop in the river, and some clay may still be floating.
- A magnifier shows the grains at one place, so silt and clay do not depend on color alone.
- One sentence names the cause, such as “The water slowed in the lake. The gravel dropped first.”
- Notes stay on screen: “This is a model. The grains and layers are drawn larger than real life.”

**Flow**

| Step | Students do | They move on when |
| --- | --- | --- |
| 1. Predict | Put the four sizes in order, from the first to drop to the last. | They have ordered all four |
| 2. Sort | Run one flood at each speed, each time in a clean lake. The table shows where most of each size settled. Then they choose two patterns: which size drops first, and what a faster river does. | They have run all three speeds and named both patterns |
| 3. Layers | Choose a speed for each of three floods, using at least two different speeds. Watch the layers build and see the delta from above. Then choose the oldest layer, and the layer from the fastest flood. | They have named both layers |
| 4. Mystery | See a core, which is a tall sample of layers from the middle of a lake. Choose the three river speeds that made it, then run them to compare. | Their layers match two mystery cores |

**Feedback**

- A prediction is never marked wrong. The page says whether it matches the results.
- If all three floods have the same speed, a hint asks for at least two different speeds, so there is something to compare.
- A wrong pattern gets a hint to look at the table. A wrong layer gets a hint about which layer had to be there first, or about grain size.
- A mystery answer always runs. The student’s core appears beside the mystery core. If they do not match, the hint asks which layer has different grains. It never names the speed.

**Key words, explained where they first appear**

- **Sediment:** small pieces of rock, such as gravel, sand, silt and clay.
- **Deposition:** moving sediment drops and settles in a new place.
- **Delta:** sediment dropped where a river slows and meets a lake or the sea.
- **Core:** a tall, thin sample that shows layers.

**Last screen:** “Over millions of years, layers like these can become sedimentary rock.” This leads into the From Sediment to Rock sheet.

**Paper sheet:** a prediction, a table of where each size settled at three speeds, a drawing of three labeled layers, the two mystery cores, and a claim with evidence and reasoning: “The river was fastest when the ___ layer formed because ___.”

**Science ideas the rules table must follow**

- Water slows when a river enters a lake. Slower water cannot carry larger grains.
- At one speed, larger grains never travel farther than smaller grains.
- A faster river carries each size at least as far.
- In the middle of the lake, each speed leaves a different main size: larger grains mean a faster river. This is what makes the mystery cores fair.
- Each new layer lands on top, so the oldest layer is on the bottom.
- All the sediment is counted: what settled plus what is still floating equals what the river brought.

**Check closely**

- **Jar and lake:** in the jar, the largest grains are at the bottom. In the lake, a layer of larger grains can sit on top of a layer of smaller grains, because a faster flood came later. Students may mix these up.
- **Simple layers:** real layers are often mixed, and fine mud settles between floods. The model shows the main size from each flood.
- **Clay:** real clay often clumps and sinks sooner. The model leaves this out.

**Rules table:** approved Dec 23. It has answers, so it is only in the teacher’s private build spec.

**Paper sheets:** made Dec 23. Gen Ed is 2 pages and ML is 4, with the same 8 questions.

**Built in the draft (Dec 23)**

- The magnifier works in the Sort step. Students press a place on the picture to look closer.
- “See from above” appears in the Layers step after the three floods.
- The cores name the grain in each layer, so students do not have to tell silt from clay by eye.
- Layers in the river are drawn thicker than their real share so students can see them.
- Files: `sediment-drop/src`. Tests: `node tests/sediment-drop.test.js` (add `slow` for speed).

**Ideas to add later:** changing the sediment mix, more than three floods, and a dry year with no flood.

**Site tests**

- [ ] Order from the river outward is gravel, sand, silt, clay.
- [ ] A faster river carries each size at least as far.
- [ ] Each new flood layer lands on top of older layers.
- [ ] Total sediment dropped plus still floating equals the amount released.
- [ ] Each speed leaves a different main size in the middle of the lake.
- [ ] Each mystery core has exactly one correct set of speeds.
- [ ] Hints never name the correct speed.
- [ ] The picture, table, magnifier and sentence agree for every flood.
- [ ] Silt and clay can be told apart in grayscale.
- [ ] The lake, table and main button fit on the Chromebook screen without scrolling.

### W11 Save the Shoreline

**Goal:** weigh the trade-offs of protecting a Lake Michigan shoreline.

- **Layout:** Lab.
- **Pictures:** a realistic beach, waves and homes that change over 20 years.
- **Students control:** a budget, lake level, and choices such as a seawall, groin, added sand, plants or moving a home.
- **Flow:** read four viewpoints, choose a plan, run 20 years, check the neighbors’ beach, revise, then defend the plan.
- **Left out:** real addresses, and a “best” answer.

**Site tests**

- [ ] No plan is best on cost, homes, beach and neighbors all at once.
- [ ] A groin traps sand on one side and starves the other.
- [ ] A seawall protects land behind it but does not rebuild the beach.
- [ ] Higher lake levels increase erosion for the same plan.
- [ ] Costs are labeled as game money.
- [ ] Each viewpoint gets similar length and equally fair wording.

## Rock sites

### W1 Rock Cycle Lab

**Status:** spec and rules approved Dec 23. English draft approved Dec 23, with drawings until the four rock photos arrive. Paper sheets approved Dec 23.

**Goal:** model how any rock can become another, and name the energy behind each change.

- **Standard:** MS-ESS2-1.
- **Layout:** Path.
- **When to use it:** the week of Feb 8, before the board game. The game uses the same names and rules, so students arrive knowing the moves.
- **Pictures:** labeled sample photos for the rocks; realistic magma and sediment. Each process plays as a scene of about 5 seconds.
- **Students control:** the starting material and one process at a time.
- **Left out:** a fixed circle, dice and luck, exact temperatures and depths, crystal size (W5), layers in metamorphic rock (W6), timers and points.

**Approved changes from the first plan**

| First plan | Now | Why |
| --- | --- | --- |
| Melt, Cool, Weather and erode, Compact and cement, Heat and pressure | The board game’s five process names | Students see the same words on the site, the board and the cards |
| Sediment with weathering and erosion gives a hint | Sediment **stays sediment** and is carried farther | The board game allows this move |
| Free exploring, then one target | Explore, Predict, Missions, Two paths | Two paths gives direct evidence that the rock cycle is not a circle |

The rules follow the board game’s Rules Table: 10 changes, 2 stays and 13 hints. The full table and the mission answers are in the teacher’s private build spec.

**Flow**

| Step | Students do | They move on when |
| --- | --- | --- |
| 1. Explore | Choose a starting material, then a process. Watch what happens. The path is recorded on a map. | They have made a change with each of the five processes |
| 2. Predict | For four set pairs, predict the result, run it, then choose what powers it. | They have run all four and named each energy source |
| 3. Missions | Reach a target in the fewest steps: igneous rock to sedimentary rock, then sediment to igneous rock. | They have finished both in the fewest steps |
| 4. Two paths | Go from sedimentary rock to metamorphic rock in two different ways, then compare the paths. | They have made two different paths and chosen what the paths show |

**The map:** the five materials sit in the same places as on the game board. Arrows appear only after a student makes that change, so the map never shows a finished circle.

**Energy, in the board game’s words**

| Energy | Processes |
| --- | --- |
| Sun and gravity | Weathering and erosion; deposition, compaction, cementation |
| Earth’s inside heat | Melting; heat and pressure |
| Heat leaves | Cooling and crystallization |

**Feedback**

- A process that does not fit is never called wrong. The rock stays the same, and a hint says why, such as “This rock is already solid. Only magma can cool into igneous rock.”
- A prediction is never marked wrong. The page says whether it matches the result.
- A mission that takes extra steps still counts as reaching the target. The page asks students to try again with fewer steps and gives the number to aim for, but not the path.
- A wrong energy choice gets a hint about where the process happens: at the surface or deep inside Earth.

**Key words, explained where they first appear**

- **Magma:** melted rock under the ground.
- **Igneous rock:** forms when melted rock cools and hardens.
- **Sedimentary rock:** forms when sediment is pressed and stuck together.
- **Metamorphic rock:** forms when heat and pressure change a rock, but the rock stays solid.
- **Crystallization:** crystals form as magma cools.

**Notes that stay on screen:** “This is one example. Not all igneous rocks look like this.” and “Real changes can take thousands to millions of years.”

**Paper sheet:** a map to complete with arrows and process names, the four predictions with their energy, both missions, and a claim with evidence and reasoning: “Can a rock take more than one path? I know because ___.” The board game’s exit check asks whether the rock cycle is a circle, so this sheet prepares students without asking the same question.

**Science ideas the rules table must follow**

- Only melting makes magma. Heat and pressure change a rock while it stays solid.
- Only magma can cool into igneous rock.
- Sediment must become rock before it can melt or become metamorphic in this model.
- Weathering and erosion can break down any rock at Earth’s surface.
- Rocks can skip, repeat or go back. No order is fixed.

**Check closely**

- **Which metamorphic rock:** the game board names granite, sandstone and gneiss. Granite can become gneiss, but sandstone usually becomes **quartzite**. The site should show gneiss after granite and quartzite after sandstone. This also matches W6.
- **Simple steps:** real sediment can be buried and changed without a clear stop as sedimentary rock. The model treats each change as a separate step.
- **Getting to the surface:** rock that formed deep underground must be lifted up before it can weather. The weathering scene says so in one sentence.

**Decided Dec 23:** use the board game’s process names and its “stays sediment” rule, show quartzite after sandstone, and use photos of the classroom samples. If one is missing, use a labeled public domain photo.

**Rules table:** approved Dec 23. It has answers, so it is only in the teacher’s private build spec.

**Built in the draft (Dec 23)**

- One cutaway of Earth. The sample moves between the surface, the lake floor, deep rock and magma. A magnifier shows it change up close.
- The map arrows carry the first letter of the process: M, C, W, D or H. Letters are used because numbers would suggest an order.
- In Two paths, new steps are dashed. A step both paths share stays solid.
- A “Restart this path” button in Missions and Two paths.
- The squeeze arrows point up and down, because flat layers form at right angles to the squeeze.
- The four rocks are drawings labeled “Drawing.” Add a photo to `rock-cycle-lab/src/photos` and run `build.py` to replace one.
- It passed 160 of 160 page checks, plus 16 speed checks. It still needs the school checks.
- Files: `rock-cycle-lab/src`. Tests: `node tests/rock-cycle-lab.test.js` (add `slow` for speed).

**Paper sheets:** made Dec 23. Gen Ed is 2 pages and ML is 4, with the same 7 questions. The standard on them is MS-ESS2-1. The key matched the live activity on 29 of 29 checks. It stays outside the repo.

**Site tests**

- [ ] All 25 combinations match the rules table: 10 changes, 2 stays and 13 hints.
- [ ] Each hint explains why the process does not fit yet.
- [ ] Rock photos are labeled samples, and the page does not suggest that every rock of a type looks the same.
- [ ] Sandstone never turns into gneiss.
- [ ] Heat and pressure keeps the rock solid; only melting makes magma.
- [ ] Each process shows the energy source in the table above.
- [ ] Every target can be reached, and “fewest steps” is correct.
- [ ] Two paths accepts any two different paths and rejects the same path twice.
- [ ] The map shows only the changes the student has made.
- [ ] Names and paths match the board game.

### W5 Crystal Cooler

**Goal:** use crystal size as evidence of where an igneous rock formed.

- **Layout:** Lab.
- **Pictures:** realistic magma, a drawn view of growing crystals, then sample photos.
- **Students control:** cooling place, from deep underground to lava meeting water.
- **Flow:** predict crystal size, cool the magma, compare three results, then identify mystery textures.
- **Left out:** detailed mineral chemistry.

**Site tests**

- [ ] Slower cooling never gives smaller crystals.
- [ ] Deep gives large crystals, surface gives tiny ones, very fast cooling gives glass.
- [ ] Crystals stop growing once the rock is solid.
- [ ] The same starting melt gives granite, rhyolite or obsidian, depending on cooling.

### W6 Squeeze and Heat

**Goal:** explain how solid rock changes, and where metamorphism ends and melting begins.

- **Layout:** Lab.
- **Pictures:** sample photos before and after, with a drawn view of the grains changing.
- **Students control:** parent rock (shale, limestone, sandstone), depth and heat.
- **Flow:** predict, bury the rock, watch grains change, then sort layered and non-layered results.
- **Left out:** exact temperatures as facts to memorize.

**Site tests**

- [ ] Shale changes in order: slate, schist, gneiss.
- [ ] Limestone becomes marble, and sandstone becomes quartzite.
- [ ] Marble and quartzite are shown without bands.
- [ ] Layers form at right angles to the strongest squeeze.
- [ ] Past the melting point, the result is called magma, not metamorphic rock.

### W8 Rock Detective

**Goal:** classify a rock from evidence and explain the choice.

- **Layout:** Decide.
- **Pictures:** one photo of each numbered sample, with a virtual hand lens.
- **Students control:** the sample number and each clue, with a virtual hand lens.
- **Flow:** observe the real sample, answer clue questions, get a rock type, then defend it with two clues.
- **Left out:** identifying a rock by color alone, and photo recognition.

**Site tests**

- [ ] Each numbered sample leads to one correct rock type.
- [ ] One reasonable misreading leads to a “look again” clue, not a wrong name.
- [ ] Clue words match the three rock exploration sheets.
- [ ] Photos show the actual classroom samples.

### W14 Roger’s Next Trip

**Goal:** write a cause-and-effect story using rock cycle vocabulary.

- **Layout:** Path.
- **Pictures:** the same rock photos and materials as W1.
- **Students control:** Roger’s starting rock and each event that happens to him.
- **Flow:** make at least three changes, collect a sentence frame at each stop, then print the outline.
- **Left out:** a finished story written for the student.

**Site tests**

- [ ] Every event follows the W1 table.
- [ ] The outline lists events in the order chosen, with the correct process names.
- [ ] No path traps the student before three changes.
- [ ] The printed outline fits one page and leaves space to write.

## Whole-unit sites

### W10 Time Machine

**Goal:** compare changes across time scales, from seconds to millions of years.

- **Layout:** Timeline.
- **Pictures:** one realistic landscape shown at several speeds.
- **Students control:** a time slider and the placement of event cards.
- **Flow:** watch one landscape at several speeds, place 10 events, then explain one that has both fast and slow parts.
- **Left out:** exact ages for events that vary widely.

**Site tests**

- [ ] Each slider step is labeled in words and numbers.
- [ ] The page explains that each step is much bigger than the last.
- [ ] Every event accepts a sensible range, not one exact time.
- [ ] Event order matches the Fast or Slow line-up cards.

### W13 Before and After

**Goal:** use satellite images as evidence of surface change.

- **Layout:** Decide.
- **Pictures:** paired NASA satellite images.
- **Students control:** a divider between two images, and markers on what changed.
- **Flow:** observe, mark the change, name the process, then state how long it took.
- **Left out:** images without a clear date, place and source.

**Site tests**

- [ ] Six image pairs, each checked against its NASA source page.
- [ ] Both images show the same area at the same scale.
- [ ] Date, place and credit appear with every pair.
- [ ] Set includes water, wind, ice and a human-caused change.
- [ ] Each image has a text description that does not give the answer.

### W15 Unit 5 Hub

**Goal:** let students find the right activity in one click.

- **Layout:** Hub.
- **Pictures:** one small picture from each site.
- **Students control:** week, activity and language.
- **Flow:** open this week, choose a site or sheet, or use the absent-student list.
- **Left out:** logins, grades and student names.

**Site tests**

- [ ] At least four class-ready sites are listed at launch.
- [ ] Every link opens while signed in to a student account.
- [ ] Only class-ready sites appear.
- [ ] Any activity takes two clicks or fewer.
- [ ] Titles match the sites, slides and paper sheets.

## Decisions for the teacher

Languages and reviewers affect every site. Until an item is decided, the plan uses the default shown.

**Decided**

- [x] **Turn-in:** students turn in the paper sheet, and the site saves nothing.
- [x] **Device:** student Chromebooks only.
- [x] **W9 rules and realistic style.**
- [x] **W4 spec, rules and English draft.**
- [x] **Updated build spec:** shared design, sample photos, realistic scenes and build order.

**Needed now**

- [x] **W9 review:** scenes approved, with the rusting note.
- [x] **W2 English draft:** approved, with sand only.
- [ ] **Paper sheets:** review W9 and W4, both versions. W1, W2 and W7 are approved.
- [x] **W7 spec:** approved, with the three changes.
- [x] **W7 rules table:** approved.
- [x] **W7 English draft:** approved.
- [x] **W1 spec:** approved, with its three defaults.
- [x] **W1 rules table:** approved.
- [x] **W1 English draft:** approved.
- [x] **W1 paper sheets:** approved.
- [ ] **W3 spec:** approve or change it, with its three choices: climate buttons, two new key words, and the four Michigan places.
- [ ] **Embed test:** does W9 paste into Google Sites and run smoothly on a student Chromebook?

**Needed later**

- [ ] **Languages:** Spanish, Haitian Creole and Arabic. Should Portuguese or French be added?
- [ ] **Translation reviewer:** who can check each language? A language stays off until it is reviewed.
- [ ] **Weathering terms:** “physical (mechanical)” and “chemical,” since current files disagree. W9 now says “physical” and “chemical.”
- [ ] **Rock photos:** W1 needs them first, then W5, W8, W6 and W14. W8 also needs the numbered sample list.
- [x] **Tray lab settings for W2:** found in the teacher’s Erosion and Deposition Lab (Dec 11).

## Next steps

1. The teacher reviews the W9 and W4 paper sheets and keys.
2. The teacher tests W9, W4, W2, W7 and W1 in Google Sites on a student Chromebook. If W9 is slow, Claude speeds up its slowest scenes.
3. A fluent speaker checks the ML key words, especially Arabic and Haitian Creole.
4. The teacher sends the four rock photos for W1. Claude then adds them.
5. The teacher decides when Rock Cycle Lab goes on the classroom website (`site/labs.json`, rules in `site/RULES.md`).
6. The teacher reviews the W3 spec. Claude then writes the W3 rules table. W3 comes before the hub, because the classroom website already lists the Unit 5 labs.
