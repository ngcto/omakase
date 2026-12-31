---
name: latte-art
license: MIT
description: Design a logo for an app, product or project, from first ideas to final files. Use when someone wants a logo, icon, app icon or favicon, or wants one redrawn or polished. Collects ideas, drafts several logos, recommends one, shows them on a canvas for review, then redraws the accepted one with exact geometry.
---

# Latte art: design a logo

Five steps with two stops. **At a stop, show the work, ask, and end your turn.** The person's pick is worth more than your taste. If they said "you choose", take your recommendation and go on.

**Look at pictures, not at code.** An SVG opened as text shows you nothing. Each time this page says "look", turn it into a PNG first (a converter or a browser screenshot) and open that. Prove once at the start that this works. If it cannot work here, say so first at each stop.

What they say about looks counts at once and until the end: drop what they reject, and do not bring it back in another form.

## 1. Collect ideas

1. Read what the product is: its README, site or code. Write one line: what it does, for whom, and what its name means.
2. Do not stop for questions here: people judge pictures better than questions. Choose the likely answer yourself (symbol with name, colours, mood) and list what you assumed at Stop 1.
3. Look at 6 to 10 current logos: well-known products, and direct rivals, so that you do not look like them. Download them or take a screenshot. For each, note one thing that makes it work.
4. Brainstorm at least 15 ideas in words, each as **one shape that is two things**: "a [first thing] that is also a [second thing]".
   - First thing: the first letter, or a plain solid shape.
   - Second thing: from the meaning or story of the name, an object or animal from its world, a character, or a feeling.
   - Good ones: a bear hidden in a mountain, an arrow in the gap between two letters, an O that wears a chef's headband.
   - Cross out what comes to mind first for this kind of product; rivals had it too.

**A logo is not an icon.** An icon explains a function: a branch diagram, a chart, a magnifier, a chat bubble. A logo is somebody you recognise. So do not draw what the product does or how it works; draw who it is. The name beside it says the rest.

## 2. Draft

This and step 1.4 need the most talent. If you can hand out work to other models, give these two to the strongest one you may use.

First read `from-stiff-to-sleek.md` beside this file and render its three drawings: it shows how a clumsy first drawing became a logo, and which moves did it.

Draw the 6 to 8 most different ideas as SVG, in black on white. Different ideas, not versions of one. Plain circles, boxes and straight cuts are not enough. Let a small script join and cut shapes for you, with a geometry library such as Shapely or Paper.js, so that you can use large arcs, thick curves and tapered forms without typing paths by hand. Draw each like this:

1. **Start with one heavy, solid shape** that fills most of the square. No outlines, no thin lines, no dots joined by lines, no dashes, no arrows.
2. **Cut, do not add.** One or two cuts of empty space make the second thing appear. At most three pieces in the end.
3. **Give it one surprise:** something tilts, sticks out, is missing or changes from empty to solid. Without it the shape is only tidy.
4. **Make it move or look at you.** A tilt, a curve with tension or an uneven split has life; a centred, even, upright shape looks like a button.

Render each at about 200 px and at 16 px, and **look at the pictures**. Ask of each:

| Test | It fails when |
| --- | --- |
| Not an icon | you put it in a row with five ordinary interface icons and it fits in |
| Doodle | someone who saw it once could not draw it from memory |
| One idea | you need more than one short sentence to describe it |
| Own shape | it could belong to any company, or to a rival |
| No accident | at first sight it is something else: a mouth, a keyhole, a person icon |
| Small | at 16 px the shape is lost or holes close |
| One colour | it needs a gradient, shadow or second colour |
| Fits | its mood is wrong for the people who use the product |

Stop 1 needs at least three that pass. Fewer? Go back to step 1.4 for new ideas and draw again, up to three rounds; do not repair weak ones. Keep at least 6 for the canvas, the failed ones with the reason.

Take the best one and draw 8 versions side by side. Use a different move from the table in `from-stiff-to-sleek.md` for each, and go too far on purpose; eight nearly equal pictures teach nothing. Most first drawings are stiff; this is where it gets sleek. Pick by looking, then do it once more with the winner. That is your recommendation. Say its weak side too.

## 3. Show it on a canvas

Use the design tool you have: Doop, Figma, Paper, Penpot or another. Follow its own guide, on a new canvas or page; never draw over other work.

No design tool? Copy `canvas.html`, which lies beside this file, to a folder outside the project. Fill in its seven places marked `FILL IN`, leave the rest as it is, and open it. The person can click an idea there to see it in every example.

In a design tool, build the same boards in the same order:

- **Ideas:** every draft at the same size, large and at 16 px, each with a name and one line on why it is or is not the pick. Label the recommended one.
- **Showcase:** the recommended logo in use. Symbol with name, large; on light and on dark; app icon; a row of 96, 64, 48, 32, 24 and 16 px; and one or two places where this product really shows it, such as a browser tab, a README or a terminal.

Choose at most one accent colour plus dark and light, taken from something in the product's world. Look at a picture of each board and fix what is cut off, crooked or hard to read.

**Stop 1.** Give the link and your recommendation in two lines. Ask: take this one, another one, or change something?

## 4. Change until accepted

- **They pick another:** put it into every place of the showcase, move the "recommended" sign to it and make it "picked", and look at the pictures again. In `canvas.html` that is `data-pick` and `data-status`. Do not argue.
- **They want a change:** make it, and show it in the showcase, not alone.
- **They like none:** ask what is wrong with the nearest one, then go back to step 1.4 with that answer.

After each round, stop and ask again. Go on only when they accept one. "Kinda good" with a complaint is not yes: fix the complaint first.

## 5. Polish with geometry

Now redraw the accepted logo from numbers. The idea and the look stay; only accidents go. Write a small throwaway script that computes the points. Never type coordinates by eye.

**Build it from one unit**, usually the thickness of the main stroke or gap:

1. Write down every size and angle in the draft. Note each one that has no reason.
2. Sizes become whole or half units: radii, strokes, gaps, lengths.
3. Angles come from the shape: 45°, 60°, a tangent, a mirror line. A line that goes on from a curve starts in exactly the curve's direction.
4. Parts that look equal are equal. Parts that look mirrored are mirrored by the script.
5. Shapes overlap clearly or stand apart by a real gap, at least ½ unit. Never a touch in one point.
6. Compute where shapes meet, circle with circle and line with circle. Use true arcs (`A` in SVG), not curves that look round. In an arc, the large-arc flag is 1 only above 180°: a wrong flag bulges the shape a little and is easy to miss.

**If exact looks wrong, the eye wins:** round shapes a little larger than square ones, a symbol centred by weight and not by its box. Do it on purpose and write down the number.

**The name beside it:**

- Letter stems as thick as the symbol's main stroke, or in a simple ratio to it.
- Space each pair of letters by equal white area, with a smallest gap, so that no two letters touch.
- Distance to the symbol in whole units. Line up its middle or its baseline with something in the symbol.
- Turn the letters into paths, so that the logo needs no font. Check that the font's licence allows a logo.

**Prove it:**

- Render at 2000 px and compare by program with the plain shapes it is made of, for example "inside this circle and outside that band". Only edge pixels may differ.
- Compare mirrored parts the same way, and check that nothing is cut off at the edge.
- Look at 1000 px for tiny gaps and bumps, and at 16 px for shape. If 16 px got worse than the draft, change the unit sizes.

Replace the logo everywhere on the canvas. Add a third board, **Construction**: the logo pale, with its circles, lines, angles and units drawn over it, and a table of what changed from the draft.

**Stop 2,** only when all of step 5 is done, the name as paths too. Show the logo beside the draft, and name anything that looks different now. Ask if this is final.

## Finish

- Deliver `logo.svg` (symbol and name), `logo-dark.svg`, `symbol.svg` and `icon.png` (512 px), each made from the computed paths. Put them into the project only if they asked for it; then use the places its tools really read, and check each in the tool's docs.
- Write on the canvas: the unit, the colours, and two or three rules of use.
- Say what is not checked. You did not do a trademark search, unless you did. Name any rival with a similar name or logo that you saw.
- Delete scripts and pictures you made on the way.
