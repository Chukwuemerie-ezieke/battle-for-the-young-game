/* Battle for the Young: story data, chapters 1 to 10.
   Message by Gbile Akanni (Peace House). Scene text is original paraphrase of
   the book's teaching and stories. Scripture is from the King James Version.

   Scene fields
     id, chap (index into CHAPTERS), bg, age, fit   : string or {teen, adult}
     type      : 'story' | 'chat'
     timed     : true -> countdown (length set by Strength)
     lines     : [{w: castId | null, show, label, tone, t, if, not, path, flash, bonus}]
                 w      speaker with portrait; show: portrait without speaking
                 label  speaker name with no portrait (Jesus, the enemy)
     chat      : {title, msgs:[{w, t}]}            (type 'chat')
     thoughts  : [for, against]  shown unlabeled and shuffled
     verse     : {text, ref, tiles}               tiles power the memory game
     choices   : [{k:'g'|'m'|'b', t, fx:{f,s,v}, out, set, mend, pray, input, ahead}]
                 mend: number of cracked blocks mended, or 'all'
                 pray: 'new' | 'keep' -> shows a prayer the player can pray
     timeout   : choice used when the clock runs out
     cond(S)   : scene only plays when this returns true
     restore   : true -> the choice does not add a block
     tense     : true -> uneasy music
   Text tokens: {name} {cb} (church boy/girl) {guy} (guy/babe) */
const CHAPTERS = [
  'While You Are Young', 'The Prime Time', 'The Raging Battle', 'Peculiar Challenges',
  'Lamenting the Wasted Youth', 'The Battle Begins', "The Enemy's Targets",
  'The Choice Is Yours', 'Young Men of Wrong Choices', 'Response Determines the Future'
];

const cracked = S => S.blocks.some(b => b === 'cracked' || b === 'hair');
const fell = S => !!(S.flags.gaveIn || S.flags.doorOpen || S.flags.fraudTried || S.flags.fraudNear || S.flags.shortcut || S.flags.tookCup || S.flags.drifted);

const SCENES = [
  /* ---------------- Chapter 1 · While You Are Young ---------------- */
  {
    id: 'c1-story', chap: 0, bg: 'youth', age: { teen: 13, adult: 18 }, fit: 'casual',
    lines: [
      { w: null, t: "Saturday evening, youth meeting. Aunty Bisi is holding a thin book: Battle for the Young." },
      { w: 'bisi', t: "The author tells a story. 1985. A professor's daughter is getting married. The hall is full of professors, doctors and big men.", flash: 'hall85' },
      { w: 'bisi', t: "A young preacher stands to speak about how God designed the home.", flash: 'hall85' },
      { w: 'kachi', t: "Marriage talk. This one is not for us. Check the group chat." },
      { w: null, t: "Your phone buzzes in your pocket." }
    ],
    thoughts: ["Listen well. What you hear young can save you old.", "This is for married people. This part is not for you."],
    choices: [
      { k: 'g', t: "Put the phone face down. Listen like your future depends on it.", fx: { f: 8, s: 4, v: 10 }, set: ['listened'],
        out: "You hear principles you will need long before marriage. A seed is planted early, where it can grow." },
      { k: 'm', t: "Listen with one ear and reply the chat quickly. You can do both.", fx: { f: -2, s: 0, v: -4 },
        out: "You catch the story and miss the point. Divided attention hears the words and loses the seed." },
      { k: 'b', t: "Half-listen. You are young, there is still time.", fx: { f: -4, s: 0, v: -8 },
        out: "The words pass over you. Nothing is wrong today. That is exactly how foundations are missed." }
    ]
  },
  {
    id: 'c1-oldman', chap: 0, bg: 'hall85', age: { teen: 13, adult: 18 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "After the service, an elderly man adjusted his spectacles, tears in his eyes." },
      { w: null, show: 'oldman', t: "He wished he had heard that message forty-two years earlier. He said he had spoilt his life and his marriage." },
      { w: null, t: "Beside him, a professor's wife said it was too late for her, but she would buy the tapes for her daughter." },
      { w: 'bisi', t: "{name}, you are hearing it now. While you are young." }
    ],
    thoughts: ["Hearing it now is mercy. Do something with it.", "Old people's regret. Your own story will be different, somehow."],
    choices: [
      { k: 'g', t: "Ask yourself: what am I building now that I will thank God for at 70?", fx: { f: 8, s: 2, v: 12 }, set: ['askedFuture'],
        out: "Vision wakes up. Young people who see ahead choose differently today." },
      { k: 'm', t: "Post the line on your status. Deep things deserve sharing.", fx: { f: 0, s: 0, v: -3 },
        out: "It gets twelve likes. Sharing a truth is not the same as deciding by it." },
      { k: 'b', t: "Feel sorry for them and move on. Regret is for other people.", fx: { f: -6, s: -2, v: -10 },
        out: "Pity without decision changes nothing. The battle is quiet, and it is for you." }
    ]
  },

  /* ---------------- Chapter 2 · The Prime Time ---------------- */
  {
    id: 'c2-prime', chap: 1, bg: 'future', age: { teen: 14, adult: 19 }, fit: 'casual',
    lines: [
      { w: null, t: "Youth is prime time. It comes once. You cannot be sweet sixteen twice." },
      { w: 'bisi', t: "This is the season of choices that leave indelible marks, and of laying the foundation for career, marriage and destiny." },
      { w: 'bisi', t: "The author describes an old man whose success traced back to wise choices in his teens and twenties, and an old woman whose broken marriage traced back to the foundation she laid when young." },
      { w: null, t: "Most of those choices were made without anyone noticing that they were choices." }
    ],
    verse: { text: "Remember now thy Creator in the days of thy youth.", ref: "Ecclesiastes 12:1", tiles: ["Remember now", "thy Creator", "in the days", "of thy youth"] },
    thoughts: ["Give Him your strength, not your leftovers.", "Enjoy first. God is for when life is settled."],
    choices: [
      { k: 'g', t: "Remember my Creator now, in my strength, not later in my weakness.", fx: { f: 12, s: 8, v: 8 }, set: ['remembered'],
        out: "Strength given to God young becomes a life that overcomes in every sphere." },
      { k: 'm', t: "Give God my Sundays now, and the rest when I am older.", fx: { f: -3, s: -1, v: -3 },
        out: "A slice is not a foundation. What you hold back young is usually what the battle is about." },
      { k: 'b', t: "Enjoy first. I will remember God when I am settled.", fx: { f: -10, s: -4, v: -6 },
        out: "Settled rarely comes. The foundation is being laid either way, with or without God." }
    ]
  },
  {
    id: 'c2-friday', chap: 1, type: 'chat', timed: true, tense: true, bg: 'bedroom', age: { teen: 14, adult: 19 }, fit: 'casual',
    chat: {
      title: { teen: "JSS3 Gist 🔥", adult: "The Squad" },
      msgs: {
        teen: [
          { w: 'kachi', t: "Guys 😂😂 see this link" },
          { w: 'kachi', t: "Open am before admin deletes" },
          { w: 'x', n: 'Tolu', t: "💀 I'm finished" },
          { w: 'kachi', t: "{name} where are you? Don't dull" }
        ],
        adult: [
          { w: 'kachi', t: "We're outside. Usual place." },
          { w: 'x', n: 'Tolu', t: "Table is set 🍾" },
          { w: 'kachi', t: "{name}, this year is different abi? 😂 Come down jare" },
          { w: 'kachi', t: "Just one night. Nobody will know." }
        ]
      }
    },
    lines: [
      { w: null, t: { teen: "Friday night. The kind of link you would hide if Mummy entered. Everyone is laughing. Your thumb is hovering.", adult: "Friday night. The usual place, the usual compromise. You told God this year would be different. The phone keeps buzzing." } }
    ],
    thoughts: ["Decide before the moment. That is how the young overcome.", "Just once. You can repent on Sunday."],
    choices: [
      { k: 'g', t: { teen: "Delete it, mute the chat, and message Dara: hold me accountable.", adult: "Decline, switch off the phone, and message Dara: hold me accountable." }, fx: { f: 12, s: 10, v: 4 }, set: ['accountable'],
        out: "A small no today protects a great future. And now somebody knows to check on you.",
        ahead: "At 50 you still remember Dara's name. One message that night changed who walked with you." },
      { k: 'm', t: { teen: "Don't open it now. Save it for later, just in case.", adult: "Go, but promise yourself you will only sit and watch." }, fx: { f: -6, s: -4, v: -2 }, set: ['doorOpen'],
        out: "You did not fall tonight. You only kept the door open. Saved temptations have a way of asking again.",
        ahead: "At 50 you can trace a long struggle back to a door you never closed." },
      { k: 'b', t: "Just this once. Nobody will know.", fx: { f: -14, s: -8, v: -4 }, set: ['doorOpen', 'gaveIn'],
        out: "Nobody saw. But something in you shifted. The enemy keeps every ground he gains young.",
        ahead: "At 50 you are still fighting pictures you let in at this age." }
    ],
    timeout: { k: 'b', t: "You froze, and the moment decided for you.", fx: { f: -8, s: -6, v: -4 }, set: ['doorOpen'],
      out: "Indecision is also a choice. Not choosing God is itself a welcome to the enemy." }
  },
  {
    id: 'c2-shortcut', chap: 1, bg: 'school', age: { teen: 14, adult: 20 }, fit: { teen: 'uniform', adult: 'casual' },
    lines: [
      { w: null, t: { teen: "Junior WAEC is coming. Your parents have sacrificed too much.", adult: "Final exams are close. A 'sorting' list is going round campus: pay, and your grade is secured." } },
      { w: 'mum', t: "We are praying for you. Just do your honest best.", path: 'teen' },
      { w: 'kachi', t: { teen: "Reading is suffering. There is expo, there is runs. Everybody is sorting.", adult: "Pay the sorting. Everybody does it. Nobody checks." } }
    ],
    thoughts: ["A foundation laid in truth can carry a great destiny.", "Everybody does it. Honesty will only make you poor and slow."],
    choices: [
      { k: 'g', t: "Take the honest road, even if it is slower. Prepare and trust God.", fx: { f: 12, s: 6, v: 8 }, set: ['honest'],
        out: "Slow is not the same as lost. You are laying blocks that will still stand at 50." },
      { k: 'm', t: { teen: "Read hard, but collect the expo as backup. You may not even use it.", adult: "Study hard, but pay the sorting as insurance. You may not even need it." }, fx: { f: -5, s: -2, v: -4 }, set: ['shortcut'],
        out: "A backup plan for cheating is still a plan. The crack is small, and it is real." },
      { k: 'b', t: "Take the shortcut. The end justifies it, and time is going.", fx: { f: -12, s: -4, v: -8 }, set: ['shortcut'],
        out: "You gain speed and crack the foundation. Patchwork is expensive later." }
    ]
  },

  /* ---------------- Chapter 3 · The Raging Battle ---------------- */
  {
    id: 'c3-battle', chap: 2, bg: 'battle', age: { teen: 15, adult: 21 }, fit: { teen: 'casual', adult: 'nysc' },
    lines: [
      { w: null, t: "There is a raging battle, between God and the devil, and it is all about you." },
      { w: null, t: "Both believe in the young person. God yearns for you. The enemy mobilises for you. The real battles of this world are about capturing the young." },
      { w: null, t: "Notice what the psalm says: happy is the man whose quiver is full. Young lives in the right hand become arrows that hit their target." }
    ],
    verse: { text: "As arrows are in the hand of a mighty man; so are children of the youth.", ref: "Psalm 127:4", tiles: ["As arrows are", "in the hand", "of a mighty man;", "so are children", "of the youth."] },
    thoughts: ["An arrow is no use until it is in a hand.", "Why choose a side? Stay in the middle and stay safe."],
    choices: [
      { k: 'g', t: "I am an arrow in God's hand. Aim my life, Lord.", fx: { f: 10, s: 10, v: 10 }, set: ['arrow'],
        out: "You stop drifting. An arrow has direction, and direction is destiny." },
      { k: 'm', t: "I am on God's side, but quietly. No need to be extreme about it.", fx: { f: -4, s: -3, v: -4 },
        out: "Quiet loyalty sounds wise. In a raging battle, an arrow that refuses to be aimed is only a stick." },
      { k: 'b', t: "I will stay neutral. Church on Sunday, my own way on weekdays.", fx: { f: -10, s: -6, v: -10 },
        out: "There is no fence in this battle. Neutral ground is still contested ground." }
    ]
  },
  {
    id: 'c3-money', chap: 2, timed: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 15, adult: 22 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: 'jide', t: { teen: "See my new phone. One week's work online. I can show you the update.", adult: "Money is tight for you, I can see it. Pad the figures small and we share the difference." } },
      { w: null, t: { teen: "It is fraud, dressed as smartness. Jide is a senior you admire.", adult: "It is stealing, dressed as office sense. Jide has been at your place of primary assignment longer than you." } },
      { w: 'jide', t: { teen: "{cb}, you want to suffer?", adult: "You want to die poor with your righteousness?" } }
    ],
    thoughts: ["God knows what you need. Do not sell your foundation for it.", "Take it. God understands. You will even give offering from it."],
    choices: [
      { k: 'g', t: "Say a clear no, and walk away from the mockery.", fx: { f: 14, s: 12, v: 6 }, set: ['fraudRefused'],
        out: "Mockery stings for a day. A clean foundation carries you for life.",
        ahead: "At 50 your name is still good, and doors open that money never could." },
      { k: 'm', t: { teen: "Don't join, but let him buy you data and lunch from it.", adult: "Don't touch the figures. Just sign without looking." }, fx: { f: -8, s: -5, v: -4 }, set: ['fraudNear'],
        out: "You kept your hands clean and your mouth fed. Enjoying the fruit ties you to the tree.",
        ahead: "At 50 you remember the day you learned to benefit and look away." },
      { k: 'b', t: "Try it small first. If it works, you will stop later.", fx: { f: -16, s: -10, v: -6 }, set: ['fraudTried'],
        out: "Small trials give the enemy big ground. Stopping later is harder than refusing now.",
        ahead: "At 50 you are still looking over your shoulder." }
    ],
    timeout: { k: 'b', t: "You said nothing, and silence was taken as yes.", fx: { f: -10, s: -8, v: -6 }, set: ['fraudNear'],
      out: "The battle does not wait for you to feel ready. Decide in advance." }
  },
  {
    id: 'c3-choose', chap: 2, bg: 'church', age: { teen: 15, adult: 22 }, fit: 'native',
    lines: [
      { w: 'bisi', t: "Your future will not be different from the choices you are making now." },
      { w: 'bisi', t: "So before the big decisions, seek a fresh encounter with God, and wait for clear direction." },
      { w: null, t: "Say a definite yes to Him, and pitch your tent where your destiny can be helped." }
    ],
    thoughts: ["Pitch your tent with God now, and your destiny will be helped.", "Postpone the decision. Youth is for experimenting."],
    choices: [
      { k: 'g', t: "Today, I choose God with my youth, not just my old age.", fx: { f: 14, s: 10, v: 12 }, set: ['chosen'],
        out: "This is the choice the whole book is fighting for. The next chapters will test whether it holds." },
      { k: 'm', t: { teen: "I will choose God after exams. One thing at a time.", adult: "I will choose God once I have settled. One thing at a time." }, fx: { f: -6, s: -4, v: -6 },
        out: "A postponed yes is a polite no. The prime time keeps moving while you schedule it." },
      { k: 'b', t: "Not yet. Let me experiment first, then come back.", fx: { f: -12, s: -8, v: -12 },
        out: "Experiments with life rarely return people undamaged. But the door is not closed. Keep playing." }
    ]
  },
  {
    id: 'r1-restore', chap: 2, restore: true, bg: 'youth', age: { teen: 15, adult: 22 }, fit: 'casual', cond: cracked,
    lines: [
      { w: 'bisi', t: "{name}, stay behind a minute. You have gone quiet these days." },
      { w: null, t: "She is not accusing you. She is waiting. Some of your blocks are cracked, and you know which ones." },
      { w: 'bisi', t: "Whatever it is, bring it to God. And do not carry it alone." }
    ],
    thoughts: ["What is brought into the light can be dealt with.", "She will never look at you the same way. Keep it to yourself."],
    choices: [
      { k: 'g', t: "Tell God the truth, tell her too, and put right what you can.", fx: { f: 10, s: -3, v: 4 }, mend: 1, set: ['confessed'],
        out: "It costs you something to say it. A cracked block is mended. The seam still shows, and it holds." },
      { k: 'm', t: "Say you are fine, and promise yourself privately to do better.", fx: { f: 1, s: 0, v: -2 },
        out: "A private promise with no witness. The crack stays where it is." },
      { k: 'b', t: "Avoid her from now on. She notices too much.", fx: { f: -5, s: -3, v: -4 }, set: ['avoidBisi'],
        out: "You have moved away from the one person who saw. That is how cracks spread." }
    ]
  },

  /* ---------------- Chapter 4 · Peculiar Challenges ---------------- */
  {
    id: 'c4-stages', chap: 3, bg: 'youth', age: { teen: 16, adult: 23 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "First John chapter 2 speaks to three groups: little children, young men, and fathers. Each season has its own peculiar challenges.", not: 'avoidBisi' },
      { w: null, t: "First John chapter 2 speaks to three groups: little children, young men, and fathers. Each season has its own peculiar challenges.", if: 'avoidBisi' },
      { w: null, show: 'mum', t: "A little child believes whatever Daddy says. 'Daddy said so' settles every argument." },
      { w: null, t: "Fathers have mostly moved past the things of youth. The young are in between: old enough to choose, and strong enough to fight." },
      { w: 'bisi', t: "{name}, which season are you in right now? And do you know what it demands?", not: 'avoidBisi' }
    ],
    thoughts: ["This is my season to choose and to overcome.", "Let me drift like a child a little longer. Someone else can decide."],
    choices: [
      { k: 'g', t: "I am in the young season. I will choose, and I will overcome.", fx: { f: 8, s: 8, v: 8 }, set: ['knowSeason'],
        out: "Knowing your season is half the battle. You stop being surprised that it is hard, and start fighting it properly." },
      { k: 'm', t: "I will keep leaning on my parents' faith. 'Daddy said so' has worked so far.", fx: { f: -3, s: -4, v: -2 },
        out: "Borrowed conviction was right for a little child. In the young season, it is not enough to stand on." },
      { k: 'b', t: "Nobody has to choose anything. Life will sort itself out.", fx: { f: -8, s: -6, v: -6 },
        out: "Not choosing is still a choice, and this season does not wait for you to feel ready." }
    ]
  },
  {
    id: 'c4-strong', chap: 3, bg: 'church', age: { teen: 16, adult: 23 }, fit: 'native',
    lines: [
      { w: null, t: "To the young, God says something peculiar: you are strong, the word of God abides in you, and you have overcome the wicked one." },
      { w: null, t: "Strength is your gift. It is also exactly why the battle targets you." }
    ],
    verse: { text: "I write unto you, young men, because ye are strong, and the word of God abideth in you, and ye have overcome the wicked one.", ref: "1 John 2:14", tiles: ["because ye are strong,", "and the word of God", "abideth in you,", "and ye have overcome", "the wicked one."] },
    thoughts: ["Strength needs the word to give it direction.", "You are strong enough already. Bible study is for pastors."],
    choices: [
      { k: 'g', t: "Feed on the word daily, so strength has direction.", fx: { f: 10, s: 12, v: 6 }, set: ['word'],
        out: "Strength without the word is a loaded gun in a child's hand. Strength with the word overcomes." },
      { k: 'm', t: "Read when I feel like it. Devotion should not be forced.", fx: { f: -3, s: -4, v: -2 },
        out: "Feelings keep a poor timetable. The word abides in those who keep coming back to it." },
      { k: 'b', t: "I am strong enough on my own. Bible study is for pastors.", fx: { f: -8, s: -6, v: -4 },
        out: "Raw strength is the peculiar danger of youth. It feels like protection. It is actually exposure." }
    ]
  },
  {
    id: 'c4-fathers', chap: 3, bg: 'family', age: { teen: 16, adult: 23 }, fit: 'native',
    lines: [
      { w: null, t: "A family gathering. Uncle Femi waves the drinks cooler away." },
      { w: 'uncle', t: "Not for me again o. My liver has retired me. I have done my own." },
      { w: null, t: "In his youth he drank heavily. He did not outgrow it. It cost him, and he stopped because he had to." },
      { w: null, t: "The book notices this: many fathers have 'moved past' the high heels and the heavy drinking. Often the enemy has already collected what he came for." },
      { w: 'kachi', t: "See? Enjoy now, settle later, like Uncle." }
    ],
    thoughts: ["Overcome it while you are strong, not after it has cost you.", "Do your own first. Everybody calms down eventually."],
    choices: [
      { k: 'g', t: "Overcome it now, while I am strong, instead of 'outgrowing' it after the damage.", fx: { f: 12, s: 8, v: 8 }, set: ['overcomeNow'],
        out: "Overcoming young costs you a little popularity. Outgrowing it old can cost you your health, your home and your years." },
      { k: 'm', t: "Enjoy it moderately, and slow down when I am older, like Uncle.", fx: { f: -6, s: -4, v: -4 },
        out: "Uncle also planned to slow down. The slowing down came from his liver, not from his plan." },
      { k: 'b', t: "Uncle is still alive. Do your own, then settle down.", fx: { f: -12, s: -6, v: -8 },
        out: "Still alive is a low bar for a destiny. The enemy is happy to leave you alive, once he has collected what he wanted." }
    ]
  },

  /* ---------------- Chapter 5 · Lamenting the Wasted Youth ---------------- */
  {
    id: 'c5-grumble', chap: 4, bg: 'youth', age: { teen: 16, adult: 24 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "Back to 1985. Not everyone in that wedding hall was moved.", flash: 'hall85' },
      { w: null, t: "Some older guests grumbled that a young man had been invited to preach to them.", flash: 'hall85' },
      { w: null, show: 'oldman', t: "But the elderly man wept, because the message reminded him of what he could no longer change.", flash: 'hall85' },
      { w: 'bisi', t: "Preaching to the old reminds them of their past. Preaching to the young can still change their direction." }
    ],
    thoughts: ["My direction can still change. Let this word change it.", "Who is this person to tell me anything?"],
    choices: [
      { k: 'g', t: "Receive it now, while my direction can still change.", fx: { f: 10, s: 4, v: 10 }, set: ['received'],
        out: "The same message that made the old man weep can make you rejoice, because you heard it in time." },
      { k: 'm', t: "Wait until someone older and more qualified says it.", fx: { f: -4, s: -2, v: -4 },
        out: "By the time the 'right person' says it, you may be the one weeping at the back of the hall." },
      { k: 'b', t: "Grumble like those guests. I know my own life.", fx: { f: -8, s: -4, v: -8 },
        out: "The grumblers kept their pride and lost the message. Their lives did not change direction that day." }
    ]
  },
  {
    id: 'c5-vision', chap: 4, bg: 'future', age: { teen: 16, adult: 24 }, fit: 'casual',
    lines: [
      { w: null, t: "Old men dream dreams, because their future is mostly behind them. Young people see visions, because their future is ahead." },
      { w: null, t: "The book is honest: some choices cannot be fully undone, even after repentance. A person can be saved and still carry the cost." },
      { w: null, t: "So be deliberate, authentic and realistic about your choices, while the future is still open." }
    ],
    verse: { text: "Your old men shall dream dreams, your young men shall see visions.", ref: "Joel 2:28", tiles: ["Your old men", "shall dream dreams,", "your young men", "shall see visions."] },
    thoughts: ["Write it down. A vision you can read can guide you.", "Vision is pressure. Whatever will be, will be."],
    choices: [
      { k: 'g', t: "Write the vision down. What will my life look like at 40 if I obey God now?", fx: { f: 8, s: 4, v: 14 }, input: true, set: ['vision'],
        out: "A written vision turns today's small choices into building blocks. You stop living by mood." },
      { k: 'm', t: "Make a vision board: the car, the house, the trips.", fx: { f: -2, s: 0, v: -4 },
        out: "Appetite with pictures is still appetite. Vision asks what God is building, not only what you will own." },
      { k: 'b', t: "Vision is pressure. Let life happen, whatever will be will be.", fx: { f: -8, s: -4, v: -14 },
        out: "Whatever will be is usually whatever the enemy planned. Drift is not humility." }
    ]
  },
  {
    id: 'r2-shortcut', chap: 4, restore: true, tense: true, bg: { teen: 'school', adult: 'office' }, age: { teen: 16, adult: 24 }, fit: { teen: 'uniform', adult: 'office' },
    cond: S => !!S.flags.shortcut,
    lines: [
      { w: null, t: { teen: "Results day. Your exam centre is under investigation for malpractice, and names are being called to the principal's office.", adult: "A promotion is coming, and HR is re-verifying every file: certificates, transcripts, how each grade was earned." } },
      { w: null, t: "The shortcut you took years ago has come back, at the worst time." },
      { w: 'kachi', t: "Just deny everything. They cannot prove it." }
    ],
    thoughts: ["Patchwork is expensive. Truth is cheaper today than tomorrow.", "Deny it. One more lie and it is buried forever."],
    choices: [
      { k: 'g', t: "Own up before you are asked, accept the cost, and start again clean.", fx: { f: 12, s: -6, v: 6 }, mend: 1, set: ['ownedUp'],
        out: "It costs you time and face. But the cracked block is mended, and nobody is holding anything over you." },
      { k: 'm', t: "Say nothing and pray it passes over you.", fx: { f: -3, s: -3, v: -3 },
        out: "It passes, this time. You are still carrying it, and you still flinch when your name is called." },
      { k: 'b', t: "Deny it, and cover it with a bigger lie.", fx: { f: -12, s: -6, v: -8 },
        out: "The lie holds for now. Every cover needs another cover. The foundation is carrying more than it can bear." }
    ]
  },

  /* ---------------- Chapter 6 · The Battle Begins ---------------- */
  {
    id: 'c6-questions', chap: 5, bg: { teen: 'school', adult: 'office' }, age: { teen: 17, adult: 25 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: null, t: { teen: "As a child you accepted whatever your parents said. Now you ask why, and what happens if you disobey.", adult: "You are starting to question everything. Colleagues with sharp arguments make church look small." } },
      { w: null, t: { teen: "Your parents' faith feels borrowed, and you are surprised by your own reactions. Why am I like this?", adult: "The faith you grew up with feels borrowed, and you are not sure it is yours." } },
      { w: null, t: "This is where the battle begins: for your mind, your focus and your affections." }
    ],
    thoughts: ["Question honestly, and seek God for yourself. Borrowed faith must become owned faith.", "Drop it all. Thinking people outgrow this."],
    choices: [
      { k: 'g', t: "Take the questions to God and to a trusted mentor. Own your faith.", fx: { f: 12, s: 8, v: 10 }, set: ['owned'],
        out: "The battle begins with questioning, but questioning can end in conviction. Now it is your faith, not only your parents'." },
      { k: 'm', t: { teen: "Keep going to church for my parents' sake, and hide the questions.", adult: "Keep attending for appearance's sake, and hide the questions." }, fx: { f: -5, s: -4, v: -4 },
        out: "Hidden questions do not die. They grow in the dark, and borrowed faith stays borrowed." },
      { k: 'b', t: "Quietly abandon it. No announcement, just drift away.", fx: { f: -12, s: -8, v: -10 }, set: ['drifted'],
        out: "Drift is the enemy's favourite victory. No battle, no noise, just a young life slowly unmoored." }
    ]
  },
  {
    id: 'c6-gathering', chap: 5, bg: 'church', age: { teen: 17, adult: 25 }, fit: 'native',
    lines: [
      { w: null, t: { teen: "You used to sing in the choir and love it. Lately rehearsals feel like stress, and your new friends laugh at church people.", adult: "You used to serve in church and love it. Lately work and new circles make it feel like stress." } },
      { w: null, t: "The book notices it: devoted children, even choir members, often drop away in their teens. Missing one Sunday became missing four." },
      { w: 'dara', t: "We have missed you. No judgment. Come on Sunday, I will keep a seat.", if: 'accountable' }
    ],
    thoughts: ["Do not forsake the gathering. Roots grow in fellowship.", "You can worship alone. Those people are hypocrites anyway."],
    choices: [
      { k: 'g', t: "Return, and tell your leader honestly that you are struggling.", fx: { f: 12, s: 10, v: 6 }, set: ['returned'],
        out: "Honesty breaks the drift. Many young people are saved simply by telling someone early." },
      { k: 'm', t: "Watch the service online sometimes. It is the same thing.", fx: { f: -4, s: -4, v: -2 },
        out: "You heard the songs, and nobody heard you. Roots need people who notice when you are missing." },
      { k: 'b', t: "Stay away. You will come back when you feel like it.", fx: { f: -12, s: -10, v: -6 },
        out: "Feelings rarely lead anyone back. The battle is often lost in small absences." }
    ]
  },
  {
    id: 'c6-appearance', chap: 5, timed: true, tense: true, bg: 'mirror', age: { teen: 17, adult: 25 }, fit: 'casual',
    lines: [
      { w: null, t: { teen: "As a child you wore whatever Mummy bought. Now you want to choose, so you took the cloth back to the tailor yourself: tighter and shorter. The party is tonight.", adult: "The outfit, the post, the lifestyle signal. It will turn heads and open doors. The event is tonight." } },
      { w: null, t: "You know exactly what it communicates, in church and on the street." }
    ],
    thoughts: ["Let your appearance preach the same message as your mouth.", "It is just fashion. God looks at the heart, not the cloth."],
    choices: [
      { k: 'g', t: "Adjust it. Dress like someone carrying a destiny.", fx: { f: 10, s: 10, v: 6 },
        out: "Small obedience in appearance trains the heart for big obedience in secret.",
        ahead: "At 50 your children know exactly who you are, inside and outside." },
      { k: 'm', t: "Wear it, but carry a jacket in case you feel uncomfortable.", fx: { f: -4, s: -3, v: -3 },
        out: "You planned for the discomfort instead of listening to it.",
        ahead: "At 50 you are still managing two versions of yourself." },
      { k: 'b', t: "Wear it. Attention is attention, and youth is for shining.", fx: { f: -10, s: -6, v: -6 },
        out: "The battle begins in small compromises of identity. What you advertise, you eventually become.",
        ahead: "At 50 you cannot remember when the costume became you." }
    ],
    timeout: { k: 'b', t: "You wore it because deciding felt too hard, and the night decided your message.", fx: { f: -8, s: -6, v: -6 },
      out: "Indecision dresses you in other people's intentions." }
  },

  /* ---------------- Chapter 7 · The Enemy's Targets ---------------- */
  {
    id: 'c7-targets', chap: 6, bg: 'site', age: { teen: 17, adult: 26 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "Why does the enemy fight so hard for the young? The book gives three reasons." },
      { w: null, t: "One: foundation. A foundation laid wrongly cannot simply be fixed later by fasting and prayer. The rest of life becomes patchwork." },
      { w: null, t: "Two: permanence. Character, direction, even the body, set in youth. Many addictions start here." },
      { w: null, t: "Three: destiny. Your future is rooted now. The enemy wants to use the young as his instruments, then discard them." },
      { w: 'bisi', t: "God sees the same thing. That is why He wants you now too." }
    ],
    verse: { text: "If the foundations be destroyed, what can the righteous do?", ref: "Psalm 11:3", tiles: ["If the foundations", "be destroyed,", "what can", "the righteous do?"] },
    thoughts: ["Guard the foundation while it is still being laid.", "Build fast now. You can repair the cracks later."],
    choices: [
      { k: 'g', t: "Guard my foundation now, block by block.", fx: { f: 10, s: 6, v: 8 }, set: ['guarded'],
        out: "A foundation is boring to watch and priceless to have. Everything else you build will lean on this." },
      { k: 'm', t: "Build fast now, and fix the cracks with prayer later.", fx: { f: -6, s: -2, v: -4 },
        out: "The book is blunt: some foundations cannot be patched later. Prayer is not a repair plan for cracks you chose." },
      { k: 'b', t: "Foundations are for builders. I am just living.", fx: { f: -10, s: -4, v: -8 },
        out: "Everybody who is 'just living' is laying a foundation. The only question is who is laying it." }
    ]
  },
  {
    id: 'c7-solomon', chap: 6, bg: 'palace', age: { teen: 17, adult: 26 }, fit: 'casual',
    lines: [
      { w: null, t: "Solomon began well. God blessed him at the start of his reign, and his father David had taught him." },
      { w: 'solomon', t: "I said in my heart: let me test it all. Laughter, wine, great works, everything my eyes desired. I held nothing back." },
      { w: null, t: "He called it an experiment. What David had laid in him was pulled apart, piece by piece. Then he looked at everything he had gathered." }
    ],
    verse: { text: "Behold, all was vanity and vexation of spirit, and there was no profit under the sun.", ref: "Ecclesiastes 2:11", tiles: ["Behold, all was vanity", "and vexation of spirit,", "and there was no profit", "under the sun."] },
    thoughts: ["Take Solomon's conclusion. Skip his experiment.", "Even Solomon tried everything. Experience is the best teacher."],
    choices: [
      { k: 'g', t: "Learn from Solomon's ending, without repeating his experiment.", fx: { f: 10, s: 6, v: 10 }, set: ['learnedSolomon'],
        out: "The wisest man who ever lived has already run the experiment for you. The result is written down." },
      { k: 'm', t: "Try a few small experiments, just to know for myself.", fx: { f: -6, s: -4, v: -4 },
        out: "Solomon's experiments also started small. Experience is the best teacher only if you survive the lesson." },
      { k: 'b', t: "Try everything. I will write my own Ecclesiastes later.", fx: { f: -12, s: -6, v: -8 },
        out: "Solomon wrote 'vanity' at the end. Most people who copy his experiment never get to write anything." }
    ]
  },
  {
    id: 'c7-student', chap: 6, bg: 'youth', age: { teen: 17, adult: 26 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "The author tells of a brilliant young man studying architecture." },
      { w: null, show: 'student', flash: 'hostel', t: "At fifteen he had set himself a target: to sleep with as many girls as he could before he turned twenty-one." },
      { w: null, show: 'student', flash: 'hostel', t: "By about twenty he had dropped out. He told the author he could no longer stop chasing women, even when he wanted to." },
      { w: 'bisi', t: "The enemy aims at the ones with the most potential. And some damage outlasts repentance." }
    ],
    thoughts: ["The enemy aims at potential. Guard yours.", "That was extreme. A little fun will not do that to you."],
    choices: [
      { k: 'g', t: "Set my own target now: a clean life, with boundaries decided in advance.", fx: { f: 10, s: 8, v: 8 }, set: ['boundaries'],
        out: "He set a target at fifteen and it shaped his twenties. So can yours, in the other direction." },
      { k: 'm', t: "Avoid his extreme, but keep my options open.", fx: { f: -5, s: -4, v: -3 },
        out: "Nobody plans the extreme. He also started with options." },
      { k: 'b', t: "That will not be me. I can handle a little experimenting.", fx: { f: -10, s: -8, v: -6 },
        out: "He also thought he could handle it. Permanence is set in youth, whether you plan it or not." }
    ]
  },
  {
    id: 'c7-temptation', chap: 6, timed: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 17, adult: 26 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: null, t: { teen: "The feelings are strong. A classmate you like is sending signals. Nobody would know.", adult: "You are grown, earning, and lonely sometimes. Someone at work is available and willing, no strings." } },
      { w: 'kachi', t: { teen: "A real {guy} does not refuse.", adult: "At your age, nobody waits." } },
      { w: 'dara', t: "Just checking on you. Where are you right now?", if: 'accountable', bonus: 5 },
      { w: null, t: "What you let in that Friday night comes back now, uninvited.", if: 'doorOpen', bonus: -3 }
    ],
    thoughts: ["Do not let the enemy lay this foundation.", "It is natural. Settle down later."],
    choices: [
      { k: 'g', t: "Leave now, and set a boundary before the next moment comes.", fx: { f: 14, s: 12, v: 6 }, set: ['left'],
        out: "Some battles are won by leaving early. What you refuse now has no ground to haunt you later.",
        ahead: "At 50 you bring no ghosts into your home." },
      { k: 'm', t: "Stay, but keep it to talking and holding. You can control it.", fx: { f: -8, s: -6, v: -4 }, set: ['doorOpen'],
        out: "You trusted your strength in a battle the enemy has been preparing for years. Lines drawn in the moment move in the moment.",
        ahead: "At 50 you remember how far 'just talking' went." },
      { k: 'b', t: "Give in. It is natural, and you will settle down later.", fx: { f: -16, s: -10, v: -8 }, set: ['doorOpen', 'gaveIn'],
        out: "Natural is not the same as harmless. The enemy keeps every ground he gains young.",
        ahead: "At 50 an old scar still troubles your home." }
    ],
    timeout: { k: 'b', t: "You stayed in the moment too long, and the moment won.", fx: { f: -10, s: -8, v: -6 }, set: ['doorOpen'],
      out: "Decide your boundary before the moment. In the moment, the enemy has the home advantage." }
  },
  {
    id: 'c7-cecilia', chap: 6, bg: 'church', age: { teen: 17, adult: 26 }, fit: 'native',
    lines: [
      { w: 'bisi', t: "The book asks us to suppose a young woman. Call her Cecilia." },
      { w: null, show: 'cecilia', t: "In her youth she had children by two different men." },
      { w: null, show: 'cecilia', t: "Later she gave her life to Christ and married a Christian man. She was truly forgiven." },
      { w: null, show: 'cecilia', t: "Years later, one of those men appears at her door, about their son. The past has come knocking." },
      { w: 'bisi', t: "Forgiveness is real. So are some consequences. The enemy keeps whatever ground he gains." }
    ],
    thoughts: ["Grace is not a licence. Win the battle now.", "God forgives anyway. Enjoy now, repent later."],
    choices: [
      { k: 'g', t: "Thank God for grace, and refuse to give the enemy ground in the first place.", fx: { f: 10, s: 6, v: 8 }, set: ['graceNotLicence'],
        out: "Grace wipes the record. Winning the battle early spares you, and the people you will love, the visits from the past." },
      { k: 'm', t: "Be careful, but if I fall, God will clean it up.", fx: { f: -5, s: -4, v: -4 },
        out: "He will forgive. Cecilia was forgiven too, and the knock on her door still came." },
      { k: 'b', t: "Enjoy now. Grace will cover it later.", fx: { f: -12, s: -6, v: -8 },
        out: "Planning to sin because grace exists is the enemy's favourite sermon. He preaches it to the young." }
    ]
  },

  /* ---------------- Chapter 8 · The Choice Is Yours ---------------- */
  {
    id: 'c8-court', chap: 7, bg: 'battle', age: { teen: 18, adult: 27 }, fit: 'casual',
    lines: [
      { w: null, t: "Picture a courtroom. You are standing in the middle, between two voices." },
      { label: 'Jesus', t: "This one is Mine. A child born for a vision. I will lift {name} to high places, with Me now and with Me in heaven." },
      { label: 'The enemy', tone: 'dark', t: "{name} is no longer a child. This is the age of choice. Let {name} decide whom to serve." },
      { w: null, t: "Jesus offers forgiveness, salvation, keeping, provision and direction. He promises that the enemy's damage will not have the final word." },
      { w: null, t: "The enemy offers something that sounds harmless: try everything first, and come back later." },
      { w: null, t: "Both of them are waiting. The choice is yours." }
    ],
    thoughts: ["Choose Him now, while the choice is clean.", "Try everything first. You can always come back."],
    choices: [
      { k: 'g', t: "Jesus, I choose You. Now, not later.", fx: { f: 14, s: 10, v: 12 }, set: ['choseJesus'],
        out: "The courtroom goes quiet. The enemy's case was built on 'later', and you did not give him one.",
        ahead: "At 50 you know the exact day you stopped standing in the middle." },
      { k: 'm', t: "Let me try a few things first, then I will come back to You.", fx: { f: -10, s: -6, v: -8 }, set: ['later'],
        out: "This is how many young people choose the enemy without noticing. 'Later' hands him the years in between, and the ground he takes may never be fully recovered.",
        ahead: "At 50 you are still trying to recover the years between 'first' and 'later'." },
      { k: 'b', t: "I choose my own way. Nobody owns me.", fx: { f: -12, s: -6, v: -10 },
        out: "There is no third chair in this courtroom. Choosing yourself is still choosing.",
        ahead: "At 50 you discover who was really steering 'your own way'." }
    ]
  },

  /* ---------------- Chapter 9 · Young Men of Wrong Choices ---------------- */
  {
    id: 'c9-friend', chap: 8, bg: 'youth', age: { teen: 18, adult: 28 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "At NYSC orientation camp, the author's closest friend was a Christian leader." },
      { w: null, show: 'corper', flash: 'party', t: "At their posting they were invited to a welcome party at a beer parlour. The author refused, and they mocked him." },
      { w: null, show: 'corper', flash: 'party', t: "His friend went along so as not to offend anybody. He ordered a soft drink." },
      { w: null, show: 'corper', flash: 'party', t: "They called him unmanly. A young woman dared him: just one cup." },
      { w: null, show: 'corper', flash: 'party', t: "He took just a cup. It opened a door. He drifted from Christ, wore himself down, and died young." },
      { w: 'bisi', t: "Before he died, he told the author he envied him. The author was what he could have become." }
    ],
    thoughts: ["One cup is never just one cup when the enemy is holding the door.", "He was unlucky. One cup never killed anybody."],
    choices: [
      { k: 'g', t: "Decide my no in advance, so that mockery cannot decide it for me.", fx: { f: 10, s: 10, v: 8 }, set: ['decidedNo'],
        out: "The author's no was settled before he arrived. That is why the mockery bounced off him." },
      { k: 'm', t: "Go to those parties, but stick to soft drinks, like he did at first.", fx: { f: -6, s: -4, v: -4 },
        out: "That is exactly where his story turned: in the room, holding a soft drink, trying not to offend." },
      { k: 'b', t: "One cup is harmless. He just did not know his limit.", fx: { f: -10, s: -6, v: -8 },
        out: "The cup was not the whole story. It was the door. Fresh ground, once given, may never be taken back." }
    ]
  },
  {
    id: 'c9-cup', chap: 8, timed: true, tense: true, bg: 'party', age: { teen: 18, adult: 28 }, fit: 'casual',
    lines: [
      { w: null, t: { teen: "Your send-forth party after final exams. The music is loud, and the table is full of bottles.", adult: "The company's end-of-year party at a lounge. The bottles are on the house." } },
      { w: 'tobi', t: "Ahn ahn, {name}, you are too serious. Just one cup. Do it for me." },
      { w: 'kachi', t: "Don't embarrass us now." },
      { w: 'dara', t: "Remember what we talked about. Call me if you want to leave.", if: 'accountable', bonus: 5 },
      { w: null, t: "Everything you let in earlier is making 'just one cup' sound reasonable.", if: 'doorOpen', bonus: -3 }
    ],
    thoughts: ["Leave early. The door is right there.", "Just one cup. It will not change anything."],
    choices: [
      { k: 'g', t: "Smile, say no, and leave early.", fx: { f: 14, s: 12, v: 6 }, set: ['refusedCup'],
        out: "Tobi laughs. Kachi sulks. By Monday nobody remembers, except the enemy, who lost ground he had been counting on.",
        ahead: "At 50 you are the one young people come to when they need someone who never took the cup." },
      { k: 'm', t: "Hold a cup all night so they stop asking, but do not drink it.", fx: { f: -6, s: -4, v: -4 },
        out: "You did not drink. But you stayed in the room the enemy chose, holding his cup, waiting for your strength to run out.",
        ahead: "At 50 you remember how many nights you spent holding that cup." },
      { k: 'b', t: "Just one cup.", fx: { f: -16, s: -10, v: -6 }, set: ['doorOpen', 'tookCup'],
        out: "It is only one. That is what the author's friend thought too.",
        ahead: "At 50 you know exactly which cup opened the door." }
    ],
    timeout: { k: 'b', t: "You hesitated, and someone put the cup in your hand.", fx: { f: -10, s: -8, v: -4 }, set: ['doorOpen'],
      out: "Hesitation is an answer the enemy always accepts." }
  },
  {
    id: 'c9-bait', chap: 8, bg: 'street', age: { teen: 18, adult: 28 }, fit: 'casual',
    lines: [
      { w: null, t: "Before every choice, the enemy runs an advert." },
      { label: 'The enemy', tone: 'dark', t: "Money. Pleasure. Something to drink or smoke. Quick fame. Look at what you could have." },
      { w: null, t: "He never shows the ending. The author has watched colleagues who chose his offers, and many are now in real trouble." },
      { w: null, t: "Jesus said: do not worry about what you will eat, drink or wear." }
    ],
    verse: { text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.", ref: "Matthew 6:33", tiles: ["But seek ye first", "the kingdom of God,", "and his righteousness;", "and all these things", "shall be added unto you."] },
    thoughts: ["Seek first the kingdom. The rest will be added.", "Grab what you can. God helps those who help themselves."],
    choices: [
      { k: 'g', t: "Seek first the kingdom, and trust God with my needs.", fx: { f: 12, s: 8, v: 10 }, set: ['kingdomFirst'],
        out: "The advert loses its power once you know the ending. Your needs are in better hands than the enemy's." },
      { k: 'm', t: "Seek the kingdom, but take a few shortcuts to my needs as well.", fx: { f: -6, s: -4, v: -4 },
        out: "Kingdom first does not leave room for 'and also'. The shortcuts are where the advert gets in." },
      { k: 'b', t: "Grab the money and the fame first. God will understand.", fx: { f: -12, s: -6, v: -10 },
        out: "You took the advert at its word. He did not tell you the price, because he never does." }
    ]
  },
  {
    id: 'c9-jide-clean', chap: 8, bg: { teen: 'street', adult: 'office' }, age: { teen: 18, adult: 28 }, fit: { teen: 'casual', adult: 'office' },
    cond: S => !!S.flags.fraudRefused,
    lines: [
      { w: null, t: { teen: "News in the area: Jide's phones and laptop have been seized, and his name is everywhere.", adult: "Jide, the one who offered you the padded figures years ago, is all over the news. Auditors have caught up with him." } },
      { w: null, t: "He once laughed at you for refusing. Your name is not on any list." }
    ],
    thoughts: ["Do not gloat. Thank God, and reach out to him.", "Serves him right. Tell everyone you saw it coming."],
    choices: [
      { k: 'g', t: "Thank God quietly, and send Jide a message: I am praying for you.", fx: { f: 6, s: 4, v: 6 },
        out: "A clean foundation and a soft heart. You refused his offer, not the man." },
      { k: 'm', t: "Stay far away. His trouble is not your business.", fx: { f: 1, s: 0, v: -2 },
        out: "You are safe. You also walked past someone who may finally be ready to listen." },
      { k: 'b', t: "Tell everyone you always knew. Enjoy being right.", fx: { f: -4, s: -2, v: -4 },
        out: "You won the battle with money and lost one with pride." }
    ]
  },
  {
    id: 'c9-jide-hook', chap: 8, restore: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 18, adult: 28 }, fit: { teen: 'casual', adult: 'office' },
    cond: S => !!(S.flags.fraudTried || S.flags.fraudNear),
    lines: [
      { w: 'jide', t: "You are in already. You ate from it. This next one is bigger." },
      { w: 'jide', t: "You cannot come and be forming holy now." },
      { w: null, t: "He is right about one thing: you did not stay clean. The ground you gave then is the ground he is standing on now." }
    ],
    thoughts: ["Ground given can still be refused from today. Stop now.", "You are already stained. One more changes nothing."],
    choices: [
      { k: 'g', t: "Stop now. Tell God and Aunty Bisi everything, and return what you can.", fx: { f: 12, s: -4, v: 6 }, mend: 1, set: ['leftJide'],
        out: "Jide calls you a traitor. You sleep properly for the first time in a long while. A cracked block is mended." },
      { k: 'm', t: "Do this last one, then stop for good.", fx: { f: -8, s: -6, v: -4 },
        out: "The last one is never the last one. He now has one more thing to hold over you." },
      { k: 'b', t: "Go deeper. In for a little, in for everything.", fx: { f: -14, s: -8, v: -8 },
        out: "The money comes. So does the fear. The enemy keeps every ground he gains young." }
    ]
  },
  {
    id: 'c9-roommate', chap: 8, bg: 'hostel', age: { teen: 19, adult: 29 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "In his first year at university, the author's roommate mocked his prayers, kneed him, and blasted disco music to drown him out." },
      { w: 'bisi', t: "Years later, that roommate sat in one of the author's meetings and wept: lost years, a failed relationship, two marriages, no home." },
      { w: 'bisi', t: "He gave his life to Christ that day. Then he asked how to fix his life. The author had to agree: nobody can be young again." },
      { w: null, t: { teen: "Now it is your first year. Your roommate is Seun.", adult: "Now you share a flat with Seun, a colleague." } },
      { w: 'roommate', t: "{cb}! Abeg, pray quietly. Or better, come and enjoy life." },
      { w: null, t: "He turns the music up as you kneel." }
    ],
    thoughts: ["Keep praying, and keep loving him. One day he may need you.", "Avoid trouble. Faith is a private thing."],
    choices: [
      { k: 'g', t: "Keep praying, and keep being kind to him.", fx: { f: 10, s: 10, v: 6 }, set: ['keptPraying'],
        out: "You may be the only steady Christian he really watches. Your faithfulness could be the door he walks through, years from now." },
      { k: 'm', t: "Pray only when he is out, so there is no wahala.", fx: { f: -4, s: -4, v: -2 },
        out: "Peace in the room, silence in your witness. He will not remember a faith he never saw." },
      { k: 'b', t: "Get up and join him. It is only music.", fx: { f: -10, s: -8, v: -6 },
        out: "It was never about the music. The battle for the young is fought in rooms like this one." }
    ]
  },

  /* ---------------- Chapter 10 · Response Determines the Future ---------------- */
  {
    id: 'c10-wind', chap: 9, bg: 'future', age: { teen: 19, adult: 30 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "Yes on Sunday, no by Friday. The book says the young must stop wavering like the wind.", not: 'avoidBisi' },
      { w: null, t: "Yes on Sunday, no by Friday. The book says the young must stop wavering like the wind.", if: 'avoidBisi' },
      { w: null, t: "The enemy keeps your eyes on tonight, so you never see what tonight costs." },
      { w: null, show: 'oldman', t: "That is why elders must tell their stories: the man at the wedding, the author's friend, his roommate. They are telling you what tonight costs." }
    ],
    thoughts: ["One answer, kept.", "Keep your options open. You are still young."],
    choices: [
      { k: 'g', t: "Settle it. One answer, and keep it.", fx: { f: 10, s: 10, v: 8 }, set: ['settled'],
        out: "Stable people are not people without temptation. They are people who stopped re-opening the question." },
      { k: 'm', t: "Decide properly once things calm down.", fx: { f: -5, s: -4, v: -4 },
        out: "Things never calm down in the young season. That is why it is called a battle." },
      { k: 'b', t: "Decide nothing. Let tonight be tonight.", fx: { f: -10, s: -6, v: -8 },
        out: "The wind decides for people who do not decide." }
    ]
  },
  {
    id: 'c10-friends', chap: 9, bg: 'street', age: { teen: 19, adult: 30 }, fit: 'casual', cond: fell,
    lines: [
      { w: null, t: "Trouble arrives through one of the doors you opened." },
      { w: 'kachi', t: "Eh? You're the one in trouble? I told you to be smart." },
      { w: null, t: "The friends who lead you into trouble are often the first to step back, and some of them join the laughing." },
      { w: 'dara', t: "I'm here. Let's face it properly.", if: 'accountable' }
    ],
    thoughts: ["Walk with people who walk toward God.", "Kachi is still my guy. Loyalty first."],
    choices: [
      { k: 'g', t: "Choose friends who walk toward God, starting today.", fx: { f: 10, s: 8, v: 6 }, set: ['newFriends'],
        out: "It is lonely for a season. Then you notice who stays when things go wrong." },
      { k: 'm', t: "Keep both crowds, and be careful.", fx: { f: -4, s: -4, v: -2 },
        out: "Careful is hard when half your friends are pulling the other way." },
      { k: 'b', t: "Stick with Kachi. Loyalty first.", fx: { f: -8, s: -6, v: -4 },
        out: "Loyalty to someone who laughs at your trouble is not loyalty. It is a leash." }
    ]
  },
  {
    id: 'c10-milk', chap: 9, restore: true, bg: 'future', age: { teen: 19, adult: 30 }, fit: 'casual', cond: cracked,
    lines: [
      { w: null, t: "Look at your foundation. Some blocks are cracked." },
      { w: 'bisi', t: "{name}, your mistakes are not the main problem. Continuing in them is.", not: 'avoidBisi' },
      { w: null, t: "Your mistakes are not the main problem. Continuing in them is.", if: 'avoidBisi' },
      { w: null, t: "The book asks: would you destroy five million years because five hundred have been spoilt? There is no sense weeping over spilt milk or a broken egg." }
    ],
    thoughts: ["Stop continuing in it. Today.", "It is already spoilt. Why stop now?"],
    choices: [
      { k: 'g', t: "Stop continuing in it, today.", fx: { f: 10, s: 6, v: 8 }, set: ['stopped'],
        out: "You cannot un-spill the milk. You can stop pouring." },
      { k: 'm', t: "Feel bad about it for a while, then decide.", fx: { f: -3, s: -3, v: -2 },
        out: "Weeping over spilt milk is still standing still." },
      { k: 'b', t: "It is already spoilt. Keep going.", fx: { f: -10, s: -6, v: -8 },
        out: "This is the enemy's best line, and he saves it for the end. The years ahead are more than the years behind." }
    ]
  },
  {
    id: 'c10-door', chap: 9, bg: 'door', age: { teen: 19, adult: 30 }, fit: 'casual',
    lines: [
      { w: null, t: "There is a knock at the door." },
      { w: null, t: "Jesus does not break in like a thief. He knocks, and He waits for you to open." },
      { w: null, t: "He did not come to help angels. He came for people. For you." },
      { w: null, t: "He died for your sins, took your punishment, defeated the devil, and rose again." },
      { w: null, t: "He is not offering to improve your old life. He is offering you a new one." }
    ],
    verse: { text: "A new heart also will I give you, and a new spirit will I put within you.", ref: "Ezekiel 36:26", tiles: ["A new heart also", "will I give you,", "and a new spirit", "will I put within you."] },
    thoughts: ["Open the door, before the enemy changes your mind.", "Not today. There will be time."],
    choices: [
      { k: 'g', t: "Open the door. I want Jesus to be my Lord.", fx: { f: 20, s: 10, v: 10 }, mend: 'all', pray: 'new', set: ['opened'],
        out: "A new heart and a new spirit. Your cracked blocks are mended: the seams may show, but the foundation is His now." },
      { k: 'g', t: "I already belong to Jesus. I am making my yes permanent.", fx: { f: 16, s: 12, v: 10 }, mend: 'all', pray: 'keep', set: ['kept'],
        out: "Your no to Satan is final, and your yes to Jesus is permanent. Let His choices become your choices." },
      { k: 'b', t: "Not today.", fx: { f: -6, s: -2, v: -4 }, set: ['notToday'],
        out: "He will not force the door. He is still knocking. But do not wait until the enemy changes your mind." }
    ]
  }
];

/* Prayers shown after the final choice. Original wording, following the
   book's instruction: ask God to forgive you, come into your heart, and be your Lord. */
const PRAYERS = {
  new: "Lord Jesus, I have heard You knocking. I am sorry for my sins and for every ground I have given the enemy. Thank You for dying in my place and rising again. Please forgive me, come into my heart, and be my Lord. Give me a new heart and a new spirit. From today my answer to You is yes, and my answer to Satan is no. Amen.",
  keep: "Lord Jesus, I already belong to You. Today I make my yes to You permanent and my no to Satan final. Where I have wavered, forgive me. Let Your choices become my choices, all the days of my youth and beyond. Amen."
};

const AHEAD = {
  g: ["At 50 you point to this day as one of the blocks your life stands on.", "At 50 this choice is one you never had to repair."],
  m: ["At 50 you remember this as the day you learned to live in between.", "At 50 you wonder what the whole yes would have built."],
  b: ["At 50 you are still paying for a day you thought did not matter.", "At 50 this is one of the stories you tell young people, with tears."]
};

/* For youth leaders: questions for group play, by chapter. */
const DISCUSS = [
  ["What have you heard recently that you treated as 'not for my age'?", "The elderly man wished he had heard forty-two years earlier. What do you want to have settled before you are 30?"],
  ["Why do you think youth is called prime time?", "Which is harder: saying no in the moment, or deciding before the moment? Why?", "Where is the honest road slower for you right now?"],
  ["If both God and the enemy are after the young, what does each one want from you?", "Is it possible to be neutral? What does neutral look like on a normal weekday?", "What does 'choosing God with my youth' look like in practice this month?"],
  ["What are the peculiar challenges of your season, compared with a child's or a parent's?", "Why would strength make young people a target?", "What is the difference between overcoming something and outgrowing it?"],
  ["Why do you think some older guests grumbled at a young preacher?", "What is the difference between vision and appetite?", "Which of your choices might be hard to undo later?"],
  ["Which questions about faith are you carrying quietly? Who could you ask?", "What usually comes first when someone drifts from fellowship?", "What does your appearance say before you speak?"],
  ["Foundation, permanence, destiny: which of the three is the enemy attacking most in your life?", "Why do you think Solomon's 'experiments' failed even though he was wise?", "Is it possible to treat grace as a licence? What does that look like?"],
  ["What does 'try everything first, then come back' cost a young person?", "What does Jesus offer in the courtroom scene? Which of those do you need most?"],
  ["The author's friend started with a soft drink. Where does compromise usually start for us?", "What adverts is the enemy running for your age group right now?", "How do you stay kind to someone who mocks your faith?"],
  ["Why are friends who lead you into trouble often the first to leave?", "What does it mean that mistakes are not the main problem, but continuing in them is?", "What would it look like for you to make your yes to Jesus permanent this week?"]
];

/* First match wins. */
const ENDINGS = [
  { when: S => S.flags.notToday && S.f >= 72, title: "Strong, with one door still closed",
    text: "You built well and refused many compromises. But the one choice the whole book is fighting for is still open. Jesus is knocking. Do not leave it until the enemy changes your mind." },
  { when: S => S.f >= 72, title: "A foundation is rising",
    text: "You heard early, decided early, and refused the small compromises. That is how prime time is won. Keep your no to Satan final and your yes to Jesus permanent." },
  { when: S => !!(S.flags.opened || S.flags.kept), title: "A new foundation",
    text: "Your youth carried cracks, and some costs may remain. But you opened the door, and He gives a new heart, not a patched one. Mistakes are not the main problem; continuing in them is. The years ahead are more than the years behind." },
  { when: S => S.f >= 42, title: "Cracked, but not finished",
    text: "Some blocks are solid, some are cracked. The book is honest: damage done young can leave scars, but continuing in mistakes is the real problem. The door is still there, and Jesus is still knocking." },
  { when: () => true, title: "Hear it while you are young",
    text: "Your choices drifted, froze, or experimented, and the foundation shows it. Do not sit and weep over spilt milk. The years ahead are more than the years behind. Jesus is still knocking. Decide now." }
];
