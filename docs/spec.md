# Spec: English vocabulary web app for children aged 3–6

*Working title: **Mila's Words**. Version 1.0, 2026-12-09. Status: ready for review.*

---

## 1. Summary

A tablet-first web app (installable PWA) that teaches young children their first 100 English words through pictures, clear American-English audio and short games. A cheeky little girl, **Mila**, guides the child, together with her big, gentle friend **Hugo the hippo**. The child plays alone after a parent sets it up. Everything runs on the device and works offline. There are no accounts and no ads, and no personal data leaves the tablet.

## 2. Goals and non-goals

**Goals (v1)**
- A 3–6 year old who cannot read can open the app, pick a topic and play without adult help.
- Teach 100 concrete words. A word counts as *learned* when the child answers it correctly on 3 different days.
- Parents can set a daily time limit and see which words their child knows.
- Ship as a working MVP in 2–4 weeks, built by one developer with AI help.

**Non-goals (v1)**
- Phrases, sentences, phonics, reading or writing.
- Speech recognition or scoring of pronunciation.
- Accounts, cloud sync, classrooms or teacher features.
- Payments, ads or app-store builds.

## 3. Decisions (from the grilling)

| Area | Decision |
|---|---|
| Primary user | The child plays alone; a parent sets it up |
| Device | Tablet-first, installable PWA; works on phones and desktop too |
| Language | Children hear only English (immersion). Parent area in **Vietnamese**, with an English toggle |
| Scope | Single words |
| Word count | 100 words in 10 themed topics |
| Organisation | Picture topics on the home screen |
| Activities | Flashcards, "tap the right picture" quiz, memory matching, record-and-play-back |
| Speaking | The child records a word and hears it back once. Nothing is scored or stored |
| Audio | Neural text-to-speech, generated once and shipped as files. **American accent** |
| Voices | A clear, warm adult voice says the words; Mila's playful child voice gives praise and instructions |
| Visuals | AI-generated illustrations in one consistent style, each checked by hand |
| Progress | Spaced repetition per child, with a report in the parent area |
| Mastery | Correct on 3 different days |
| Difficulty | Per profile: "Little" (age 3–4) gets 2 choices, "Big" (age 5–6) gets 4 |
| Wrong answer | Soft sound and the wrong picture fades; try again. After 2 misses the correct picture wiggles |
| Session | Rounds of about 8 words (3–5 minutes), each ending with a sticker |
| Rewards | Mila reacts to answers, plus a sticker album. No streaks and no pressure mechanics |
| Accounts | None. Up to 4 child profiles stored on the device, each picked by an avatar |
| Parent area | Settings, daily time limit and progress report, behind a parent gate |
| Parent gate | Hold a button for 3 seconds, then solve a simple sum (e.g. 7 + 5) |
| Time limit | Mila finishes the current round, says goodbye, and the app sleeps until tomorrow. A parent can unlock it |
| Backup | A parent can export and import a progress file |
| Money | Free, no ads |
| Privacy | No personal data collected |
| Analytics | Anonymous, cookie-free page counts only (Cloudflare Web Analytics) |
| Offline | Fully offline after the first load |
| Stack | React + TypeScript + Vite, PWA, IndexedDB; static hosting on **Cloudflare Pages** |
| Build | One developer with AI help, MVP in 2–4 weeks |

## 4. Users

- **Child (3–6):** cannot read, or can barely read. Taps rather than drags. Attention span is about 5–10 minutes. Gets frustrated quickly by failure.
- **Parent:** sets up profiles, the time limit and topics; checks progress now and then. Most likely speaks Vietnamese and may speak little English.

## 5. The characters

**Mila** is a lively, cheeky, curious 5-year-old girl who loves to explore. **Hugo** is a big, calm, gentle hippo who is always patient with her. Mila talks to the child; Hugo appears in celebrations and on the sleep screen.

**Legal guardrail.** The characters are *inspired by the spirit* of Masha and the Bear (a mischievous girl and a big, kind friend) but must be clearly original:
- No headscarf or babushka, no pink-and-purple sarafan, no bear companion, no Russian-forest setting, and no names or catchphrases from the show.
- Mila's look: two curly pigtails, a yellow raincoat and red rain boots, a gap-tooth smile.
- Hugo's look: a round, pale-blue hippo with a small backpack.
- AI image prompts must never name "Masha" or "Masha and the Bear", and must not ask for that style. Check every character image against the show before using it.

## 6. Content: the 100 words

Each word has a picture, an audio file of the word, and an optional "fun" sound (an animal noise, an engine). American spelling throughout.

| # | Topic | Words |
|---|---|---|
| 1 | Animals | cat, dog, bird, fish, cow, duck, pig, horse, lion, elephant |
| 2 | Colors | red, blue, yellow, green, orange, purple, pink, black, white, brown |
| 3 | Numbers | one, two, three, four, five, six, seven, eight, nine, ten |
| 4 | Fruit | apple, banana, grapes, mango, pear, strawberry, watermelon, lemon, cherry, pineapple |
| 5 | Food | bread, milk, egg, rice, cake, juice, water, cheese, cookie, soup |
| 6 | Body | head, eye, ear, nose, mouth, hand, foot, arm, leg, hair |
| 7 | Family | mom, dad, baby, brother, sister, grandma, grandpa, boy, girl, family |
| 8 | Toys | ball, doll, teddy bear, blocks, kite, balloon, puzzle, robot, drum, crayon |
| 9 | Clothes | shirt, pants, dress, hat, shoes, socks, jacket, skirt, scarf, boots |
| 10 | Vehicles | car, bus, train, plane, boat, bike, truck, motorbike, helicopter, fire truck |

Picture rules:
- **Colors:** a familiar object filled with the color (a red ball, a blue whale), always paired with the same object so only the color changes.
- **Numbers:** the digit plus that many identical objects (e.g. 3 stars).
- **Body:** Mila pointing to the body part, with the part highlighted.
- **Family:** a diverse, warm cartoon family. Never photos of real people.
- "Orange" is only in Colors; Fruit uses "grapes" instead, so no picture is ambiguous.

Content lives in one file, `content/words.json`:
```json
{ "id": "animals.cat", "topic": "animals", "word": "cat",
  "image": "img/animals/cat.webp", "audio": "audio/en-US/cat.mp3",
  "sfx": "sfx/meow.mp3" }
```

## 7. Screens and flows

### 7.1 First launch (parent)
1. Language picker for the parent (Tiếng Việt / English).
2. A short screen explaining the app, with a privacy note: *"Nothing leaves this tablet."*
3. Create the first child profile: pick an avatar (12 animal or fruit avatars), choose an age band (Little 3–4 / Big 5–6), and optionally type a nickname shown only in the parent area.
4. Set a daily time limit (default 20 minutes; off, 10, 15, 20, 30 or 45).
5. Prompt to "Add to Home Screen" so the app opens full-screen.

### 7.2 Child flow
```
Profile picker (avatars) → Home (10 topic tiles) → Round → Sticker reward → Home
```
- **Profile picker:** large avatar buttons. Skipped when there is only one profile.
- **Home:** 10 large picture tiles, one per topic. Each tile shows a progress ring (share of words learned) and plays the topic name when tapped. Mila waves from a corner. The sticker album icon is in the top corner, and the parent-area icon is a small grey gear in the opposite corner.
- **Round:** see section 8. A progress caterpillar along the top grows one segment per step.
- **Reward:** Mila and Hugo cheer, and a new sticker flies into the album.

### 7.3 Child UI rules
- No text is needed to use the app. Every button is an icon, and every icon speaks its meaning when tapped.
- Touch targets are at least 64 × 64 px, with at least 16 px between them.
- Taps only in v1. The memory game uses taps, not drags.
- Nothing leads out of the app. There are no links, no ads and no external content.
- Landscape and portrait both work; the layout is tuned for landscape tablets.
- Respect the device's "reduce motion" setting.
- Every sound has a visual equivalent.

## 8. Activities

A **round** is about 8 words from one topic, chosen by the learning engine (section 9). It runs:

1. **Meet** (new words only, at most 3 for Little and 4 for Big): a full-screen picture, and the voice says the word twice. The child taps the picture to hear it again, and taps the arrow to go on. Optionally there's a **Say it!** microphone button: the child records up to 3 seconds, the recording plays back once, Mila claps, and the recording is discarded.
2. **Find it** quiz (every word in the round): the voice says "Find the *cat*!" The screen shows 2 pictures (Little) or 4 (Big).
   - Right: a happy sound, the picture bounces, the word plays again, Mila cheers.
   - Wrong: a soft "boop", and the wrong picture fades out and can't be tapped again. After 2 misses the correct picture wiggles.
   - Only the first tap counts for learning: correct first time = *correct*, anything else = *missed*.
3. **Match** memory game (finishes the round): face-down cards, 2 pairs for Little and 3 for Big. Turned over, a card shows either the picture or a "sound card" (a speaker icon that plays the word). The child matches each picture to its sound. Not scored; just fun practice.
4. **Reward:** a sticker.

Distractor pictures in the quiz come from the same topic first. They are never visually confusing pairs (e.g. bus and truck are not shown together for Little).

## 9. Learning engine

Each pair of profile and word has a record:
```ts
type WordProgress = {
  profileId: string; wordId: string;
  box: 0 | 1 | 2 | 3 | 4 | 5;   // Leitner box, 0 = never seen
  correctDays: string[];        // distinct local dates (YYYY-MM-DD) with a correct first tap
  lastSeen?: string;            // ISO timestamp
  dueAt?: string;               // ISO date
  learned: boolean;             // correctDays.length >= 3
};
```

**Spaced repetition (Leitner):**
- First seen: box 1, due tomorrow.
- Correct first tap: move up one box (to at most 5) and add today to `correctDays` if not already there.
- Missed: back to box 1, due tomorrow.
- Days until due by box: 1 → 1, 2 → 2, 3 → 4, 4 → 7, 5 → 14.
- **Learned** once `correctDays` holds 3 distinct dates. A learned word still comes back when due; if it's missed twice in a row it loses "learned".

**Picking the ~8 words for a round** in the chosen topic:
1. Words that are due, the most overdue first.
2. Then new words (box 0), up to the limit of 3 for Little or 4 for Big.
3. Fill any remaining slots with random seen words from the topic, so the round never runs short.
4. Shuffle the order.

## 10. Rewards

- **Sticker album:** one sticker per finished round, from a set of 60 (6 themed pages). Duplicates are allowed after 60 and show a "×2" badge.
- **Topic badge:** a gold star on the topic tile when all 10 words are learned.
- **Mila's reactions:** about 10 praise lines ("Wow!", "You did it!", "Super!") and gentle encouragement after a miss ("Let's try again!").
- **No dark patterns:** no streaks, no loss messages, no countdowns, no notifications, no "come back or lose" prompts.

## 11. Parent area

It sits behind the parent gate: hold the gear for 3 seconds, then solve a sum such as 7 + 5 by tapping one of 4 number choices. A new sum is drawn each time. All text is in Vietnamese, with an English toggle.

**Sections**
- **Progress** (per child): words learned out of 100, a bar per topic, and a list of "Words to practice" (missed recently). Each word has a speaker icon so the parent can hear it, and an optional Vietnamese meaning (in `content/vi.json`) shown here only, never to the child. Minutes played over the last 7 days.
- **Profiles:** add, edit or delete (up to 4); change the age band.
- **Settings:** daily time limit; topics on or off; sound and music volume; turn the "Say it!" microphone on or off.
- **Backup:** "Export progress" downloads a `.json` file; "Import progress" restores it after a confirmation.
- **About & privacy:** what the app stores (only on this device) and how to delete everything ("Reset app").

## 12. Daily time limit

- Time counts per profile, while a round is on screen, by local date.
- When the limit is reached, the current round finishes; no new round starts. Mila yawns and says goodbye, and Hugo falls asleep on a moon screen ("See you tomorrow!").
- The sleep screen has only the gear. A parent can add 10 minutes or turn the limit off for today.
- The limit resets at local midnight.

## 13. Data and storage

Everything is stored in **IndexedDB** on the device (through Dexie):
- `profiles` (id, avatar, ageBand, nickname?, createdAt)
- `progress` (WordProgress records)
- `stickers` (profileId, stickerId, count)
- `usage` (profileId, date, seconds)
- `settings` (parent language, time limit, enabled topics, volumes, mic on/off)

The backup file holds all of the above plus `schemaVersion`. Microphone recordings stay in memory only and are never written.

## 14. Technical architecture

- **Frontend:** React 18 + TypeScript + Vite, with simple state (Zustand) and Howler.js for audio playback and preloading.
- **PWA:** vite-plugin-pwa (Workbox). All app code, images and audio are cached on install. The first load is about 15–25 MB (100 WebP images around 60 KB each, plus about 200 MP3 files of word, praise and sound effects at around 20 KB each). After that, everything works offline.
- **Audio quirks:** start the audio context on the first tap (needed on iOS and Safari), and preload a topic's audio when its tile is opened.
- **Microphone:** MediaRecorder API, requested only when "Say it!" is first tapped. If permission is denied, the button hides itself.
- **i18n:** a small JSON message catalog (`vi`, `en`) for the parent area only.
- **Hosting:** Cloudflare Pages from a Git repository, deploying on every push to `main`. Cloudflare Web Analytics only counts page views, with no cookies.
- **No backend** in v1.
- **Supported:** iPadOS Safari 16+, Android Chrome 110+, desktop Chrome, Edge, Safari and Firefox (latest).

### Project layout
```
src/
  app/          routes, layout, parent gate
  child/        Home, Round, Meet, FindIt, Match, Reward, Sleep
  parent/       Progress, Profiles, Settings, Backup
  engine/       srs.ts, roundPicker.ts, timeLimit.ts
  data/         db.ts (Dexie), backup.ts
  i18n/         vi.json, en.json
public/content/ words.json, vi.json, img/, audio/en-US/, sfx/, voice/mila/
tools/          generate-audio.ts, generate-images.md (prompts + style guide)
```

## 15. Asset pipeline

- **Audio:** a script reads `words.json` and generates each word with a neural TTS service (e.g. Azure or Google, en-US, a warm female voice, speaking rate around 0.85), then normalises loudness to −16 LUFS. Mila's lines use a child-like voice, generated the same way. All files are committed; nothing is generated at runtime.
- **Images:** one written style guide (flat, rounded shapes, thick soft outlines, a bright pastel palette, a plain background) and one prompt template per word. Each image is checked by a person for accuracy, safety and consistency of style, and for not resembling Masha.
- Check the licence terms of every generator used to confirm that commercial use is allowed, in case the app is ever monetised.

## 16. Privacy and safety

- No accounts, no personal data, no cookies, no third-party trackers, no ads, no external links in the child area.
- The nickname is optional and stays on the device.
- Voice recordings are never stored or sent.
- Analytics are anonymous page views only, with nothing linked to a child.
- A plain-language privacy notice in the parent area and on the website.
- This setup avoids most COPPA and GDPR-K duties. Check it again before adding accounts, payments or detailed analytics.

## 17. Accessibility

- High contrast for icons and the parent area (WCAG AA).
- Captions are not needed for the child, since words are shown as pictures. In the parent area every audio item also has text.
- Volume control and a mute switch; the app never depends on sound alone for navigation.
- A larger-text option in the parent area.

## 18. Milestones (about 4 weeks)

| Week | Deliverable |
|---|---|
| 1 | Project setup, PWA shell, content format, image style guide, 2 topics of assets (Animals, Colors), Home and Meet screens |
| 2 | Find it quiz, learning engine (SRS and round picker), profiles, IndexedDB storage, rewards and sticker album |
| 3 | Match game, "Say it!" microphone, parent gate, parent area (progress, settings, time limit, backup), Vietnamese translations |
| 4 | Remaining 8 topics of assets, offline testing on a real iPad and Android tablet, a test with 2–3 real children, fixes, Cloudflare launch |

## 19. Acceptance criteria

- [ ] A 4-year-old can finish a round alone after one demonstration (checked in the child test).
- [ ] The app installs to the home screen and plays every topic with flight mode on.
- [ ] Every one of the 100 words has a correct picture and clear US-English audio.
- [ ] Little profiles see 2 choices and Big profiles see 4.
- [ ] A word becomes "learned" only after correct first taps on 3 different days.
- [ ] Missed words come back in the next day's rounds.
- [ ] The time limit stops play gracefully at the end of a round, and a parent can extend it.
- [ ] A child cannot pass the parent gate by random tapping.
- [ ] Exporting and then importing restores all profiles, progress and stickers.
- [ ] No network requests after install except anonymous page views (checked in DevTools).
- [ ] The parent area is fully in Vietnamese, with a working English toggle.
- [ ] Lighthouse scores: PWA installable; Performance at least 90 on a mid-range tablet.

## 20. Risks and open points

- **Character too close to Masha:** reduced by the guardrails in section 5. Get a second person to compare before launch.
- **AI image consistency:** a single style guide plus fixed prompt seeds; budget time for regenerating images.
- **iOS PWA limits:** Safari can clear storage for sites that haven't been used for a long time. The backup feature and the home-screen install reduce this risk; tell parents in the parent area.
- **TTS for single words:** some words sound clipped. Generate them with a slight pause around the word and listen to each file.
- **Later (v2 ideas):** phrases ("a red apple"), more topics, an optional parent account with sync, tracing letters, and a British-accent option.
