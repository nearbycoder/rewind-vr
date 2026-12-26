# Video store sound cues

The [manifest](../public/sounds/manifest.json) maps each case-sensitive cue ID to a filename. The 56 MP3s total 1,900,744 bytes (1.81 MiB). All use 48 kHz audio. Rain, thunder and the shop radio are stereo. The other cues are mono.

## Playing a shift

Use **Pause → Settings → Sound mix** to adjust the master level (78%), store radio (40%), clerk voice (100%), customer voices (on), effects (100%) and rain and thunder (46%). The speaker button mutes the whole shop. Settings stay on the device. A player who previously turned customer voices off starts with the clerk muted too.

[The mixer](../web/engine/sound.js) waits for a gesture and decodes cues on demand. It shares one buffer per file and stops pending sounds on pause, loss of focus or a new shift. After a failed download or decode, the mixer waits 30 seconds before retrying, or until the browser comes online. Already decoded cues keep working offline. Captions and the customer's own dialogue work with no audio device.

### Store radio

**Due Back Monday** (`due-back-monday`, 40.320 seconds) is an original synth-pop instrumental with electric piano, a warm pad, muted bass and a soft drum machine. [The radio](../web/engine/radio.js) leaves 75 seconds for the room after the last chord. It drops to 28% of its set level for Eva and 55% for a customer. The CD sampler, a running game, a video, a power cut, closing time and pause interrupt the song. A new game resets its position. The tour, ASMR and Analog Nightmare keep their own atmosphere.

### Eva at the counter

[The same event](../web/game/eva.js) selects the recording and the written line on the flat display and in the headset. Eva leaves at least 4.5 seconds between lines and waits 40 seconds before repeating one. If the clip takes over 420 ms to arrive, the caption stands on its own. The regulars keep their wordless voices, clues and replies. Eva stays out of the tour, ASMR, Analog Nightmare and Retro Arcade.

| Cue | Seconds | When | Caption |
| --- | ---: | --- | --- |
| `eva-nights` | 2.849 | Opening at the counter or starting another Friday | Welcome to nights. The coffee’s from Tuesday. |
| `eva-request` | 2.497 | A new request or a pause with a case in hand | Check the request. Then scan the case. |
| `eva-wrong` | 1.891 | A movie misses a film request and another try remains | Wrong movie. Try again. |
| `eva-pick` | 1.890 | Accepted case or correct quiz answer | That’s the one. Nice pick. |
| `eva-card` | 0.990 | Trying to collect payment before the card scan | Card first. |
| `eva-rewind` | 2.570 | An undamaged VHS still needs rewinding | Rewind that one. They’ve seen the ending. |
| `eva-shelf` | 1.880 | A return or misplaced copy reaches its shelf | Back on the shelf. Beautiful. |
| `eva-sleep` | 1.030 | Closing the shop for the night | Go get some sleep. |

### The room and the machines

Only `rain` and `rewind` loop. Both have crossfades built into the audio. With a decoder that removes MP3 encoder delay and padding, loop the entire decoded buffer.

- Rain fades in over about a second. The flash precedes thunder by a delay that depends on the distance. [Air](../web/engine/air.js) filters the rain as the listener moves and synthesizes the building hum, cooler and horror ambience.
- The motor changes pitch as the reel empties. The last second brings in `coast` at the matching offset for the standard or upgraded deck. `brake` plays once when the tape reaches zero, at the rewinder or the VCR. Stopping or ejecting early skips it.
- A sale opens the drawer and starts the printer 380 ms later. The original card swipe stays distinct from the case reader.

Durations are rounded to milliseconds after decoding.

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
| `unlatch` | 0.461 | Release the catch and swing the case open |
| `open` | 0.439 | Original hinge, also the fallback if `unlatch` fails |
| `latch` | 0.289 | Snap the case closed after repacking |
| `close` | 0.289 | Original snap and fallback for `latch` |
| `shelve` | 0.430 | Slide a case home against its neighbors |
| `insert` | 1.262 | Feed a tape into the front-loading deck |
| `eject` | 1.255 | Release and return a tape |
| `rewind` | 6.000 | **Loop** while the reels turn |
| `coast` | 1.000 | Reels slowing through the last second |
| `brake` | 0.545 | Rewind reaches zero |
| `clunk` | 0.414 | End of playback and fallback for `brake` |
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
| `reader` | 0.282 | Scanner click and confirmation tone for an accepted case or correct quiz pick |
| `scan` | 0.221 | Original beep for a repeat scan or fallback |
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

OpenAI Sound generated the original recordings, including Eva’s catalog voice, the instrumental and the mechanical effects. The two latch sounds layer the new catches with the original case hinges. The reader retains the original confirmation tone. The drawer blends register sounds with a slowed brass bell from the door take. The rain includes a fluorescent fixture. Edits included trimming, filtering, level adjustment, layering and crossfades. FFmpeg encoded the game-ready files with LAME. Only compressed exports and the manifest ship.

FFmpeg and libsndfile agreed on all 56 decoded frame counts. Local transcription checked the eight spoken clips against their captions. The song measures −20.0 LUFS integrated, Eva’s lines −20.1 to −19.0 LUFS and the rewind motor −26.0 LUFS before game gain. The highest estimated true peak in the library is −4.9 dBTP.

[Rule tests](../tests/sound.test.mjs) check the cues against real rental state. Chrome tests cover decoding, actual output after the compressor, mute, interruptions, failed files and the hand-operated deck in two emulated headset profiles. These checks cannot measure perceived balance on physical headset speakers.
