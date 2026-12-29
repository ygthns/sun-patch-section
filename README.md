# Where the sun lands

A small architectural drawing exercise. Slide a canopy out over a window, move the sun and see which rays reach the back wall. Pin one section and export both outlines together as an SVG.

[Try the drawing](https://ygthns.github.io/sun-patch-section/) or open [index.html](index.html) in a browser. No installation, network access, tracking or external assets are required. The reading links open the journal online.

## A five minute studio exercise

1. Begin at 35° with a sill height of 0.80 m. Pin the drawing.
2. Extend the canopy from 0.75 m to 1.25 m. Which edge of the patch moves? Sketch both rays before checking.
3. At 15°, raise the sill to 1.50 m. Most of the direct light now lands on the back wall.
4. Switch to 65°. Work out the angle at which the canopy first shades the entire opening. Save the overlay for your notes.

## The drawing

A 6 m room has a 3 m ceiling and a window head 2.40 m above the floor. Take the positive horizontal direction into the room. The rays descend by the tangent of the altitude for every metre travelled horizontally.

The lower ray passes through the sill. The upper one grazes the canopy tip. The unbounded floor interval runs from `sill / tan(angle)` to `2.40 / tan(angle) − depth`. The drawing clips this beam against the floor and back wall. When the upper ray reaches the window at or below the sill, the entire opening is shaded.

These are illustrative dimensions. The sun is perpendicular to the façade in plan. The sketch ignores reflections, sky light, thermal performance, frame depth and glazing. It does not predict daylight levels in a building.

## Reading

The prompt comes from [A façade that keeps different hours on each side](https://archandstructure.com/story/al-bahr-moving-shade) in ARCH & STRUCTURE. Its author imagines two views of a moving shadow from the same desk. This exercise uses a fictional room and a fixed canopy. For another section exercise, [Two ways to borrow the Texas sky](https://archandstructure.com/story/kimbell-two-roofs-for-daylight) takes the question up to the roof.

This exercise was created for readers of ARCH & STRUCTURE. The dimensions are fictional.

## Checks

Run `node --test section.test.mjs` with a recent Node.js release. The tests read the same geometry functions used by the page. No packages are needed.
