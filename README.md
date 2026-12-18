# Battle for the Young: The Choice Is Yours

An open-source story game based on *Battle For The Young* by Gbile Akanni (Peace House, Gboko).

Youth is prime time. There is a battle for your choices, and every choice lays your foundation. Create a character, live one young life on the teen path (13 to 19) or the young adult path (18 to 30), and see what you build.

## Play
Open `index.html` in any browser, or serve the folder with any static host. It installs to the home screen, works offline after the first load, and needs no account.

## What is in the game
- **Your character.** Name, skin tone and hair. Outfits change as the years pass: school uniform, NYSC khaki, office wear.
- **A recurring cast.** Aunty Bisi the youth leader, Kachi the friend who pulls the wrong way, Dara the friend who checks on you, Jide with the fast money, and Mummy, plus the people from the book's own stories: the elderly man at the 1985 wedding, Solomon, the architecture student, Cecilia, the author's NYSC friend, and his university roommate.
- **Illustrated scenes.** Youth meeting, the 1985 wedding hall, bedroom at night, classroom, office, street, church, family compound, building site, Solomon's palace, party, hostel, the courtroom of chapter 8, the door of chapter 10, and a live group-chat scene.
- **Real choices.** Three options in every scene, shown in random order, with two unlabeled thoughts pulling each way. The middle option is the plausible compromise.
- **Consequences that return.** Shortcuts, open doors and fast money come back in later chapters. So does the friend you asked to hold you accountable.
- **Meters that matter.** Strength sets how long you have in pressure scenes. Vision lets you look ahead to yourself at 50, once per chapter. Foundation decides the ending.
- **Restoration.** Cracked blocks can be mended by bringing things into the light. The seam still shows.
- **The book's invitation.** The last scene is the knock at the door from chapter 10. Players can open the door or make an existing faith permanent, and are offered a prayer and a next step. Nothing about that choice leaves the phone.
- **Memory verses.** A short tile game after each key verse, for extra Strength.
- **Sound and narration.** Music and effects are synthesised on the phone, and the story can be read aloud with the phone's own voice. Both can be turned off.
- **Calm mode.** Turns off countdowns.
- **For youth leaders.** Group play with longer clocks and a discussion question after every choice, plus a question list for each chapter.

## Status
Complete: all ten chapters of the book (While You Are Young, The Prime Time, The Raging Battle, Peculiar Challenges, Lamenting the Wasted Youth, The Battle Begins, The Enemy's Targets, The Choice Is Yours, Young Men of Wrong Choices, Response Determines the Future). 29 to 34 scenes depending on your choices, five endings, shareable result.

## How the game follows the book
Each chapter's scenes are built on that chapter's teaching, Scripture and stories: the 1985 wedding (chapters 1 and 5), the three seasons of 1 John 2 (chapter 4), the teen who questions, re-tailors the dress and leaves the choir (chapter 6), foundation, permanence and destiny, Solomon, the architecture student and Cecilia (chapter 7), the courtroom (chapter 8), the NYSC friend's "just a cup", the devil's offers and the roommate (chapter 9), and the spilt milk, the friends who leave, and Christ knocking (chapter 10).

Some scenes are invented to apply the teaching to a player's own life: the Friday-night group chat, the exam shortcut, Jide's fast money, the dress, the party, and the recurring cast. The Scripture verses are quoted from the King James Version. The book quotes some of them from other translations.

## Project layout
| Path | What it holds |
| --- | --- |
| `index.html` | Screens and markup |
| `css/style.css` | All styling |
| `js/story.js` | Chapters, scenes, choices, discussion questions, endings. Edit this to change the story |
| `js/art.js` | Characters and locations, drawn as SVG |
| `js/audio.js` | Sound effects, background pad, narration |
| `js/game.js` | The engine: flow, meters, timers, saving |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline cache and install |

When you change any file, bump the cache name at the top of `sw.js` so phones pick up the new version.

## Privacy
The game has no accounts, no adverts, no analytics and no server. The player's nickname, character, settings and progress are kept in the browser's local storage on their own device and are never transmitted. "Erase my saved game and character" in Settings deletes all of it. Group play records nothing about the group. Because no personal data is collected or processed by anyone, the game is suitable for under-18s without a sign-up or consent flow, in line with the Nigeria Data Protection Act.

## The book
See [BOOK.md](BOOK.md) for the free book copy and source. Peace House gives the soft copy free for evangelism and follow-up of young people. Please get the book, read it, and share it.

## Licence
Code: MIT, see [LICENSE](LICENSE).
Game story text and artwork: CC BY 4.0, credit Harmony Digital Consults.
The book *Battle For The Young* is copyright Gbile Akanni / Peace House and is not covered by the licences above. Game text is original paraphrase with short attributed quotations. Scripture quotations are from the King James Version.
