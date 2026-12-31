---
name: latte-art
license: MIT
description: Design a logo for an app, product or project, from first ideas to final files. Use when someone wants a logo, icon, app icon or favicon, or wants one redrawn or polished. Collects ideas, drafts several logos, recommends one, shows them on a canvas for review, then redraws the accepted one with exact geometry. Works best with a strong model.
---

# Latte art: design a logo

**Ideas, drawing and polish need a strong model.** If you are a small one, say so before you start. If you can hand out work, give those steps to the strongest model you may use; a small one can build the canvas.

There are two stops. At a stop, show the work, ask, and end your turn. If they said "you choose", take your recommendation and go on. What they say about looks holds until the end: do not bring back what they rejected.

"Look" always means: turn the SVG into a picture and open that. SVG code shows you nothing.

## 1. Collect ideas

1. Read what the product is, for whom, and what its name means. Do not stop for questions; list what you assumed at Stop 1.
2. Look at 6 to 10 current logos, of well-known products and of direct rivals. Note what makes each one work.
3. Brainstorm at least 15 ideas in words, each as one shape that is two things: an O that is also a chef, a mountain that hides a bear. Take them from the name, its first letter, its story, or a character.

**A logo is not an icon.** An icon explains a function: a branch diagram, a chart, a magnifier. Draw who the product is, not what it does.

## 2. Draft

Draw the 6 to 8 most different ideas in black on white. Start with one heavy shape, cut instead of adding, at most three pieces, and give it one surprise. Look at each at 200 px and 16 px. It fails when:

- you need more than one short sentence to describe it;
- it could belong to any company, or fits into a row of interface icons;
- at first sight it is something else, such as a mouth or a keyhole;
- it needs a gradient or a second colour, or is lost at 16 px.

Draw about 8 versions of the best one, clearly different in weight, tilt and curve of the cut. Look, pick, and do it once more. That is your recommendation.

## 3. Show it on a canvas

Use the design tool you have, such as Doop or Figma, on a new canvas. No such tool? Copy `canvas.html`, which lies beside this file, to a folder outside the project, fill in the places marked `FILL IN`, and open it.

- **Ideas:** every draft, large and at 16 px, with a name and one line on why it is or is not the pick. Label the recommended one.
- **Showcase:** the recommended logo with the name, on light, on dark, as app icon, from 96 down to 16 px, and in one or two places where this product really shows it. Dark, light and at most one accent colour.

Look at the boards and fix what is cut off or crooked.

**Stop 1.** Give the link, your recommendation and its weak side. Ask: this one, another one, or a change?

## 4. Change until accepted

- **Another one:** put it into every place of the showcase and label it "picked". In `canvas.html`, change `data-pick` and `data-status`.
- **A change:** make it, and show it in the showcase.
- **None:** ask what is wrong with the nearest one, and go back to step 1.3.

Stop and ask again after each round. "Kinda good" with a complaint is not yes.

## 5. Polish with geometry

Redraw the accepted logo from numbers, with a throwaway script. The idea and the look stay; accidents go.

- **One unit,** usually the thickness of the main stroke or cut. Radii, gaps and lengths are whole or half units.
- **Every angle has a reason:** 45°, 60°, a tangent, a mirror line. A line that leaves a curve starts in the curve's direction.
- **Equal parts are equal,** and mirrored parts are mirrored by the script.
- **Shapes overlap clearly or stand apart** by at least ½ unit. Never a touch in one point.
- **True arcs,** with computed meeting points. The large-arc flag is 1 only above 180°; a wrong one makes a small bulge that is easy to miss.
- **The name:** letter stems match the main stroke, each pair of letters has equal white space, no two touch, and the distance to the symbol is in whole units. Turn it into paths; check that the font's licence allows a logo.
- **If exact looks wrong, the eye wins.** Change it on purpose and write down the number.

Prove it: render at 2000 px and compare by program with the plain shapes it is built from; only edge pixels may differ. Then look at 1000 px and 16 px.

Replace the logo everywhere on the canvas. Add a **Construction** board: the logo pale, its circles, angles and units drawn over it, and what changed from the draft.

**Stop 2.** Show it beside the draft, name what looks different, and ask if it is final.

## Finish

- Deliver `logo.svg`, `logo-dark.svg`, `symbol.svg` and `icon.png` (512 px). Put them into the project only if asked, in the places its tools really read.
- Say that there was no trademark search, and name similar logos you saw.
- Delete your scripts and test pictures.
