# Worked example: the Refs timeline

[Refs](https://refs.video) is a library of real videos, each taken apart shot by shot. The footer below runs on every page of the site. A plain HTML version is in `examples/refs-timeline/index.html`.

## From product to parts

**What its users look at.** An edit timeline. Editors spend their day in one, and a Refs breakdown is read along one.

**What that is made of.** Clips of uneven length, butted together on named tracks under a ruler, with a playhead across all of them. Uneven lengths in rows is exactly what a set of links is, and that is why this idea was worth building.

| Part of a timeline | In the footer |
|---|---|
| Clip | One link. Its width follows its label |
| V1, the picture track | The pages people come for: Archive, Channels, Add to Claude, Pricing |
| A1, the sound under it | About, Blog, Method, the policies, Contact, X |
| Gap between clips | A real gap, before "Add to Claude". Edits have gaps, and it keeps the row from looking like a table |
| Ruler | A tick a second, a long one every 5, a label every 10 |
| Playhead | The one accent, the one moving part. The clip under it brightens |
| Timecode | Follows the playhead |
| End of the reel | The closing line, "End of reel" |

## Decisions worth copying

- **The ruler is true.** It is 44 seconds long because the product's own film is 44 seconds. Nobody has to notice. It settled the scale, and there was nothing to make up.
- **Structure borrowed, look kept.** No filmstrip holes, no fake editor chrome, no coloured clips. Hairlines, the site's own greys and its own type. Editors see it at once; everyone else sees a tidy footer with a line moving through it.
- **The idle drift is a fifth of real speed.** At full speed it was a thing to watch. At 0.2 you notice it, if at all, after you have read the links.
- **The pointer is the playhead.** No easing. A lag would feel wrong to anyone who has scrubbed footage.
- **A focused link parks the playhead on it**, so keyboard users get the same thing.
- **Touch scrubs on the ruler only**, so a finger on the clips still scrolls the page or follows the link.
- **One reward.** Hovering Archive shows stills from the archive, very faint, inside that clip. They load on the first hover, and no other clip does anything extra.
- **The phone has three tracks.** Two squeezed rows would have cut "Source policy". Same links, rearranged as V1, A1 and A2, each filled end to end with every label whole at 390px.

## What it doesn't have

No newsletter box, no giant wordmark, no status dot, no second accent, no sound, no waveform on the A1 track. A waveform is the obvious next touch, and it would have sat behind the words people are trying to read.
