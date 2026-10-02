/* ============================================================
   FABLE PIXELS — STORIES (one source of truth)
   Every story lives here. To add one, copy a story block, give
   it a new id, and make a page for it (copy good-samaritan.html).
   The library, player, passport and grown-ups corner all read
   this file. Nothing else needs to change.

   Two kinds of screens (scenes):
   - "choice": the child decides what THEY would do, then sees
     what the Bible character did and earns a trait badge.
   - "lens": the child picks a way of knowing (Theory of
     Knowledge) and sees what it SHOWS and what it can MISS.

   Writing rules (see STORIES.md): about 20 words per line,
   2 choices per screen, never "wrong", every lens has a blind spot.
   Key verses: Berean Standard Bible (BSB), public domain,
   copied word for word. Retellings are our own words.
   Art: Microsoft Fluent 3D Emoji (MIT license), see img/3d/CREDITS.md
   ============================================================ */

function IMG(k){ return "img/3d/" + k + ".png"; }

/* ---------- The 8 ways of knowing (shared lens spec) ----------
   Keys, TOK names and colors match CONTENT-MAP.md (also used by MOEx). */
var LENSES = {
  sense:       { kid:"See it",           tok:"Sense perception", color:"#4E8FB8", soft:"#E1EEF6", img:IMG("eye") },
  memory:      { kid:"Remember it",      tok:"Memory",           color:"#8A6CC0", soft:"#ECE6F6", img:IMG("hourglass") },
  reason:      { kid:"Think it through", tok:"Reason",           color:"#2E8C88", soft:"#DFF0EF", img:IMG("brain") },
  language:    { kid:"Name it",          tok:"Language",         color:"#B8862A", soft:"#F5ECDA", img:IMG("speech") },
  emotion:     { kid:"Feel it",          tok:"Emotion",          color:"#C8564F", soft:"#F7E2E0", img:IMG("heart") },
  faith:       { kid:"Trust it",         tok:"Faith",            color:"#D07A2E", soft:"#F8E8D9", img:IMG("pray") },
  imagination: { kid:"Imagine it",       tok:"Imagination",      color:"#B0659E", soft:"#F3E3EF", img:IMG("thought") },
  intuition:   { kid:"Gut feeling",      tok:"Intuition",        color:"#5C9A4E", soft:"#E3F0DF", img:IMG("bolt") }
};
var LENS_ORDER = ["sense","memory","reason","language","emotion","faith","imagination","intuition"];

/* ---------- Character trait badges (same six as the character studies) ---------- */
var TRAITS = {
  mercy:     { name:"Mercy",        img:IMG("heart") },
  courage:   { name:"Courage",      img:IMG("lion") },
  honesty:   { name:"Honesty",      img:IMG("talk") },
  humility:  { name:"Humility",     img:IMG("bow") },
  loyalty:   { name:"Loyalty",      img:IMG("hearthands") },
  restraint: { name:"Self-control", img:IMG("shield") }
};

/* ---------- Themes (how kids browse the library) ---------- */
var THEMES = [
  { id:"all",      name:"All stories",  img:IMG("book") },
  { id:"brave",    name:"Being brave",  img:IMG("lion"),       bg:"linear-gradient(160deg,#FFE3C2 0%,#F7A866 100%)" },
  { id:"kind",     name:"Being kind",   img:IMG("hearthands"), bg:"linear-gradient(160deg,#FFE0E8 0%,#F4A3BC 100%)" },
  { id:"feelings", name:"Big feelings", img:IMG("steam"),      bg:"linear-gradient(160deg,#D6EBFF 0%,#7FB0EE 100%)" },
  { id:"home",     name:"Coming home",  img:IMG("home"),       bg:"linear-gradient(160deg,#E0F5D6 0%,#92CF86 100%)" },
  { id:"trust",    name:"Trusting God", img:IMG("rainbow"),    bg:"linear-gradient(160deg,#ECE3FF 0%,#B7A1F2 100%)" }
];

/* Pip the dove is the guide in every story. */
var PIP = { img:IMG("dove"), name:"Pip" };

/* Scene backgrounds */
var BG = {
  sky:    "linear-gradient(180deg,#BFE6FF 0%,#FFE8B8 100%)",
  storm:  "linear-gradient(180deg,#4E6299 0%,#8FB3D9 100%)",
  sea:    "linear-gradient(180deg,#2B6CB0 0%,#0F2D57 100%)",
  beach:  "linear-gradient(180deg,#FFD9B0 0%,#9FD9E6 100%)",
  city:   "linear-gradient(180deg,#FFE7A8 0%,#F2B266 100%)",
  hot:    "linear-gradient(180deg,#FFF0B3 0%,#F6B26B 100%)",
  road:   "linear-gradient(180deg,#CDEBFF 0%,#F3D3A0 100%)",
  dusk:   "linear-gradient(180deg,#F6B48F 0%,#8C6BB1 100%)",
  field:  "linear-gradient(180deg,#CFEFFF 0%,#A8DB9A 100%)",
  night:  "linear-gradient(180deg,#2A2F66 0%,#4C5A8F 100%)",
  home:   "linear-gradient(180deg,#FFE9C7 0%,#B9E2A8 100%)",
  far:    "linear-gradient(180deg,#E9D9B8 0%,#C9A06B 100%)",
  party:  "linear-gradient(180deg,#FFE1F0 0%,#FFD27A 100%)"
};

/* ============================================================
   STORIES
   scene fields:
     type:"choice"|"lens", act (index into acts), bg, speaker,
     props:[{img,x,y,s,name,calmHide}]  (x,y = % of the stage; s = size)
     line (spoken first), pov (optional "Now YOU are…")
     choice: ask, choices:[{img,label},{img,label}], taken (0|1|null),
             who, same, diff, why, trait, grownAsk
     lens:   ask, lenses:[{k, shows, misses}], grownAsk
   ============================================================ */
var STORIES = {

  /* ------------------------------------------------------------ JONAH */
  "jonah": {
    page:"jonah-and-the-big-fish.html",
    title:"Jonah and the Big Fish", q:"Can you run away from God?",
    ref:"Jonah 1–4", theme:"feelings", art:IMG("whale"),
    cover:"linear-gradient(135deg,#7FC4F5 0%,#2B6CB0 100%)", minutes:10,
    freescripture:"https://freescripture.org/stories/jonah/",
    verse:{ t:"“I knew that You are a gracious and compassionate God, slow to anger, abounding in loving devotion…”", r:"Jonah 4:2" },
    acts:[ {name:"The Call", img:IMG("sparkles")}, {name:"The Storm", img:IMG("boat")}, {name:"The Big Fish", img:IMG("whale")}, {name:"Nineveh", img:IMG("city")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("jonah"),x:26,y:58,s:210,name:"Jonah"}, {img:IMG("sparkles"),x:52,y:30,s:120,name:"God speaks to Jonah"}, {img:IMG("city"),x:78,y:56,s:170,name:"Nineveh, the great city"} ],
        line:"God gave Jonah a job. “Go to the great city of Nineveh,” God said, “and warn the people.” But Jonah’s people feared Nineveh more than anywhere.",
        ask:"If you were Jonah, what would you do?",
        choices:[ {img:IMG("walk"),label:"Go to Nineveh"}, {img:IMG("boat"),label:"Sail far away"} ],
        taken:1, who:"Jonah chose",
        same:"So did Jonah! He went straight down to the sea and paid for a ticket on a ship going the other way.",
        diff:"That would have been brave. But Jonah went straight down to the sea and paid for a ship going the other way.",
        why:"Much later, Jonah told God why. He knew God was kind, and he didn’t want God to be kind to Nineveh.",
        trait:"mercy", grownAsk:"Why do you think Jonah didn’t want God to be kind to Nineveh?" },

      { type:"lens", act:0, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("run"),x:30,y:58,s:180,name:"Jonah, running away"}, {img:IMG("city"),x:76,y:56,s:160,name:"Nineveh, getting smaller and smaller"} ],
        line:"So Jonah ran. He never stopped to wonder if you can run away from God. (You can’t. But Jonah hadn’t worked that out yet.)",
        ask:"How do you want to understand why Jonah ran?",
        lenses:[
          { k:"emotion", shows:"Jonah’s feelings were loud: scared and angry. Loud feelings shout “Run!” before your thinking can catch up.", misses:"Feelings tell you how you feel. They can’t tell you whether running away is a good idea." },
          { k:"memory",  shows:"Jonah’s people remembered how Nineveh had hurt them. Memories are like old photos we carry everywhere.", misses:"But photos never change, and people can. Nineveh was about to change more than anyone expected." }
        ],
        grownAsk:"Is there someone you find hard to forgive because of what you remember?" },

      { type:"choice", act:1, bg:BG.storm, speaker:{img:IMG("rower"),name:"The captain"},
        props:[ {img:IMG("storm"),x:20,y:28,s:160,name:"A great big storm"}, {img:IMG("boat"),x:50,y:58,s:230,name:"The ship, rocking and rolling"}, {img:IMG("sleep"),x:66,y:34,s:96,name:"Jonah, fast asleep below deck"}, {img:IMG("wave"),x:84,y:66,s:170,name:"Waves as tall as houses"} ],
        line:"Wake up, sleepyhead! How can you sleep in a storm like this? Get up and pray to your God!",
        ask:"You know this storm is because of you. What do you do?",
        choices:[ {img:IMG("talk"),label:"Tell the truth"}, {img:IMG("zip"),label:"Stay quiet"} ],
        taken:1, who:"Jonah chose",
        same:"Jonah kept quiet too, at least at first.",
        diff:"That’s the honest thing to do. But Jonah kept quiet, at least at first.",
        why:"He knew the truth. But keeping a secret felt easier than telling it, the way hiding under the covers feels easier than getting up.",
        trait:"honesty", grownAsk:"What makes telling the truth hard sometimes?" },

      { type:"choice", act:1, bg:BG.storm, speaker:{img:IMG("rower"),name:"The sailors"},
        props:[ {img:IMG("rower"),x:24,y:60,s:200,name:"The sailors, very worried"}, {img:IMG("jonah"),x:52,y:46,s:150,name:"Jonah"}, {img:IMG("storm"),x:78,y:26,s:140,name:"The storm is getting worse"}, {img:IMG("wave"),x:84,y:70,s:160,name:"Even bigger waves"} ],
        line:"The sea is getting wilder and wilder! What should we do with you to make it calm?",
        ask:"What do you tell the sailors?",
        choices:[ {img:IMG("wave"),label:"Throw me in. It’s my fault."}, {img:IMG("shrug"),label:"You decide."} ],
        taken:0, who:"Jonah chose",
        same:"That’s just what Jonah said: “Throw me into the sea. This storm is my fault.”",
        diff:"Jonah didn’t say that. He said, “Throw me into the sea. This storm is my fault.”",
        why:"It was the first brave thing Jonah did in the whole story. It wouldn’t be the last.",
        trait:"courage", grownAsk:"When is it brave to say “It was my fault”?" },

      { type:"choice", act:1, bg:BG.storm, speaker:PIP, pov:"Now YOU are the sailors!",
        props:[ {img:IMG("rower"),x:34,y:60,s:240,name:"You, the sailors"}, {img:IMG("jonah"),x:68,y:42,s:130,name:"Jonah"}, {img:IMG("wave"),x:86,y:70,s:150,name:"Giant waves"}, {img:IMG("storm"),x:16,y:26,s:130,name:"The storm"} ],
        line:"Now you’re one of the sailors. Jonah says, “Throw me in!” But he’s a person, and you don’t want to hurt him.",
        ask:"What do you do?",
        choices:[ {img:IMG("rower"),label:"Row hard for land"}, {img:IMG("wave"),label:"Throw him in now"} ],
        taken:0, who:"The real sailors chose",
        same:"The real sailors did that too!",
        diff:"The real sailors rowed first.",
        why:"They rowed as hard as they could. Only when the storm got even worse did they pray, and let him go.",
        trait:"mercy", grownAsk:"The sailors didn’t even know Jonah’s God, but they were kind to him. What does that tell us?" },

      { type:"lens", act:2, bg:BG.sea, speaker:PIP,
        props:[ {img:IMG("whale"),x:50,y:56,s:270,name:"A very big fish"}, {img:IMG("wave"),x:14,y:70,s:150,name:"Deep, dark water"}, {img:IMG("moon"),x:86,y:24,s:100,name:"Three days and three nights"} ],
        line:"Splash! Down went Jonah. Along came a very big fish. And in went Jonah. He stayed inside for three days and three nights.",
        ask:"It’s dark inside a fish. How can Jonah know what’s happening?",
        lenses:[
          { k:"sense", shows:"Jonah couldn’t see a thing. But he could hear the water swish, and feel the fish squeeze.", misses:"Eyes and ears only tell you about what’s right next to you. In the dark, you need another way of knowing." },
          { k:"faith", shows:"Jonah prayed. He trusted that God was still with him, even inside a fish.", misses:"Trusting isn’t the same as knowing what happens next. Jonah didn’t know yet. He just trusted." }
        ],
        grownAsk:"When things feel dark or scary, what helps you know you’re not alone?" },

      { type:"choice", act:2, bg:BG.beach, speaker:PIP,
        props:[ {img:IMG("jonah"),x:32,y:58,s:200,name:"Jonah, a bit soggy"}, {img:IMG("sparkles"),x:54,y:26,s:110,name:"God speaks again"}, {img:IMG("sunrise"),x:78,y:50,s:160,name:"A brand-new morning"} ],
        line:"Then the fish spat Jonah out onto the beach. It was messy, but Jonah didn’t mind one bit. And God said again, “Go to Nineveh.”",
        ask:"Jonah ran away once. What should he do now?",
        choices:[ {img:IMG("walk"),label:"Go this time"}, {img:IMG("run"),label:"Run away again"} ],
        taken:0, who:"Jonah chose",
        same:"Jonah went this time!",
        diff:"This time, Jonah went.",
        why:"All alone, on foot, into the very city he was scared of. That took courage.",
        trait:"courage", grownAsk:"What’s something you’d like a second chance to do?" },

      { type:"choice", act:3, bg:BG.city, speaker:{img:IMG("jonah"),name:"Jonah"}, pov:"Now YOU are the king of Nineveh!",
        props:[ {img:IMG("king"),x:40,y:58,s:220,name:"You, the king"}, {img:IMG("city"),x:80,y:56,s:180,name:"Your city, Nineveh"}, {img:IMG("cow"),x:15,y:68,s:130,name:"Nineveh’s cows, listening too"}, {img:IMG("jonah"),x:62,y:34,s:100,name:"Jonah, the stranger"} ],
        line:"In forty days, Nineveh will fall!",
        ask:"A stranger says your city is in trouble. Do you listen?",
        choices:[ {img:IMG("ear"),label:"Listen, and say sorry"}, {img:IMG("stop"),label:"Ignore him"} ],
        taken:0, who:"The real king chose",
        same:"The real king listened too!",
        diff:"The real king listened.",
        why:"He climbed off his throne, sat in the dust, and told everyone (even the cows!) to stop being cruel. And God forgave the whole city.",
        trait:"humility", grownAsk:"Why is it hard to listen when someone says we’re wrong?" },

      { type:"lens", act:3, bg:BG.hot, speaker:PIP,
        props:[ {img:IMG("jonah"),x:26,y:60,s:190,name:"Jonah"}, {img:IMG("steam"),x:40,y:26,s:90,name:"Grumpy!"}, {img:IMG("city"),x:76,y:56,s:160,name:"Nineveh, forgiven"} ],
        line:"Jonah sat outside the city and was grumpy. Not the little kind of grumpy, which a nap can fix, but the big kind, which it can’t.",
        ask:"How do you want to look at Jonah being grumpy?",
        lenses:[
          { k:"reason",  shows:"Think it through: the people did wrong. Then they said sorry. Then they changed. So God forgave them. Step, step, step.", misses:"But hearts don’t always follow the steps. Jonah’s head could see it. His heart wasn’t ready yet." },
          { k:"emotion", shows:"Jonah felt it wasn’t fair. It’s hard when someone you don’t like gets a second chance.", misses:"Big feelings can make us forget something important: Jonah had just been given a second chance himself." }
        ],
        grownAsk:"Have you ever felt upset that someone else got a second chance?" },

      { type:"choice", act:3, bg:BG.hot, speaker:PIP,
        props:[ {img:IMG("jonah"),x:24,y:60,s:190,name:"Jonah"}, {img:IMG("plant"),x:60,y:58,s:140,name:"Jonah’s shady plant"}, {img:IMG("worm"),x:72,y:76,s:90,name:"A hungry worm"}, {img:IMG("sun"),x:87,y:24,s:120,name:"The hot, hot sun"} ],
        line:"God grew a plant to give Jonah some shade, and Jonah liked it very much. Then a worm came along and ate it, which didn’t help at all.",
        ask:"God asked, “You cared about one little plant. Shouldn’t I care about a whole city full of people?”",
        choices:[ {img:IMG("heart"),label:"Yes! God loves everyone"}, {img:IMG("think"),label:"I’m still thinking"} ],
        taken:null, who:"",
        same:"And that’s where the book ends. Jonah never answers!",
        diff:"And that’s where the book ends. Jonah never answers!",
        why:"So the question is still waiting, and now it’s yours. There’s no wrong answer.",
        trait:"mercy", grownAsk:"The book of Jonah ends with a question. What would you say to God?" }
    ],
    noticed:"Jonah was brave on the ship and honest with the sailors. But being kind to people who weren’t “his people” was the one thing he found really hard. Most of us have a thing like that.",
    bigIdea:{ title:"“Our people”", body:"It’s easy to be kind to people who are like us. God’s love is bigger than any group, even the people Jonah didn’t like." },
    talk:[ "Who is hard for you to be kind to?", "When were you brave, like Jonah on the ship?", "Why do you think Jonah was grumpy at the end?" ],
    calmNote:"This kids’ version softens the ending, where Jonah asks to die. Older kids can read it in full."
  },

  /* ------------------------------------------------------------ GOOD SAMARITAN */
  "good-samaritan": {
    page:"good-samaritan.html",
    title:"The Good Samaritan", q:"Who stops to help a stranger?",
    ref:"Luke 10:25–37", theme:"kind", art:IMG("donkey"),
    cover:"linear-gradient(135deg,#FFD3C2 0%,#E8836B 100%)", minutes:9,
    freescripture:"https://freescripture.org/parables/good-samaritan/",
    verse:{ t:"“The one who showed him mercy,” replied the expert in the law. Then Jesus told him, “Go and do likewise.”", r:"Luke 10:37" },
    acts:[ {name:"The Question", img:IMG("scroll")}, {name:"The Road", img:IMG("hurt")}, {name:"The Helper", img:IMG("donkey")}, {name:"The Answer", img:IMG("hearthands")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.sky, speaker:{img:IMG("teacher"),name:"A teacher of God’s law"},
        props:[ {img:IMG("teacher"),x:30,y:56,s:200,name:"A teacher of God’s law"}, {img:IMG("scroll"),x:52,y:62,s:110,name:"God’s law: love God, and love your neighbor"}, {img:IMG("home"),x:78,y:54,s:160,name:"Neighbors"} ],
        line:"I know God’s law says to love my neighbor. But who is my neighbor?",
        ask:"How would you figure out who your neighbor is?",
        lenses:[
          { k:"language", shows:"Most people think a neighbor is someone who lives right next door.", misses:"If “neighbor” only means next door, lots of people get left out." },
          { k:"memory",   shows:"You can remember real neighbors: the family next door, a friend down the street.", misses:"Memory only holds people you’ve already met. It can’t tell you about strangers." }
        ],
        grownAsk:"Who is the first person you picture when you hear the word “neighbor”?" },

      { type:"lens", act:1, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("hurt"),x:58,y:66,s:150,name:"A hurt traveler"}, {img:IMG("ninja"),x:16,y:56,s:130,name:"Robbers running away",calmHide:true}, {img:IMG("mountain"),x:84,y:44,s:170,name:"The rocky road to Jericho"} ],
        line:"Jesus told a story. A man was walking to Jericho. Robbers hurt him and took everything he had.",
        calmLine:"Jesus told a story. A man was walking to Jericho. Some robbers took his things, and he was left hurt by the road.",
        ask:"What do you notice first?",
        lenses:[
          { k:"sense",     shows:"Your eyes find the facts: an empty road, a hurt man, nobody else around.", misses:"We notice what we expect. Two people can see the same road differently." },
          { k:"intuition", shows:"A gut feeling says “Uh-oh, something is wrong!” before you can explain why.", misses:"Fast feelings can be wrong. Sometimes they come from fear, not facts." }
        ],
        grownAsk:"When should we trust a gut feeling, and when should we slow down and check?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are the priest!",
        props:[ {img:IMG("oldman"),x:24,y:52,s:180,name:"You, the priest"}, {img:IMG("hurt"),x:62,y:68,s:140,name:"The hurt man"}, {img:IMG("mountain"),x:86,y:44,s:150,name:"The lonely road"} ],
        line:"You serve God at the temple. You see a man lying by the road. The robbers might still be close.",
        ask:"What do you do?",
        choices:[ {img:IMG("kneel"),label:"Stop and help him"}, {img:IMG("walk"),label:"Cross the road and keep going"} ],
        taken:1, who:"The real priest chose",
        same:"The real priest walked past too.",
        diff:"The real priest crossed to the other side and kept walking.",
        why:"Later a temple helper did the same thing. Both of them walked right past.",
        trait:"mercy", grownAsk:"What makes it hard to stop and help someone?" },

      { type:"lens", act:1, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("oldman"),x:20,y:52,s:150,name:"The priest"}, {img:IMG("levite"),x:38,y:52,s:150,name:"The temple helper"}, {img:IMG("hurt"),x:72,y:68,s:130,name:"The hurt man"} ],
        line:"Two people who worked for God walked right past the hurt man.",
        ask:"Why might someone walk past?",
        lenses:[
          { k:"reason",  shows:"The priest had rules about staying clean for temple work. Rules help us know what to do.", misses:"You can follow a rule perfectly and still miss the point of it." },
          { k:"emotion", shows:"Fear says “Protect yourself!” The robbers might still be close.", misses:"Fear can make our world so small that we only see ourselves." }
        ],
        grownAsk:"Can a good rule ever lead to an unkind choice?" },

      { type:"choice", act:2, bg:BG.road, speaker:PIP, pov:"Now YOU are the Samaritan!",
        props:[ {img:IMG("samaritan"),x:24,y:52,s:170,name:"You, the Samaritan"}, {img:IMG("donkey"),x:44,y:62,s:150,name:"Your donkey"}, {img:IMG("hurt"),x:72,y:68,s:140,name:"The hurt man"} ],
        line:"The hurt man’s people don’t like your people. They don’t expect much from you. Then you see him lying there.",
        ask:"What do you do?",
        choices:[ {img:IMG("kneel"),label:"Stop and help him"}, {img:IMG("walk"),label:"He wouldn’t help me. Keep going."} ],
        taken:0, who:"The real Samaritan chose",
        same:"The real Samaritan stopped too!",
        diff:"The real Samaritan stopped.",
        why:"His heart went out to the man. He cleaned and wrapped his hurts and put him on his own donkey.",
        trait:"mercy", grownAsk:"Who is someone we might not expect much from? How could we be surprised?" },

      { type:"choice", act:2, bg:BG.dusk, speaker:{img:IMG("samaritan"),name:"The Samaritan"},
        props:[ {img:IMG("hotel"),x:22,y:52,s:180,name:"The inn"}, {img:IMG("samaritan"),x:50,y:56,s:150,name:"The Samaritan"}, {img:IMG("coin"),x:68,y:64,s:90,name:"Two silver coins"}, {img:IMG("amphora"),x:84,y:62,s:110,name:"Oil and wine for his hurts"} ],
        line:"I took care of him all night at the inn. Now it’s morning, and I have to leave.",
        ask:"What should the Samaritan do?",
        choices:[ {img:IMG("coin"),label:"Pay for the man’s care"}, {img:IMG("walk"),label:"Leave. He’s done enough."} ],
        taken:0, who:"The Samaritan chose",
        same:"That’s just what he did!",
        diff:"He did even more.",
        why:"He gave the innkeeper two silver coins, about two days of pay, and promised to pay for anything else.",
        trait:"loyalty", grownAsk:"What’s something kind that costs us something?" },

      { type:"choice", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("teacher"),x:26,y:56,s:190,name:"The teacher of God’s law"}, {img:IMG("oldman"),x:52,y:56,s:120,name:"The priest"}, {img:IMG("levite"),x:66,y:56,s:120,name:"The temple helper"}, {img:IMG("samaritan"),x:82,y:56,s:120,name:"The Samaritan"} ],
        line:"Jesus asked the teacher: “Which one was a neighbor to the hurt man?”",
        ask:"Which one was a neighbor?",
        choices:[ {img:IMG("kneel"),label:"The Samaritan, who helped"}, {img:IMG("oldman"),label:"The priest, who knew the rules"} ],
        taken:0, who:"The teacher answered",
        same:"The teacher agreed: “The one who showed him mercy.”",
        diff:"The teacher said: “The one who showed him mercy.”",
        why:"Then Jesus said, “Go and do likewise.” That means: you be a neighbor like that!",
        trait:"humility", grownAsk:"Who could you be a good neighbor to this week?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("hearthands"),x:50,y:52,s:180,name:"Being a neighbor"}, {img:IMG("teacher"),x:20,y:58,s:140,name:"The teacher"}, {img:IMG("samaritan"),x:80,y:58,s:140,name:"The Samaritan"} ],
        line:"The teacher asked, “Who is my neighbor?” Jesus turned it around: who acted like a neighbor?",
        ask:"How do you want to look at that?",
        lenses:[
          { k:"language", shows:"“Neighbor” stopped being a list of people. It became something you do!", misses:"Knowing the right word isn’t the same as doing it." },
          { k:"faith",    shows:"Some things you only learn by doing them. You learn mercy by showing mercy.", misses:"Knowing the story isn’t living it. The teacher knew the answer from the start." }
        ],
        grownAsk:"“Neighbor” can be an action word. How could you “neighbor” someone tomorrow?" }
    ],
    noticed:"The people who knew the most rules walked past. The one nobody expected stopped and helped.",
    bigIdea:{ title:"Neighbor is something you do", body:"A neighbor isn’t only someone who lives near you. You become a neighbor when you show mercy, even to a stranger." },
    talk:[ "Who stopped, and who walked past? Why do you think they did?", "When has someone surprising been kind to you?", "Who could you be a neighbor to this week?" ]
  },

  /* ------------------------------------------------------------ LOST SHEEP */
  "lost-sheep": {
    page:"lost-sheep.html",
    title:"The Lost Sheep", q:"Why go looking for just one?",
    ref:"Luke 15:1–7", theme:"home", art:IMG("ewe"),
    cover:"linear-gradient(135deg,#D9F2CF 0%,#7CC271 100%)", minutes:6,
    freescripture:"https://freescripture.org/parables/lost-sheep/",
    verse:{ t:"“Rejoice with me, for I have found my lost sheep!”", r:"Luke 15:6" },
    acts:[ {name:"The Grumbling", img:IMG("steam")}, {name:"One Is Missing", img:IMG("ewe")}, {name:"Found!", img:IMG("party")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.sky, speaker:{img:IMG("teacher"),name:"Some leaders"},
        props:[ {img:IMG("teacher"),x:22,y:56,s:170,name:"Grumbling leaders"}, {img:IMG("bread"),x:52,y:64,s:110,name:"Jesus eating with everyone"}, {img:IMG("hug"),x:78,y:56,s:160,name:"People others left out"} ],
        line:"This man welcomes sinners and eats with them!",
        ask:"How do you want to understand the grumbling?",
        lenses:[
          { k:"emotion", shows:"Being grumbled about makes people feel left out and unwanted.", misses:"If we only feel for one side, we might miss why the grumblers were upset." },
          { k:"reason",  shows:"The leaders thought good people should stay away from people who did wrong.", misses:"An idea can make sense and still leave people out in the cold." }
        ],
        grownAsk:"Has a rule or a group ever left you feeling left out?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are the shepherd!",
        props:[ {img:IMG("shepherd"),x:22,y:56,s:190,name:"You, the shepherd"}, {img:IMG("ewe"),x:46,y:64,s:120,name:"Your sheep"}, {img:IMG("ewe"),x:60,y:60,s:110,name:"More sheep"}, {img:IMG("ewe"),x:73,y:66,s:120,name:"So many sheep"}, {img:IMG("mountain"),x:88,y:40,s:140,name:"Rocky hills, far away"} ],
        line:"Jesus told a story. You have one hundred sheep. You count them: 97, 98, 99… One is missing!",
        ask:"It’s getting dark. What do you do?",
        choices:[ {img:IMG("mountain"),label:"Go look for the lost one"}, {img:IMG("ewe"),label:"Stay. 99 is plenty."} ],
        taken:0, who:"The shepherd chose",
        same:"That’s what the shepherd did!",
        diff:"The shepherd in Jesus’ story went looking.",
        why:"He left the 99 safe in the field and went after the one that was lost, until he found it.",
        trait:"loyalty", grownAsk:"Ninety-nine is a lot. Why does one still matter?" },

      { type:"lens", act:1, bg:BG.night, speaker:PIP, pov:"Now YOU are the lost sheep!",
        props:[ {img:IMG("ewe"),x:40,y:62,s:180,name:"You, the lost sheep"}, {img:IMG("moon"),x:80,y:24,s:100,name:"It’s getting dark"}, {img:IMG("rock"),x:70,y:68,s:120,name:"Big rocks"}, {img:IMG("wolf"),x:12,y:64,s:110,name:"A wolf, far away",calmHide:true} ],
        line:"You followed some grass, then more grass. Now you look up. Everyone is gone.",
        ask:"How can you figure out where you are?",
        lenses:[
          { k:"sense",  shows:"Look and listen: rocks, wind, and the sky getting dark.", misses:"In the dark, your eyes can’t show you everything. Some things you find another way." },
          { k:"memory", shows:"You remember your shepherd’s voice. Sheep know who is safe by their voice.", misses:"Memory can’t help with a voice you’ve never heard before." }
        ],
        grownAsk:"Whose voice could you pick out in a crowd? Why?" },

      { type:"choice", act:1, bg:BG.night, speaker:{img:IMG("shepherd"),name:"A voice in the dark"},
        props:[ {img:IMG("ewe"),x:34,y:62,s:170,name:"You, the lost sheep"}, {img:IMG("shepherd"),x:76,y:52,s:150,name:"Your shepherd, coming closer"}, {img:IMG("moon"),x:86,y:20,s:90,name:"The moon"} ],
        line:"Where are you, little one? I’m here!",
        ask:"You hear your shepherd calling. What do you do?",
        choices:[ {img:IMG("ear"),label:"Call back: “Baa! I’m here!”"}, {img:IMG("rock"),label:"Stay hidden by the rock"} ],
        taken:null, who:"",
        same:"Jesus’ story doesn’t tell us!",
        diff:"Jesus’ story doesn’t tell us!",
        why:"But it does tell us this: the shepherd kept looking until he found it. Loud or quiet, you get found.",
        trait:"courage", grownAsk:"When you feel lost or scared, how can you let someone know?" },

      { type:"choice", act:2, bg:BG.field, speaker:PIP, pov:"Now YOU are the shepherd again!",
        props:[ {img:IMG("shepherd"),x:34,y:54,s:190,name:"The shepherd"}, {img:IMG("ewe"),x:58,y:64,s:140,name:"The lost sheep, found!"}, {img:IMG("sunrise"),x:84,y:40,s:130,name:"Morning"} ],
        line:"There it is! The lost sheep, tired and scared.",
        ask:"What do you do with the sheep?",
        choices:[ {img:IMG("hug"),label:"Carry it home on my shoulders"}, {img:IMG("stop"),label:"Scold it for running off"} ],
        taken:0, who:"The shepherd chose",
        same:"That’s just what he did!",
        diff:"The shepherd didn’t scold.",
        why:"He lifted it onto his shoulders, full of joy, and carried it all the way home.",
        trait:"mercy", grownAsk:"When you’ve wandered off or messed up, what do you hope people will do?" },

      { type:"choice", act:2, bg:BG.party, speaker:{img:IMG("shepherd"),name:"The shepherd"},
        props:[ {img:IMG("party"),x:20,y:40,s:130,name:"A party!"}, {img:IMG("shepherd"),x:44,y:56,s:170,name:"The happy shepherd"}, {img:IMG("ewe"),x:64,y:64,s:130,name:"The found sheep"}, {img:IMG("clap"),x:84,y:52,s:120,name:"Friends cheering"} ],
        line:"Rejoice with me, for I have found my lost sheep!",
        ask:"Jesus said heaven has a party when one lost person comes back to God. Why just one?",
        choices:[ {img:IMG("hearthands"),label:"Because every one matters"}, {img:IMG("think"),label:"I’m still wondering"} ],
        taken:null, who:"",
        same:"That’s a big question!",
        diff:"That’s a big question!",
        why:"Jesus’ answer: there is more joy in heaven over one person who turns back than over ninety-nine who don’t need to.",
        trait:"loyalty", grownAsk:"Why do you think Jesus ended this story with a party?" }
    ],
    noticed:"The shepherd didn’t count the lost sheep as “just one.” He went looking, and when he found it, he didn’t scold. He celebrated.",
    bigIdea:{ title:"Nobody is too small to be looked for", body:"Some people thought the lost were not worth the trouble. Jesus’ story says every single one matters, and finding them is worth a party." },
    talk:[ "Have you ever lost something special? How did it feel to find it?", "Who might feel lost or left out at school?", "Why didn’t the shepherd scold the sheep?" ]
  },

  /* ------------------------------------------------------------ PRODIGAL SON */
  "prodigal-son": {
    page:"prodigal-son.html",
    title:"The Son Who Came Home", q:"Can you come home after running away?",
    ref:"Luke 15:11–32", theme:"home", art:IMG("home"),
    cover:"linear-gradient(135deg,#FFE3B0 0%,#9BCB7E 100%)", minutes:10,
    freescripture:"https://freescripture.org/parables/prodigal-son/",
    verse:{ t:"“…his father saw him and was filled with compassion. He ran to his son, embraced him, and kissed him.”", r:"Luke 15:20" },
    acts:[ {name:"Leaving", img:IMG("moneybag")}, {name:"Far Away", img:IMG("pig")}, {name:"Coming Home", img:IMG("home")}, {name:"The Brother", img:IMG("brother")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are the younger son!",
        props:[ {img:IMG("son"),x:26,y:56,s:180,name:"You, the younger son"}, {img:IMG("moneybag"),x:48,y:64,s:110,name:"Your share of the family money"}, {img:IMG("oldman"),x:74,y:54,s:170,name:"Your father"} ],
        line:"Jesus told a story. A father had two sons. The younger one asked for his share of the family money, right now.",
        ask:"Your father gives it to you. What do you do?",
        choices:[ {img:IMG("moneybag"),label:"Leave and have fun far away"}, {img:IMG("home"),label:"Stay home and save it"} ],
        taken:0, who:"The younger son chose",
        same:"The younger son left too!",
        diff:"The younger son packed up and left.",
        why:"He went to a faraway country and spent all his money on wild living. Soon it was all gone.",
        trait:"restraint", grownAsk:"What’s hard about waiting for something you really want?" },

      { type:"lens", act:1, bg:BG.far, speaker:PIP,
        props:[ {img:IMG("tears"),x:28,y:54,s:150,name:"The son, hungry and sad"}, {img:IMG("pig"),x:56,y:64,s:140,name:"The pigs he had to feed"}, {img:IMG("pig"),x:78,y:66,s:110,name:"More pigs"} ],
        line:"Then there was no food in that land. He took a job feeding pigs, and he was so hungry.",
        ask:"How do you want to understand how he feels?",
        lenses:[
          { k:"sense",  shows:"His tummy growls. Even pig food looks good. His body tells him something is wrong.", misses:"Hunger tells him he needs food. It can’t tell him how to fix things." },
          { k:"memory", shows:"He remembers home: even his father’s workers have plenty to eat!", misses:"Memory can make home look perfect. He still has to be brave and go back." }
        ],
        grownAsk:"What do you miss most about home when you’re away?" },

      { type:"choice", act:1, bg:BG.far, speaker:{img:IMG("son"),name:"The younger son"},
        props:[ {img:IMG("son"),x:30,y:56,s:170,name:"The younger son"}, {img:IMG("pig"),x:60,y:66,s:110,name:"The pigs"}, {img:IMG("home"),x:84,y:46,s:130,name:"Home, far away"} ],
        line:"I will go home and tell my father, “I have done wrong. Let me be one of your workers.”",
        ask:"Should he go home?",
        choices:[ {img:IMG("walk"),label:"Go home and say sorry"}, {img:IMG("tears"),label:"Stay. I’m too ashamed."} ],
        taken:0, who:"The younger son chose",
        same:"He went home too!",
        diff:"He decided to go home.",
        why:"He practiced what he would say all the way: “I’m not good enough to be your son anymore.”",
        trait:"humility", grownAsk:"Is it hard for you to say sorry? What makes it easier?" },

      { type:"choice", act:2, bg:BG.home, speaker:PIP, pov:"Now YOU are the father!",
        props:[ {img:IMG("oldman"),x:24,y:54,s:180,name:"You, the father"}, {img:IMG("home"),x:50,y:48,s:140,name:"Your home"}, {img:IMG("walk"),x:82,y:58,s:120,name:"Someone far away on the road"} ],
        line:"Every day you look down the road. Today you see someone far away. It’s your son!",
        ask:"What do you do?",
        choices:[ {img:IMG("run"),label:"Run to him"}, {img:IMG("stop"),label:"Wait. Let him say sorry first."} ],
        taken:0, who:"The father chose",
        same:"The father ran too!",
        diff:"The father ran to him.",
        why:"He was filled with love. He hugged and kissed his son before he could even finish saying sorry.",
        trait:"mercy", grownAsk:"How does it feel to be welcomed back after you messed up?" },

      { type:"lens", act:2, bg:BG.party, speaker:{img:IMG("oldman"),name:"The father"},
        props:[ {img:IMG("robe"),x:20,y:56,s:130,name:"The best robe"}, {img:IMG("ring"),x:38,y:62,s:100,name:"A ring for his finger"}, {img:IMG("party"),x:60,y:40,s:120,name:"A big party"}, {img:IMG("music"),x:82,y:52,s:120,name:"Music and dancing"} ],
        line:"Bring the best robe and a ring! Let’s have a party! My son was lost and is found!",
        ask:"How do you want to understand the party?",
        lenses:[
          { k:"emotion",     shows:"Joy! The father’s love was bigger than what his son did wrong.", misses:"Joy can forget that someone else feels left out. Who might that be?" },
          { k:"imagination", shows:"Imagine being the son: you came home expecting trouble, and got a party!", misses:"Imagining is a guess. We still have to see what really happens next." }
        ],
        grownAsk:"Why do you think the father threw a party instead of a punishment?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP, pov:"Now YOU are the older brother!",
        props:[ {img:IMG("brother"),x:24,y:54,s:170,name:"You, the older brother"}, {img:IMG("steam"),x:40,y:28,s:90,name:"Angry!"}, {img:IMG("home"),x:70,y:50,s:150,name:"The house, full of music"}, {img:IMG("music"),x:86,y:28,s:90,name:"Party music"} ],
        line:"You worked hard all day. Now you hear music. A party, for your brother who wasted everything!",
        ask:"What do you do?",
        choices:[ {img:IMG("steam"),label:"Stay outside, angry"}, {img:IMG("party"),label:"Go in and join the party"} ],
        taken:0, who:"The older brother chose",
        same:"The older brother was angry too.",
        diff:"The older brother stayed outside, angry.",
        why:"He told his father: “I did everything right, and you never threw me a party!”",
        trait:"humility", grownAsk:"Have you ever felt like someone else got a reward you deserved?" },

      { type:"lens", act:3, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("brother"),x:24,y:54,s:160,name:"The older brother"}, {img:IMG("oldman"),x:52,y:54,s:160,name:"The father"}, {img:IMG("home"),x:80,y:50,s:140,name:"The party inside"} ],
        line:"The father came outside to talk to his angry son.",
        ask:"Was the party fair? How do you want to look at it?",
        lenses:[
          { k:"reason",    shows:"Think it through: the older brother worked hard. It makes sense that he wants a party too.", misses:"Fairness thinking can forget that love isn’t a prize you earn." },
          { k:"intuition", shows:"Your gut might say, “Hey, that’s not fair!” That feeling is real.", misses:"Gut feelings are fast. They can miss what the father sees." }
        ],
        grownAsk:"Is love something you earn, or something you’re given?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:{img:IMG("oldman"),name:"The father"},
        props:[ {img:IMG("oldman"),x:30,y:54,s:170,name:"The father"}, {img:IMG("brother"),x:56,y:54,s:150,name:"The older brother"}, {img:IMG("party"),x:82,y:40,s:110,name:"The party, still going"} ],
        line:"Son, you are always with me, and all that is mine is yours. Your brother was lost and is found!",
        ask:"If you were the older brother, what would you do now?",
        choices:[ {img:IMG("party"),label:"Go in and celebrate"}, {img:IMG("think"),label:"I’m still thinking"} ],
        taken:null, who:"",
        same:"Jesus’ story ends right here!",
        diff:"Jesus’ story ends right here!",
        why:"We never find out if the older brother went in. That question is for you.",
        trait:"mercy", grownAsk:"If you were the older brother, would you go in? Why or why not?" }
    ],
    noticed:"Both sons got lost in different ways. One ran far away. One stayed home but felt far from his father’s heart. The father went out to both of them.",
    bigIdea:{ title:"Lost and found", body:"You can always come home. The father’s love didn’t depend on what either son did. It was already waiting." },
    talk:[ "Which son are you more like sometimes? Why?", "How does our family welcome someone back after a fight?", "Why did the father go outside to the older brother too?" ]
  }
};

/* Order on the shelf, plus stories still being made */
var STORY_ORDER = ["jonah","good-samaritan","lost-sheep","prodigal-son"];
var COMING_SOON = [
  { title:"David and Goliath",        q:"What makes someone brave?",                         theme:"brave",    art:IMG("rock") },
  { title:"Noah’s Big Boat",          q:"Can you trust when you can’t see the end?",         theme:"trust",    art:IMG("rainbow") },
  { title:"Daniel and the Lions",     q:"Would you keep praying if it were against the rules?", theme:"brave", art:IMG("lion") },
  { title:"The Mustard Seed",         q:"Can something tiny grow into something big?",       theme:"trust",    art:IMG("seedling") },
  { title:"Queen Esther Speaks Up",   q:"Would you speak up if it were scary?",              theme:"brave",    art:IMG("princess") },
  { title:"Ruth Stays",               q:"What does it mean to stick with someone?",          theme:"kind",     art:IMG("hearthands") },
  { title:"Joseph and His Brothers",  q:"Can you forgive someone who hurt you?",             theme:"feelings", art:IMG("rice") }
];
