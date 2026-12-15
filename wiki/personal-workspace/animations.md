# Homepage motion

## Sculpture

`Hero/Sculpture.tsx` first shows `/images/probe.webp`. After hydration it imports `Hero/probe.ts` and mounts a WebGL2 scene on the canvas. Three instanced meshes share one pin geometry. The renderer moves 850 pins around a core on an eight-second cycle. Its clock keeps running offscreen, while the GPU skips frames outside the area around the viewport.

A horizontal drag across the shorter side of the canvas turns the sculpture about 60°. Vertical tilt stops at 30° in either direction. On touchscreens a horizontal swipe turns the sculpture and a vertical swipe scrolls the page. Arrow keys move the view by 3.5° per press. Home takes the shortest path back to the starting angle.

The automatic turn slows while the visitor steers. Pin movement and reflections continue at their usual speed. A new drag takes over from the current angle, even during a reset.

Both the poster and the canvas have a transparent background. The poster hides when the first frame appears and returns on context loss. On restoration the renderer rebuilds the reflection map before revealing the canvas. Unmounting releases the meshes, materials, lights, render target, observers and event listeners.

## Project films

`WorkSection/comps/Film.tsx` serves six-second H.264 loops at 30 fps. The files in `public/images/work` are 1280 × 960, with separate 800 × 800 compositions for screens up to 680px wide. Each film has a matching WebP poster.

CSS selects the poster before hydration. Each player selects a film by theme and viewport width. Changing the theme or crossing the 680px breakpoint loads the matching version. The dark variants use the suffix `-dark` before the optional `-small`.

Run `python3 design-src/films.py --proof` to preview frames from the scenes in the sibling `design-lab` checkout. Add `--dark` for the graphite studio. In the script, `orbit` sets camera travel and `travel` sets how far the devices move and turn. Strive uses a 0.3-second crossfade between lessons. Omit `--proof` to render the desktop films and posters. Run again with `--mobile` to render the square versions. Repeat both commands with `--dark` for the dark theme. Add `--only=rep,kas` to render some films only. The phone films use a short floor shadow that stays inside the frame at both sizes; `--wide-shadow` restores the earlier long one. Python needs Playwright; the script uses the cached `chrome-headless-shell` from `~/Library/Caches/ms-playwright`.

The sculpture and videos run continuously without playback controls, including when the visitor requests reduced motion. Global styles still reduce transitions and smooth scrolling. A browser can block playback or suspend a background tab. The player retries on visibility changes, page restoration and user input.

## Browser checks

1. Confirm the canvas changes across frames before and during a drag. Check its bright steel reflections after restoring a lost WebGL context.
2. Watch each video cross the six-second boundary. Open a gallery and return to the film.
3. Disable WebGL and block MP4 files. Check that the posters preserve the layout.

See [the design guide](../../DESIGN.md) for the visual treatment.
