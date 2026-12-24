# Video store sound cues

The [manifest](../public/sounds/manifest.json) maps each case-sensitive cue ID to a filename relative to the manifest. The 42 variable-bitrate MP3s total just under 1 MiB. All use 48 kHz audio. Rain and thunder are stereo. The other cues are mono so the game can place them at the relevant object in the shop.

## Playback

Decode each file once and reuse its buffer. Only `rain` and `rewind` loop. Both have crossfades built into the audio. With a decoder that removes MP3 encoder delay and padding, loop the entire decoded buffer. If a platform leaves extra silence, account for that padding before looping.

- Fade the rain in over about a second and keep it under the counter sounds. The fluorescent hum is already in the mix. Trigger thunder separately so it needn't repeat with the rain. The game strikes lightning first and plays the thunder after it, sooner when it is close.
- The hum, the cooler, rain heard through the glass, and everything in the horror bed are synthesized in `web/engine/air.js`, so they have no files here.
- Start the motor when the deck engages. Fade it out over 50–100 ms as the brake catches and play `clunk` once. The motor file contains no start or stop.
- Use one-shot cues for individual actions. For a sale, start the drawer first, allow the bell to ring over the receipt printer, and play the tear when the player takes the receipt. Leave a pause between phone rings and stop ringing when the handset is lifted.

Durations below are rounded to milliseconds after decoding. Only the two rows marked **loop** repeat.

### Room and entrance

| Cue | Seconds | Use |
| --- | ---: | --- |
| `rain` | 24.000 | **Loop** inside the store, with rain on glass and a quiet ballast hum |
| `thunder` | 8.200 | Distant low roll with a long decay |
| `door` | 1.078 | Brass bells as a customer enters |
| `doorClose` | 1.013 | Softer return jingle as the door shuts |
| `power` | 0.404 | Heavy electrical switch |

### Cases, deck and workbench

| Cue | Seconds | Use |
| --- | ---: | --- |
| `pickup` | 0.268 | Lift a tape or case from the counter |
| `putdown` | 0.258 | Set it back down |
| `click` | 0.194 | Small plastic catch or tape retainer |
| `open` | 0.439 | Release and open a hinged case |
| `close` | 0.289 | Snap the case closed |
| `shelve` | 0.430 | Slide a case home against its neighbors |
| `insert` | 1.262 | Feed a tape into the front-loading deck |
| `eject` | 1.255 | Release and return a tape |
| `rewind` | 6.000 | **Loop** while the reels turn |
| `clunk` | 0.414 | Brake and mechanical end stop |
| `button` | 0.147 | Press a deck or panel button |
| `crt` | 0.937 | Switch on a tube television |
| `tracking` | 1.338 | Brief picture breakup and static |
| `repair` | 1.196 | Turn a small screwdriver |
| `splice` | 1.121 | Peel splicing tape |
| `snip` | 0.284 | Cut the splice with scissors |

### Counter, phone and computer

| Cue | Seconds | Use |
| --- | ---: | --- |
| `card` | 0.589 | Swipe a membership card |
| `scan` | 0.221 | Barcode reader confirmation beep |
| `error` | 0.392 | Low terminal rejection buzz |
| `drawer` | 1.197 | Cash drawer opening with a bell |
| `drawerClose` | 0.410 | Push the drawer shut |
| `receipt` | 1.271 | Print a short receipt |
| `tear` | 0.436 | Tear the printed slip free |
| `coin` | 0.316 | One quarter on the counter |
| `coins` | 0.761 | A handful of change |
| `phone` | 1.654 | One phone ring cycle |
| `answer` | 0.254 | Pick up the handset |
| `hangup` | 0.451 | Return the handset to its cradle |
| `key` | 0.239 | Mechanical keyboard tap |
| `modem` | 2.672 | Condensed dial-up negotiation |

### Snacks and arcade

| Cue | Seconds | Use |
| --- | ---: | --- |
| `popcorn` | 1.932 | Short volley of popping kernels |
| `pop` | 0.229 | A single kernel |
| `candy` | 0.702 | Crinkle a candy packet |
| `soda` | 0.293 | Set down a sealed can |
| `gum` | 1.209 | Turn the dispenser and release a gumball |
| `coinSlot` | 1.451 | Feed a quarter into the arcade cabinet |
| `arcade` | 0.713 | Short electronic game effect |

## Sources and checks

OpenAI Sound generated the original effects and ambience for this game. All case cues reuse the project's original cassette-handling take. The drawer layers register sounds with a slowed brass bell from the door take. The rewind loop combines motor and tape transport sounds. The room loop blends the rain and fluorescent fixture takes. No music, speech, synthesized replacements or external sound libraries were added.

Edits included trimming, speed changes, filtering, level adjustment, layering and crossfades. FFmpeg encoded the edited WAVs with LAME. The repository contains the game-ready exports only.

FFmpeg and libsndfile decoded every MP3 to the same frame count as its edited WAV. The rain measures −36.7 LUFS integrated, the rewind motor −26.0 LUFS and the thunder −31.6 LUFS before game gain. The loudest estimated true peak across the set is −4.9 dBTP.

Checks also covered silence, waveforms, spectra and the two loop boundaries. Playback was unavailable during preparation. The checks cannot confirm the perceived identity of every effect or how the final mix and loop joins sound on a particular headset or browser.
