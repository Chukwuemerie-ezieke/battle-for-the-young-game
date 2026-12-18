/* Battle for the Young: story data, chapters 1 to 6.
   Message by Gbile Akanni (Peace House). Scene text is paraphrase with short
   attributed quotations. Scripture is from the King James Version.

   Scene fields
     id, chap (index into CHAPTERS), bg, age, fit   : string or {teen, adult}
     type      : 'story' | 'timed' | 'chat'
     lines     : [{w: castId | null, show, t, if, not, path, flash, bonus}]
     chat      : {title, msgs:[{w, t}]}            (type 'chat')
     thoughts  : [for, against]  shown unlabeled and shuffled
     verse     : {text, ref, tiles}               tiles power the memory game
     choices   : [{k:'g'|'m'|'b', t, fx:{f,s,v}, out, set, mend, input, ahead}]
     timeout   : choice used when the clock runs out
     cond(S)   : scene only plays when this returns true
     tense     : true -> uneasy music
   Text tokens: {name} {cb} (church boy/girl) {guy} (guy/babe) */
const CHAPTERS = [
  'While You Are Young', 'The Prime Time', 'The Raging Battle',
  'Peculiar Challenges', 'Lamenting the Wasted Youth', 'The Battle Begins'
];

const cracked = S => S.blocks.some(b => b === 'cracked' || b === 'hair');

const SCENES = [
  /* ---------------- Chapter 1 ---------------- */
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
      { w: null, show: 'oldman', t: "He wished he had heard that message forty-two years earlier." },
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

  /* ---------------- Chapter 2 ---------------- */
  {
    id: 'c2-prime', chap: 1, bg: 'future', age: { teen: 14, adult: 19 }, fit: 'casual',
    lines: [
      { w: null, t: "Youth is prime time. It comes once. You cannot be sweet sixteen twice." },
      { w: 'bisi', t: "This is the season of choices that leave indelible marks, and of laying the foundation for career, marriage and destiny." }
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
      title: { teen: "SS1 Gist 🔥", adult: "The Squad" },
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
      out: "Indecision is also a choice. The book warns: indecision for God is a welcome to the enemy." }
  },
  {
    id: 'c2-shortcut', chap: 1, bg: { teen: 'school', adult: 'office' }, age: { teen: 16, adult: 21 }, fit: { teen: 'uniform', adult: 'office' },
    lines: [
      { w: null, t: { teen: "WAEC is coming. Your parents have sacrificed too much.", adult: "Final year is over. One job opening, good pay, hundreds of applicants." } },
      { w: 'mum', t: "We are praying for you. Just do your honest best.", path: 'teen' },
      { w: 'kachi', t: { teen: "Reading is suffering. There is expo, there is runs. Everybody is sorting.", adult: "Add two years experience to the CV. Nobody checks. Everybody does it." } }
    ],
    thoughts: ["A foundation laid in truth can carry a great destiny.", "Everybody does it. Honesty will only make you poor and slow."],
    choices: [
      { k: 'g', t: "Take the honest road, even if it is slower. Prepare and trust God.", fx: { f: 12, s: 6, v: 8 }, set: ['honest'],
        out: "Slow is not the same as lost. You are laying blocks that will still stand at 50." },
      { k: 'm', t: { teen: "Read hard, but collect the expo as backup. You may not even use it.", adult: "Keep the CV honest, but let Kachi's person inside 'push' your name for a fee." }, fx: { f: -5, s: -2, v: -4 }, set: ['shortcut'],
        out: "A backup plan for cheating is still a plan. The crack is small, and it is real." },
      { k: 'b', t: "Take the shortcut. The end justifies it, and time is going.", fx: { f: -12, s: -4, v: -8 }, set: ['shortcut'],
        out: "You gain speed and crack the foundation. Patchwork is expensive later." }
    ]
  },

  /* ---------------- Chapter 3 ---------------- */
  {
    id: 'c3-battle', chap: 2, bg: 'battle', age: { teen: 16, adult: 22 }, fit: { teen: 'casual', adult: 'nysc' },
    lines: [
      { w: null, t: "There is a raging battle, between God and the devil, and it is all about you." },
      { w: null, t: "Both believe in the young person. God yearns for you. The enemy mobilises for you. The real battles of this world are about capturing the young." }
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
    id: 'c3-money', chap: 2, type: 'story', timed: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 16, adult: 23 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: 'jide', t: { teen: "See my new phone. One week's work online. I can show you the update.", adult: "Money is tight for you, I can see it. Pad the figures small and we share the difference." } },
      { w: null, t: { teen: "It is fraud, dressed as smartness. Jide is a senior you admire.", adult: "It is stealing, dressed as office sense. Jide has been here longer than you." } },
      { w: 'jide', t: { teen: "{cb}, you want to suffer?", adult: "You want to die poor with your righteousness?" } }
    ],
    thoughts: ["Seek first the kingdom. God knows what you need.", "Take it. God understands. You will even give offering from it."],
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
    id: 'c3-choose', chap: 2, bg: 'church', age: { teen: 17, adult: 24 }, fit: 'native',
    lines: [
      { w: 'bisi', t: "Your future will not be different from the choices you are making now." },
      { w: null, t: "What you become tomorrow is being decided in the prime time, today." }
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
    id: 'r1-restore', chap: 2, restore: true, bg: 'youth', age: { teen: 17, adult: 24 }, fit: 'casual', cond: cracked,
    lines: [
      { w: 'bisi', t: "{name}, stay behind a minute. You have gone quiet these days." },
      { w: null, t: "She is not accusing you. She is waiting. Some of your blocks are cracked, and you know which ones." },
      { w: 'bisi', t: "Damage done young can leave scars. But continuing in the mistake is the real problem." }
    ],
    thoughts: ["What is brought into the light can be mended.", "She will never look at you the same way. Keep it to yourself."],
    choices: [
      { k: 'g', t: "Tell her the truth, and put right what you can.", fx: { f: 10, s: -3, v: 4 }, mend: 1, set: ['confessed'],
        out: "It costs you something to say it. A cracked block is mended. The seam still shows, and it holds." },
      { k: 'm', t: "Say you are fine, and promise yourself privately to do better.", fx: { f: 1, s: 0, v: -2 },
        out: "A private promise with no witness. The crack stays where it is." },
      { k: 'b', t: "Avoid her from now on. She notices too much.", fx: { f: -5, s: -3, v: -4 }, set: ['avoidBisi'],
        out: "You have moved away from the one person who saw. That is how cracks spread." }
    ]
  },

  /* ---------------- Chapter 4 ---------------- */
  {
    id: 'c4-strong', chap: 3, bg: 'youth', age: { teen: 17, adult: 25 }, fit: 'casual',
    lines: [
      { w: 'bisi', t: "God speaks to every age differently. Little children know the Father. Fathers know Him from the beginning.", not: 'avoidBisi' },
      { w: null, t: "God speaks to every age differently. Little children know the Father. Fathers know Him from the beginning.", if: 'avoidBisi' },
      { w: null, t: "But to the young, God says something peculiar: you are strong, the word of God abides in you, and you have overcome the wicked one." },
      { w: null, t: "Your strength is exactly why the battle targets you." }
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
    id: 'c4-flee', chap: 3, type: 'story', timed: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 17, adult: 26 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: null, t: { teen: "Your body is changing and the feelings are strong. A classmate you like is sending signals. Nobody would know.", adult: "You are grown, earning, and lonely sometimes. Someone at work is available and willing, no strings." } },
      { w: 'kachi', t: { teen: "A real {guy} does not refuse.", adult: "At your age, nobody waits." } },
      { w: 'dara', t: "Just checking on you. Where are you right now?", if: 'accountable', bonus: 5 },
      { w: null, t: "What you let in that Friday night comes back now, uninvited.", if: 'doorOpen', bonus: -3 }
    ],
    thoughts: ["Flee youthful lusts. Your body is for destiny, not experiment.", "This is your season. Use it, everybody does."],
    choices: [
      { k: 'g', t: "Flee, and set a boundary before the next moment comes.", fx: { f: 14, s: 12, v: 6 }, set: ['fled'],
        out: "Joseph ran and kept his destiny. Some battles are won by running early.",
        ahead: "At 50 you bring no ghosts into your home." },
      { k: 'm', t: "Stay, but keep it to talking and holding. You can control it.", fx: { f: -8, s: -6, v: -4 }, set: ['doorOpen'],
        out: "You trusted your strength in the one battle Scripture says to run from. Lines drawn in the moment move in the moment.",
        ahead: "At 50 you remember how far 'just talking' went." },
      { k: 'b', t: "Give in. It is natural, and you will settle down later.", fx: { f: -16, s: -10, v: -8 }, set: ['doorOpen'],
        out: "Natural is not the same as harmless. Scars formed young can trouble a marriage later.",
        ahead: "At 50 an old scar still troubles your home." }
    ],
    timeout: { k: 'b', t: "You stayed in the moment too long, and the moment won.", fx: { f: -10, s: -8, v: -6 }, set: ['doorOpen'],
      out: "Peculiar challenges do not wait for you to gather strength. Decide your boundary in advance." }
  },
  {
    id: 'c4-image', chap: 3, bg: 'mirror', age: { teen: 18, adult: 27 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: null, t: { teen: "You want to be seen. Followers, likes, the right clothes, the right crowd.", adult: "You want to arrive. The car, the title, the soft life your mates are posting." } },
      { w: null, t: { teen: "A post that mocks your faith would blow up, and you know it.", adult: "One compromise at work would fast-track it, and you know it." } }
    ],
    thoughts: ["The pride of life is passing away. Build what lasts.", "Image is everything now. Catch up, or be left behind."],
    choices: [
      { k: 'g', t: "Choose substance over show. Let God announce you in His time.", fx: { f: 10, s: 6, v: 12 }, set: ['substance'],
        out: "Vision clears when applause loses its power. You start building for decades, not weekends." },
      { k: 'm', t: { teen: "Don't mock your faith. Just hide it online, so both crowds like you.", adult: "Don't compromise. Just borrow to look the part until it comes." }, fx: { f: -5, s: -3, v: -6 },
        out: "Two faces cost more than one. An image kept up by hiding or borrowing still owns you." },
      { k: 'b', t: "Chase the image. Perception is reality, after all.", fx: { f: -10, s: -4, v: -12 },
        out: "You gain attention and lose direction. The peculiar challenge of youth is winning the crowd and losing yourself." }
    ]
  },

  /* ---------------- Chapter 5 ---------------- */
  {
    id: 'c5-vision', chap: 4, bg: 'future', age: { teen: 18, adult: 28 }, fit: 'casual',
    lines: [
      { w: null, t: "Old men dream dreams, because their future is mostly behind them. Young people see visions, because their future is ahead." },
      { w: null, t: "The tragedy of wasted youth is a young person with no vision, only appetite, who wakes at fifty with only dreams of what could have been." }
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
    id: 'r2-shortcut', chap: 4, restore: true, tense: true, bg: { teen: 'school', adult: 'office' }, age: { teen: 18, adult: 28 }, fit: { teen: 'uniform', adult: 'office' },
    cond: S => !!S.flags.shortcut,
    lines: [
      { w: null, t: { teen: "Results day. Your centre is under investigation for malpractice, and names are being called to the principal's office.", adult: "A promotion is coming, and HR is re-verifying every file: certificates, referees, how each person was hired." } },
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
  {
    id: 'c5-lament', chap: 4, bg: 'church', age: { teen: 18, adult: 28 }, fit: 'native',
    lines: [
      { w: null, t: "After service you meet a man in his fifties who once burned for God." },
      { w: null, show: 'elder', t: "He tells you, with tears, how he wasted his twenties on pleasure and pride, and how the consequences still visit his home." },
      { w: null, show: 'oldman', t: "You remember the elderly man in the story, wishing he had heard forty-two years earlier.", flash: 'hall85' },
      { w: 'elder', t: "Do not repeat my story." }
    ],
    thoughts: ["Learn from another man's lament, and you will not need your own.", "His time was different. Your generation is smarter than his."],
    choices: [
      { k: 'g', t: "Take his warning as a gift. Ask what he wishes he had done at your age.", fx: { f: 10, s: 6, v: 12 }, set: ['heardElder'],
        out: "Wisdom is cheap when you learn it from another man's scars. Expensive when you earn your own." },
      { k: 'm', t: "Listen respectfully, and pray for him. His story is sad.", fx: { f: -2, s: 0, v: -3 },
        out: "You made his warning about him. It was sent for you." },
      { k: 'b', t: "Thank him politely and forget it. That will never be you.", fx: { f: -8, s: -4, v: -10 },
        out: "Every lamenting elder once said that will never be me. Confidence is not a foundation." }
    ]
  },
  {
    id: 'c5-jide-clean', chap: 4, bg: { teen: 'street', adult: 'office' }, age: { teen: 18, adult: 28 }, fit: { teen: 'casual', adult: 'office' },
    cond: S => !!S.flags.fraudRefused,
    lines: [
      { w: null, t: { teen: "News in the area: Jide's phones and laptop have been seized, and his name is everywhere.", adult: "Monday morning. Auditors are in the building, and Jide's desk is empty." } },
      { w: null, t: "He once laughed at you for refusing. Your name is not on any list." }
    ],
    thoughts: ["Do not gloat. Thank God, and reach out to him.", "Serves him right. Tell everyone you saw it coming."],
    choices: [
      { k: 'g', t: "Thank God quietly, and send Jide a message: I am praying for you.", fx: { f: 6, s: 4, v: 6 },
        out: "A clean foundation and a soft heart. You refused his offer, not the man." },
      { k: 'm', t: "Stay far away. His trouble is not your business.", fx: { f: 1, s: 0, v: -2 },
        out: "You are safe. You also walked past someone who may finally be ready to listen." },
      { k: 'b', t: "Tell everyone you always knew. Enjoy being right.", fx: { f: -4, s: -2, v: -4 },
        out: "You won the battle with money and lost one with pride. The pride of life has many doors." }
    ]
  },
  {
    id: 'c5-jide-hook', chap: 4, restore: true, tense: true, bg: { teen: 'street', adult: 'office' }, age: { teen: 18, adult: 28 }, fit: { teen: 'casual', adult: 'office' },
    cond: S => !!(S.flags.fraudTried || S.flags.fraudNear),
    lines: [
      { w: 'jide', t: "You are in already. You ate from it. This next one is bigger." },
      { w: 'jide', t: "You cannot come and be forming holy now." },
      { w: null, t: "He is right about one thing: you did not stay clean. The ground you gave then is the ground he is standing on now." }
    ],
    thoughts: ["Ground given can be taken back. Stop today.", "You are already stained. One more changes nothing."],
    choices: [
      { k: 'g', t: "Stop now. Tell Aunty Bisi everything, and return what you can.", fx: { f: 12, s: -4, v: 6 }, mend: 1, set: ['leftJide'],
        out: "Jide calls you a traitor. You sleep properly for the first time in a long while. A cracked block is mended." },
      { k: 'm', t: "Do this last one, then stop for good.", fx: { f: -8, s: -6, v: -4 },
        out: "The last one is never the last one. He now has one more thing to hold over you." },
      { k: 'b', t: "Go deeper. In for a little, in for everything.", fx: { f: -14, s: -8, v: -8 },
        out: "The money comes. So does the fear. The enemy keeps every ground he gains young." }
    ]
  },
  {
    id: 'c5-time', chap: 4, type: 'story', timed: true, tense: true, bg: 'bedroom', age: { teen: 18, adult: 29 }, fit: 'casual',
    lines: [
      { w: null, t: { teen: "A whole term is slipping. Games, videos, chatting till 2am, and your books are untouched. Exams are in three weeks.", adult: "A whole year is slipping. Weekends gone, savings gone, prayer life cold." } },
      { w: 'kachi', t: { teen: "Relax. There is still time.", adult: "Relax. You are still young. There is still time." } }
    ],
    thoughts: ["Redeem the time. Prime time does not refund wasted years.", "Rest small. Seriousness is for when you are older."],
    choices: [
      { k: 'g', t: "Cut the waste today. One disciplined week, starting now.", fx: { f: 12, s: 10, v: 8 }, set: ['redeemed'],
        out: "Time redeemed young compounds like interest. Small discipline now, large harvest later.",
        ahead: "At 50 you are living on what this season planted." },
      { k: 'm', t: "Draw a beautiful timetable tonight. Start properly on Monday.", fx: { f: -4, s: -3, v: -3 },
        out: "Planning felt like progress. Monday came with its own reasons.",
        ahead: "At 50 you have a drawer full of beautiful plans." },
      { k: 'b', t: "One more week of enjoyment. You will get serious next month.", fx: { f: -12, s: -8, v: -8 },
        out: "Next month has a way of becoming next year. Wasted youth is usually wasted one week at a time.",
        ahead: "At 50 you dream about what could have been." }
    ],
    timeout: { k: 'b', t: "You scrolled past the decision, and another day went with it.", fx: { f: -8, s: -6, v: -8 },
      out: "The lament of wasted youth begins with ordinary days nobody decided about." }
  },

  /* ---------------- Chapter 6 ---------------- */
  {
    id: 'c6-questions', chap: 5, bg: { teen: 'school', adult: 'office' }, age: { teen: 19, adult: 29 }, fit: { teen: 'casual', adult: 'office' },
    lines: [
      { w: null, t: { teen: "You are starting to question everything. Why do we pray like this? Why these rules?", adult: "You are starting to question everything. Colleagues with sharp arguments make church look small." } },
      { w: null, t: { teen: "Your parents' faith feels borrowed, and you are not sure it is yours.", adult: "The faith you grew up with feels borrowed, and you are not sure it is yours." } }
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
    id: 'c6-gathering', chap: 5, bg: 'church', age: { teen: 19, adult: 30 }, fit: 'native',
    lines: [
      { w: null, t: { teen: "You used to sing in the choir and love it. Lately rehearsals feel like stress, and your new friends laugh at church people.", adult: "You used to serve in church and love it. Lately work and new circles make it feel like stress." } },
      { w: null, t: "Missing one Sunday became missing four." },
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
    id: 'c6-appearance', chap: 5, type: 'story', timed: true, tense: true, bg: 'mirror', age: { teen: 19, adult: 30 }, fit: 'casual',
    lines: [
      { w: null, t: { teen: "The tailor has sewn it tighter and shorter than you asked, and your friends say it is giving. The party is tonight.", adult: "The outfit, the post, the lifestyle signal. It will turn heads and open doors. The event is tonight." } },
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
  {
    id: 'r3-restore', chap: 5, restore: true, bg: 'future', age: { teen: 19, adult: 30 }, fit: 'casual', cond: cracked,
    lines: [
      { w: null, t: "Before this chapter closes, look at your foundation. Some blocks are still cracked." },
      { w: 'bisi', t: "Do not sit and weep over spilt milk, {name}. The years ahead of you are more than the years behind.", not: 'avoidBisi' },
      { w: null, t: "Do not sit and weep over spilt milk. The years ahead of you are more than the years behind.", if: 'avoidBisi' }
    ],
    thoughts: ["Bring it into the light and build again.", "What is done is done. Leave it buried."],
    choices: [
      { k: 'g', t: "Bring it into the light. Tell the truth, and make right what you can.", fx: { f: 10, s: -3, v: 6 }, mend: 2, set: ['restored'],
        out: "Two cracked blocks are mended. The seams show. A scar that holds is better than a crack that hides." },
      { k: 'm', t: "Promise yourself, privately, that the next ten years will be better.", fx: { f: 2, s: 0, v: 0 },
        out: "A sincere promise, and no repair. The cracks go with you into the next chapter." },
      { k: 'b', t: "Leave it. Nobody needs to know.", fx: { f: -4, s: -2, v: -4 },
        out: "Buried is not mended. Continuing in the mistake is the real problem." }
    ]
  }
];

const AHEAD = {
  g: ["At 50 you point to this day as one of the blocks your life stands on.", "At 50 this choice is one you never had to repair."],
  m: ["At 50 you remember this as the day you learned to live in between.", "At 50 you wonder what the whole yes would have built."],
  b: ["At 50 you are still paying for a day you thought did not matter.", "At 50 this is one of the stories you tell young people, with tears."]
};

/* For youth leaders: questions for group play, by chapter. */
const DISCUSS = [
  ["What have you heard recently that you treated as 'not for my age'?", "The elderly man wished he had heard forty-two years earlier. What do you want to have settled before you are 30?"],
  ["Why do you think youth is called prime time?", "Which is harder: saying no in the moment, or deciding before the moment? Why?", "Where is the 'honest road' slower for you right now?"],
  ["If both God and the enemy are after the young, what does each one want from you?", "Is it possible to be neutral? What does neutral look like on a normal weekday?", "What does 'choosing God with my youth' look like in practice this month?"],
  ["Why would strength make young people a target?", "'Flee' is a strange battle plan. When is running the brave thing?", "Where do you feel pressure to protect an image?"],
  ["What is the difference between vision and appetite?", "Whose story has warned you? What did you do with the warning?", "What is eating your time this term or this year?"],
  ["Which questions about faith are you carrying quietly? Who could you ask?", "What usually comes first when someone drifts from fellowship?", "What does your appearance say before you speak?"]
];

const ENDINGS = [
  { min: 72, title: "A foundation is rising",
    text: "You heard early, decided early, and refused the small compromises. That is how prime time is won. Chapters 7 to 10 will bring the enemy's targets and the stories of those who chose wrongly. Keep your yes permanent." },
  { min: 42, title: "Cracked, but not finished",
    text: "Some blocks are solid, some are cracked. The book is honest: damage done young can leave scars, but continuing in mistakes is the real problem. You still have years to build the right future." },
  { min: -1, title: "Hear it while you are young",
    text: "Your choices drifted, froze, or experimented, and the foundation shows it. Do not sit and weep over spilt milk. The years ahead are more than the years behind. Decide now." }
];
