# Rules for the science classroom site

The site is at https://brantleyjason96-rgb.github.io/Science-Interactives-html/

Everything on it comes from one list: [labs.json](labs.json). The build checks the rules marked **(checked)** and stops if one is broken.

## Rules

1. **Every activity belongs to one unit.** Nothing goes in the top menu. The menu is only Home and For teachers. **(checked)**
2. **Every activity is one of four kinds:** Lab, Game, Project or Review. Unit pages always list them in the order Labs, Games, Projects, Review. **(checked)**
3. **An address never changes.** Once a link has been shared, keep it, even if the title changes. **(checked)**
4. **No empty buttons.** A unit stays hidden until it has at least one activity. **(checked)**
5. **Titles are 30 characters or fewer.** Use the same title on the lab, the paper sheet and Google Classroom. **(checked: length)**
6. **One line for students, 12 words or fewer.** Start with a verb: "Choose a rock and a climate." **(checked: length)**
7. **Every activity has a picture** in `assets`, at least 960 pixels wide. It shows the science, with no words in it. **(checked: exists)**
8. **Every activity says what students turn in.** **(checked)**
9. **No answer keys and no student names.** This site and this repository are public.
10. **Replace, don't pile up.** A new version takes the old one's place at the same address. Never post "new" or "version 2" beside it.
11. **Test on a student Chromebook** before class.

## Add an activity

1. Put the lab's HTML file in a folder in `website-builder-html`.
2. Put its picture in `site/assets`, named the same as its address.
3. Copy an entry in `labs.json` and change it.
4. Run `python3 site/build.py`. Fix anything it lists.
5. Commit and push. The site updates in a few minutes.

An activity that is still on the Google Site uses `google_page` instead of `file`. When its HTML is added here, swap `google_page` for `file`. The address stays the same, so no links break.

## Start a new unit

Change `current_unit` in `labs.json` and build again. That moves the big Home button.

## Change how the site looks

Edit `site/assets/site.css`. Do not edit anything in `docs`, because the build replaces it.
