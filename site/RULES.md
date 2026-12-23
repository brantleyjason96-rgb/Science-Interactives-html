# Rules for the science classroom site

The site is at https://brantleyjason96-rgb.github.io/Science-Interactives-html/

Everything on it comes from one list: [labs.json](labs.json). The build checks the rules marked **(checked)** and stops if one is broken.

## Where does it go?

| What you have | Where it goes | `kind` |
|---|---|---|
| Students test or explore it | Its unit room, under Labs | Lab |
| Students play it or make something | Its unit room, under Games and projects | Game or Project |
| Flashcards, practice or a study guide | Its unit room, under Study | Review |
| A worksheet | Under Notes and worksheets, and in Resources | `worksheet`. Save the PDFs in `website-builder-html/unit-N/worksheets`, as `Name_Gen_Ed.pdf` and `Name_ML.pdf`. |
| New words | The unit's flashcard set. The word wall fills itself from `word_sets` | |
| Something you use every day | The Every day box on the home page. Keep it to two | `every_day` |
| Only teachers need it | For teachers | `teacher_files` |

## Rules

1. **Every activity belongs to one unit.** If it fits two, use the unit where you teach it first. **(checked)**
2. **An address never changes** once a link has been shared. **(checked)**
3. **Titles are 30 characters or fewer.** Use the same title on the lab, the paper sheet and Google Classroom. **(checked)**
4. **One line for students, 12 words or fewer.** Start with a verb. **(checked)**
5. **Every activity has a picture** in `assets/pics`: 800 x 450, no added words. **(checked: exists)**
6. **Every activity says what students turn in.** **(checked)**
7. **Language help goes inside the lab, not on a second card.** An ML version is listed under its lab on For teachers (`ml_of`).
8. **Chrome translation must work.** Never put a lab in a frame, and never turn translation off. **(checked)**
9. **No answer keys, no student names, and nothing that sends work to a private sheet.** This site and this repository are public. **(partly checked)**
10. **No questions or pictures from Study Island or other paid programs.** Keep those on the Google Site, behind the school login. **(partly checked)**
11. **Replace, don't pile up.** A new version takes the old one's place at the same address.
12. **Test on a student Chromebook** before class.

## Add an activity

1. Put the lab's HTML file in a folder in `website-builder-html`.
2. Put its picture in `site/assets/pics`, named the same as its address.
3. Copy an entry in `labs.json` and change it.
4. Run `python3 site/build.py`. Fix anything it lists.
5. Commit and push. The site updates in a few minutes.

Use `file` for a lab stored here, `link` for one on another public site, and `google_page` for one that stays on the Google Site.

## Give a lab the shared look

Every lab uses one design: black, white and gray, a square outline, the three-line band under the header, the same step icons, and rust for the second language. The picture brings the color.

- A lab that is already built in this design needs nothing.
- For any other lab, add `"look"` to its entry in `labs.json`, such as `"look": ["unit-5", "stream-table-lab"]`. Each name is a file in `site/look`. The build adds `strata.css` first, then those files in order.
- Change `site/look/strata.css` to change every lab at once. Change a lab's own file to fix one lab.
- Four short lines draw the shared parts: `@band header;` (the band), `@step .tab;` (a step with its icon), `@now .tab.on;` (the current step) and `@mark .right, .wrong;` (check and try-again marks). `@speak .btn;` makes a speaker button. Pick an icon with `--i:var(--icon-predict)`. The icons are in `site/look/icons.json`.
- Look files hold only styles. Rules, words and steps stay in the lab's own file. The build also raises lettering under 14px to 14px and turns off a lab's dark version.

## Add read-aloud to a lab

If a lab cannot read its words aloud, add `"read_aloud": true` to its entry in `labs.json`. The build adds a Listen button to the lab's header. While Listen is on, a tap reads the words and does not press anything.

## Start a new unit

Change `current_unit` in `labs.json` and build again. That moves "We are here."

## Change how the site looks

Edit `site/assets/site.css`. Do not edit anything in `docs`, because the build replaces it. The unit icons and scenes were made in Blender with `site/art/icons.py`. The Earth pictures use NASA Blue Marble images.
