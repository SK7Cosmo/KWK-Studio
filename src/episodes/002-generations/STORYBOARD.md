# Generations | episode storyboard

The [scene cues](audio-sync/cue-scenes.json) set the approved scene boundaries at zero narration offset. The [visual cues](audio-sync/visual-cues.json) guide the edit and record phrase-level confidence. The dates on generation titles identify birth cohorts. The props illustrate technologies and experiences encountered over their lifetimes.

| Scene | Narration reference | Concept and animation style | Artwork and engines | Editorial transition cue | Cultural and factual review |
| --- | --- | --- | --- | --- | --- |
| S01 | S01-a–i | Time Machine workshop, Pillayar Suzhi callback, letters and WhatsApp, then the bilingual generations reveal. | Time Machine raster plates, portal, clock and year selector. | The year selector lands on 1928. | Visually approved. |
| S02 | S02-V01–V09 | Tamil village, paddy work and inherited trades. Tabletop newspaper, radio and letter lead into the courtyard elder and wide joint family. | Cinematic settings, isolated farmer, potter, tools and elder, editable paper props and cohort overlays. | Portal advances from 1945 to 1946. | Picture approved. Phrase confidence retained. |
| S03 | S03-V01–V09 | Period town and the uncle’s stories. A family trade recalls S02 before the government, bank and school montage. Telegram, radio and television lead to the late-night desk. | Town and family plates, three career plates, editable documents and CRT graphics, animated night room. | Portal advances from 1964 to 1965. | Picture approved. Job accents remain provisional. |
| S04 | S04-V01–V13 | Copper living room, narrator’s personal line, teal technology wall, campus, office and business, then a compact household with tradition and technology. | Living room and career plates, editable CRT and animated milestone cards, original independent devices and VCR-to-mobile pan. | Portal advances from 1980 to 1981. | Picture approved. Phrase confidence retained. |
| S05 | S05-V01–V11 | Millennial cohort, digital adoption at home, then an idea becoming a startup prototype. | CRT apartment, rooftop dish and startup artwork with editable desktop, dial-up, keypad handset and TV inserts. | The early startup office gives way to the connected Gen Z household. | Device accents are provisional. |
| S06 | S06-V01–V11 | Internet-native life, messages, video, social feeds, online learning, banking, individual choice and overseas work. | Lifestyle, study and office artwork with editable phone, laptop, scan-to-pay and route graphics. | The familiar room returns as the narration introduces the cohort growing up. | Banking-to-career timing is provisional. Payment graphics are fictional. |
| S07 | S07-V01–V15 | Familiar childhood devices progress to media, AI, virtual reality, robotics and human control. | Home and educational artwork, matched screens, isolated VR headset and animated robotic arm with editable operator panel. | The machine stops before the Time Machine returns. | The short media and device accents are provisional. |
| S08 | S08-V01–V04 | Return to 2026, then meet a family with a Beta-generation newborn and consider their future. | Opening workshop, portal, brass year drum and console, then family artwork and editable cohort title. | The open window and family lead into the wide courtyard. | Future remains open, as in the narration. |
| S09 | S09-V01–V09 | Experience and technology meet in the courtyard, followed by useful skills, cultural practice, good habits and human relationships. | Wide family artwork with editable notebook, tablet, choice cards and traced kolam. | The family picture holds before the workshop returns. | Foreground motifs leave the family faces unobstructed. |
| S10 | S10-V01–V08 | Generation and advice questions, comments, Like, Subscribe, next-topic tease and farewell. | Approved workshop, editable prompts and official circular KWK mark. | The final farewell frame holds through the remaining recording after the approved S10 seam. | Advice onset and low-level recording tail remain for final listening. |

The [artwork registry](artwork/artwork-registry.json) and [cue-to-asset map](audio-sync/cue-artwork-map.json) identify master-pack artwork, programmatic graphics and reused repository media. The episode cut uses the original narration at source speed and gain.

## Remotion review

Run `npm run studio` and open the **Generations** folder. The S01–S10 previews each play their source interval. `Generations-Content` mounts the narration once and includes the separate closing picture hold. In a diagnostic still, use a source frame from the [episode timing and cue sheet](audio-sync/cue-scenes.json). `Generations-Episode` is the default branded production cut.

```powershell
npm exec -- remotion still src/index.ts Generations-Content renders/002-generations/kwk02e3/closing-hold.png --frame=12454 --scale=0.5
```

The analog review commands reproduce the prior phase’s evidence.

```powershell
npm run render -- Generations-S02 renders/002-generations/kwk02e2/S02-focused-540p.mp4 --scale=0.5 --frames=590-881
npm run render -- Generations-S03 renders/002-generations/kwk02e2/S03-focused-540p.mp4 --scale=0.5 --frames=705-1155
npm run render -- Generations-S04 renders/002-generations/kwk02e2/S04-focused-540p.mp4 --scale=0.5 --frames=545-940
```
