# Shared tools for building labs

Pinned copies of four free tools. Students never open this folder. The site build does not use it, so changing it changes no page.

| Tool | Use it for | Copy | License | Size |
| --- | --- | --- | --- | --- |
| [geologic-patterns](geologic-patterns/LIST.md) | Rock layers, cross sections, cores, map keys. Same rock, same pattern, in every lab | [Source](https://github.com/davenquinn/geologic-patterns), commit 7fdb820 | CC0 (public domain) | most tiles under 50 KB, largest 345 KB |
| matter-js | Things that fall, bounce, slide or pile up: sediment, rockfall, landslides | [Source](https://github.com/liabru/matter-js), 0.20.0 | MIT | 83 KB |
| astronomy-engine | Real Moon phases, eclipses, seasons, Sun and planet positions for any date | [Source](https://github.com/cosinekitty/astronomy), 2.1.19 | MIT | 116 KB |
| delta-sim | Rain, rivers, valleys and deltas on a landscape | [Source](https://github.com/chasebuilds/delta-sim), commit d9e9f1e | MIT | 45 KB |

## Rules

1. **Paste the tool into the lab's one HTML file.** Never link to a copy on another site. School filters can block it.
2. **Keep the license.** For the MIT tools, paste the whole text of the tool's `LICENSE` file in a comment above the code. The public domain patterns need nothing.
3. **Do not edit the copies here.** Change your pasted copy in the lab.
4. **Test speed with the processor slowed 6 times.** Aim for under 30 milliseconds a frame.

## Notes on each

- **geologic-patterns:** only the rock patterns (600s and 700s) are here. The original also has colored map patterns. Use a tile as a repeating image in a canvas pattern or CSS background. The lines are official symbols, not pictures of real rock, so add a key.
- **matter-js:** up to about 300 round grains stayed near 8 milliseconds a frame in a slowed test. Its results can differ between runs, so do not let it decide an answer. Let the lab's rules decide, and use it for motion.
- **astronomy-engine:** adds `Astronomy` to the page. `Astronomy.MoonPhase(date)` gives 0 for new moon, 90 first quarter, 180 full moon and 270 third quarter.
- **delta-sim:** written as JavaScript modules. Remove the `export` and `import` words when you paste it. The full 256 x 256 grid is too slow for a Chromebook. Use about 12,000 cells or fewer, and run a fixed number of steps so every computer gets the same result.
