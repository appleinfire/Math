# Math Expedition 🧭

A math trainer for kids in California, built for a kindergartner and a 2nd grader sharing one iPad. Each child explores their own map of worlds, solves problems, and discovers real animals with surprising science facts. Problems follow the California Common Core math standards for the child's grade, and every topic has harder levels that go ahead into the next grade.

## Several children, one device

- **Who's exploring?** On launch the app asks who is playing (with one profile it opens straight to that child). Each card shows the child's name, grade, level, crystals and creatures.
- **Separate profiles.** Every child has their own grade, world map, creatures, crystals, badges, daily streak, training settings and statistics. Nothing is shared between profiles.
- **Grade tracks.** A profile follows one grade track: **Kindergarten** (7 worlds, baby animals) or **2nd grade** (8 worlds, wild animals). A grown-up can move a child to another grade; progress in the old grade is kept.
- **Switching.** Tap the buddy avatar on the home screen (or the small avatar in the top bar) to go back to the picker.
- **Our other apps.** The picker and the home screen link to our other apps (WritingPower); each app keeps its own profiles and progress. From a child's home screen the link opens the same child in the other app. One family code + PIN works in all our apps, and an app offers *Use family …* with one tap when another of our apps on the device is already connected. The list is `MQ.APPS` in `js/content.js`.
- **Grown-ups page** shows the report for the current child and lists every explorer on the device: change grade, delete, add a new one.
- Progress from the first single-player version is moved into a 2nd-grade profile automatically.

## How to open it

- **Online (main way):** **https://appleinfire.github.io/Math/** — works on any phone, tablet or computer. On an iPad, open it in Safari, then Share → *Add to Home Screen* to get a full-screen app icon. It keeps working offline.
- **Same progress everywhere:** on the first device choose *Create a family* (family code + PIN). On every other device choose *I already have a family* and type the same code and PIN. Explorers, levels, creatures and crystals then stay in sync across all devices.
- **Updates:** every push to `main` is tested and published automatically by GitHub Actions in about a minute. See [docs/DEPLOY.md](docs/DEPLOY.md) for the setup and how sync works.
- **New apps on the same shell:** [docs/NEW-APP-GUIDE.md](docs/NEW-APP-GUIDE.md) (in Russian) has the steps and a prompt for a new chat; the shell itself is in `templates/app-shell/`.
- **Offline single file:** `dist/math-expedition.html` still works on its own (progress stays on that device).

## How the game works

| Part | What happens |
|---|---|
| **Expedition Map** | 8 worlds × 6 levels. A level asks for 5 correct answers (7 for the Guardian). Finishing a level discovers a creature for the Field Journal. Stars depend on mistakes: 0 → ★★★, 1–2 → ★★, more → ★. Beating a world's Guardian opens the next world. |
| **Endless Training** | Pick any topics, a difficulty (or **Auto**, which goes up after 4 first-try answers in a row and down after 2 misses), and a mode: Endless, Lightning 60 s or Lightning 2 min. Problems never run out. +1 💎 per first-try answer, a 🎁 chest every 5 in a row. |
| **🏫 School lessons** | Learn and practice by the lessons of the class's math program (Eureka Math for 2nd grade): the child opens any module and lesson group, also ones the class has not reached yet. Each lesson group is a lesson: 💡 *How it works* (the big ideas and solved examples), a practice step for every skill with ★★★ stars, and a lesson check. A grown-up can mark this week's lessons (🏫 In class now: first on the screen and 2 Daily Quest questions) and can limit which modules open. For any other program, the grown-up picks the topics (see below). |
| **📖 Learn** | Two short courses for 2nd grade, Add & Subtract and Multiply & Divide, six modules each: see a worked example, build a model, solve with guided steps, practice, then show what you know. A miss brings a specific hint and, when needed, a different visual model—never a penalty. |
| **Daily Quest** | 5 mixed problems from the worlds she has opened (2 of them are review questions when there are mistakes to practice, and 2 come from this week's school lessons when a grown-up marked them, marked 🏫 Class). Gives crystals plus a bonus for each day in a row. |
| **Mistakes come back** | Every first-try mistake, in games and in tests, is saved as a skill to practice (topic + difficulty). A fresh question of that skill comes back as every 4th question in levels (only topics of that world and earlier), Endless Training and Practice by type, in 2 of the 5 Daily Quest questions, and in the next Math Kangaroo or Logic challenge (up to 3 puzzles, in the matching point section). They are marked 🔁 Review. Never in the Placement Check (it would change the level) or in Lightning rounds. A skill is **fixed** after a right first answer on 3 different days (today, then 1 day later, then 3 days later); a new mistake starts it over. |
| **🛠️ Fix-it Lab** | Lists the skills in repair with their progress (●●○) and plays up to 10 that are due today, with a strategy tip. Fixing a skill gives +3 💎. Badges for 10 and 50 fixes. |
| **📈 My Progress** | Accuracy (right on the first try) with a dot for every day practiced (by week when the practice spans over 2 months, by month over 200 days; a single topic too), over 1, 3 or 6 months or all time, with a trend line and a plain verdict ("Getting better: +8 points over 3 months"). Problems per week, right / not yet counts, days practiced. A **skill map** shows every topic as 🌱 started → 🌿 practicing → ⭐ solid → 🏆 mastered (80% right on 5+ tries at that difficulty); tap a skill to practice it. Charts of every practice test over time. Daily totals are kept for two years, per-topic daily totals for 200 practice days and per-topic monthly totals for three years. |
| **Strategy tips** | After two misses of the same kind of problem in one session, the next question of that kind starts with a short tip ("Make a ten: 8 + 5 → 8 + 2 + 3"). Every topic has tips, at most one a day per topic. |
| **Daily goal** | A grown-up can set problems per day (10–50) and goal days per week. The home screen shows a ring for today and the days of the week; a badge for a week that reaches the goal. |
| **🧩 Puzzle Time** | Short problems that build something: a creature's picture from jigsaw pieces (snap it, find the piece, or guess who hides under the clouds), a smiling shape, a picture from shapes the child puts in place, or a dot-to-dot surprise (see below). 252 puzzles (98 free), picture collections for crystals with Legendary pictures that come alive, a puzzle of the day, stars and a gallery. |
| **Hatchery** | A ladder of eggs to save crystals for (see below): Meadow 30 💎 → Crystal 80 💎 → Legendary 200 💎 → Dragon 500 💎 → a secret Royal Dragon Egg for 1,000 💎. 59 creatures in all; a bought egg always holds a new one. |
| **Card Duels** | The collected creatures battle with their stats against a rival in three leagues; every round ends with a question about the two numbers (see below). |
| **Badges & ranks** | 55 badges (streaks, collections, the Hatchery, Card Duels, daily habit, lightning rounds, challenge problems, Learn, Sunny Farm, its Big Dreams, the merchant, the order board, the farm supplies and the market shift, Puzzle Time). Explorer level grows with XP. |
| **Hints** | A wrong answer gets a strategy hint and one more try ("make a ten", "count up", "break a ten"). A second miss shows the answer with an explanation. |
| **Voice** | After each answer a voice says "Great job!" or a gentle "Oops! Try again." The next problem waits until the voice has finished; the **Next →** button skips the wait. Questions can be read aloud with 🔊 (automatic for kindergarten). Both can be turned off per child in *For grown-ups*. |
| **Navigation** | Every screen has a back button; result screens have Home. **👥 Switch** on the home screen (or the small avatar in the top bar) changes the child without reloading. The browser's back gesture moves between screens and asks before leaving a game. |
| **For grown-ups** | Protected by a multiplication question. Shows progress over time (the same charts as My Progress), accuracy per topic with the standard code, activity for the last 14 days, recent mistakes and how many are in repair, test history, the daily goal, 🏫 In class now, settings (sound, *unlock all worlds*), save codes and reset. **👀 Look at every level** starts a grown-up preview: every world and level is open, Practice by type can start at any level 1–5, Sunny Farm opens as a level-60 farm, and nothing is saved (no stars, crystals, statistics, mistakes or test results, nothing unlocked for the child, nothing synced). A purple bar shows it is on; **Exit**, opening For grown-ups again, switching explorer or reloading ends it. |

## 📖 Learn

The 2nd-grade home screen has a **Learn** tile with two short courses. Kindergarten does not see them.

**➕ Add & Subtract** teaches the place value models of a 2nd-grade class (Eureka Math Grade 2 Modules 1, 4 and 5), one step at a time:

1. **Make a ten:** `38 + 7 = 40 + 5`. Build it: move dots between two ten-frames until the first one is full (`8 + 5 = 10 + 3`).
2. **Add tens and ones:** `34 + 25`, tens with tens and ones with ones. Build it: add 2 tens and 5 ones to 34 on a place value chart.
3. **Make a new ten:** `47 + 26`, where 13 ones become 1 new ten and 3 ones. Build it: pick 10 ones and bundle them.
4. **Unbundle a ten:** `52 − 27`, where 2 ones are not enough, so 1 ten becomes 10 ones. Build it: unbundle a ten, then take away 7 ones and 2 tens. Taking away first explains why it does not work yet.
5. **Add to 1,000:** `365 + 248`, a new ten and then a new hundred. Build it: bundle the ones, then the tens, in that order.
6. **Subtract across zeros:** `400 − 247`, a hundred becomes 10 tens and a ten becomes 10 ones. Build it: unbundle a hundred, then a ten. *Another way* shows the shortcut `399 − 246`.

Each wrong choice in these questions is a mistake children really make, and it gets its own hint. Examples:
- forgetting the new ten (`47 + 26 = 63`);
- writing 13 in the ones place (`613`);
- subtracting the smaller digit from the bigger one (`52 − 27 = 35`);
- forgetting that a hundred was unbundled (`400 − 247 = 253`).

Questions show the model of their module: a number bond, arrows, the place value chart, then the written column in *Show what you know*.

**✖️ Multiply & Divide** is for children whose class has started multiplication and division. It is also linked beside *Multiply & Divide* in Endless Training. The topic is still correctly marked **3.OA (ahead)** in the standards list, but the child-facing course is simply called *Multiply & Divide*.

1. **Equal groups:** equal and unequal groups, repeated addition, and connecting a picture to `3 × 4`.
2. **Arrays:** rows and columns, turning `3 × 5` into `5 × 3`, and splitting an array.
3. **Facts ×2, ×5, ×10:** doubles and counting by fives or tens as strategies, not memorization drills.
4. **Facts ×3 and ×4:** `×3 = ×2 + one more group`; `×4 = double, then double again`.
5. **Meaning of division:** both sharing equally and asking how many equal-size groups fit.
6. **Fact families:** the two multiplication and two division facts made by the same three numbers.

**How a module works.**
- **Order and length.** In each course the modules open in order, and each takes about 5–8 minutes. The two courses are independent.
- **Steps.** Every module follows **See it → Build it → Solve together → Try it → Show what you know**.
- **Build it.** Uses large tap targets; dragging is never required. In Multiply & Divide the child makes groups, fills, turns and splits an array, draws jumps on a number line, doubles rows of dots, and models both sharing and making groups. In Add & Subtract the child works with ten-frames and place value disks.
- **Read aloud.** Every step has 🔊, and the profile's read-aloud setting reads it automatically.
- **Questions.** Try it has four questions and Show has two.
- **Stars and another way.** Two first-try answers in Show earn the module ⭐. Otherwise *Let's look at it another way* shows a different model and gives two fresh questions.
- **Misses.** A first miss in Try it gives a hint for that misconception. Show keeps the first retry unprompted. A second miss shows the answer and explanation, and nothing is taken away.

**What counts and what it gives.**
- **Progress.** Try and Show answers count toward the daily goal, My Progress and the module's skill: `mult` for Multiply & Divide; Add to 100, Subtract to 100 or Add & Subtract to 1000 for Add & Subtract.
- **Crystals.** A first-try answer gives +1 💎; the first completion gives +5 💎.
- **Mistakes.** A Show miss goes to the Fix-it Lab at the module's difficulty. The Fix-it Lab links to the course that teaches a skill in repair.
- **Practice.** After a module, **Practice** starts Endless Training in the module's topic:
  - Multiply & Divide: modules 1–2 at Sprout, 3–4 at Explorer, 5–6 at Expert.
  - Add & Subtract: Make a ten and Add tens and ones at Explorer, Make a new ten, Unbundle a ten and Add to 1,000 at Ranger, Subtract across zeros at Expert.
- **Sync and preview.** Progress syncs between devices. Grown-up preview opens every module and saves nothing.
- **Badges:** **Lesson Learner** (first module), **Times Table Explorer** (all six Multiply & Divide modules) and **Bundle Builder** (all six Add & Subtract modules).

## 🏫 School lessons

Practice by the lessons of the class's math program. For 2nd grade the program is **Eureka Math** (A Story of Units): 8 modules, each split into the lesson groups below, and each group practices its own skills.

**For the child.** The home screen has a **🏫 School lessons** tile. It opens the 8 modules; tap one to see its lesson groups (each shows its stars, ✓ when its check is done, 🏆 when it is mastered) and tap a group to open it as a lesson. Every module is open, also the ones the class has not reached yet. A lesson has:

1. **💡 How it works.** The big ideas of those lessons in 3–4 short sentences, each with an example (*“Get ready first: 52 − 27 has only 2 ones, not enough to take away 7.”*), and **👀 Watch one**: a solved example for every step: the question with its picture, how to think about it, the answer filled in and why. **Another example** shows a new one, as many as the child wants. 🔊 reads it all aloud (automatic for children with read-aloud on).
2. **A practice step for every skill** of the lesson group, from easier to harder (Lessons 5–7 of Module 3: *Number names* at 🧭 Explorer, *Number names* at 🏕️ Ranger, *Place Value* at 🏕️ Ranger). A step asks only its skill until **8 right answers**, so one kind of problem gets practiced many times in a row. No mistakes gives ★★★, 1–2 give ★★, more give ★ (like a level of the map); a step keeps its best stars and can be practiced again any time. A step left part way gives no stars. During a step, **💡** on the problem card shows the big ideas and a solved question asked the same way as the one on screen; nothing is counted.
3. **🏆 Lesson check:** 10 right answers with every step mixed. The earlier lessons of the same module come back as review (the lesson's own skills come up 3 times as often). Stars as for a step.

A big **Start / Continue** button leads the way: How it works, then the steps in order, then the check, and after that the steps and the check that are not at ★★★ yet. ★★★ on every step and the check **masters** the lesson: 🏆 and +5 💎 (once). The result screen offers the next step, **Practice again** (or *Try for ★★★*), and the lesson page; the lesson page links to the **Next lessons** and, for the lessons a Learn module teaches (Modules 1, 4, 5 and 6), to that 📖 Learn module. Every first-try answer gives +1 💎 and a 🎁 chest every 5 in a row, like Endless Training; levels, worlds and everything else stay as they are, and mistakes go to the Fix-it Lab as usual (a step's own mistakes come back in it as review questions). Stars sync between devices (the best of each is kept).

**For grown-ups** (For grown-ups → 🏫 School lessons, each child separately, synced between devices):

- **Math program at school:** *Eureka Math* (the default for 2nd grade, nothing to set), *Another program: pick topics* (for a class with a different program, and for kindergarten: up to 3 game topics the class is on, practiced at the grade's Daily Quest levels, from an **🏫 In class now** tile that opens a lesson: How it works with the topics' strategy tips and solved examples, a step for each topic, and a lesson check), or *Off* (no tile at all).
- **This week in class (optional):** the module and lessons the class is on. The top of every homework page says where: *“Lesson 12 Homework 2•3”* is Module 3, Lesson 12. Those lessons get a big **🏫 In class now** button at the top of School lessons (it opens their lesson), the tile shows their name, and **2 questions of every Daily Quest** come from them, marked 🏫 Class. Three weeks after the week was set, the grown-ups page asks whether the class has moved on, with a **Go to the next lessons** button.
- **What the child can open:** *Every module* (the default) or *Only modules I choose*. Modules that are not chosen show 🔒 *A grown-up can open it*; this week's module is always open.

| Module | Lesson groups |
|---|---|
| 1 · Adding and subtracting to 100 | 1–2 make ten and the next ten · 3–8 make a ten, take from a ten |
| 2 · Measuring length | 1–3 centimeters and rulers · 4–5 centimeters, meters, estimating · 6–7 comparing lengths · 8–10 length word problems |
| 3 · Place value to 1,000 | 1–4 ones, tens and hundreds · 5–7 expanded form and number names · 8–10 $1, $10 and $100 bills · 11–15 more than 9 tens or ones · 16–18 comparing and ordering · 19–21 1, 10 and 100 more or less |
| 4 · Adding and subtracting to 200 | 1–5 mental math with tens and arrows · 6–10 adding: bundle a new ten · 11–16 subtracting: unbundle a ten · 17–22 adding to 200 · 23–28 subtracting from 200 · 29–31 two-step word problems |
| 5 · Adding and subtracting to 1,000 | 1–7 hundreds and tens: arrows, easier problems · 8–12 adding: new tens and hundreds · 13–20 subtracting: unbundle tens and hundreds |
| 6 · Equal groups, arrays, odd and even | 1–4 equal groups · 5–9 arrays · 10–16 rectangles made of squares · 17–20 odd and even |
| 7 · Graphs, money and measuring | 1–5 tables, picture and bar graphs · 6–13 coins and bills · 14–15 inch rulers · 16–19 inches, feet and yards · 20–22 length word problems · 23–26 line plots |
| 8 · Shapes, fractions and time | 1–5 shapes, angles and cubes · 6–12 halves, thirds and fourths · 13–16 telling time, a.m. and p.m. |

**Class strategies.** The questions use the models a 2nd-grade class works with, drawn in code: **number bonds** (make a ten, take from a ten or a hundred), **arrows** for mental math (38 →+20→ 58 →+1→ 59, counting up to subtract), **making an easier problem** (29 + 46 = 30 + 45, 32 − 19 = 33 − 20, 400 − 247 = 399 − 246), the **place value chart** with disks (what to bundle or unbundle, more than 9 tens or ones), **tape diagrams** for *more than / fewer than* and two-step word problems, **number names** (four hundred seven), **$1, $10 and $100 bills**, numbers compared in any form (42 tens ○ 390), 1, 10, 100 more or less with the unknown anywhere, and **checking subtraction with addition**. For measuring, money, data, time and shapes: **benchmarks** to estimate (a door is about 2 meters), **smaller units, bigger numbers**, **rulers as number lines** (each mark is 5 more, a cricket's hops, centimeters to a meter), **rows and columns** of arrays and **equal groups on a tape**, **$1, $5, $10 and $20 bills**, **different coins for the same amount**, **counting up to $1**, **tables with tally marks**, **line plots**, **quarter past / half past / quarter to**, **hours from a.m. to p.m.** (and past midnight at the top level), **square corners and parallel sides** of quadrilaterals, **angles**, and **what part makes 1 whole**. These 34 kinds of questions are not only for School lessons: at the levels where they fit (mostly 🧭 Explorer to 🏔️ Expert), about a third of the questions of the matching topics are of these kinds, in levels, training and the Daily Quest too. Any right answer counts; the model shows the way in the picture, the hint and the explanation.

**Another curriculum later.** Programs are data in `js/school.js`: each one lists its units, their lesson groups, the skills each group practices (a topic and level, or one of the class strategy kinds; one step each) and its big ideas for How it works. Supporting another curriculum means adding one more entry there; until then *Another program: pick topics* works for any class, and *Off* turns it all off.

## 🥚 Hatchery

Crystals earned in the game buy eggs. The eggs open one after another, so there is always a next goal to save for. The data is in `js/content.js` (`MQ.EGGS`, `MQ.EGG_CREATURES`), the pictures in `js/creature-art.js`.

| Egg | Price | Opens after | Inside | Hatching |
|---|---|---|---|---|
| 🥚 Meadow | 30 💎 | from the start | 20 real animals (emoji): the 14 first rare animals and a tiger, gorilla, bison, snow monkey, humpback whale, mandarin duck | 3 taps, confetti |
| 💎 Crystal | 80 💎 | 5 Meadow creatures | 16 fairy-tale critters: Ember Fox, Frost Owl, Moon Rabbit, Golden Wish-Fish, Little Humpbacked Horse, Silver Hoof, Frog Prince, Pixie… | 5 taps, crystal confetti and a shimmer |
| 🌟 Legendary | 200 💎 | 5 Crystal creatures | 12 heroes of myths and legends: Firebird, Griffin, Pegasus, Mermaid, Genie, Merlin, Kraken, Yeti, Kitsune… | 7 taps on a dark full-screen scene, golden light, a fanfare, golden rain |
| 🐉 Dragon | 500 💎 | 3 Legendary creatures | 10 dragons: Ember, Frost, Storm, Forest, Ocean, Crystal, Moon, Sun, Rainbow, Cosmic | 9 taps, the screen shakes, the cracks glow in the dragon's color, a roar, the dragon flies around, then the child names it |
| 👑 Royal Dragon (secret, shown as ???) | 1,000 💎 | all 10 dragons | the Royal Dragon | 12 taps, like a dragon |

- **Pictures.** Real animals stay emoji. The 39 magical creatures are flat, colorful SVGs drawn in code (about 53 KB in all, no image files): one dragon drawing in eleven color schemes, each with its own crest, tail tip and sparkles. Legendary cards shine gold with turning light rays; dragon cards are dark and glow in the dragon's color.
- **Every card teaches something.** Each magical creature's card has *Legend says…* and a *Real fact* (the Moon Rabbit: the dark spots on the Moon are old lava plains).
- **Dragons grow** from first-try right answers given after they hatched: 🐣 Baby (in its eggshell) → Young (50) → Grown-up (150) → Elder with a crown (400). Each new stage is celebrated on the home screen. The dragon's card shows how many right answers are left until it grows.
- **Dragon treasure.** Every grown-up or elder dragon adds +2 💎 to the Daily Quest reward.
- **A buddy from the collection.** Any discovered creature can become the expedition buddy (⭐ Make … my buddy on its card): it replaces the starting companion on the home screen, in the top bar, in games and at the farm stand. A dragon buddy talks under its own name. *Back to 🦊 Pip* returns the first companion.
- **Saving up.** The Hatchery tile on the home screen shows a progress bar towards the best open egg (“🐉 Dragon Egg · 340 / 500 💎”), and level, quest and training results say how many crystals are left.
- **About how long it takes** at about 50 💎 a day: a Crystal Egg every couple of days, the first Legendary Egg in about two weeks, the first dragon in about a month, everything in about half a year. Prices are in `MQ.EGGS`.
- **Badges:** Crystal Keeper, Legend Hunter, Dragon Tamer, Dragon Master, Dragon Whisperer, Master of the Hatchery. *Living Encyclopedia* counts the map and the Meadow Eggs.
- **Cards to look at again.** A tap on any discovered creature (in the Hatchery, in the Field Journal) opens its card.

## ⚔️ Creature stats and Card Duels

Every creature card shows four stats, like a game character: ⚡ Speed, 💪 Strength, 🧠 Smarts and ✨ Magic (0 to 100 each), their sum **Power**, and a 🌟 special power. The data is in `js/stats.js`.

- **Real animals get stats from real life**: the golden eagle is fast, the elephant strong, the octopus smart, the sloth very slow. Their Magic is a real "superpower" of nature (the scorpion glows under UV light, the bat sees with echoes, the chameleon changes color), and the special power is a true fact. Magical creatures are stronger, and rarer ones stronger still: about 160 Power for a common animal, 260 for a Crystal creature, 320 for a Legendary one, 350–400 for a dragon (the Royal Dragon: 100 in everything).
- **Dragons grow stronger as they grow up**: a baby has 55% of its full stats, a young dragon 70%, a grown-up 85%, an elder 100%, and the card says how much Power it will have as an elder. Right answers make a child's dragons win more duels.

**Card Duels** (a home-screen tile, and a link in the Hatchery; rules in `js/duel.js`):

- A duel is 5 rounds against a rival, with three cards from the child's collection in hand each round. In rounds 1 and 3 the child picks a card and a stat; in rounds 2 and 4 the rival plays a card and picks the stat, and the child picks the card with the most of it; round 5 is the ⚡ Power round. The rival's card is turned over, and the bigger number wins the round.
- **Every round ends with math about the two numbers.** Kindergarten: which number is bigger (tap it). 2nd grade: how much more (two-digit subtraction; the Power round within 1,000). A wrong answer gets a hint, then the answer with its explanation. Answers count in the day's totals; a first-try right answer earns +1 💎 and 10 XP.
- **Three leagues**, each opened by 3 wins in the one before: 🌿 Meadow League (🦝 Rocky plays animals from the child's own map and picks stats at random: a beginner wins most duels; +3 💎 a win), 💎 Crystal League (🦉 Professor Hoot plays Legendary map animals, mythic and Crystal creatures and picks his best stat; +5 💎), 🐉 Dragon League (🧙‍♀️ Queen Aurora plays Legendary creatures and grown-up dragons; +8 💎). A draw earns 1 💎. The balance is checked by simulated duels in `tests/duel.test.js` (a beginner wins about 60% in the Meadow League; the Crystal League takes magical cards, the Dragon League Legendary and Dragon cards).
- The result screen lists the five rounds. Badges: Card Duelist, Dragon League Champion.

## 🌻 Sunny Farm

A mini-game about real money (pretend money, no real purchases). The child runs a small farm, sells what it makes at their own stand and spends the money on the farm. Every sale and every purchase is a money problem with US coins and bills. The rules and problems are in `js/farm.js`, the screens in `js/farm-ui.js`.

- **The farm.** Garden beds grow crops (plant seeds → wait a few days → pick). Animals in pens grow up when they are fed (baby → young → grown-up); a fed grown-up gives eggs, honey, milk, wool… the next morning. Animals never get sick or leave: an animal that wasn't fed just doesn't grow that night. **🌙 Sleep** starts the next day whenever the child wants; there is no real-time waiting and no limit on how much they play.
- **The stand.** Customers come while there is something in the basket. Each one brings a problem: count the coins they pay with, the total for 3 eggs, the change from $1, tap coins to give change, do they have enough, money left after buying two things. A first-try right answer earns a tip (bigger with a nicer stand) and XP; after a hint or a shown answer the customer still buys, so nothing is lost. Every 5th customer is a **⭐ challenge customer** with a problem one tier above the child's (a big tip for a first-try right answer). A big farm makes more than customers carry away (2–3 things each), so when there are 10 or more of one thing, every 3rd customer is **🚚 the market truck**: it buys a whole pile at the wholesale price (about half; 2nd grade a multiple of 5¢) with one problem of the child's tier — count by 5s and 10s or multiply in 2nd grade (24 eggs at 5¢ each), count the money the driver pays in kindergarten. A truck pays at most 50¢ (kindergarten) or $5 and gives no tip, so it brings a bit more money per problem than a customer, for far more things; a basket of over 100 things sells in about 20–35 problems instead of 50–70.
- **Paying.** In the shop the child pays with coins and bills from a tray. Kindergarten pays the exact amount; a 2nd grader may pay more (a quarter for 15¢ seeds) and then works out the change.
- **🏪 The market shift and 👩‍💼 Mila, the market manager.** A big farm makes more than a child wants to sell one problem at a time (a level-30 farm makes about 60 things a day; two skipped days used to mean 50 or more problems). So the stand works in shifts. Rules in `js/farm.js` (`F.SHIFT`, `F.MANAGER`, `F.mgrNight`, `F.mgrQuestion`), screens in `js/farm-ui.js`.
  - **A shift** is the first 10 customers of a farm day (*For grown-ups* picks 5, 10, 15 or 20), shown as dots at the stand and on the farm, with a clear finish line. Its first 2 customers bring problems one tier easier (an easy start). After the 10th the stand waits: *✓ Close the stand* or *Next customer*. The child can keep selling as long as they like; every customer pays the full price and tips. After the shift, two misses in a row bring a buddy line once: *You worked hard today! You can stop now.*
  - **Stars** come from the shift's first-try right answers: ⭐ for playing it, ⭐⭐ for 60%, ⭐⭐⭐ for 80%. Only the shift counts, so selling on when tired never takes stars away. Badge: Star Seller (a ⭐⭐⭐ shift).
  - **Mila** is hired once in the shop (🏡 Farm tab, from farm level 15: from there a shift no longer sells a good farm day, checked by the tests; $10 / 40¢, no wage). When the child closes the stand after the day's shift, the stand's card offers *👩‍💼 Mila, sell the rest* or *Keep it in the basket*. That night she sells what is left (not what the orders keep) at the stand price and keeps a part for her work, by the stars: half after ⭐, a quarter after ⭐⭐, a tenth after ⭐⭐⭐ (*10¢ of every dollar*; 2nd grade in 5¢ steps). Without a shift that day she doesn't work, and the basket just waits (nothing is lost). The farm card shows what she sells tonight (*Keep it* changes the mind).
  - **The morning question.** Her money waits on the farm (a purple card, the morning card and the home tile) for one question at the child's tier: count the coins she brings when they fit the tier, from the 3rd tier in 2nd grade *how much of it is yours?* ($11.25 − $1.15), otherwise *who earned more, you at the stand or Mila?* with bars to help. A second night before collecting adds to it.
  - **Selling it all yourself always brings the most** (full price and tips; Mila keeps her part, and the truck pays half): the tests check it on a good farm day at every level from 15 to 60, and that a ⭐⭐ shift with Mila still brings at least 70% of it (80–90% most often).
- **Problems at the grade's level.** The money tiers ahead of the grade (⭐ in the list below) come to regular customers only when *For grown-ups* allows them (*Money problems ahead of the grade for every customer*, off by default); ⭐ challenge customers still bring one tier more, and orders pay within the open tiers. The same section turns Mila off.
- **The shop** is a grid of big cards (a picture in a circle, the name, the price, a big Buy or ⭐ Save up button), with big tabs on top. What opened at this farm level says *New!*; what opens later is a gray shape with *🔒 Level N*. On the farm, the 🧺 basket is a row of wooden crates: 🌱 from the garden, 🐾 from the animals, 🫙 from the workshops and 🌟 rare things. The 📋 order board is a cork board with the orders pinned to it (a green pin when an order is ready). In the shop: seeds for 12 crops, feed (5 or 20 bags, 50 from level 6, 100 from level 15), 14 animals (from chickens to a unicorn), more beds and pens, 8 workshops, a farmhand, 7 stands (table → royal market, bigger tips) and 28 decorations up to a dragon friend.
- **Growing up, not out.** The farm has room for at most **6 garden beds and 6 pens**, so the whole farm fits on about one screen and every tile stays big enough to tap. After that the farm grows by upgrades (the *⬆️ Upgrades* tab in the shop, 48 in all):
  - each bed: good soil ★ → rich soil ★★ → sprinkler (ready a day sooner) → super soil ★★★ → mini greenhouse (two harvests from one packet) → golden soil ★★★★; each star is one more crop per harvest;
  - each pen: room for a 2nd animal → a 3rd animal of the same kind (two or three walk around; twice or three times the things to sell and the feed; costs one more animal) → cozy barn (+1 every day, half the price).
- **Selling animals.** Want another kind? Tap a fed pen (or *🏡 Your pens* in the shop) → **💰 Sell**: after a “are you sure?” card, neighbour Farmer Rosa buys the animals for half of the shop price (every animal in the pen, and half of the cozy barn; kindergarten rounds up). It is a money problem too: kindergarten counts the coins Rosa pays with; a 2nd grader works out half of the price, or adds it up for 2–3 animals and the barn. What the animals made goes to the basket first, and the pen is empty and new again: its upgrades go with the animals (they cost what one more animal of that kind costs). With all 6 pens full, the shop says *Sell animals to free a pen*.
- **🐣 The barnyard** (from farm level 16). A growing farm fills its 6 pens with alpacas and unicorns, which earn far more than chickens (a chicken pen makes 25¢ a day, a unicorn pen $8.70), and then the bakery, the dairy, the sweet shop and the orders have no eggs, milk or honey. So the small animals get a row of six little houses of their own below the pens: 🐔 Henhouse (level 16), 🐝 Bee yard (18), 🐐 Goat shed (20), 🐑 Sheep barn (22), 🦆 Duck house (24), 🦃 Turkey roost (30). Rules in `js/farm.js` (`F.HOUSES`), pictures in `js/farm-scene.js`.
  - A house is bought in the shop (*🐣 Barnyard* on the animals tab) and comes with its first animal; it takes no pen. *Room for 2* and *Room for 3* work as in a pen (they cost one more animal); there is no cozy barn. Houses not built yet stand dimmed with ＋ (or 🔒 and their level).
  - Feeding, growing up and collecting work as in a pen; Feed all, Collect all, Farmhand Sam, the Feed Fairy and the merchant's Mythic Feed include the houses, and orders ask for what the houses' animals make.
  - **Move instead of selling.** Selling a pen of small animals offers *🐣 Move* when their house is built and has room for all of them (3 at most): the things they made go to the basket, they keep the stage of the further-grown group, and the pen is empty for another animal. When the house isn't built yet, the card says so; when an order needs what these animals make (and no others on the farm make it), it warns.
  - The tests check that a full house pays for itself and its rooms within two bank weeks, and that the whole barnyard (6 houses × 3 animals) makes at most about half of what a good farm makes when the last house opens, less after that.
- **Fewer chores, more thinking.** *Pick all* picks every ripe bed; *Plant all* plants the same crop in every empty bed for one payment, and the child works out the total first (6 packets × 15¢); *Feed all* and *Collect all*. Workshops are small houses with a badge (what is ready, nights left).
- **Farmhand Sam** (level 39) feeds the animals every night and collects in the morning, and from level 48 picks ripe crops too, for a daily wage (25¢, kindergarten 2¢). With no money for the wage he doesn't work that night; he can take a break (no wage). The morning card says what he did and what he was paid. Anything can be set as a **⭐ saving goal**, even before it opens, with a progress bar on the farm.
- **A living farm.** The farm is drawn as a scene (emoji, CSS and SVG, no image files): sky with clouds over near and far hills, grass with little tufts, garden beds where seedlings grow into crops, pens where animals walk around with a shadow under each (babies are small), eggs and milk lying in the grass, a yard with the stand. The barnyard houses (each in its own colors: a red henhouse, a honey-yellow bee yard with a hexagon window, a blue sheep barn…), the workshops (a little shop with a striped awning and its sign) and the stand (a market stall in the stand's color, with up to three things for sale on its counter) are drawn buildings; a house or workshop with something ready glows. Picked crops fly into the basket, feed flies to the animal and hearts pop up, coins fly from the customer to the money and the number counts up, the night passes with a moon and stars. The stand is a little theatre: under a scalloped awning, with hills behind, a big customer walks up to the counter with a speech bubble that says what they want (*3 🥚*); after a first-try right answer hearts float up from them and the tip floats up too (*+3¢ tip*), and a ⭐ challenge customer brings a little confetti. Bought decorations appear on the farm: a barn and a turning windmill on the hill, a rainbow, a balloon, a pond with a swan, a running dog, a tractor driving by, a helicopter, a UFO and a dragon in the sky, a fun park with a carousel and a Ferris wheel. Workshops stand in a row with smoke while they work; fish swim in the fish pond, silkworms crawl on leaves, the unicorn sparkles. Every farm action has its own little sound (made in code, no sound files; the app's sound setting turns them off): a pop and a few sparkles when a crop is picked, a crunch when an animal eats, a ding for eggs, milk and other things collected, a lullaby when the farm goes to sleep and a short tune when the sun comes up. Beds, pens, houses, workshops and the big buttons give a little squish when tapped. With *Reduce motion* turned on in the device settings nothing moves.
- **The farm screen** looks like a bright cartoon game, made for an iPad held upright (on its side, the farm is on the left and the cards on the right; on a phone everything stacks). From the top:
  - **The bar on top** stays while the page scrolls: the farm level in a ring that fills up with XP, the child's name and farmer title, and 💰 money, 🧺 basket and 🌾 feed.
  - **What must stay on view:** the 📋 orders (a note turns green with *Deliver!* when everything is in the basket), the 🏗️ Big Dream and the ⭐ saving goal, with their progress bars.
  - **What is happening now**, only when it is: Uncle Marco (his wares are in the wagon), Mila's card, the week charms and farm supplies at work. Then the farm day with today's and tomorrow's weather, and Pip with the one next thing to do: a 👆 hand points at that thing on the screen (a ripe bed, a hungry pen, an order to deliver, the 🏦 Bank button on bank day, 🌙 Sleep when all is done), a tap on Pip's words scrolls to it and makes it glow, and 🔊 reads them aloud. On an iPad on its side, Pip comes first in the right column.
  - **The farm itself:** garden beds three in a row, pens, the barnyard houses, the workshops and the yard with the stand. A ripe bed says how many to pick (✋ 7); a growing one shows its crop in a ring that fills up and the nights left (🌙 2); a hungry pen shows 🌾 and how much it eats; a pen with things to collect shows ✋ and what is there. Everything that is ready to take (ripe beds, pens and houses with things to collect, a finished workshop batch, an order ready to deliver) gently sways, and stops once it is taken, so a child sees at once what is left to do.
  - **The bar at the bottom** always shows the big buttons 🛒 Shop, 🏦 Bank (🔒 until farm level 10; it glows with ❗ on bank day or when the locked deposit opens), 🏪 Sell (with how many things are for sale; it pulses when selling is the next thing to do) and 🌙 Sleep, and above them the quick actions that are useful right now (Pick all, Collect all, Feed all, Plant all, Collect interest) and 🧹 Odd jobs.
- **Easy to play on a long farm.** A tap on a bed, pen or workshop never moves the page (the farm is redrawn in place, and coming back from the stand returns to the same spot). Picked things fly into the 🧺 basket on top, feed flies from the 🌾 to the trough, the numbers bump and show +3 / −2, and a label like “+3 🥚” floats up where the child tapped.
- **Workshops.** A jam kitchen, bakery, cheese dairy, knitting room, juice bar, tailor shop, restaurant and sweet shop turn what the farm makes into things worth more: 4 strawberries → a jar of jam, 3 glasses of milk → cheese, cheese + tomatoes + a pineapple → pizza. A batch is ready after one or two nights. Before each batch the child answers *is it worth it?*: the inputs sell for 80¢, the jam for $1.20, how much more? Every recipe brings more than its inputs (checked by the tests).
- **The bank** (from farm level 10). The child saves money from the wallet by tapping coins and bills, then counts how much they put in. A bank week is 7 farm days, and every 7th farm day (day 7, 14, 21 …) is bank day, so a child sees the interest after 7 nights on the farm rather than after a real week. In the morning of bank day the bank looks at what is saved: it adds 10¢ for every whole dollar (kindergarten: 1¢ for every 10¢) up to the account's limit, and 1¢ for every whole dollar above it, so the child works out interest in two parts, like a real tiered savings account, before it is added. Everyone starts with a 🐷 Piggy account (the big rate up to $50; kindergarten 500¢); better accounts are bought at the bank or in the shop like any upgrade: 🥈 Silver (level 18, up to $100), 🥇 Gold (27, $200), 💎 Diamond (41, $500), 👑 Royal vault (56, $1,000), each paying for itself in a few bank weeks once it is full. The wrong answers offered are the likely slips (forgetting the part above the limit, or the big rate on all of it). Up to 4 bank days wait if the child doesn't come. The bank page shows this bank week as 7 farm days with the bank day marked and how many nights are left, a bank book with farm days, a chart of how the savings grow bank day by bank day, and **📊 My savings, all time**: how much the child has saved, how much interest the bank has added (in how many bank days) and how much was taken out, with a bar that splits what is in the bank now into their own money and interest. The farm says *Farm day N*, and the morning card and the 🏦 Bank button at the bottom say when it is bank day. Money can be taken out any time; savings count toward the saving goal.
- **Odd jobs** at the big market pay a small wage per problem, so a child is never stuck with no money.
- **🏗️ Big Dreams** (from farm level 10, with the bank). Big buildings to save up for, one after another: 🍎 a Fruit Orchard ($25 → $40 → $60), 🏡 a Guest Cottage ($80 → $240), 🚂 a Farm Railway ($250 → $800) and 🏰 the Castle on the Hill ($800 → $1,600 a stage; kindergarten prices in cents). Rules in `js/farm.js` (`F.DREAMS`), pictures in `js/farm-art.js`.
  - **Paid from the bank only.** The builders are paid by bank transfer, never from the wallet, so the bank is the piggy bank for the dream. The bank page says how much of the next stage is saved. Paying is a question: how much will be left in the bank?
  - **Built overnight.** After paying, the builders work that night (scaffolding and a crane on the picture); the next morning card shows the new part glowing, and the buildings stand on the farm behind the beds. A finished dream gets the golden treatment; the castle is the special one: gold, glowing windows, flags and sparkles.
  - **They earn money.** Every built stage of the orchard, cottage and railway earns money every bank day (fruit sales, rent, train tickets), about 12% of its price, a bit more than the bank's big interest, and with no limit, so a stage pays for itself in 8–9 bank weeks. On bank day it goes into the bank after the interest, with an addition question. The castle earns nothing: it is the dream.
  - **Bank or building?** The dream page compares, simply: kept in the bank the money would earn the usual 10¢ a dollar a bank day (kindergarten 1¢ for every 10¢; the account limits are left out here) and could be taken out any time; spent on the building it is gone but keeps earning more. Prices are checked in the tests against what a farm makes at the level it is usually reached (the first stage is 1.5–5 farm days at level 13, the orchard 1–4 bank weeks).
  - Badges: Dreamer, Investor, Castle Builder. A one-time card introduces Big Dreams the first time the farm reaches level 10.
- **🧳 The traveling merchant.** Once the first Big Dream stage is built, Uncle Marco comes every 3rd bank week and stays its 7 farm days (a bank day falls in his visit), and then keeps coming. Every visit he brings **two week charms** (a different pair each time), and every 2nd visit also **a rare treasure** that stays on the farm for good. A wagon card on the farm and the wagon in the yard open his wares; the morning card says when he comes, when he leaves tonight and when he comes back. Rules in `js/farm.js` (`F.CHARMS`, `F.MYTHS`, `F.TREASURES`), pictures in `js/farm-art.js`.
  - **Week charms** work for 7 farm days (farm days, not real days, so nothing is lost while the child is away). Each is priced at about a third of what it brings a good farm in its week (checked by the tests at every level), so it pays for itself about three times over when it is used well, and less when it isn't:
    - 🌟 **Mythic Feed**: the animals of one kind on the farm become mythic for 7 nights and make a rare thing worth 3–4 times the usual one: 🐔 Firebird Hens (golden eggs), 🐝 Starlight Bees (star honey), 🐐 Crystal Goats (crystal milk), 🐑 Cloud Sheep (golden fleece), 🐄 Moon Cows (moon milk), 🦆 Silver Swans (silver eggs), 🐖 Flying Pigs (golden truffles), 🦃 Thunderbirds (thunder feathers), 🦙 Star Alpacas (star fluff), 🐴 Pegasus ponies (sky rides). The mythic animals are drawn bright and glowing in their pen, the pen shimmers and counts the nights left, and the rare things glow in the basket and at the stand. Its price comes from the pens of that kind on this farm;
    - 🍀 **Lucky Clover**: customers tip 20% more for first-try right answers, on any stand (a clover by the stand);
    - ☀️ **Sunshine Potion**: every harvest gives twice as many crops (the beds glow);
    - 🐷 **Golden Piggy**: the next bank day pays the interest twice. Its card works it out from the savings right now, and says when it wouldn't pay off.
  
    The charms working now show on the farm with the days left and what they brought so far. The morning a charm's week is over, the card says what it cost and what it brought, with a question: how much profit (or, when it brought less, did it pay off?). Badge: Smart Shopper (a charm that paid for itself).
  - **Rare treasures** are expensive (3–5 bank weeks of what a good farm makes at their level), so they take real saving:
    - 🪿 **Golden Goose** ($200): lays a golden egg every morning, +$2.50 into the wallet, no feed;
    - 🪣 **Magic Watering Can** ($250): every bed gives 1 more crop at every harvest;
    - 🎻 **Street Musician** ($200): customers tip 10% more for right answers, on any stand;
    - 🧚 **Feed Fairy** ($250): feeds two hungry pens every night, for free;
    - 🐑 **Rainbow Sheep** ($350): a ball of 🌈 rainbow wool every morning, to sell.
  
    If there isn't enough money, the card says what to do: take money out of the bank, put some aside each day, or save up for his next treasure visit (on farm day N). A treasure can be the saving goal (⭐ Save up): he brings that one next, and the goal bar says when. Kindergarten prices stay at 90¢–99¢ and week charms at most 95¢ (paid with coins). Bought treasures live on the farm (the goose and the sheep in the yard, the fairy flying over it). Badge: Treasure Hunter.
- **🧪 Farm supplies** (from farm level 8, the *🧪 Supplies* tab in the shop). Small helpers for a few farm days, always for sale, one of each at a time. Uncle Marco's week charms stay the rare, strong ones; these are small and short. Rules in `js/farm.js` (`F.BOOSTS`).
  - 🧪 **Grow-Fast**: for 3 nights crops grow twice as fast (corn in 2 nights instead of 3; a 1-day carrot gains nothing);
  - 🥕 **Animal treats**: for 3 nights every fed grown-up pen and barnyard house makes 1 more;
  - 🔥 **Big oven**: for 3 nights every workshop batch makes 1 more;
  - 🚜 **Rented field** (level 12, with all 6 beds): 2 more garden beds for 7 days. A rented bed takes only crops that are ready before it goes back; on its last morning the farmer picks what is in it for the child and takes it back, so nothing is lost.

  Each costs about a third of what it brings a farm like this one when used well (2nd grade in 25¢ steps, kindergarten 2¢–50¢; checked by the tests), and the shop says how to get the most from it. Paying is a coin-and-bill payment as usual. The ones at work show on the farm next to the week charms with their days left and what they brought; the morning one is over, the card asks *Did it pay off?* (the profit, or whether it brought more than it cost). Badge: Smart Farmer.
- **📋 The order board** (from farm level 5). People in town order things from the farm: *🐻 Bruno wants 6 🥚 eggs and 2 🥛 glasses of milk for a picnic, by farm day 24*. Rules in `js/farm.js` (`F.makeOrder`, `F.ORDERS_LV`), screens in `js/farm-ui.js`.
  - **Up to 3 orders**, a new one each morning when there is room (two to start with). A one-time card introduces the board.
  - **Only what this farm can make now**: crops open at its level, the things its grown-up animals make, its workshops' goods (when the farm makes what they need). Kindergarten orders one kind of thing; 2nd grade one or two.
  - **Time in farm days**: each order has the nights this farm needs to make it all from an empty basket, plus 2 to spare (kindergarten 3); 3 to 10 days. The tests play every order like a child who starts from nothing and check it can be done in time. The board and the morning card say how many days are left and when an order ends tonight. An order that ends just goes away (nothing is lost), and *No, thanks* turns one down; new orders keep coming.
  - **Kept in the basket**: what the orders need stays in the basket with a 📋 mark; customers at the stand and the market truck don't buy it, so the child collects for an order on purpose. The board shows have / need for each thing and where a missing one comes from (*🌱 plant ears of corn*, *from your 🐄 cow pen*, *🫙 make it in the jam kitchen*); the buddy suggests planting a crop an order needs.
  - **Pays more than the stand**: half as much again as the same things at the stand (2nd grade in 5¢ steps), at most the money of the hardest money problems open at that level. Every 4th order is a **⭐ big order** from a special guest (Mayor Leo, Princess Luna…) with more things and double pay.
  - **Delivering is a money question**: in the first two tiers count the money the customer pays with; from the third tier, how much more the order pays than the stand ($4.05 − $2.70). Then the things fly to the customer and the money to the wallet. An order brings more XP than a customer. Badges: Special Delivery (the first order), Town Favorite (25 orders).
- **🌦️ Weather, today's special and market day** (from farm level 6). Every farm day has weather, and the morning card shows **today's and tomorrow's** (two day cards), with what each one does. Rules in `js/farm.js` (`F.WX`, `F.wxPlan`, `F.wxRoll`), screens in `js/farm-ui.js`, pictures in `js/farm-scene.js`.
  - **Good weather** (most days): 🌧️ *Warm rain*: that night every growing crop grows 2 days instead of one. 🌞 *Warm sunshine*: that night every fed grown-up pen and barnyard house makes 1 more. 🌈 *Rainbow*: tips 10% bigger that day for first-try right answers (at least 1¢, so even the wooden table gets tips).
  - **A little bad weather** (from level 14, when the farm has a way to be safe from it). It is always on the forecast the day before, it only takes a bit of time or extra money (never things, never money from the wallet), and there is always something to do about it: 🌫️ *Foggy day*: the market truck doesn't come (customers still do; sell big piles the day before). 🔥 *Hot day*: that night beds without a 💧 sprinkler rest, so their crops are ready a day later (ripe crops stay ripe; Grow-Fast still adds its day; a mini greenhouse has a sprinkler). ⛈️ *Stormy night* (only with Mila hired): Mila stays home and the basket waits (let her sell the night before). 🌬️ *Windy night* (2nd grade only, from level 23): grown-ups in pens without a 🛖 cozy barn make 1 less; the barnyard houses are safe, and Animal treats make up for it. The day cards say how safe this farm is (*4 of your 6 beds have a sprinkler*), and the next morning says what happened (*your sprinklers kept every bed growing!*).
  - **How often.** A bank week has one 🎪 market day (fair weather) and good, plain and bad days around it. 2nd grade: about 2–3 good days and 1 bad day a week (at most 2, never two in a row); kindergarten: mostly good weather, a bad day at most once a week (in about 2 weeks of 5) and never the wind. Every week has more good days than bad ones (checked by the tests over 1,000 weeks). *For grown-ups* can choose **good weather only**.
  - **The weather is fair.** It comes from the farm's own seed and the farm day, so it is the same on every device, and tomorrow's is fixed when it is forecast: it never changes. The tests check that good weather brings more than bad weather takes even on a farm with no sprinklers or cozy barns, and that it adds at most about a tenth to a good week, so the prices of supplies, charms and treasures still hold. Weather never touches the wallet, the bank, the basket, the workshops or a rented field. Orders get one more night for each bad day before they end.
  - **⭐ Today's special.** Every day one thing the farm makes (a crop in its beds, what its grown-up animals or workshops make, something in the basket; not the same as the day before) sells for half as much again, rounded like an order (2nd grade in 5¢ steps: an egg 15¢ → 25¢; kindergarten 2¢ → 3¢). Customers pay it, Mila sells it at that price, the market truck doesn't buy it. Price tags show ⭐, and some customers ask *how much more is it today?* (kindergarten: one, at most 10¢ more; 2nd grade: (25¢ − 15¢) × 4). Tomorrow's special is on the forecast, so the child can keep things for it (*Keep it* on Mila's card).
  - **🎪 Market day** is the 4th day of every bank week (farm day 4, 11, 18…, marked on the bank week too): every customer brings a friend who buys the same, when there is enough in the basket, so one problem sells twice the things for twice the money and tips. The shift still has 10 customers and the stars count as usual. Flags hang over the stand and a crowd waits in the yard.
  - **The farm takes the day's colors**: the sky, the grass and a light tint of the page around the farm (gray-blue rain with drops, warm golden sunshine with rays, a rainbow across the sky, white fog, orange heat haze, a dark storm with a lightning flash now and then, leaves on the wind). The cards, buttons and text stay the same, so everything reads the same. With *Reduce motion* nothing moves.
  - A one-time card introduces the weather; a weather bar on the farm opens the week (the days gone by, today, tomorrow, market and bank days). Badges: Market Day Star (a ⭐⭐⭐ shift on market day), Special Seller (20 specials sold).
- **🔒 The locked deposit** (2nd grade). Savings above the account's limit earn only the small interest, so the first time the savings pass the limit the bank offers a locked deposit (announced in the morning card). Lock savings in $5 steps for 4 bank weeks: for every $5 the bank gives back $6 (5¢ a dollar a week: less than the big interest, much more than the small one). It can't be taken out early and there is one at a time; a golden safe at the bank shows how many bank weeks have passed. Locking asks how much comes back (groups of $5), and collecting it asks how much will be in the bank. If the amount would take the savings below the limit, a tip says to keep that part in the account. Badge: Patient Saver.
- **Growing for a long time.** Farm level has no top (level 10 ≈ 650 XP, level 50 ≈ 13,000 XP, level 60 ≈ 19,000 XP, about 3,500 problems). Every level up to 60 opens something (a crop, an animal, a workshop or recipe, a bed, a pen, an upgrade, the farmhand, a stand, a decoration, the bank or new money problems; checked by the tests), and decorations keep coming after 60. Each level pays a money gift, and the farmer's title grows: little farmer → farm helper → farmer → rancher → farm boss → market master → farm tycoon → farm legend (60) → farm hero → farm superstar.
- **Money problems by tier.** A tier opens with the farm level, and the child climbs the open tiers by answering (4 first-try right in a row → up, 2 misses → down). The tiers marked ahead of the grade open only when a grown-up allows them (see above).
  - Kindergarten (prices in cents, read aloud): pennies to 10¢ → nickels to 20¢ and change from a dime → ⭐ dimes to 50¢ → ⭐ quarters to 99¢ → ⭐ dollars and saving (interest, how much more something made is worth).
  - 2nd grade: coins to 50¢ → quarters to 99¢, change from $1 → dollars → change from $5, budgets → ⭐ big orders (3 × 85¢, change from $10/$20) → ⭐ deals (2 for $1.70) and profit (seeds cost vs. harvest sold) → ⭐ interest and adding value.
  - ⭐ tiers are ahead of the grade's standards: challenges to grow into.
- **Grown-up preview.** *For grown-ups* (behind the multiplication lock) → *👀 Look at every level* also opens Sunny Farm as a level-60 farm on a copy of the profile: every animal, workshop, upgrade and decoration, $1,000 to spend (5,000¢ in kindergarten), a full basket, the farmhand, and a bank day waiting. A row of chips picks the level of money problems customers bring (it stays put while you answer). Nothing is saved; *Exit* brings back the child's real farm.
- **With the rest of the app.** Farm problems count in the daily totals (daily goal, My Progress). The Daily Quest also brings 5 bags of feed. 20 farm badges. *For grown-ups* shows the farm level, money, accuracy, the tier being practiced, the shifts and what Mila sold, the weather's good and bad days and the specials sold, and has the farm's settings: customers in a shift, problems ahead of the grade, Mila on or off, good weather only. The farm syncs with the family; when two devices changed it, the one changed last wins.

## 🧩 Puzzle Time

Made with a kindergartner who wanted puzzles that come together as you solve problems and end up as a picture or a shape. A tile on the home screen opens the album page with six kinds of puzzles, the puzzle of the day, picture collections to get with crystals and the gallery: 252 puzzles, 98 of them free. The rules and problems are in `js/shapes.js`, the emoji and Legendary pictures and the packs in `js/puzzle-art.js`, the screens in `js/shapes-ui.js`; every picture is drawn in code.

**Picture collections.** 220 pictures in 12 collections. A picture is cut into 4, 6, 9, 12, 16 or 20 jigsaw pieces (the same setting as Shape Puzzle). *Play* picks a picture the child owns and has not made yet; in a collection the child taps a picture and plays it as Snap! or Find the piece, and *Next puzzle* goes on through that collection.

| Collection | Pictures | Price |
|---|---|---|
| 🐉 Hatchery Pictures | 16 creatures from the Hatchery (Ember Dragon, Pegasus, Mermaid, Yeti, Star Whale…), each in a little painted scene | free |
| 🎈 Fun Pictures | 50 emoji pictures: pets, a birthday party, farm, fire truck, pizza night, rainy day, camping… | free |
| 🌊 Ocean · 🚀 Space · 🍭 Candy Land · 🌴 Jungle Safari | 20 emoji pictures each | 30 💎 |
| 🦕 Dinosaurs · 🦄 Unicorn Kingdom | 20 each (rainbow, pink and golden dinosaurs and unicorns: the hero emoji's colours are turned) | 50 💎 |
| 🎃 Halloween (Oct 1 – Nov 7) · 🎄 Winter Holidays (Dec 1 – Jan 15) | 12 each | free in their season, 30 💎 to keep for the whole year |
| 🐉 Dragon Legends | 5 Legendary pictures: the Royal, Cosmic, Storm, Crystal and Sun Dragons as elders in painted kingdoms | 100 💎 |
| 🌟 Mythic Wonders | 5 Legendary pictures: the Genie, Merlin, the Kraken, the World Turtle, the Moon Wolf | 150 💎 |

- **Emoji pictures** are one line each in `js/puzzle-art.js` (a name, a scene, a big emoji and a few small ones), on 33 scenes drawn in code (space, deep sea, candy hills, jungle, castle, kitchen, party, stage, Halloween night…). On an iPad they use Apple's colour emoji. A new pack is about 20 lines.
- **Legendary pictures** have at least 9 pieces and a gold frame. When the last piece is in, the picture comes alive: the dragon bobs, fireworks burst, lightning flashes, rain falls, crystals glow, the sun's rays turn, waves roll, an aurora shimmers.
- **Getting a collection.** A collection's page shows its pictures dimmed with a lock, the price and the child's crystals; *Get it* asks once more, then the pictures open (with confetti). Not enough crystals: it says how many more. Bought collections sync with the family.
- **🌞 Puzzle of the day.** One picture puzzle a day (the same all day, different for each child), from any collection, bought or not: a taste of the collections. +5 💎 and a day streak; after a picture from a collection not bought yet, the card says how many more are in it.
- **★ Stars.** A jigsaw (a picture or a shape) earns ★ with 4–6 pieces, ★★ with 9–12 and ★★★ with 16–20; the best stars show on the picture. The end card says how many pieces earn the next star, so the same picture is worth making again.
- **✨ Golden puzzles.** One picture puzzle in 8 comes up golden (a shine, sparkles, a gold frame): it pays double crystals for finishing and gets a gold frame in the gallery.
- **🖼️ My Gallery.** Everything finished hangs on the wall in wooden frames (gold for golden and Legendary ones), by collection, with its stars. A tap shows it big (Legendary pictures move) with *Play again*.

| Puzzle | How it goes | At the end |
|---|---|---|
| 🧲 **Snap!** | Every right answer flies a piece from the answer button into its place. | *You made the Rainbow Dragon!* with the creature's legend and real fact. |
| ✋ **Find the piece** | The problem is written in a hole in the picture (a ten-frame for *How many?*). Three pieces of the hole's exact shape lie in the tray, each with a number: the child drags the one with the answer into the hole (a tap works too). A wrong piece bounces back and fades, the hint shows the dots; after a second miss the right piece glows. The right piece turns over and shows its part of the picture. | the same |
| ☁️ **Who's hiding?** | The picture is under clouds; every right answer blows one away. After the first cloud *I know who it is!* offers three creatures. A wrong guess waits until the next cloud. | A right guess blows all the clouds away and earns +1 💎 for every cloud still there. |

**Shape puzzles.**

| Puzzle | How it goes | At the end |
|---|---|---|
| ⭐ **Shape Puzzle** | A dashed outline of one of 12 shapes: circle, square, triangle, hexagon, star, heart, rectangle, oval, pentagon, octagon, rhombus, crescent moon. Every right answer flies a jigsaw piece into its place. Cells with almost none of the shape are left out; their crumbs and sharp tips go with a neighbouring piece. | The shape smiles and says what it is: *An octagon has 8 sides and 8 corners, like a stop sign!* |
| 🏠 **Build It** | Dashed outlines of one of 10 pictures made of shapes: house, rocket, Christmas tree, fish, sailboat, car, castle, robot, flower, train. Every right answer gives one shape (*You got a circle!*); the child drags it into its outline. Shapes of the same shape and size (two wheels, two towers) fit either outline. A wrong place bounces it back; after two misses its outlines glow; a tap puts it in place. | *You built a train! It has 3 circles, 2 rectangles and 1 square.* |
| ✏️ **Dot to Dot** | Numbered dots, 5 to 10. Every right answer draws the line to the next dot; the last one closes it back to 1. The picture is a surprise (one not found yet comes first): star, heart, house, fish, diamond, crown, rocket, Christmas tree, sailboat, cat. | The shape fills in with a face and a fact about it. |

- **Problems.** Kindergarten: adding and taking away within 10 and *How many dots?* in a ten-frame (K.OA, K.CC.5). 2nd grade: facts to 20 that cross ten (2.OA.2). Three big answers to tap (three pieces in Find the piece), read aloud in kindergarten. A wrong answer shows the problem as dots in ten-frames and gives another try; a second miss makes the right answer glow.
- **With the rest of the app.** Each problem counts in the daily totals, the daily goal and My Progress under the matching topic (Adding, Taking Away, Counting; Facts to 20), and a miss goes to the Fix-it Lab like any other. +1 💎 for a first-try answer, +3 💎 for a finished puzzle and +5 💎 more the first time a puzzle goes into the album. Badges: Shape Maker (the first puzzle), Shape Master (every free puzzle), Collector (a collection bought), Legend Maker (a Legendary puzzle) and Puzzle Week (the puzzle of the day 7 days in a row). The album syncs with the family; a puzzle finished on any device stays in it.

## Test Prep

Practice for the tests used in California schools. The app is not affiliated with these tests; all questions are original, written in the same formats and for the same standards.

**Seeing the questions again.** Every test ends with a review list (✓/✗, the answer picked and the right one). For the **latest test of each kind** a tap on a question in that list opens it as it was shown: the text, the picture and every answer, with the right answer green, the child's wrong pick red, or *Left blank*, plus the explanation; *← Prev* / *Next →* step through the test and *📋 All* goes back to the list at the same place. These full questions are kept only on the device where the test was taken (an NNAT-3 test with its pictures is about 340 KB, too big to sync); older tests and other devices keep the short review list.

- **Placement Check (in the style of i-Ready Diagnostic)** — both grades. About 30 questions for 2nd grade and 20 for kindergarten, across the four i-Ready domains: Number & Operations, Algebra & Algebraic Thinking, Measurement & Data, Geometry. The check is adaptive: every next question is chosen near the child's current estimated level (one ladder from *Early K* to *3rd grade+*), and like i-Ready the first check starts one grade below. When a 2nd grader reaches *Early 3rd*, Algebra adds equal groups and multiplication facts up to 10 × 10; at *3rd grade+*, it also checks division and a missing factor. No hints or feedback during the check. Questions include i-Ready style formats: **select all that apply**, **put in order**, and **tap the number line**.
  - Results: an estimated grade level for each domain and overall, compared with where most kids are at that time of year; a review of every answer; a practice plan that starts Endless Training on the two weakest domains at the right difficulty.
  - History with a growth chart is kept per child and synced across devices. i-Ready runs three times a year at school (fall, winter, spring); a check a week before is a good rhythm.
  - The level is the app's own estimate, not an official i-Ready scale score.
- **Math Kangaroo** — 2nd grade. The contest is held every March; levels 1–2 take the same test: 24 puzzles, 75 minutes, answers A–E, 8 puzzles each worth 3, 4 and 5 points (96 in all), no penalty for a wrong answer.
  - **Mock contest** with the same structure, with or without the 75-minute clock: an answer sheet A–E, a number strip to jump to any question, flags, a warning about blanks before finishing, then the score by section and a review with explanations.
  - **Practice by type**: 12 kinds of puzzles in contest style (counting shapes, balance scales, who is taller, calendar, coins, paths on a grid, flip and turn, cube towers, what comes next, hidden digits, age puzzles, and a hand-written bank of classics), each adapting its difficulty and explaining every answer.
  - Original puzzles in the contest's style; official past papers are sold by Math Kangaroo USA.
- **Joey Puzzles** — kindergarten (Math Kangaroo starts in 1st grade): 12 picture puzzles with 5 answers, read aloud, no clock.
- **NNAT-3 practice (GATE)** — 2nd grade. Eureka Union decides GATE eligibility with one test, the Naglieri Nonverbal Ability Test, 3rd edition (from the district's GATE/HA Master Plan): an NAI of 132 or more (98th percentile) qualifies, testing starts in 2nd grade, every child gets two tries (the second the next year; a third through CSU Sacramento), invitations go out in early December, registration closes in mid-January, testing is in mid-February and results come in early April. The 2nd-grade test (Level C) is about 48 picture puzzles in 30 minutes, shapes and colors only. The app (`js/nnat.js`) generates original puzzles of its four kinds — **Pattern Completion** (the piece that fits a design), **Reasoning by Analogy** (how shapes change across and down, 2×2 and 3×3), **Serial Reasoning** (each row and column uses every shape, color, number or direction once) and **Spatial Visualization** (two line drawings put together; at higher levels lines in both cancel) — with 5 answer pictures each, like the real test. Puzzles have eight levels: 1–5 go from easy to hard like the real test, 💎 Genius (6) is a little above it, and 🚀 Master (7) and 👑 Champion (8) are **challenge levels** well above it: designs that do not repeat and only have a symmetry (a mirror at level 7; upside down or folded corner to corner, with a 3×3 piece, at level 8), figures that change across and down at the same time (two changes at once across at level 8), grids with 2 or 3 covered boxes where the row and the column have to be used together, and line drawings with many lines where at level 8 the rule itself has to be found (lines in both pictures cancel, or only lines in both stay).
  - **Practice by type**: adapts like the other test-prep practice, up through 💎 Genius (level 6, harder than the real test, for the 98th-percentile goal) to the challenge levels 🚀 Master and 👑 Champion; every answer is explained.
  - **Practice test**: 48 puzzles, the four kinds mixed and getting harder from the first to the last, with a real 30-minute clock that ends the test. Results by kind, by level (how far up the right answers go), the pace in seconds per puzzle, and a review. No NAI or percentile is estimated.
  - **Challenge tests** (the box *Too easy? Try a challenge test* on the card), for a child who gets the practice test nearly all right: the same 48 puzzles, mix of kinds and 30-minute clock, but only the upper levels. **🔥 Challenge test**: levels 4–7 (Expert to Master), 12 puzzles of each. **🏆 Super challenge**: levels 6–8 (Genius to Champion), 16 of each. Both are harder than the real test, so a lower score is normal; results and the review work the same way and name the test.
  - **For grown-ups** shows the district's GATE facts and every practice test (which test, right answers per kind, top level, time).
- **CogAT practice** — 2nd grade. Many districts use the CogAT for gifted programs, and it is one of the tests for the extra testing chance through CSU Sacramento (Eureka Union itself uses the NNAT-3, see above). The 2nd-grade test is all pictures with spoken directions, in three parts, and the app practices all nine question types:
  - Verbal: picture analogies, sentence completion (spoken question, picture answers), picture classification;
  - Quantitative: number analogies with groups of pictures, number puzzles with picture equations, number series on an abacus;
  - Nonverbal: figure matrices, figure classification, paper folding.
  - Practice by type (gets harder as she gets them right, every answer explained) or a 45-question practice test: 15 per part, 4 answers each, with a clock that shows time used but never stops the test. Results show how many were right in each part and each question type.
  - Original questions in the CogAT style; not affiliated with the publisher. Real CogAT percentiles cannot be estimated from practice, so the app doesn't show any.
- **Brain Games** — kindergarten: 18 easy CogAT-style picture questions (2 of each type), read aloud, no clock.
- **Logic Lab** — both grades. Word logic that school topics don't cover, and that Math Kangaroo and CogAT reward. Six types, each at 5 levels (levels 4–5 are the Advanced section): **Who is first?** (order from clues, standing in a line), **Who has what?** (cross out the impossible), **Yes, No or Can't tell** (all / some / none, if…then, only, made-up words), **Think it through** (everyday situations: what happens next, why, what must be true, best plan), **Count the ways** (outfits, handshakes, orders, "how many to be sure"), **Truth or fib?** (truth-tellers and fibbers). Clue puzzles are built from a hidden answer and checked by trying every possibility, so each has exactly one solution; every answer is explained. Practice by type, or a 12-puzzle Advanced challenge (levels 4 and 5). Kindergarten gets 4 of the types at levels 1–2, read aloud, and an 8-puzzle set.
- **ⓘ What is this test?** Every test card has an ⓘ button: what the test is, where and when it is used (school, contest, GATE screening), what it checks, and how to practice with the app. Every Practice-by-type tile has a one-line description.
- **Take a break any time.** An unfinished Placement Check or practice test is saved after every answer and when the page is closed. The test card then offers **Continue** (same questions, same answers; a running clock waits) or **Start over**. Unfinished tests are kept on the device where they were started.
- **Retakes bring new questions.** Every test and practice set is built fresh from generators and hand-written sets (20+ different questions per level for every type). The app remembers the last 80 questions each child saw per type (synced across devices) and only repeats one when nothing new is left, starting with the one seen longest ago.

## Kindergarten track

Made for kids who are just starting to read: problems are mostly pictures, answer buttons can be emoji or shapes, and every question can be **read aloud** (🔊 button, or automatically for kindergarten profiles, using the browser's built-in speech).

| World | Topics | Standards |
|---|---|---|
| 🌻 Sunny Meadow | Counting objects to 20, numbers in order, count by tens | K.CC.1–5 |
| 🪷 Lily Pond | More, fewer, the same; comparing numbers | K.CC.6–7 |
| 🍎 Apple Orchard | Adding within 10 with pictures, story problems | K.OA.1–2, K.OA.5 |
| 🍂 Maple Woods | Taking away within 10 | K.OA.1–2, K.OA.5 |
| 🐚 Shell Beach | Ten-frames, making 10, teen numbers as 10 + ones | K.OA.4, K.NBT.1 |
| 💎 Crystal Caves | Flat and solid shapes, longer/taller/heavier, sorting, patterns | K.G, K.MD |
| 🌠 Star Bridge | Challenge zone: 1st-grade math (to 20, tens and ones, measuring with units) | 1.OA, 1.NBT, 1.MD |

Difficulty for kindergarten: 🌱 Sprout and 🧭 Explorer = core K, 🏕️ Ranger = strong K, 🏔️ Expert = end of K / start of 1st, 🐉 Legend = 1st grade. Endless Training works the same way as for 2nd grade, including **Auto** difficulty, which keeps raising the level while she gets answers right.

## 2nd-grade worlds and topics

| World | Topics | Standards |
|---|---|---|
| 🏖️ Tide Pools | Facts to 20, missing numbers, the equal sign | 2.OA.1–2 |
| 🌿 Rainforest | Place value, expanded form, number names, $1/$10/$100 bills, more than 9 tens, compare in any form, 1/10/100 more or less, skip counting, rounding (challenge) | 2.NBT.1–4, 2.NBT.8 |
| 🌾 Savanna | Add and subtract within 100 (and to 200 at the top levels), with and without regrouping; number bonds, arrows, easier problems, the place value chart | 2.NBT.5–7, 2.NBT.9 |
| 🌙 Night Forest | Time to 5 minutes, quarter past/to, a.m./p.m., hours from a.m. to p.m., elapsed time (challenge); coins, $1/$5/$10/$20 bills, different coins for the same amount, change from $1 | 2.MD.7–8 |
| 🏜️ Fossil Desert | Odd and even, arrays (rows and columns, equal groups on a tape), shapes, angles, quadrilaterals, halves/thirds/fourths and the whole, cubes | 2.OA.3–4, 2.G.1–3 |
| ❄️ Arctic | Rulers (in/cm), units, estimating with benchmarks, rulers as number lines, conversions; tally tables, picture and bar graphs, line plots; perimeter and area (challenge) | 2.MD.1–6, 2.MD.9–10 |
| 🌊 Deep Ocean | Add and subtract within 1000 (arrows, make a hundred, easier problems); one- and two-step word problems with tape diagrams | 2.NBT.7, 2.OA.1 |
| ☁️ Sky Kingdom | Challenge zone: multiplication, division, number puzzles, pyramids, magic squares | 3.OA, logic |

Difficulty: 🌱 Sprout (warm-up) · 🧭 Explorer and 🏕️ Ranger (core 2nd grade) · 🏔️ Expert (end of 2nd / start of 3rd) · 🐉 Legend (ahead of grade level).

## Other games on this site (games/)

Two separate games for the children live next to Math Expedition and are published with it:

- **My Zoo**: https://appleinfire.github.io/Math/games/zoo/
- **My Hamster** (Hammy): https://appleinfire.github.io/Math/games/hamster/

They started as Claude artifacts and moved here so they open on any device without a Claude account. Each is one
`index.html` (all pictures drawn in code; the hamster uses three.js 0.149 from `games/vendor/`). `games/family.js` gives them the
same family save as Math Expedition: one family code + PIN works in every app, and on a device where Math Expedition
(or another of our apps) is already connected to the family, the games join it by themselves. Without a family they
save on the device only. Each game's data is at `families/<sha256(root|my-zoo or my-hamster)>/profiles/...`.
`seed.js` holds the progress copied from the Claude versions: a device with no save starts from it, and on the first
family sync the family's copy always wins over the seed, so a new device never overwrites real progress.
The games are not part of the unit tests or `dist/`; the deploy only copies the `games/` folder.

## Project layout

```
index.html            app shell
css/style.css         all styles
js/util.js            helpers
js/visuals.js         SVG pictures: clocks, coins and bills, base-ten blocks, rulers, graphs, shapes, arrows, place value chart, tape diagrams, number bonds, line plots, tally tables
js/generators.js      2nd-grade problem generators, 14 topics × 5 difficulties, and 34 class strategy kinds (MQ.KINDS)
js/generators-k.js    kindergarten problem generators, 10 topics × 5 difficulties
js/lessons.js         Learn courses (Add & Subtract, Multiply & Divide): content, question generators, hints, Build it rules, progression (no DOM)
js/school.js          School lessons: school programs as data (Eureka Math grade 2 modules, lessons, big ideas), lessons with steps and stars, this week's lessons, what the child can open
js/school-ui.js       School lessons screens: modules, a lesson's steps, How it works with solved examples, 💡 help during practice
js/content.js         2nd-grade worlds and creatures, grade tracks, badges, buddy phrases
js/content-k.js       kindergarten worlds and baby animals
js/creature-art.js    Hatchery pictures: magical creatures, dragons at each growth stage, eggs (SVG drawn in code)
js/stats.js           creature stats: Speed, Strength, Smarts, Magic, Power and a special power for every creature
js/duel.js            Card Duels: rules, leagues, questions, and their screens
js/store.js           one saved profile per child (localStorage), stats, merging copies from two devices
js/cloud.js           family sync through Firebase (code + PIN, live updates, offline queue)
js/cloud-config.js    Firebase project settings (public identifiers)
js/vendor/            Firebase JS SDK 10.14.1 (compat builds), served with the app
js/testprep.js        Placement Check (grade ladder, adaptive questions, level estimate, practice plan) and mock contests
js/puzzles.js         Math Kangaroo style puzzle generators, hand-written puzzle bank, Joey puzzles
js/cogat.js           CogAT style question generators (Verbal, Quantitative, Nonverbal)
js/nnat.js            NNAT-3 style picture puzzles (GATE): pattern, reasoning by analogy, serial reasoning, spatial visualization
js/logic.js           Logic Lab generators (order, who has what, yes/no/can't tell, situations, counting, truth-tellers)
js/farm.js            Sunny Farm rules: prices, crops, animals, shop, levels, money problems for customers
js/farm-ui.js         Sunny Farm screens: farm, shop, stand, odd jobs, paying with coins
js/farm-scene.js      Sunny Farm pictures and animations: farm scene, market stall, flying coins, night
js/farm-art.js        Sunny Farm pictures drawn in code: the Big Dreams stage by stage, the merchant's wagon, treasures, week charms and mythic animals, the bank's safe
js/shapes.js          Puzzle Time rules: pictures and shapes drawn in code, the jigsaw cut, problems, the album
js/puzzle-art.js      Puzzle Time emoji pictures and their scenes, the Legendary pictures, the collections and their prices
js/shapes-ui.js       Puzzle Time screens: the album page, collections, the gallery, the six puzzles, dragging pieces and shapes into place
js/lessons-ui.js      Learn screens and hands-on models (groups, arrays, ten-frames, place value disks)
js/fx.js              sounds (Web Audio), read-aloud (Web Speech), confetti
js/app.js             screens and game logic
tools/build.py        bundles everything into dist/math-expedition.html (local-only copy)
.github/workflows/    automatic deploy to GitHub Pages
firestore.rules       Firestore security rules (paste into the Firebase console)
tests/                generator test (node) and browser smoke test (Playwright)
templates/app-shell/   the same shell (profiles, family sync, grown-ups page, preview, deploy) without the math, for new apps
```

No build step or dependencies are needed to run it. After changing code, run:

```
node tests/generators.test.js      # 312,000 generated problems checked, plus 111,000 class strategy questions with every answer recomputed (clocks and number lines read from the picture)
node tests/store.test.js           # merging progress from two devices, mistakes to practice, family keys
node tests/hatchery.test.js        # eggs, creature pictures (valid SVG), dragon growth and treasure, the buddy, the farm merchant's pictures
node tests/duel.test.js            # creature stats by rarity, Card Duel rules and questions, league balance in simulated duels
node tests/testprep.test.js        # Placement Check accuracy on simulated children, mock tests with review questions
node tests/farm.test.js            # Sunny Farm economy, days, shop, the barnyard, farm supplies and the rented field, Big Dreams, the merchant and his week charms, the locked deposit, the order board (every order played to check it can be made in time), the market shift and Mila (her nights, her morning question, and what a shift and Mila bring next to selling it all), and thousands of customer problems for both grades
node tests/shapes.test.js          # Puzzle Time: the jigsaw cut covers every shape, every picture draws, packs and seasons, stars, the puzzle of the day, 40,000 problems, merging
node tests/nnat.test.js            # NNAT-3 style puzzles: 4 kinds × 8 levels (7–8 are the challenge levels), the 48-question practice test, the two challenge tests and scoring
node tests/lessons.test.js         # Learn: both courses, answers by independent math, a hint for every mistake, Build it paths, unlocking and progression
node tests/school.test.js          # School lessons: every module and lesson group, the skills they name and big ideas, steps, stars and what comes next, what gets practiced, this week, limits, settings and sync
node tests/smoke.mjs               # two children, both grades, played in Chromium (needs Playwright)
node tests/farm-smoke.mjs          # Sunny Farm played by a 2nd grader and a kindergartner in Chromium
node tests/shapes-smoke.mjs        # Puzzle Time: all six puzzles, the puzzle of the day, buying collections, a Legendary and a golden puzzle, stars, the gallery, for both grades
node tests/nnat-smoke.mjs          # GATE plan card, NNAT warm-ups, practice by type, the timed practice test and the two challenge tests in Chromium
node tests/lessons-smoke.mjs       # Learn on iPad and phone: both courses, completion, remediation, Practice, reload, grown-up preview, every Build it model
node tests/school-smoke.mjs        # School lessons on iPad and phone: open modules, a lesson (How it works, a step, help, the check), this week, limits, the Daily Quest mix, topics and kindergarten lessons, every new picture
node tests/cloud-e2e.mjs           # two devices syncing through the real Firebase project
python3 tools/build.py             # refresh the single-file version in dist/
```
