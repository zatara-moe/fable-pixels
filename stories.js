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
  honesty:   { name:"Honesty",      img:IMG("speech") },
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
  party:  "linear-gradient(180deg,#FFE1F0 0%,#FFD27A 100%)",
  stable: "linear-gradient(180deg,#34386E 0%,#B88A55 100%)",
  palace: "linear-gradient(180deg,#F3E1FF 0%,#EBC27A 100%)",
  harvest:"linear-gradient(180deg,#FFF3CF 0%,#E6C05E 100%)",
  dawn:   "linear-gradient(180deg,#FFC9A8 0%,#FFF1C2 100%)"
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
    cover:"linear-gradient(135deg,#CDEBFF 0%,#6AA6E4 100%)", minutes:10,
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
        props:[ {img:IMG("storm"),x:20,y:28,s:160,name:"A great big storm"}, {img:IMG("boat"),x:50,y:58,s:230,name:"The ship, rocking and rolling"}, {img:IMG("jonahsleep"),x:64,y:50,s:110,name:"Jonah, fast asleep below deck"}, {img:IMG("wave"),x:84,y:66,s:170,name:"Waves as tall as houses"} ],
        line:"Wake up, sleepyhead! How can you sleep in a storm like this? Get up and pray to your God!",
        ask:"You know this storm is because of you. What do you do?",
        choices:[ {img:IMG("speech"),label:"Tell the truth"}, {img:IMG("zip"),label:"Stay quiet"} ],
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
        props:[ {img:IMG("jonah"),x:32,y:58,s:200,name:"Jonah, a bit soggy"}, {img:IMG("sparkles"),x:54,y:26,s:110,name:"God speaks again"}, {img:IMG("sun"),x:78,y:50,s:160,name:"A brand-new morning"} ],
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
        props:[ {img:IMG("jonahgrump"),x:26,y:60,s:190,name:"Jonah, grumpy!"}, {img:IMG("city"),x:76,y:56,s:160,name:"Nineveh, forgiven"} ],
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
    ref:"Luke 10:25–37", theme:"kind", art:IMG("traveler"),
    cover:"linear-gradient(135deg,#FFD3C2 0%,#E8836B 100%)", minutes:9,
    freescripture:"https://freescripture.org/parables/good-samaritan/",
    verse:{ t:"“The one who showed him mercy,” replied the expert in the law. Then Jesus told him, “Go and do likewise.”", r:"Luke 10:37" },
    acts:[ {name:"The Question", img:IMG("scroll")}, {name:"The Road", img:IMG("traveler")}, {name:"The Helper", img:IMG("donkey")}, {name:"The Answer", img:IMG("hearthands")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.sky, speaker:{img:IMG("lawteacher"),name:"A teacher of God’s law"},
        props:[ {img:IMG("lawteacher"),x:30,y:56,s:200,name:"A teacher of God’s law"}, {img:IMG("scroll"),x:52,y:62,s:110,name:"God’s law: love God, and love your neighbor"}, {img:IMG("home"),x:78,y:54,s:160,name:"Neighbors"} ],
        line:"I know God’s law says to love my neighbor as myself. But tell me, who exactly is my neighbor?",
        ask:"How would you figure out who your neighbor is?",
        lenses:[
          { k:"language", shows:"Most people think “neighbor” means the family next door. It’s a word with a fence around it.", misses:"But fences keep people out. If “neighbor” only means next door, lots of people end up on the other side." },
          { k:"memory",   shows:"You can remember real neighbors: the lady with the dog, the boy down the street.", misses:"Memory only holds people you’ve already met. It can’t tell you anything about strangers." }
        ],
        grownAsk:"Who is the first person you picture when you hear the word “neighbor”?" },

      { type:"lens", act:1, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("traveler"),x:58,y:66,s:150,name:"A hurt traveler"}, {img:IMG("run"),x:16,y:56,s:130,name:"Robbers running away",calmHide:true}, {img:IMG("mountain"),x:84,y:44,s:170,name:"The rocky road to Jericho"} ],
        line:"So Jesus told a story. Once a man was walking the lonely road down to Jericho. Robbers jumped out, took everything, and left him hurt.",
        calmLine:"So Jesus told a story. Once a man was walking the lonely road down to Jericho. Some robbers took his things and left him hurt by the road.",
        ask:"What do you notice first?",
        lenses:[
          { k:"sense",     shows:"Your eyes find the facts first: an empty road, a hurt man, and nobody else around.", misses:"But we often see what we expect to see. Two people can look at the same road and notice different things." },
          { k:"intuition", shows:"A gut feeling says “Uh-oh!” before your thinking has even had time to catch up.", misses:"Fast feelings can be wrong. Sometimes they come from fear instead of facts." }
        ],
        grownAsk:"When should we trust a gut feeling, and when should we slow down and check?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are the priest!",
        props:[ {img:IMG("priest"),x:24,y:52,s:180,name:"You, the priest"}, {img:IMG("traveler"),x:62,y:68,s:140,name:"The hurt man"}, {img:IMG("mountain"),x:86,y:44,s:150,name:"The lonely road"} ],
        line:"Now you’re a priest who serves God at the temple. You see a man lying by the road. The robbers might still be nearby.",
        ask:"What do you do?",
        choices:[ {img:IMG("kneel"),label:"Stop and help him"}, {img:IMG("walk"),label:"Cross the road and keep going"} ],
        taken:1, who:"The real priest chose",
        same:"The real priest walked past too.",
        diff:"The real priest crossed to the other side of the road and kept walking.",
        why:"Later, a temple helper came along and did exactly the same thing. Two people who worked for God, and both walked right past.",
        trait:"mercy", grownAsk:"What makes it hard to stop and help someone?" },

      { type:"lens", act:1, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("priest"),x:20,y:52,s:150,name:"The priest"}, {img:IMG("levite"),x:38,y:52,s:150,name:"The temple helper"}, {img:IMG("traveler"),x:72,y:68,s:130,name:"The hurt man"} ],
        line:"Two people walked right past the hurt man. Maybe they had good reasons. Maybe they didn’t. Jesus doesn’t say.",
        ask:"Why might someone walk past?",
        lenses:[
          { k:"reason",  shows:"The priest had rules about staying clean for his temple work. Rules are like a map. They help us know which way to go.", misses:"But you can follow a map perfectly and still walk right past the place you were meant to stop." },
          { k:"emotion", shows:"Fear whispers, “Keep yourself safe!” And the robbers might still have been close.", misses:"Fear can shrink your world until the only person left in it is you." }
        ],
        grownAsk:"Can a good rule ever lead to an unkind choice?" },

      { type:"choice", act:2, bg:BG.road, speaker:PIP, pov:"Now YOU are the Samaritan!",
        props:[ {img:IMG("samaritan"),x:24,y:52,s:170,name:"You, the Samaritan"}, {img:IMG("donkey"),x:44,y:62,s:150,name:"Your donkey"}, {img:IMG("traveler"),x:72,y:68,s:140,name:"The hurt man"} ],
        line:"Now you’re a Samaritan. The hurt man’s people don’t like your people one bit. And there he is, lying by the road.",
        ask:"What do you do?",
        choices:[ {img:IMG("kneel"),label:"Stop and help him"}, {img:IMG("walk"),label:"He wouldn’t help me. Keep going."} ],
        taken:0, who:"The real Samaritan chose",
        same:"The real Samaritan stopped too!",
        diff:"The real Samaritan stopped.",
        why:"His heart went out to the man. He poured oil and wine on his hurts, wrapped them up, and lifted him onto his own donkey.",
        trait:"mercy", grownAsk:"Who is someone we might not expect much from? How could we be surprised?" },

      { type:"choice", act:2, bg:BG.dusk, speaker:{img:IMG("samaritan"),name:"The Samaritan"},
        props:[ {img:IMG("hut"),x:22,y:52,s:180,name:"The inn"}, {img:IMG("samaritan"),x:50,y:56,s:150,name:"The Samaritan"}, {img:IMG("coin"),x:68,y:64,s:90,name:"Two silver coins"}, {img:IMG("amphora"),x:84,y:62,s:110,name:"Oil and wine for his hurts"} ],
        line:"I stayed with him all night at the inn. Now it’s morning, and I have to be on my way.",
        ask:"What should the Samaritan do?",
        choices:[ {img:IMG("coin"),label:"Pay for the man’s care"}, {img:IMG("walk"),label:"Leave. He’s done enough."} ],
        taken:0, who:"The Samaritan chose",
        same:"That’s just what he did!",
        diff:"He did even more than that.",
        why:"He gave the innkeeper two silver coins, about two days of pay, and said, “If it costs more, I’ll pay you when I come back.”",
        trait:"loyalty", grownAsk:"What’s something kind that costs us something?" },

      { type:"choice", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("lawteacher"),x:26,y:56,s:190,name:"The teacher of God’s law"}, {img:IMG("priest"),x:52,y:56,s:120,name:"The priest"}, {img:IMG("levite"),x:66,y:56,s:120,name:"The temple helper"}, {img:IMG("samaritan"),x:82,y:56,s:120,name:"The Samaritan"} ],
        line:"When the story was over, Jesus asked the teacher, “Which of these three was a neighbor to the man who was hurt?”",
        ask:"Which one was a neighbor?",
        choices:[ {img:IMG("kneel"),label:"The Samaritan, who helped"}, {img:IMG("priest"),label:"The priest, who knew the rules"} ],
        taken:0, who:"The teacher answered",
        same:"The teacher agreed: “The one who showed him mercy.”",
        diff:"The teacher answered, “The one who showed him mercy.”",
        why:"Then Jesus said, “Go and do likewise.” That means: now it’s your turn to be that kind of neighbor.",
        trait:"humility", grownAsk:"Who could you be a good neighbor to this week?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("hearthands"),x:50,y:52,s:180,name:"Being a neighbor"}, {img:IMG("lawteacher"),x:20,y:58,s:140,name:"The teacher"}, {img:IMG("samaritan"),x:80,y:58,s:140,name:"The Samaritan"} ],
        line:"Did you notice? The teacher asked, “Who is my neighbor?” But Jesus turned the question around: who acted like a neighbor?",
        ask:"How do you want to look at that?",
        lenses:[
          { k:"language", shows:"Jesus turned the word inside out, like a sock. “Neighbor” stopped being a list of people and became something you do.", misses:"Knowing the right word isn’t the same as doing it. A word can sit in your head and never get up to help anyone." },
          { k:"faith",    shows:"Some things you only learn by doing them. You learn mercy by showing mercy, the way you learn to swim by swimming.", misses:"Knowing the story isn’t living it. The teacher knew the right answer before the story even began." }
        ],
        grownAsk:"“Neighbor” can be an action word. How could you “neighbor” someone tomorrow?" }
    ],
    noticed:"The people who knew the most rules walked right past. The one nobody expected much from stopped and helped. Jesus often tells stories like that.",
    bigIdea:{ title:"Neighbor is something you do", body:"A neighbor isn’t only someone who lives near you. You become a neighbor when you show mercy, even to a stranger." },
    talk:[ "Who stopped, and who walked past? Why do you think they did?", "When has someone surprising been kind to you?", "Who could you be a neighbor to this week?" ]
  ,
    calmNote:"Robbers hurt a man, but we never show it happening: he is already lying by the road when the story reaches him, and calm mode says it more gently. The priest and the temple helper walk past, and like Jesus, we don’t say why. Luke 10:25–37 is the whole story.",},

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
      { type:"lens", act:0, bg:BG.sky, speaker:{img:IMG("lawteacher"),name:"Some leaders"},
        props:[ {img:IMG("lawteacher"),x:22,y:56,s:170,name:"Grumbling leaders"}, {img:IMG("bread"),x:52,y:64,s:110,name:"Jesus eating with everyone"}, {img:IMG("brothers"),x:78,y:56,s:160,name:"People others left out"} ],
        line:"This man welcomes sinners and eats with them!",
        ask:"How do you want to understand the grumbling?",
        lenses:[
          { k:"emotion", shows:"Being grumbled about feels like being left outside in the rain while everyone else is warm indoors.", misses:"If we only feel for one side, we might never find out why the grumblers were upset." },
          { k:"reason",  shows:"The leaders had an idea: good people should stay away from people who do wrong. It sounded sensible to them.", misses:"But an idea can make perfect sense and still leave people out in the cold." }
        ],
        grownAsk:"Has a rule or a group ever left you feeling left out?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are the shepherd!",
        props:[ {img:IMG("shepherd"),x:22,y:56,s:190,name:"You, the shepherd"}, {img:IMG("ewe"),x:46,y:64,s:120,name:"Your sheep"}, {img:IMG("ewe"),x:60,y:60,s:110,name:"More sheep"}, {img:IMG("ewe"),x:73,y:66,s:120,name:"So many sheep"}, {img:IMG("mountain"),x:88,y:40,s:140,name:"Rocky hills, far away"} ],
        line:"So Jesus told a story. Now you’re a shepherd with a hundred sheep. You count them: ninety-seven, ninety-eight, ninety-nine… One is missing!",
        ask:"It’s getting dark. What do you do?",
        choices:[ {img:IMG("mountain"),label:"Go look for the lost one"}, {img:IMG("ewe"),label:"Stay. Ninety-nine is plenty."} ],
        taken:0, who:"The shepherd chose",
        same:"That’s just what the shepherd did!",
        diff:"The shepherd in Jesus’ story went looking.",
        why:"He left the ninety-nine safe in the field and went after the lost one, and he didn’t stop until he found it.",
        trait:"loyalty", grownAsk:"Ninety-nine is a lot. Why does one still matter?" },

      { type:"lens", act:1, bg:BG.night, speaker:PIP, pov:"Now YOU are the lost sheep!",
        props:[ {img:IMG("ewe"),x:40,y:62,s:180,name:"You, the lost sheep"}, {img:IMG("moon"),x:80,y:24,s:100,name:"It’s getting dark"}, {img:IMG("rock"),x:70,y:68,s:120,name:"Big rocks"}, {img:IMG("wolf"),x:12,y:64,s:110,name:"A wolf, far away",calmHide:true} ],
        line:"Now you’re the lost sheep. You followed some nice grass, then nicer grass, then the nicest grass of all. Now you look up. Everyone is gone.",
        ask:"How can you figure out where you are?",
        lenses:[
          { k:"sense",  shows:"Look and listen: rocks, wind, and a sky getting darker and darker.", misses:"In the dark, your eyes can’t show you everything. Some things you have to find another way." },
          { k:"memory", shows:"You remember your shepherd’s voice. Sheep know who is safe by the sound of their voice.", misses:"Memory can’t help with a voice you’ve never heard. New voices take time to learn." }
        ],
        grownAsk:"Whose voice could you pick out in a crowd? Why?" },

      { type:"choice", act:1, bg:BG.night, speaker:{img:IMG("shepherd"),name:"A voice in the dark"},
        props:[ {img:IMG("ewe"),x:34,y:62,s:170,name:"You, the lost sheep"}, {img:IMG("shepherd"),x:76,y:52,s:150,name:"Your shepherd, coming closer"}, {img:IMG("moon"),x:86,y:20,s:90,name:"The moon"} ],
        line:"Where are you, little one? I’m here! I’m coming!",
        ask:"You hear your shepherd calling. What do you do?",
        choices:[ {img:IMG("ear"),label:"Call back: “Baa! I’m here!”"}, {img:IMG("rock"),label:"Stay hidden by the rock"} ],
        taken:null, who:"",
        same:"Jesus’ story doesn’t tell us!",
        diff:"Jesus’ story doesn’t tell us!",
        why:"But it does tell us this: the shepherd kept looking until he found it. Loud or quiet, brave or scared, you get found.",
        trait:"courage", grownAsk:"When you feel lost or scared, how can you let someone know?" },

      { type:"choice", act:2, bg:BG.field, speaker:PIP, pov:"Now YOU are the shepherd again!",
        props:[ {img:IMG("shepherd"),x:34,y:54,s:190,name:"The shepherd"}, {img:IMG("ewe"),x:58,y:64,s:140,name:"The lost sheep, found!"}, {img:IMG("sun"),x:84,y:40,s:130,name:"Morning"} ],
        line:"And there it is! The lost sheep, tired and scared and a little bit muddy.",
        ask:"What do you do with the sheep?",
        choices:[ {img:IMG("hugface"),label:"Carry it home on my shoulders"}, {img:IMG("stop"),label:"Scold it for running off"} ],
        taken:0, who:"The shepherd chose",
        same:"That’s just what he did!",
        diff:"The shepherd didn’t scold, not even a little.",
        why:"He lifted the sheep onto his shoulders, full of joy, and carried it all the way home.",
        trait:"mercy", grownAsk:"When you’ve wandered off or messed up, what do you hope people will do?" },

      { type:"choice", act:2, bg:BG.party, speaker:{img:IMG("shepherd"),name:"The shepherd"},
        props:[ {img:IMG("party"),x:20,y:40,s:130,name:"A party!"}, {img:IMG("shepherd"),x:44,y:56,s:170,name:"The happy shepherd"}, {img:IMG("ewe"),x:64,y:64,s:130,name:"The found sheep"}, {img:IMG("clap"),x:84,y:52,s:120,name:"Friends cheering"} ],
        line:"Rejoice with me, for I have found my lost sheep!",
        ask:"Jesus said heaven has a party when one lost person comes back to God. Why just one?",
        choices:[ {img:IMG("hearthands"),label:"Because every one matters"}, {img:IMG("think"),label:"I’m still wondering"} ],
        taken:null, who:"",
        same:"That’s a big question!",
        diff:"That’s a big question!",
        why:"Jesus said there is more joy in heaven over one person who turns back to God than over ninety-nine who don’t need to.",
        trait:"loyalty", grownAsk:"Why do you think Jesus ended this story with a party?" }
    ],
    noticed:"The shepherd didn’t think of the lost sheep as “just one.” He went looking, and when he found it, he didn’t scold. He threw a party.",
    bigIdea:{ title:"Nobody is too small to be looked for", body:"Some people thought the lost were not worth the trouble. Jesus’ story says every single one matters, and finding them is worth a party." },
    talk:[ "Have you ever lost something special? How did it feel to find it?", "Who might feel lost or left out at school?", "Why didn’t the shepherd scold the sheep?" ]
  ,
    calmNote:"A wolf is far off in the dark while the sheep is lost; calm mode leaves it out. The sheep is found tired and muddy, never hurt. Luke 15:1–7 is the whole story, including the grumbling that made Jesus tell it.",},

  /* ------------------------------------------------------------ PRODIGAL SON */
  "prodigal-son": {
    page:"prodigal-son.html",
    title:"The Son Who Came Home", q:"Can you come home after running away?",
    ref:"Luke 15:11–32", theme:"home", art:IMG("home"),
    cover:"linear-gradient(135deg,#FFE3B0 0%,#9BCB7E 100%)", minutes:10,
    freescripture:"https://freescripture.org/parables/prodigal-son/",
    verse:{ t:"“…his father saw him and was filled with compassion. He ran to his son, embraced him, and kissed him.”", r:"Luke 15:20" },
    acts:[ {name:"Leaving", img:IMG("moneybag")}, {name:"Far Away", img:IMG("pig")}, {name:"Coming Home", img:IMG("home")}, {name:"The Brother", img:IMG("olderbro")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are the younger son!",
        props:[ {img:IMG("son"),x:26,y:56,s:180,name:"You, the younger son"}, {img:IMG("moneybag"),x:48,y:64,s:110,name:"Your share of the family money"}, {img:IMG("father"),x:74,y:54,s:170,name:"Your father"} ],
        line:"So Jesus told a story. A father had two sons. One day the younger son said, “Give me my share of the family money. Right now.”",
        ask:"Your father gives it to you. What do you do?",
        choices:[ {img:IMG("moneybag"),label:"Leave and have fun far away"}, {img:IMG("home"),label:"Stay home and save it"} ],
        taken:0, who:"The younger son chose",
        same:"The younger son left too!",
        diff:"The younger son packed up and left.",
        why:"He went to a country far away and spent every last coin on wild living. Soon there was nothing left at all.",
        trait:"restraint", grownAsk:"What’s hard about waiting for something you really want?" },

      { type:"lens", act:1, bg:BG.far, speaker:PIP,
        props:[ {img:IMG("sonsad"),x:28,y:54,s:150,name:"The son, hungry and sad"}, {img:IMG("pig"),x:56,y:64,s:140,name:"The pigs he had to feed"}, {img:IMG("pig"),x:78,y:66,s:110,name:"More pigs"} ],
        line:"Then a famine came, which means there was no food anywhere. He took a job feeding pigs, and he was hungrier than the pigs.",
        ask:"How do you want to understand how he feels?",
        lenses:[
          { k:"sense",  shows:"His tummy growls so loudly the pigs look up. His body is telling him something has gone very wrong.", misses:"Hunger can tell him he needs food. It can’t tell him how to fix the mess he’s in." },
          { k:"memory", shows:"He remembers home, where even his father’s workers have more than enough to eat.", misses:"Memory can make home look perfect. He still has to be brave enough to walk back." }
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
        why:"All the way there, he practiced what he would say: “I’m not good enough to be your son anymore.”",
        trait:"humility", grownAsk:"Is it hard for you to say sorry? What makes it easier?" },

      { type:"choice", act:2, bg:BG.home, speaker:PIP, pov:"Now YOU are the father!",
        props:[ {img:IMG("father"),x:24,y:54,s:180,name:"You, the father"}, {img:IMG("home"),x:50,y:48,s:140,name:"Your home"}, {img:IMG("walk"),x:82,y:58,s:120,name:"Someone far away on the road"} ],
        line:"Now you’re the father. Every day you look down the road. And today, far, far away, you see someone. It’s your son!",
        ask:"What do you do?",
        choices:[ {img:IMG("run"),label:"Run to him"}, {img:IMG("stop"),label:"Wait. Let him say sorry first."} ],
        taken:0, who:"The father chose",
        same:"The father ran too!",
        diff:"The father ran to him.",
        why:"His heart was full of love. He threw his arms around his son and kissed him, before the son could even finish saying sorry.",
        trait:"mercy", grownAsk:"How does it feel to be welcomed back after you messed up?" },

      { type:"lens", act:2, bg:BG.party, speaker:{img:IMG("father"),name:"The father"},
        props:[ {img:IMG("royalrobe"),x:20,y:56,s:130,name:"The best robe"}, {img:IMG("ring"),x:38,y:62,s:100,name:"A ring for his finger"}, {img:IMG("party"),x:60,y:40,s:120,name:"A big party"}, {img:IMG("music"),x:82,y:52,s:120,name:"Music and dancing"} ],
        line:"Quick! Bring the best robe and a ring! Let’s have a feast! My son was lost, and now he is found!",
        ask:"How do you want to understand the party?",
        lenses:[
          { k:"emotion",     shows:"Joy! The father’s love was bigger than anything his son had done wrong.", misses:"Joy can be so loud that we don’t notice someone standing outside, feeling left out. Who might that be?" },
          { k:"imagination", shows:"Imagine being the son: you walk home expecting a scolding, and you get a party instead!", misses:"Imagining is a good guess, but only a guess. We still have to see what really happens next." }
        ],
        grownAsk:"Why do you think the father threw a party instead of a punishment?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP, pov:"Now YOU are the older brother!",
        props:[ {img:IMG("brotherangry"),x:24,y:54,s:170,name:"You, the older brother. Angry!"}, {img:IMG("home"),x:70,y:50,s:150,name:"The house, full of music"}, {img:IMG("music"),x:86,y:28,s:90,name:"Party music"} ],
        line:"Now you’re the older brother. You worked hard in the fields all day. You come home and hear music. A party, for your brother!",
        ask:"What do you do?",
        choices:[ {img:IMG("steam"),label:"Stay outside, angry"}, {img:IMG("party"),label:"Go in and join the party"} ],
        taken:0, who:"The older brother chose",
        same:"The older brother was angry too.",
        diff:"The older brother stayed outside, angry.",
        why:"He told his father, “I did everything right, and you never threw me a party!” He had a point. Or did he?",
        trait:"humility", grownAsk:"Have you ever felt like someone else got a reward you deserved?" },

      { type:"lens", act:3, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("olderbro"),x:24,y:54,s:160,name:"The older brother"}, {img:IMG("father"),x:52,y:54,s:160,name:"The father"}, {img:IMG("home"),x:80,y:50,s:140,name:"The party inside"} ],
        line:"The father didn’t wait for his angry son to come inside. He went out to talk to him.",
        ask:"Was the party fair? How do you want to look at it?",
        lenses:[
          { k:"reason",    shows:"Think it through: the older brother worked hard. It makes sense that he’d want a party too.", misses:"Fairness-thinking can forget something: love isn’t a prize you win. It’s a gift you’re given." },
          { k:"intuition", shows:"Your gut might say, “Hey, that’s not fair!” That feeling is real, and it’s okay to have it.", misses:"Gut feelings are fast. They can miss what the father sees: two sons, and enough love for both." }
        ],
        grownAsk:"Is love something you earn, or something you’re given?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:{img:IMG("father"),name:"The father"},
        props:[ {img:IMG("father"),x:30,y:54,s:170,name:"The father"}, {img:IMG("olderbro"),x:56,y:54,s:150,name:"The older brother"}, {img:IMG("party"),x:82,y:40,s:110,name:"The party, still going"} ],
        line:"Son, you are always with me, and all that is mine is yours. Your brother was lost and is found!",
        ask:"If you were the older brother, what would you do now?",
        choices:[ {img:IMG("party"),label:"Go in and celebrate"}, {img:IMG("think"),label:"I’m still thinking"} ],
        taken:null, who:"",
        same:"And that’s where Jesus’ story ends!",
        diff:"And that’s where Jesus’ story ends!",
        why:"We never find out if the older brother went in. That question is still waiting, and now it’s yours.",
        trait:"mercy", grownAsk:"If you were the older brother, would you go in? Why or why not?" }
    ],
    noticed:"Both sons got lost in different ways. One ran far away. One stayed home but felt far from his father’s heart. And the father went out to both of them.",
    bigIdea:{ title:"Lost and found", body:"You can always come home. The father’s love didn’t depend on what either son did. It was already waiting." },
    talk:[ "Which son are you more like sometimes? Why?", "How does our family welcome someone back after a fight?", "Why did the father go outside to the older brother too?" ]
  ,
    calmNote:"The younger son spends all his money and goes hungry feeding pigs. Luke says he wasted it on “wild living” (15:13); we leave the details out. The story ends the way Luke ends it: the father pleading with the older brother, and we never find out whether he went in. Luke 15:11–32.",},

  /* ------------------------------------------------------------ DAVID AND GOLIATH */
  "david": {
    page:"david-and-goliath.html",
    title:"David and Goliath", q:"What makes someone brave?",
    ref:"1 Samuel 16–17", theme:"brave", art:IMG("giant"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#E8935A 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/david-and-goliath/",
    verse:{ t:"“…For man sees the outward appearance, but the Lord sees the heart.”", r:"1 Samuel 16:7" },
    acts:[ {name:"The Choosing", img:IMG("crown")}, {name:"The Giant", img:IMG("giant")}, {name:"The Shepherd", img:IMG("ewe")}, {name:"The Battle", img:IMG("rock")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are Samuel!",
        props:[ {img:IMG("samuel"),x:20,y:56,s:170,name:"You, Samuel"}, {img:IMG("eliab"),x:46,y:52,s:190,name:"Eliab, the tall oldest brother"}, {img:IMG("david"),x:76,y:60,s:130,name:"David, the youngest, out with the sheep"}, {img:IMG("ewe"),x:89,y:70,s:90,name:"David’s sheep"} ],
        line:"Now you’re Samuel. God sent you to choose a new king from Jesse’s sons. The oldest, Eliab, is tall and strong. He looks just like a king.",
        ask:"Which son would you choose?",
        choices:[ {img:IMG("eliab"),label:"Tall, strong Eliab"}, {img:IMG("david"),label:"The youngest, out with the sheep"} ],
        taken:1, who:"God chose",
        same:"That’s who God chose!",
        diff:"Samuel thought so too, at first. But God chose the youngest.",
        why:"His name was David, and he was out looking after the sheep. Nobody had even thought to invite him.",
        trait:"humility", grownAsk:"Why do you think God chose the youngest brother?" },

      { type:"lens", act:0, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("samuel"),x:22,y:56,s:160,name:"Samuel"}, {img:IMG("david"),x:52,y:58,s:160,name:"David"}, {img:IMG("heart"),x:78,y:44,s:120,name:"What God sees: the heart"} ],
        line:"God told Samuel, “People look at how someone looks on the outside. But I look at the heart.”",
        ask:"How do you want to look at who should be king?",
        lenses:[
          { k:"sense", shows:"Your eyes see the outside: who is tall, who is strong, who looks like a king.", misses:"Eyes can’t see what’s inside a person: whether they’re kind, or brave, or true." },
          { k:"faith", shows:"Trusting God means believing he can see what we can’t, even in the youngest brother.", misses:"Trusting God doesn’t mean we understand his choices right away. Samuel had to wait and see." }
        ],
        grownAsk:"What is something people can’t see about you just by looking?" },

      { type:"choice", act:1, bg:BG.far, speaker:{img:IMG("giant"),name:"Goliath"}, pov:"Now YOU are one of King Saul’s soldiers!",
        props:[ {img:IMG("helmet"),x:20,y:62,s:150,name:"You, a soldier"}, {img:IMG("swords"),x:46,y:36,s:100,name:"Swords and spears"}, {img:IMG("giant"),x:74,y:48,s:280,name:"Goliath, a giant warrior"} ],
        line:"I defy the armies of Israel! Send me a man to fight!",
        ask:"Now you’re a soldier. The giant shouts this every day. What do you do?",
        choices:[ {img:IMG("helmet"),label:"Stay back with everyone else"}, {img:IMG("swords"),label:"Step forward to fight"} ],
        taken:0, who:"The real soldiers chose",
        same:"The real soldiers stayed back too.",
        diff:"The real soldiers stayed back.",
        why:"Every morning and every evening for forty days, the giant shouted. And every time, the whole army was too scared to answer.",
        trait:"courage", grownAsk:"What makes it hard to be the first one to step up?" },

      { type:"choice", act:1, bg:BG.far, speaker:{img:IMG("eliab"),name:"Eliab, David’s big brother"},
        props:[ {img:IMG("david"),x:26,y:58,s:170,name:"David, bringing food for his brothers"}, {img:IMG("eliab"),x:56,y:54,s:170,name:"Eliab, cross with David"}, {img:IMG("giant"),x:86,y:42,s:150,name:"The giant, far away"} ],
        line:"Why did you come down here? You just want to watch the battle!",
        ask:"Your big brother is cross with you. What do you do?",
        choices:[ {img:IMG("walk"),label:"Go home like he says"}, {img:IMG("speech"),label:"Keep asking about the giant"} ],
        taken:1, who:"David chose",
        same:"David kept going too!",
        diff:"David didn’t go home.",
        why:"He said, “Can’t I even ask a question?” Then he turned away and kept asking, until King Saul heard about him.",
        trait:"restraint", grownAsk:"How do you stay calm when someone talks down to you?" },

      { type:"lens", act:2, bg:BG.field, speaker:{img:IMG("david"),name:"David"},
        props:[ {img:IMG("david"),x:28,y:58,s:170,name:"David"}, {img:IMG("ewe"),x:52,y:66,s:120,name:"His father’s sheep"}, {img:IMG("lion"),x:72,y:50,s:120,name:"A lion"}, {img:IMG("bear"),x:88,y:62,s:110,name:"A bear"} ],
        line:"When I looked after my father’s sheep, a lion and a bear came. God helped me save the sheep. God will help me now.",
        ask:"How do you want to understand David’s courage?",
        lenses:[
          { k:"memory",    shows:"David remembered the lion and the bear. Remembering how God helped before gave him courage now.", misses:"A giant isn’t a lion. Memories help, but every new day is a little bit different." },
          { k:"intuition", shows:"Something inside David said, “I can do this,” before anyone else believed him.", misses:"A gut feeling can be wrong. David didn’t only trust his gut. He trusted God." }
        ],
        grownAsk:"When has remembering something hard you got through helped you be brave?" },

      { type:"choice", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("saul"),x:22,y:56,s:170,name:"King Saul"}, {img:IMG("helmet"),x:48,y:46,s:110,name:"The king’s heavy helmet"}, {img:IMG("shield"),x:62,y:62,s:110,name:"A heavy coat of armor"}, {img:IMG("david"),x:82,y:58,s:150,name:"David, wobbling"} ],
        line:"King Saul put his own armor on David: a bronze helmet, a heavy coat and a big sword. David could hardly walk!",
        ask:"What should David do?",
        choices:[ {img:IMG("helmet"),label:"Wear the king’s armor"}, {img:IMG("rock"),label:"Take it off and be himself"} ],
        taken:1, who:"David chose",
        same:"That’s what David did!",
        diff:"David took it off.",
        why:"He said, “I can’t walk in these.” Then he picked five smooth stones from the stream and took his shepherd’s sling.",
        trait:"honesty", grownAsk:"When have you tried to be like someone else? How did it feel?" },

      { type:"choice", act:3, bg:BG.far, speaker:{img:IMG("david"),name:"David"},
        props:[ {img:IMG("david"),x:24,y:60,s:150,name:"David"}, {img:IMG("rock"),x:40,y:72,s:80,name:"Five smooth stones"}, {img:IMG("giant"),x:72,y:46,s:280,name:"Goliath, coming closer"} ],
        line:"You come at me with a sword and a spear. But I come in the name of the Lord.",
        ask:"The giant is coming closer. What do you do?",
        choices:[ {img:IMG("run"),label:"Run away"}, {img:IMG("rock"),label:"Run toward him"} ],
        taken:1, who:"David chose",
        same:"David ran toward him too!",
        diff:"David ran toward him.",
        why:"He put one stone in his sling and let it fly. It hit the giant right on the forehead, and down he fell. Thud!",
        trait:"courage", grownAsk:"What’s a “giant” you’ve faced? What helped you?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("david"),x:36,y:58,s:170,name:"David"}, {img:IMG("rock"),x:56,y:70,s:80,name:"One small stone"}, {img:IMG("crown"),x:76,y:40,s:110,name:"One day, David would be king"} ],
        line:"Everyone thought this battle was about who was biggest. David knew better. He said, “The battle belongs to the Lord.”",
        ask:"How do you want to understand how David won?",
        lenses:[
          { k:"reason", shows:"Think it through: a sling throws a stone very fast. David used what he was good at, instead of what everyone else used.", misses:"Thinking only about slings and stones misses what David said: he was trusting God, not just his aim." },
          { k:"faith",  shows:"David trusted God more than he feared the giant.", misses:"Trusting God didn’t mean David pretended to be big. He stayed small, and that was okay." }
        ],
        grownAsk:"Is being brave the same as not being scared?" }
    ],
    noticed:"Everyone looked at the giant and saw how big he was. David looked at the same giant and saw how big God was.",
    bigIdea:{ title:"God looks at the heart", body:"People notice how tall, strong or grown-up someone looks. God sees what’s inside. Small people can do brave things." },
    talk:[ "What makes someone brave?", "What can people not see about you just by looking?", "What feels like a “giant” in your life right now?" ],
    calmNote:"This kids’ version ends when Goliath falls. It leaves out the more violent details of 1 Samuel 17."
  },

  /* ------------------------------------------------------------ THE FIRST CHRISTMAS */
  "christmas": {
    page:"the-first-christmas.html",
    title:"The First Christmas", q:"Why would a King be born in a stable?",
    ref:"Luke 1–2; Matthew 2", theme:"trust", art:IMG("star"),
    cover:"linear-gradient(135deg,#E6E8FF 0%,#8A90DC 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/the-birth-of-jesus/",
    verse:{ t:"“Do not be afraid! For behold, I bring you good news of great joy that will be for all the people: Today in the city of David a Savior has been born to you. He is Christ the Lord!”", r:"Luke 2:10–11" },
    acts:[ {name:"The Angel", img:IMG("glow")}, {name:"The Journey", img:IMG("donkey")}, {name:"The Shepherds", img:IMG("ewe")}, {name:"The Star", img:IMG("star")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:{img:IMG("glow"),name:"The angel Gabriel"}, pov:"Now YOU are Mary!",
        props:[ {img:IMG("mary"),x:28,y:58,s:190,name:"You, Mary"}, {img:IMG("glow"),x:66,y:40,s:170,name:"The angel Gabriel"}, {img:IMG("houses"),x:86,y:70,s:110,name:"Nazareth, a small town"} ],
        line:"Do not be afraid, Mary. God is very pleased with you. You will have a baby boy, and you will name him Jesus.",
        ask:"An angel just gave you very surprising news. What would you do first?",
        choices:[ {img:IMG("think"),label:"Ask a question"}, {img:IMG("kneel"),label:"Say yes right away"} ],
        taken:0, who:"Mary chose",
        same:"Mary asked a question too!",
        diff:"Mary asked a question first.",
        why:"She asked, “How can this be?” The angel explained that God would do it. Then Mary said, “I am the Lord’s servant.”",
        trait:"honesty", grownAsk:"Is it okay to ask God questions? Why do you think so?" },

      { type:"lens", act:0, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("mary"),x:30,y:58,s:180,name:"Mary"}, {img:IMG("thought"),x:58,y:36,s:110,name:"So many questions"}, {img:IMG("heart"),x:80,y:58,s:110,name:"Mary’s yes"} ],
        line:"Mary said yes, even though she didn’t know how it would all work out. She didn’t have the whole map. Just the next step.",
        ask:"How do you want to look at Mary’s yes?",
        lenses:[
          { k:"faith",    shows:"Trusting God can mean saying yes to the next step, even before you can see the whole path.", misses:"Trust doesn’t make the questions disappear. Mary kept wondering about these things for years." },
          { k:"language", shows:"Mary chose one word for herself: servant. Some words are like doors. Once you say them, you’ve walked through.", misses:"One word can’t hold everything Mary felt. She was probably brave and nervous at the very same time." }
        ],
        grownAsk:"When have you said yes to something before you knew how it would turn out?" },

      { type:"choice", act:1, bg:BG.road, speaker:{img:IMG("joseph"),name:"Joseph"},
        props:[ {img:IMG("joseph"),x:22,y:56,s:170,name:"Joseph"}, {img:IMG("mary"),x:44,y:58,s:160,name:"Mary, the baby coming soon"}, {img:IMG("donkey"),x:66,y:64,s:130,name:"A donkey. The Bible doesn’t say if they had one, but it seems like a good idea."}, {img:IMG("houses"),x:88,y:46,s:100,name:"Bethlehem, far away"} ],
        line:"The emperor wants everyone counted in their family’s hometown. Mine is Bethlehem. It’s a long way, and the baby is coming soon.",
        ask:"It’s a long, hard trip. What would you do?",
        choices:[ {img:IMG("home"),label:"Go alone and come back"}, {img:IMG("walk"),label:"Go together"} ],
        taken:1, who:"Joseph and Mary chose",
        same:"They went together too!",
        diff:"They went together.",
        why:"Joseph didn’t leave Mary behind. They traveled about ninety miles together, all the way to Bethlehem.",
        trait:"loyalty", grownAsk:"Who sticks with you on hard days?" },

      { type:"choice", act:1, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("hut"),x:22,y:50,s:150,name:"The inn. Full!"}, {img:IMG("joseph"),x:48,y:58,s:140,name:"Joseph"}, {img:IMG("mary"),x:64,y:60,s:140,name:"Mary"}, {img:IMG("cow"),x:86,y:64,s:120,name:"Where the animals sleep"} ],
        line:"When they got to Bethlehem, the town was full. There was no room for them at the inn. And the baby was coming that night.",
        ask:"There’s no room anywhere. What would you do?",
        choices:[ {img:IMG("hut"),label:"Keep looking for a nice room"}, {img:IMG("cow"),label:"Stay where the animals sleep"} ],
        taken:1, who:"Mary and Joseph chose",
        same:"That’s where they stayed!",
        diff:"They stayed where they could.",
        why:"Jesus was born that night. Mary wrapped him in cloths and laid him in a manger, a box that animals eat hay from.",
        trait:"humility", grownAsk:"Why do you think God’s Son was born in such a plain place?" },

      { type:"lens", act:1, bg:BG.stable, speaker:PIP,
        props:[ {img:IMG("mary"),x:24,y:56,s:150,name:"Mary"}, {img:IMG("manger"),x:50,y:68,s:120,name:"The manger, full of hay"}, {img:IMG("glow"),x:50,y:50,s:90,name:"Baby Jesus, fast asleep"}, {img:IMG("joseph"),x:74,y:56,s:140,name:"Joseph"}, {img:IMG("cow"),x:90,y:66,s:100,name:"A sleepy cow"} ],
        line:"The King that God promised was sleeping in a feeding box, with animals for neighbors. Nobody in town even knew.",
        ask:"How do you want to look at the manger?",
        lenses:[
          { k:"sense",       shows:"Your eyes see a tired family, some hay and a sleepy cow. Nothing special at all.", misses:"Eyes only see the outside. The most important thing in that stable didn’t look important at all." },
          { k:"imagination", shows:"Imagine it: the smell of hay, a cow’s warm breath, a tiny baby yawning. Imagining helps you feel like you were there.", misses:"Careful! The Bible never mentions a cow. Imagination fills in gaps, and sometimes it fills them with things that weren’t there." }
        ],
        grownAsk:"What do you picture when you think of that night? Which parts are in the Bible?" },

      { type:"choice", act:2, bg:BG.night, speaker:{img:IMG("glow"),name:"An angel"}, pov:"Now YOU are a shepherd!",
        props:[ {img:IMG("shepherd"),x:22,y:58,s:170,name:"You, a shepherd"}, {img:IMG("ewe"),x:42,y:70,s:100,name:"Your sheep"}, {img:IMG("glow"),x:70,y:36,s:200,name:"An angel, shining bright"} ],
        line:"Do not be afraid! I bring you good news of great joy for all the people. Today a Savior has been born to you.",
        ask:"Now you’re a shepherd. It’s the middle of the night. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Stay with the sheep"}, {img:IMG("run"),label:"Hurry to Bethlehem"} ],
        taken:1, who:"The shepherds chose",
        same:"The shepherds hurried too!",
        diff:"The shepherds hurried off.",
        why:"First the whole sky filled with angels praising God. When they left, the shepherds said, “Let’s go and see!” And off they ran.",
        trait:"courage", grownAsk:"Why do you think the angels told shepherds first?" },

      { type:"choice", act:2, bg:BG.stable, speaker:PIP, pov:"Now YOU are Mary!",
        props:[ {img:IMG("shepherd"),x:18,y:58,s:140,name:"The shepherds"}, {img:IMG("speech"),x:34,y:36,s:90,name:"Everyone talking at once"}, {img:IMG("manger"),x:56,y:68,s:110,name:"The manger"}, {img:IMG("glow"),x:56,y:52,s:80,name:"Baby Jesus"}, {img:IMG("mary"),x:80,y:58,s:160,name:"You, Mary"} ],
        line:"The shepherds found the baby, just like the angel said. They told everyone what they had seen, and everyone was amazed.",
        ask:"Everyone is talking about your baby. What do you do?",
        choices:[ {img:IMG("speech"),label:"Join in the talking"}, {img:IMG("heart"),label:"Think quietly about it"} ],
        taken:1, who:"Mary chose",
        same:"Mary chose the quiet too.",
        diff:"Mary chose the quiet.",
        why:"The Bible says Mary treasured all these things and thought about them in her heart. Some things are too big to talk about right away.",
        trait:"restraint", grownAsk:"Where do you like to go when you need to think quietly?" },

      { type:"lens", act:3, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("magi"),x:24,y:58,s:160,name:"Wise men from the east"}, {img:IMG("camel"),x:50,y:64,s:140,name:"A camel for the long trip"}, {img:IMG("star"),x:78,y:30,s:130,name:"The new star"} ],
        line:"Far to the east, some wise men saw a new star. They believed it meant a new king was born, so they set off to find him.",
        ask:"How did the wise men find the way?",
        lenses:[
          { k:"reason", shows:"Think it through: a new star means a new king. Kings live in palaces. So go to the capital and ask. Step, step, step.", misses:"Good thinking took them to the palace in Jerusalem. But the baby wasn’t there. They still had to ask for directions." },
          { k:"memory", shows:"The priests in Jerusalem remembered an old promise: a ruler would come from little Bethlehem. Old words pointed to the right town.", misses:"The priests remembered the words, but not one of them walked down the road to Bethlehem to see." }
        ],
        grownAsk:"Why do you think the priests knew where to look, but didn’t go?" },

      { type:"choice", act:3, bg:BG.city, speaker:{img:IMG("herod"),name:"King Herod"}, pov:"Now YOU are one of the wise men!",
        props:[ {img:IMG("herod"),x:22,y:54,s:170,name:"King Herod"}, {img:IMG("magi"),x:52,y:58,s:150,name:"You, a wise man"}, {img:IMG("gift"),x:70,y:68,s:100,name:"Gifts: gold, frankincense and myrrh"}, {img:IMG("star"),x:86,y:28,s:110,name:"The star"} ],
        line:"Go and find the child. When you find him, come back and tell me where he is, so I can worship him too.",
        ask:"You found the baby! Now, what about the king’s request?",
        choices:[ {img:IMG("crown"),label:"Go back and tell the king"}, {img:IMG("walk"),label:"Go home another way"} ],
        taken:1, who:"The wise men chose",
        same:"That’s what the wise men did!",
        diff:"The wise men went home another way.",
        why:"They bowed down to Jesus and gave him gold, frankincense and myrrh. Then God warned them in a dream not to go back to Herod.",
        trait:"courage", grownAsk:"How do you know when someone isn’t telling you the whole truth?" }
    ],
    noticed:"The biggest news in the world arrived quietly: to a young woman in a small town, to shepherds on the night shift, to a baby in a feeding box. God’s biggest gift came in the plainest wrapping.",
    bigIdea:{ title:"God came close", body:"Jesus wasn’t born in a palace. He was born where anyone could come and see him: shepherds, wise men from far away, and you." },
    talk:[ "Why do you think God’s Son was born in such a plain place?", "Who were the first visitors? Why them?", "What would you have brought as a gift?" ],
    calmNote:"This kids’ version ends when the wise men go home. It leaves out King Herod’s cruelty and the family’s escape to Egypt (Matthew 2:13–18)."
  },

  /* ------------------------------------------------------------ ESTHER */
  "esther": {
    page:"queen-esther.html",
    title:"Queen Esther Speaks Up", q:"Would you speak up if it were scary?",
    ref:"Esther 2–8", theme:"brave", art:IMG("princess"),
    cover:"linear-gradient(135deg,#F3E1FF 0%,#C98BD8 100%)", minutes:10,
    freescripture:"https://freescripture.org/stories/esther/",
    verse:{ t:"“…And who knows if perhaps you have come to the kingdom for such a time as this?”", r:"Esther 4:14" },
    acts:[ {name:"The New Queen", img:IMG("crown")}, {name:"The Plot", img:IMG("scroll")}, {name:"The Door", img:IMG("door")}, {name:"The Dinner", img:IMG("amphora")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.palace, speaker:{img:IMG("mordecai"),name:"Mordecai, Esther’s cousin"}, pov:"Now YOU are Esther!",
        props:[ {img:IMG("princess"),x:26,y:58,s:180,name:"You, Esther"}, {img:IMG("crown"),x:48,y:34,s:100,name:"The queen’s crown"}, {img:IMG("mordecai"),x:74,y:58,s:170,name:"Mordecai, who raised you"} ],
        line:"Esther, the king has chosen you to be queen! But don’t tell anyone at the palace that you are Jewish. Not yet.",
        ask:"Your cousin asks you to keep a secret. What do you do?",
        choices:[ {img:IMG("zip"),label:"Keep the secret"}, {img:IMG("megaphone"),label:"Tell everyone"} ],
        taken:0, who:"Esther chose",
        same:"Esther kept it too.",
        diff:"Esther kept the secret, for now.",
        why:"Mordecai had raised her like his own daughter, and she trusted him. But this secret wouldn’t stay a secret forever.",
        trait:"loyalty", grownAsk:"What’s the difference between keeping a secret and telling a lie?" },

      { type:"choice", act:1, bg:BG.city, speaker:{img:IMG("haman"),name:"Haman, the king’s top official"}, pov:"Now YOU are Mordecai!",
        props:[ {img:IMG("mordecai"),x:24,y:58,s:160,name:"You, Mordecai"}, {img:IMG("bow"),x:48,y:66,s:100,name:"Everyone else, bowing"}, {img:IMG("haman"),x:74,y:54,s:190,name:"Haman, very pleased with himself"} ],
        line:"The king made me his most important official. Everyone must bow down to me when I walk by!",
        ask:"Everyone bows to Haman. Do you?",
        choices:[ {img:IMG("bow"),label:"Bow like everyone else"}, {img:IMG("shield"),label:"Stay standing"} ],
        taken:1, who:"Mordecai chose",
        same:"Mordecai stayed standing too.",
        diff:"Mordecai stayed standing.",
        why:"The Bible doesn’t say exactly why. Mordecai told the other officials that he was Jewish. And Haman was furious.",
        trait:"courage", grownAsk:"Is it ever right not to do what everyone else is doing?" },

      { type:"lens", act:1, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("hamanangry"),x:26,y:56,s:180,name:"Haman, angry"}, {img:IMG("scroll"),x:66,y:60,s:120,name:"A terrible new law"}, {img:IMG("ring"),x:86,y:62,s:90,name:"The king’s ring, to seal the law"} ],
        line:"Haman was so angry at one man that he made a terrible plan against all of Mordecai’s people. He talked the king into signing it.",
        calmLine:"Haman was so angry at one man that he made a plan against all of Mordecai’s people. He talked the king into signing it.",
        ask:"How do you want to understand Haman?",
        lenses:[
          { k:"emotion",  shows:"Feel it: Haman’s anger grew and grew, like a fire that keeps finding more to burn.", misses:"Feelings can get so big they push out thinking. Anger at one man made Haman want to hurt thousands." },
          { k:"language", shows:"Name it: Haman never told the king who the people were. He just called them “a certain people.”", misses:"Leaving out names made it easier to be cruel. And the king signed the law without asking a single question." }
        ],
        grownAsk:"Why is it easier to be unkind to people when you don’t know their names?" },

      { type:"choice", act:2, bg:BG.palace, speaker:{img:IMG("mordecai"),name:"Mordecai"}, pov:"Now YOU are Esther!",
        props:[ {img:IMG("princess"),x:24,y:58,s:170,name:"You, Esther"}, {img:IMG("door"),x:56,y:52,s:170,name:"The door to the king’s room"}, {img:IMG("mordecai"),x:84,y:62,s:130,name:"Mordecai"} ],
        line:"Go to the king and ask him to save our people. Who knows? Maybe you became queen for a time just like this.",
        ask:"Going to the king without being invited is against the law. It’s dangerous. What do you do?",
        choices:[ {img:IMG("lock"),label:"Stay safe and quiet"}, {img:IMG("door"),label:"Go to the king"} ],
        taken:1, who:"Esther chose",
        same:"Esther chose to go too!",
        diff:"Esther chose to go.",
        why:"She asked her people to fast with her for three days. Then she said, “I will go to the king, even though it is against the law.”",
        trait:"courage", grownAsk:"Why do you think Esther asked others to fast with her first?" },

      { type:"lens", act:2, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("princess"),x:30,y:58,s:170,name:"Esther"}, {img:IMG("hourglass"),x:56,y:44,s:100,name:"Three days of waiting"}, {img:IMG("door"),x:80,y:56,s:150,name:"The door"} ],
        line:"For three days Esther didn’t eat. Then she put on her royal robes and walked toward the king’s door.",
        ask:"How do you want to look at Esther’s courage?",
        lenses:[
          { k:"imagination", shows:"Imagine it: your heart thumping, the long hallway, the guards, the king looking up. Imagining helps you feel how brave she was.", misses:"Imagining the worst can make you freeze. Esther couldn’t let her imagination decide for her." },
          { k:"faith",       shows:"Here’s a surprise: the book of Esther never once says the word God. But Esther fasted, and trusted something bigger than herself.", misses:"Trusting didn’t tell Esther how it would end. She walked in not knowing what would happen." }
        ],
        grownAsk:"What helps you be brave when you don’t know how something will turn out?" },

      { type:"choice", act:3, bg:BG.palace, speaker:{img:IMG("xerxes"),name:"King Xerxes"},
        props:[ {img:IMG("xerxes"),x:26,y:54,s:180,name:"King Xerxes"}, {img:IMG("crown"),x:26,y:26,s:80,name:"His gold scepter meant: you may come in"}, {img:IMG("princess"),x:66,y:58,s:170,name:"Queen Esther"} ],
        line:"Queen Esther! What do you want? I’ll give it to you, even up to half my kingdom!",
        ask:"The king held out his gold scepter. You’re safe! Now what do you do?",
        choices:[ {img:IMG("speech"),label:"Tell him everything right now"}, {img:IMG("bread"),label:"Invite him to dinner first"} ],
        taken:1, who:"Esther chose",
        same:"That’s what Esther did!",
        diff:"Esther waited.",
        why:"She invited the king and Haman to dinner. Then to another dinner. Esther was choosing the right moment, carefully.",
        trait:"restraint", grownAsk:"When is waiting for the right moment a smart thing to do?" },

      { type:"choice", act:3, bg:BG.night, speaker:PIP, pov:"Now YOU are Haman!",
        props:[ {img:IMG("xerxes"),x:22,y:56,s:160,name:"The king, wide awake"}, {img:IMG("scroll"),x:42,y:64,s:100,name:"The palace record book"}, {img:IMG("haman"),x:66,y:56,s:160,name:"You, Haman"}, {img:IMG("royalrobe"),x:88,y:52,s:100,name:"A royal robe"} ],
        line:"One night the king couldn’t sleep. He read in the palace records that Mordecai had once saved his life, and nobody had ever thanked him.",
        ask:"The king asks you, “How should I honor a man I’m pleased with?” You think he means you! What do you say?",
        choices:[ {img:IMG("royalrobe"),label:"A royal robe and a parade"}, {img:IMG("coin"),label:"A small thank-you gift"} ],
        taken:0, who:"Haman chose",
        same:"Haman said that too!",
        diff:"Haman asked for a lot more.",
        why:"Then the king said, “Great! Go and do all that for Mordecai.” Haman had to lead his enemy through town on the king’s horse.",
        trait:"humility", grownAsk:"Why do you think Haman was sure the honor was for him?" },

      { type:"choice", act:3, bg:BG.palace, speaker:{img:IMG("princess"),name:"Queen Esther"},
        props:[ {img:IMG("princess"),x:24,y:58,s:170,name:"Queen Esther"}, {img:IMG("amphora"),x:44,y:68,s:90,name:"The dinner"}, {img:IMG("xerxes"),x:62,y:54,s:160,name:"The king"}, {img:IMG("haman"),x:86,y:58,s:140,name:"Haman, getting nervous"} ],
        line:"If it pleases the king, spare my life and the lives of my people. Someone has planned to destroy us.",
        ask:"The king asks, “Who would do such a thing?” What does Esther do?",
        choices:[ {img:IMG("shrug"),label:"Say nothing, to stay safe"}, {img:IMG("megaphone"),label:"Name him"} ],
        taken:1, who:"Esther chose",
        same:"Esther named him too!",
        diff:"Esther named him.",
        why:"She pointed and said, “This wicked Haman!” Then the king made a new law so Esther’s people could protect themselves, and they were saved.",
        trait:"honesty", grownAsk:"Why is telling the truth sometimes the bravest thing?" },

      { type:"lens", act:3, bg:BG.party, speaker:PIP,
        props:[ {img:IMG("princess"),x:24,y:58,s:160,name:"Queen Esther"}, {img:IMG("mordecai"),x:46,y:60,s:140,name:"Mordecai"}, {img:IMG("party"),x:70,y:42,s:110,name:"A party called Purim"}, {img:IMG("scroll"),x:88,y:64,s:100,name:"Esther’s story, read out loud"} ],
        line:"Esther’s people still celebrate every year with a feast called Purim. They read her story out loud, and make noise whenever Haman’s name comes up!",
        ask:"How do you want to look back at Esther’s story?",
        lenses:[
          { k:"memory", shows:"Remember it: every year at Purim, families tell Esther’s story again, so nobody forgets how they were saved.", misses:"Retold stories can turn people into all-hero or all-villain. Esther was scared too. That’s part of the story." },
          { k:"reason", shows:"Think it through: one brave choice, then a careful plan, then the truth at the right moment. Step, step, step.", misses:"Esther couldn’t plan everything. A king who couldn’t sleep was not part of her plan." }
        ],
        grownAsk:"Which part of Esther’s story would you want to remember?" }
    ],
    noticed:"Esther started out keeping quiet, and for a while that was okay. But when it really mattered, the queen who kept a secret became the queen who told the truth.",
    bigIdea:{ title:"Your voice matters", body:"Esther was scared and spoke up anyway. Sometimes you are in just the right place, at just the right time, to help someone." },
    talk:[ "When is it hard to speak up?", "Is keeping quiet always wrong? When is it okay?", "Who could you speak up for?" ],
    calmNote:"This kids’ version ends when the king saves Esther’s people. It leaves out Haman’s punishment and the battles in Esther 7–9."
  },

  /* ------------------------------------------------------------ RUTH */
  "ruth": {
    page:"ruth-and-naomi.html",
    title:"Ruth Stays", q:"What does it mean to stick with someone?",
    ref:"Ruth 1–4", theme:"kind", art:IMG("ruth"),
    cover:"linear-gradient(135deg,#FFF1C9 0%,#E2B55A 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/ruth-and-naomi/",
    verse:{ t:"“…For wherever you go, I will go, and wherever you live, I will live; your people will be my people, and your God will be my God.”", r:"Ruth 1:16" },
    acts:[ {name:"The Road", img:IMG("walk")}, {name:"The Field", img:IMG("rice")}, {name:"The Gate", img:IMG("sandal")}, {name:"The Family", img:IMG("baby")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.far, speaker:{img:IMG("naomi"),name:"Naomi"}, pov:"Now YOU are Ruth!",
        props:[ {img:IMG("naomi"),x:22,y:56,s:170,name:"Naomi, your mother-in-law"}, {img:IMG("ruth"),x:48,y:58,s:160,name:"You, Ruth"}, {img:IMG("orpah"),x:72,y:58,s:150,name:"Orpah, going home"}, {img:IMG("houses"),x:90,y:46,s:90,name:"Bethlehem, far away"} ],
        line:"My husband and my sons have died, and I’m going home to Bethlehem. Go back to your mothers, my daughters. May the Lord be kind to you.",
        calmLine:"Very sad things have happened in my family, and I’m going home to Bethlehem. Go back to your mothers, my daughters.",
        ask:"Orpah kisses Naomi goodbye and goes home. What do you do?",
        choices:[ {img:IMG("home"),label:"Go back home too"}, {img:IMG("walk"),label:"Stay with Naomi"} ],
        taken:1, who:"Ruth chose",
        same:"Ruth stayed too!",
        diff:"Ruth stayed with Naomi.",
        why:"Ruth said, “Where you go, I will go. Your people will be my people, and your God will be my God.”",
        trait:"loyalty", grownAsk:"What does it mean to stick with someone?" },

      { type:"lens", act:0, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("naomi"),x:28,y:56,s:170,name:"Naomi"}, {img:IMG("tears"),x:50,y:36,s:90,name:"A sad heart"}, {img:IMG("ruth"),x:72,y:58,s:150,name:"Ruth, right beside her"} ],
        line:"In Bethlehem, the women said, “Can this be Naomi?” She said, “Don’t call me Naomi. Call me Mara.” Mara means bitter.",
        ask:"How do you want to understand Naomi?",
        lenses:[
          { k:"emotion",  shows:"Feel it: Naomi was so sad that it felt like her whole name should change.", misses:"Big sadness can make it hard to see who’s still with you. Ruth was standing right there." },
          { k:"language", shows:"Name it: Naomi means pleasant. Mara means bitter. Naomi picked a name to match how she felt inside.", misses:"A name can tell how you feel today, but not how you’ll feel later. By the end of the story, everyone called her Naomi again." }
        ],
        grownAsk:"When you feel very sad, what helps you notice the people who are with you?" },

      { type:"choice", act:1, bg:BG.harvest, speaker:{img:IMG("ruth"),name:"Ruth"},
        props:[ {img:IMG("ruth"),x:26,y:58,s:170,name:"Ruth"}, {img:IMG("rice"),x:54,y:62,s:130,name:"Barley left behind by the harvesters"}, {img:IMG("sun"),x:84,y:24,s:100,name:"A hot sun"} ],
        line:"Let me go to the fields and pick up the leftover grain. Maybe someone will be kind to me.",
        ask:"You and Naomi are hungry. Picking up leftovers is hot, tiring work. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Rest and wait for help"}, {img:IMG("rice"),label:"Go and work"} ],
        taken:1, who:"Ruth chose",
        same:"Ruth went too!",
        diff:"Ruth went to work.",
        why:"She worked from morning until evening, with only a short rest. God’s law said farmers must leave some grain for poor people and strangers.",
        trait:"humility", grownAsk:"What hard work have you done to help someone you love?" },

      { type:"choice", act:1, bg:BG.harvest, speaker:PIP, pov:"Now YOU are Boaz!",
        props:[ {img:IMG("boaz"),x:24,y:56,s:180,name:"You, Boaz, who owns the field"}, {img:IMG("rice"),x:50,y:64,s:110,name:"Your barley"}, {img:IMG("ruth"),x:76,y:58,s:150,name:"Ruth, a stranger from Moab"} ],
        line:"You own this field. A young woman from another country is picking up leftovers. You’ve heard how kind she has been to Naomi.",
        ask:"What do you do?",
        choices:[ {img:IMG("shrug"),label:"Let her pick, and that’s all"}, {img:IMG("hearthands"),label:"Be extra kind to her"} ],
        taken:1, who:"Boaz chose",
        same:"Boaz was extra kind too!",
        diff:"Boaz was extra kind.",
        why:"He gave her water and lunch and kept her safe. Then he quietly told his workers to leave extra grain for her to find.",
        trait:"mercy", grownAsk:"Who could you be extra kind to this week, without them knowing?" },

      { type:"lens", act:2, bg:BG.harvest, speaker:{img:IMG("boaz"),name:"Boaz"},
        props:[ {img:IMG("boaz"),x:30,y:56,s:170,name:"Boaz"}, {img:IMG("ruth"),x:66,y:58,s:160,name:"Ruth"} ],
        line:"I’ve heard all you did for Naomi. You left your own family to come to a land you didn’t know. May the Lord reward you.",
        ask:"Why was Boaz so kind to a stranger?",
        lenses:[
          { k:"memory",    shows:"Remember it: people told Boaz what Ruth had done for Naomi. Stories about kindness travel fast.", misses:"Boaz only heard part of Ruth’s story. You can’t know everything about someone from what people say." },
          { k:"intuition", shows:"Gut feeling: Boaz seemed to sense right away that Ruth was good and could be trusted.", misses:"Gut feelings about people can be wrong. Boaz also watched how Ruth acted, day after day." }
        ],
        grownAsk:"What would you want people to say about you when you’re not there?" },

      { type:"choice", act:2, bg:BG.home, speaker:{img:IMG("naomi"),name:"Naomi"},
        props:[ {img:IMG("naomi"),x:26,y:56,s:170,name:"Naomi, starting to smile"}, {img:IMG("rice"),x:50,y:66,s:130,name:"So much barley!"}, {img:IMG("bread"),x:66,y:66,s:90,name:"Ruth’s saved lunch"}, {img:IMG("ruth"),x:82,y:58,s:150,name:"Ruth"} ],
        line:"Look at all this grain! Whose field were you in? Boaz? He’s part of our family! May the Lord bless him!",
        ask:"Ruth saved some of her lunch. What should she do with it?",
        choices:[ {img:IMG("bread"),label:"Give it to Naomi"}, {img:IMG("moneybag"),label:"Keep it for tomorrow"} ],
        taken:0, who:"Ruth chose",
        same:"Ruth shared it too!",
        diff:"Ruth gave it to Naomi.",
        why:"And for the first time in a long time, Naomi said something hopeful. Ruth kept working in Boaz’s field all through the harvest.",
        trait:"loyalty", grownAsk:"How can you tell when someone’s sad heart is starting to feel better?" },

      { type:"choice", act:3, bg:BG.city, speaker:PIP, pov:"Now YOU are Boaz!",
        props:[ {img:IMG("boaz"),x:22,y:56,s:160,name:"You, Boaz"}, {img:IMG("elders"),x:46,y:58,s:130,name:"Ten town leaders, watching"}, {img:IMG("relative"),x:68,y:56,s:140,name:"A closer relative"}, {img:IMG("sandal"),x:88,y:68,s:90,name:"A sandal. You’ll see!"} ],
        line:"Boaz wanted to marry Ruth and take care of Naomi’s family. But a closer relative had the right to do it first.",
        ask:"Would you quietly skip the rule, or do it the fair way?",
        choices:[ {img:IMG("zip"),label:"Quietly skip the rule"}, {img:IMG("sandal"),label:"Ask in front of everyone"} ],
        taken:1, who:"Boaz chose",
        same:"Boaz did it the fair way too!",
        diff:"Boaz did it the fair way.",
        why:"At the town gate, with ten leaders watching, the other man said no and handed Boaz his sandal. That’s how a deal was sealed back then!",
        trait:"honesty", grownAsk:"Why does doing things the fair way matter, even when it takes longer?" },

      { type:"lens", act:3, bg:BG.party, speaker:PIP,
        props:[ {img:IMG("boaz"),x:18,y:58,s:140,name:"Boaz"}, {img:IMG("ruth"),x:38,y:58,s:140,name:"Ruth"}, {img:IMG("baby"),x:60,y:62,s:110,name:"Baby Obed"}, {img:IMG("naomi"),x:80,y:56,s:150,name:"Grandma Naomi, smiling"}, {img:IMG("crown"),x:92,y:28,s:70,name:"A king, one day"} ],
        line:"Ruth and Boaz got married and had a baby boy named Obed. Naomi held him close. The women said, “Naomi has a grandson!”",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",  shows:"Trust it: there are no big miracles in Ruth’s story. But through ordinary kindness, God was taking care of Naomi all along.", misses:"Naomi couldn’t see that during the sad part. Trust is hard when you’re in the middle of the story." },
          { k:"reason", shows:"Think it through: Obed’s son was Jesse. Jesse’s son was David. So Ruth was King David’s great-grandmother!", misses:"Family trees show who came from whom. They can’t show the kindness that held the family together." }
        ],
        grownAsk:"Who in our family’s story would you like to know more about?" }
    ],
    noticed:"Ruth was a stranger who chose to stay. Boaz was a farmer who chose to notice. Nobody did anything magic. They were just kind, and kindness turned a sad story into a family.",
    bigIdea:{ title:"Kindness that stays", body:"Ruth stayed when it would have been easier to leave. Sticking with someone in a hard time is one of the bravest kinds of love." },
    talk:[ "What does it mean to stick with someone?", "How did Boaz make a stranger feel welcome?", "Is there someone new you could welcome?" ],
    calmNote:"This story begins with sad news: Naomi’s husband and sons have died. Calm mode says it more gently. This kids’ version leaves out the night at the threshing floor (Ruth 3)."
  },

  /* ------------------------------------------------------------ THE EASTER STORY */
  "easter": {
    page:"the-easter-story.html",
    title:"The Easter Story", q:"Can the saddest day turn into the happiest?",
    ref:"John 12–21; Luke 22–24", theme:"trust", art:IMG("sun"),
    cover:"linear-gradient(135deg,#FFD6B8 0%,#F5A05A 100%)", minutes:11,
    freescripture:"https://freescripture.org/stories/the-resurrection/",
    verse:{ t:"“Why do you look for the living among the dead? He is not here; He has risen!”", r:"Luke 24:5–6" },
    acts:[ {name:"The Parade", img:IMG("palm")}, {name:"The Supper", img:IMG("bread")}, {name:"The Dark Day", img:IMG("moon")}, {name:"The Sunrise", img:IMG("sun")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("palm"),x:18,y:50,s:170,name:"Palm branches, waving"}, {img:IMG("donkey"),x:46,y:62,s:150,name:"A young donkey. Jesus rode on it."}, {img:IMG("clap"),x:70,y:44,s:100,name:"The crowd, cheering"}, {img:IMG("houses"),x:88,y:62,s:110,name:"Jerusalem"} ],
        line:"Jesus rode into Jerusalem on a young donkey. The crowd waved palm branches and shouted, “Hosanna! Blessed is he who comes in the name of the Lord!”",
        ask:"How do you want to look at this parade?",
        lenses:[
          { k:"sense",    shows:"See it: a king riding a little donkey, not a big war horse. Kings in stories ride horses!", misses:"Eyes can see the donkey. They can’t see what kind of king Jesus came to be: a king of peace." },
          { k:"language", shows:"Name it: Hosanna means “Save us!” The whole crowd was asking Jesus to save them.", misses:"Many meant “save us from our enemies.” Jesus came to save them in a bigger way than they could imagine." }
        ],
        grownAsk:"What kind of king did the crowd want? What kind of king was Jesus?" },

      { type:"choice", act:1, bg:BG.home, speaker:PIP, pov:"Now YOU are Peter!",
        props:[ {img:IMG("peter"),x:24,y:56,s:170,name:"You, Peter"}, {img:IMG("droplet"),x:50,y:64,s:90,name:"A bowl of water and a towel"}, {img:IMG("bread"),x:72,y:66,s:100,name:"Supper"}, {img:IMG("amphora"),x:88,y:58,s:90,name:"A jar"} ],
        line:"At supper, Jesus got up, wrapped a towel around his waist, and began washing his friends’ dusty feet. That was a servant’s job!",
        ask:"Jesus kneels to wash your feet. What do you do?",
        choices:[ {img:IMG("stop"),label:"Say no, not my feet!"}, {img:IMG("droplet"),label:"Let him wash them"} ],
        taken:0, who:"Peter chose",
        same:"Peter said no too!",
        diff:"Peter said no, at first.",
        why:"Jesus said, “Unless I wash you, you have no part with me.” Then Peter said, “Not only my feet, but my hands and my head as well!”",
        trait:"humility", grownAsk:"Why do you think Jesus did a servant’s job?" },

      { type:"lens", act:1, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("bread"),x:30,y:62,s:130,name:"Bread, broken and shared"}, {img:IMG("amphora"),x:52,y:58,s:110,name:"The cup"}, {img:IMG("heart"),x:76,y:44,s:120,name:"Love one another"} ],
        line:"Jesus broke bread and said, “Do this in remembrance of me.” And, “Love one another. As I have loved you, so you also must love one another.”",
        ask:"How do you want to understand that last supper?",
        lenses:[
          { k:"memory",      shows:"Remember it: Christians still share bread and a cup to remember Jesus, just as he asked.", misses:"Remembering can turn into a habit we do without thinking. It works best when we remember what it means." },
          { k:"imagination", shows:"Imagine it: the most important person you know kneels down and washes your feet. How would that feel?", misses:"Imagining can make it feel small and cozy. For Jesus’ friends, it was surprising and confusing." }
        ],
        grownAsk:"What do our family’s traditions help us remember?" },

      { type:"choice", act:2, bg:BG.night, speaker:{img:IMG("servant"),name:"A servant girl"}, pov:"Now YOU are Peter!",
        props:[ {img:IMG("peter"),x:26,y:58,s:160,name:"You, Peter"}, {img:IMG("fire"),x:48,y:68,s:100,name:"A fire in the courtyard"}, {img:IMG("servant"),x:70,y:56,s:150,name:"A servant girl"}, {img:IMG("rooster"),x:90,y:66,s:90,name:"A rooster, asleep. For now."} ],
        line:"This man was with Jesus too!",
        ask:"Soldiers have taken Jesus away. You followed and sat by a fire. Everyone is looking at you. What do you say?",
        choices:[ {img:IMG("speech"),label:"Yes, I’m his friend"}, {img:IMG("zip"),label:"I don’t know him"} ],
        taken:1, who:"Peter chose",
        same:"Peter said that too.",
        diff:"Peter said he didn’t know Jesus.",
        why:"He said it three times. Then a rooster crowed, and Peter remembered that Jesus had said he would. He went outside and cried hard.",
        trait:"honesty", grownAsk:"Have you ever said something because you were scared? What happened next?" },

      { type:"lens", act:2, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("cross"),x:50,y:46,s:150,name:"A cross",calmHide:true}, {img:IMG("tears"),x:26,y:60,s:100,name:"Jesus’ friends, heartbroken"}, {img:IMG("heart"),x:76,y:60,s:100,name:"Father, forgive them"} ],
        line:"The next day, Jesus died on a cross. Even then, he prayed, “Father, forgive them, for they do not know what they are doing.”",
        calmLine:"The next day, Jesus died. Even then, he prayed, “Father, forgive them.” His friends were very, very sad.",
        ask:"This is the saddest part. How do you want to look at it?",
        lenses:[
          { k:"emotion", shows:"Feel it: his friends were heartbroken. It’s okay to feel sad here too. Sadness is what love feels like when someone is gone.", misses:"Sadness said, “It’s all over.” But sadness can’t see what happens next. And this story isn’t finished." },
          { k:"faith",   shows:"Trust it: Jesus had told his friends that he would die and rise again on the third day.", misses:"In the dark, trusting is hard. His friends had heard the promise, and they still couldn’t believe it yet." }
        ],
        grownAsk:"What helps you when you feel very sad?" },

      { type:"choice", act:3, bg:BG.dawn, speaker:PIP, pov:"Now YOU are Mary Magdalene!",
        props:[ {img:IMG("magdalene"),x:24,y:58,s:170,name:"You, Mary Magdalene"}, {img:IMG("rock"),x:56,y:62,s:150,name:"The big stone, rolled away"}, {img:IMG("glow"),x:80,y:40,s:110,name:"Two angels in white"} ],
        line:"Early Sunday morning, Mary Magdalene went to the tomb. The huge stone had been rolled away. The tomb was empty!",
        ask:"The tomb is empty. What do you think happened?",
        choices:[ {img:IMG("tears"),label:"Someone took him away"}, {img:IMG("glow"),label:"He’s alive!"} ],
        taken:0, who:"Mary thought",
        same:"That’s what Mary thought too.",
        diff:"Mary thought someone had taken him.",
        why:"The others went home, but Mary stayed outside the tomb, crying. Nobody had worked out yet that the empty tomb was good news.",
        trait:"loyalty", grownAsk:"Why do you think Mary stayed when the others went home?" },

      { type:"choice", act:3, bg:BG.dawn, speaker:PIP,
        props:[ {img:IMG("magdalene"),x:28,y:58,s:170,name:"Mary Magdalene"}, {img:IMG("glow"),x:68,y:46,s:170,name:"Jesus, alive!"} ],
        line:"Someone behind her asked why she was crying. She thought he was the gardener. Then he said, “Mary.” She knew that voice. It was Jesus!",
        ask:"Jesus is alive! What would you do?",
        choices:[ {img:IMG("hugface"),label:"Hold on and never let go"}, {img:IMG("run"),label:"Go and tell the others"} ],
        taken:1, who:"Mary chose",
        same:"Mary went and told them too!",
        diff:"Mary went and told them.",
        why:"Jesus asked her to go and tell his friends. So she ran to them and said, “I have seen the Lord!”",
        trait:"courage", grownAsk:"What is the best news you’ve ever had to tell someone?" },

      { type:"choice", act:3, bg:BG.beach, speaker:PIP, pov:"Now YOU are Peter!",
        props:[ {img:IMG("boat"),x:20,y:60,s:150,name:"Your fishing boat"}, {img:IMG("peter"),x:42,y:56,s:130,name:"You, Peter"}, {img:IMG("fish"),x:60,y:72,s:90,name:"So many fish!"}, {img:IMG("fire"),x:78,y:70,s:80,name:"Breakfast on the fire"}, {img:IMG("glow"),x:86,y:40,s:110,name:"Jesus, on the beach"} ],
        line:"One morning, Peter was out fishing. Someone on the beach called to them. It was Jesus! Peter remembered the night he said, “I don’t know him.”",
        ask:"You feel ashamed. Jesus is on the beach. What do you do?",
        choices:[ {img:IMG("boat"),label:"Stay in the boat"}, {img:IMG("wave"),label:"Jump in and swim to him"} ],
        taken:1, who:"Peter chose",
        same:"Peter jumped in too!",
        diff:"Peter jumped right in!",
        why:"After breakfast, Jesus asked three times, “Do you love me?” Three times Peter said, “You know I love you.” Three sad answers, and now three new ones.",
        trait:"mercy", grownAsk:"How does it feel when someone gives you a second chance?" },

      { type:"lens", act:3, bg:BG.dawn, speaker:PIP,
        props:[ {img:IMG("peter"),x:18,y:58,s:140,name:"Peter, forgiven"}, {img:IMG("magdalene"),x:38,y:58,s:140,name:"Mary Magdalene"}, {img:IMG("sun"),x:62,y:44,s:150,name:"Easter morning"}, {img:IMG("rock"),x:86,y:66,s:110,name:"The empty tomb"} ],
        line:"The friends who ran away, the one who said “I don’t know him,” the one crying at the tomb: Jesus came back for every one of them.",
        ask:"How do you want to look at Easter morning?",
        lenses:[
          { k:"reason",    shows:"Think it through: the stone was moved, the tomb was empty, and many people said they saw Jesus alive. Step, step, step.", misses:"Reasons can point the way, but they can’t make someone believe. Even Jesus’ friends doubted at first." },
          { k:"intuition", shows:"Gut feeling: Mary knew it was Jesus the moment he said her name. Some things you know before you can explain them.", misses:"Mary’s first gut feeling was that someone had taken him. Feelings can change when you learn more." }
        ],
        grownAsk:"What do you think Easter means?" }
    ],
    noticed:"Everyone in this story let Jesus down somehow: they cheered, then ran, then hid. And Easter morning, Jesus came looking for them anyway. The saddest day turned into the happiest one.",
    bigIdea:{ title:"Love is stronger", body:"On Friday it looked like everything was over. On Sunday Jesus was alive. The Easter story says that love, and forgiveness, get the last word." },
    talk:[ "How did Jesus treat Peter after Peter let him down?", "Why do you think Mary was the first to see Jesus?", "What does Easter morning feel like to you?" ],
    calmNote:"The cross is told in a few gentle sentences, with no details of the suffering, and calm mode hides its picture. If your child needs to stop at the sad part, tell them how it ends: Jesus is alive."
  },

  /* ------------------------------------------------------------ JESUS CALMS THE STORM */
  "storm": {
    page:"jesus-calms-the-storm.html",
    title:"Jesus Calms the Storm", q:"What helps when you feel scared?",
    ref:"Mark 4:35–41", theme:"feelings", art:IMG("storm"),
    cover:"linear-gradient(135deg,#D6EBFF 0%,#6F95D4 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/jesus-calms-the-storm/",
    verse:{ t:"“Who is this, that even the wind and the sea obey Him?”", r:"Mark 4:41" },
    acts:[ {name:"The Boat", img:IMG("boat")}, {name:"The Storm", img:IMG("storm")}, {name:"The Calm", img:IMG("sun")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.dusk, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("peter"),x:22,y:58,s:160,name:"You, one of Jesus’ friends"}, {img:IMG("boat"),x:52,y:60,s:170,name:"A fishing boat"}, {img:IMG("wave"),x:80,y:70,s:110,name:"The big lake"}, {img:IMG("moon"),x:84,y:24,s:80,name:"Evening is coming"} ],
        line:"One evening Jesus said, “Let us cross to the other side.” So his friends got in the boat and pushed out onto the big lake.",
        ask:"The sky is getting dark over the water. What do you do?",
        choices:[ {img:IMG("boat"),label:"Get in the boat"}, {img:IMG("home"),label:"Stay on the shore"} ],
        taken:0, who:"Jesus’ friends chose",
        same:"Jesus’ friends got in too!",
        diff:"Jesus’ friends got in the boat.",
        why:"Some of them were fishermen who knew this lake well. And Jesus was in the boat with them.",
        trait:"loyalty", grownAsk:"What helps you feel safe when you go somewhere new?" },

      { type:"lens", act:1, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("storm"),x:24,y:28,s:130,name:"A wild storm",calmHide:true}, {img:IMG("wind"),x:76,y:28,s:110,name:"The wind, blowing hard"}, {img:IMG("boat"),x:44,y:62,s:160,name:"The boat, rocking"}, {img:IMG("wave"),x:66,y:72,s:120,name:"Big waves"}, {img:IMG("zzz"),x:44,y:40,s:70,name:"Jesus, fast asleep on a cushion"} ],
        line:"Soon a wild wind came. Waves crashed over the boat, and water poured in. And Jesus? He was asleep on a cushion!",
        calmLine:"Soon a big wind came, and the waves rocked the boat. And Jesus? He was asleep on a cushion!",
        ask:"How do you want to look at the storm?",
        lenses:[
          { k:"sense",   shows:"See it: huge waves, a dark sky, water in the boat. Your eyes say: danger!", misses:"Eyes see the storm. They can’t see how strong the one asleep in the boat is." },
          { k:"emotion", shows:"Feel it: fear makes your heart pound and your thoughts go fast. That’s your body trying to keep you safe.", misses:"Fear is very loud. It can make you forget who is right there with you." }
        ],
        grownAsk:"What does being scared feel like in your body?" },

      { type:"choice", act:1, bg:BG.storm, speaker:PIP, pov:"Now YOU are a fisherman in the boat!",
        props:[ {img:IMG("peter"),x:22,y:56,s:150,name:"You, a fisherman"}, {img:IMG("bucket"),x:42,y:68,s:90,name:"A bucket for scooping water"}, {img:IMG("boat"),x:64,y:60,s:150,name:"The boat, filling up"}, {img:IMG("wave"),x:86,y:68,s:110,name:"More waves"} ],
        line:"You’ve fished on this lake your whole life. You’ve seen storms before. But never one this big.",
        calmLine:"You’ve fished on this lake your whole life. You’ve seen lots of wind before. But never this much.",
        ask:"Water is coming into the boat! What do you do first?",
        choices:[ {img:IMG("bucket"),label:"Scoop out water"}, {img:IMG("rower"),label:"Row hard for shore"} ],
        taken:null, who:"",
        same:"The Bible doesn’t say!",
        diff:"The Bible doesn’t say!",
        why:"It doesn’t tell us what they tried first. It does say the boat was filling up, and nothing they tried was working.",
        trait:"courage", grownAsk:"What do you try first when something goes wrong?" },

      { type:"choice", act:1, bg:BG.storm, speaker:{img:IMG("peter"),name:"Jesus’ friends"},
        props:[ {img:IMG("peter"),x:24,y:56,s:160,name:"Jesus’ friends, very scared"}, {img:IMG("boat"),x:58,y:60,s:160,name:"The boat"}, {img:IMG("zzz"),x:58,y:40,s:70,name:"Jesus, still asleep"}, {img:IMG("wave"),x:84,y:70,s:110,name:"Waves"} ],
        line:"Teacher, don’t you care that we’re sinking?",
        ask:"You’re scared, and Jesus is asleep. What do you do?",
        choices:[ {img:IMG("zip"),label:"Keep quiet and keep trying"}, {img:IMG("speech"),label:"Wake Jesus up"} ],
        taken:1, who:"Jesus’ friends chose",
        same:"They woke him up too!",
        diff:"They woke Jesus up.",
        why:"They were so scared they even asked if he cared. Jesus didn’t get cross with them. He got up.",
        trait:"honesty", grownAsk:"Is it okay to tell God when you’re scared or upset?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("boat"),x:44,y:62,s:170,name:"The boat, perfectly still"}, {img:IMG("sun"),x:76,y:26,s:110,name:"Calm"}, {img:IMG("peter"),x:20,y:58,s:140,name:"Jesus’ friends, amazed"} ],
        line:"Jesus stood up and said to the wind and the waves, “Silence! Be still!” The wind stopped. The lake went perfectly calm.",
        ask:"How do you want to look at what happened?",
        lenses:[
          { k:"reason", shows:"Think it through: wind doesn’t listen to people. But this wind listened to Jesus. So who could he be?", misses:"Thinking can ask the question, but it can’t finish the answer. Jesus’ friends were still wondering at the end." },
          { k:"faith",  shows:"Trust it: Jesus was with them the whole time, even while he slept. They were never alone in the boat.", misses:"Trusting doesn’t mean storms never come. Jesus didn’t stop the storm from starting. He was with them in it." }
        ],
        grownAsk:"Who is with you in your storms?" },

      { type:"choice", act:2, bg:BG.sky, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("peter"),x:26,y:58,s:160,name:"You"}, {img:IMG("boat"),x:58,y:62,s:150,name:"The calm boat"}, {img:IMG("thought"),x:80,y:36,s:100,name:"Who is this?"} ],
        line:"Then Jesus asked his friends, “Why are you so afraid? Do you still have no faith?”",
        ask:"Jesus asks why you were so afraid. What would you say?",
        choices:[ {img:IMG("shrug"),label:"I don’t know"}, {img:IMG("think"),label:"I forgot you were here"} ],
        taken:null, who:"",
        same:"The Bible doesn’t tell us what they said!",
        diff:"The Bible doesn’t tell us what they said!",
        why:"It says they looked at each other and asked, “Who is this? Even the wind and the waves obey him!”",
        trait:"humility", grownAsk:"What helps you remember you’re not alone when you’re scared?" },

      { type:"lens", act:2, bg:BG.field, speaker:PIP,
        props:[ {img:IMG("dove"),x:30,y:50,s:150,name:"Pip, breathing slowly"}, {img:IMG("wave"),x:58,y:70,s:110,name:"Waves getting smaller"}, {img:IMG("heart"),x:80,y:44,s:110,name:"A calm heart"} ],
        line:"Pip has a trick for stormy feelings. Breathe in slowly… and out… like big waves getting smaller and smaller. Try it with me!",
        ask:"How do you want to think about stormy feelings?",
        lenses:[
          { k:"imagination", shows:"Imagine it: picture your worry as a stormy lake. Now picture it going flat and still, like glass.", misses:"Imagining calm doesn’t fix the problem. But it can help your body settle enough to think, or to ask for help." },
          { k:"intuition",   shows:"Gut feeling: deep down, Jesus’ friends knew who to wake up. When we’re scared, we often know who to go to.", misses:"Sometimes our gut says “hide” instead. Going to someone who can help takes a little courage." }
        ],
        grownAsk:"Who can you go to when your feelings get stormy? Let’s practice the slow breathing together." }
    ],
    noticed:"Jesus’ friends were scared, and they said so, loudly. Jesus didn’t tell them off for waking him. He calmed the storm first, and asked his question after.",
    bigIdea:{ title:"You’re not alone in the boat", body:"Storms still come, outside and inside. Jesus was in the boat the whole time. Being scared is okay. Telling someone is brave." },
    talk:[ "What helps you when you feel scared?", "Why do you think Jesus could sleep in a storm?", "Who can you go to when your feelings get stormy?" ],
    calmNote:"The storm is short and nobody is hurt. Calm mode uses gentler words and hides the lightning. The last screen practices slow breathing; it’s a good one to try together."
  },

  /* ------------------------------------------------------------ NOAH */
  "noah": {
    page:"noahs-ark.html",
    title:"Noah’s Big Boat", q:"Can you trust when you can’t see the end?",
    ref:"Genesis 6–9", theme:"trust", art:IMG("ark"),
    cover:"linear-gradient(135deg,#ECE3FF 0%,#8FB3E8 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/noahs-ark/",
    verse:{ t:"“I have set My rainbow in the clouds, and it will be a sign of the covenant between Me and the earth.”", r:"Genesis 9:13" },
    acts:[ {name:"The Plan", img:IMG("hammer")}, {name:"The Animals", img:IMG("elephant")}, {name:"The Rain", img:IMG("rain")}, {name:"The Rainbow", img:IMG("rainbow")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("houses"),x:22,y:62,s:130,name:"A world full of fighting"}, {img:IMG("sparkles"),x:50,y:30,s:110,name:"God, heartbroken"}, {img:IMG("noah"),x:76,y:58,s:170,name:"Noah, who walked with God"} ],
        line:"Long ago, people had filled the world with fighting and cruelty, and God was heartbroken. But one man, Noah, still walked with God.",
        ask:"How do you want to look at Noah’s world?",
        lenses:[
          { k:"emotion",  shows:"Feel it: the Bible says God was grieved in his heart. God feels sad when people hurt each other.", misses:"Sad feelings can make everything look bad. But God still noticed one good man in all that mess." },
          { k:"language", shows:"Name it: “Noah walked with God.” Walking with someone means going the same way, step by step, every day.", misses:"“Walked” is a word-picture. Noah didn’t go on hikes with God. It means he stayed close to him." }
        ],
        grownAsk:"What do you think it means to walk with God?" },

      { type:"choice", act:0, bg:BG.field, speaker:{img:IMG("sparkles"),name:"God"}, pov:"Now YOU are Noah!",
        props:[ {img:IMG("noah"),x:24,y:58,s:170,name:"You, Noah"}, {img:IMG("wood"),x:52,y:68,s:110,name:"Wood for building"}, {img:IMG("hammer"),x:70,y:52,s:90,name:"A hammer"}, {img:IMG("sun"),x:86,y:24,s:90,name:"Not a cloud in the sky"} ],
        line:"Make yourself an ark, a huge boat with rooms inside. A flood is coming. You and your family will be safe in it.",
        ask:"God asks you to build a giant boat, with no sea in sight. What do you do?",
        choices:[ {img:IMG("hourglass"),label:"Wait until it rains"}, {img:IMG("hammer"),label:"Start building now"} ],
        taken:1, who:"Noah chose",
        same:"Noah started building too!",
        diff:"Noah started building.",
        why:"The Bible says Noah did everything just as God told him. The ark was longer than a football field!",
        trait:"loyalty", grownAsk:"Why is it hard to do something before you can see why?" },

      { type:"lens", act:0, bg:BG.field, speaker:PIP,
        props:[ {img:IMG("noah"),x:20,y:58,s:150,name:"Noah, building"}, {img:IMG("ark"),x:56,y:54,s:230,name:"The ark, getting bigger"}, {img:IMG("hammer"),x:86,y:62,s:80,name:"Bang, bang, bang"} ],
        line:"Noah built and built and built. A boat that big takes a very, very long time, especially when you’re nowhere near the sea.",
        ask:"How do you want to look at Noah’s building?",
        lenses:[
          { k:"imagination", shows:"Imagine it: neighbors walking by, staring at a giant boat on dry land. What do you think they said?", misses:"Careful! Lots of picture books show neighbors laughing at Noah. The Bible never says that. Imagination added it." },
          { k:"faith",       shows:"Trust it: Noah kept building with no rain in the sky, because he trusted what God said.", misses:"Trusting didn’t make the work quick or easy. Noah still had to build it, day after day." }
        ],
        grownAsk:"Which parts of Noah’s story come from the Bible, and which come from picture books?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are Noah!",
        props:[ {img:IMG("elephant"),x:16,y:60,s:130,name:"Two elephants"}, {img:IMG("giraffe"),x:34,y:52,s:130,name:"Two giraffes"}, {img:IMG("lion"),x:50,y:64,s:100,name:"Two lions"}, {img:IMG("beetle"),x:62,y:76,s:60,name:"Two beetles"}, {img:IMG("ark"),x:82,y:52,s:190,name:"The ark’s big door"} ],
        line:"Then the animals came, two by two: big ones, small ones, and creepy-crawly ones. Some of them were very noisy.",
        ask:"Animals are lining up at your door. What do you do?",
        choices:[ {img:IMG("stop"),label:"Only let in the cute ones"}, {img:IMG("hearthands"),label:"Make room for every kind"} ],
        taken:1, who:"Noah chose",
        same:"Noah made room for all of them too!",
        diff:"Noah made room for every kind.",
        why:"Lions and lambs, beetles and birds. God wanted every kind kept safe, not just the ones people like best.",
        trait:"mercy", grownAsk:"Is it hard to make room for people who are different from you?" },

      { type:"choice", act:2, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("rain"),x:26,y:26,s:120,name:"Rain, rain, rain"}, {img:IMG("ark"),x:52,y:56,s:230,name:"The ark, floating"}, {img:IMG("wave"),x:82,y:72,s:110,name:"Rising water",calmHide:true}, {img:IMG("rain"),x:80,y:22,s:100,name:"More rain"} ],
        line:"Noah’s family and the animals went inside. Then the Lord shut them in, and the rain fell for forty days and forty nights.",
        ask:"It’s dark and noisy inside the ark, and it keeps raining. What would you do?",
        choices:[ {img:IMG("tears"),label:"Worry the whole time"}, {img:IMG("hearthands"),label:"Take care of the animals"} ],
        taken:null, who:"",
        same:"The Bible doesn’t say how Noah felt!",
        diff:"The Bible doesn’t say how Noah felt!",
        why:"It does say that God remembered Noah and every animal in the ark. Nobody inside was forgotten.",
        trait:"courage", grownAsk:"What helps you when you have to wait a long time?" },

      { type:"choice", act:3, bg:BG.sky, speaker:PIP, pov:"Now YOU are Noah!",
        props:[ {img:IMG("mountain"),x:24,y:58,s:150,name:"A mountain top"}, {img:IMG("ark"),x:48,y:52,s:180,name:"The ark, resting"}, {img:IMG("window"),x:66,y:34,s:80,name:"A window"}, {img:IMG("dove"),x:84,y:30,s:110,name:"A dove (Pip approves)"} ],
        line:"At last the ark came to rest on a mountain. Noah opened a window and sent out a dove. (Pip thinks this was an excellent choice of bird.)",
        ask:"The dove came back. It found nowhere to land. What do you do?",
        choices:[ {img:IMG("door"),label:"Open the door anyway"}, {img:IMG("hourglass"),label:"Wait a little longer"} ],
        taken:1, who:"Noah chose",
        same:"Noah waited too.",
        diff:"Noah waited.",
        why:"Seven days later, the dove came back with a fresh olive leaf in her beak. Then Noah knew the water was going down.",
        trait:"restraint", grownAsk:"What’s the hardest thing you’ve ever had to wait for?" },

      { type:"choice", act:3, bg:BG.field, speaker:PIP, pov:"Now YOU are Noah!",
        props:[ {img:IMG("noah"),x:24,y:58,s:160,name:"Noah"}, {img:IMG("leaf"),x:44,y:40,s:80,name:"The olive leaf"}, {img:IMG("zebra"),x:62,y:62,s:110,name:"Zebras, stretching their legs"}, {img:IMG("turtle"),x:80,y:72,s:80,name:"A turtle, taking its time"} ],
        line:"The ground was dry at last. God told Noah to come out, and all the animals stepped into a brand-new world.",
        ask:"You’re finally out of the ark! What’s the first thing you do?",
        choices:[ {img:IMG("run"),label:"Run and explore"}, {img:IMG("pray"),label:"Thank God"} ],
        taken:1, who:"Noah chose",
        same:"Noah thanked God too!",
        diff:"Noah stopped to thank God first.",
        why:"Noah built an altar and worshiped God. Then God made a promise to Noah, his family and every living creature.",
        trait:"humility", grownAsk:"What are you thankful for today?" },

      { type:"lens", act:3, bg:BG.sky, speaker:{img:IMG("sparkles"),name:"God"},
        props:[ {img:IMG("rainbow"),x:50,y:34,s:230,name:"The rainbow"}, {img:IMG("noah"),x:22,y:64,s:130,name:"Noah"}, {img:IMG("elephant"),x:78,y:66,s:110,name:"The elephants"} ],
        line:"I have set my rainbow in the clouds. Never again will a flood destroy all life. Whenever the rainbow appears, I will remember my promise.",
        ask:"How do you want to look at the rainbow?",
        lenses:[
          { k:"sense",  shows:"See it: a rainbow is sunlight shining through raindrops and splitting into colors.", misses:"Eyes see the colors. The Bible adds something eyes can’t see: a promise." },
          { k:"memory", shows:"Remember it: God said, “Whenever I see the rainbow, I will remember.” Even God chose a sign to remember by!", misses:"A sign only works if you know what it means. That’s why people keep telling this story." }
        ],
        grownAsk:"Next time we see a rainbow, what will you remember?" }
    ],
    noticed:"Noah didn’t do anything flashy. He listened, he built, he waited, and he said thank you. Sometimes trusting God looks a lot like being patient.",
    bigIdea:{ title:"God keeps his promises", body:"Noah trusted God before the rain, all through the storm, and after. The rainbow is God’s promise that he remembers." },
    talk:[ "What was hardest for Noah: building, waiting or trusting?", "Why do you think God chose a rainbow?", "What’s a promise you’ve kept?" ],
    calmNote:"The Bible says the flood destroyed everything outside the ark. This kids’ version keeps the focus on the people and animals God kept safe, and never shows anyone in the water. You may want to talk with older children about why God was so grieved."
  },

  /* ------------------------------------------------------------ THE MUSTARD SEED */
  "mustard-seed": {
    page:"mustard-seed.html",
    title:"The Mustard Seed", q:"Can something tiny grow into something big?",
    ref:"Matthew 13:31–32; Mark 4:26–32", theme:"trust", art:IMG("seedling"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#7CC46E 100%)", minutes:4,
    freescripture:"https://freescripture.org/stories/the-mustard-seed/",
    verse:{ t:"“The kingdom of heaven is like a mustard seed that a man took and planted in his field. Although it is the smallest of all seeds, yet it grows into the largest of garden plants and becomes a tree…”", r:"Matthew 13:31–32" },
    acts:[ {name:"The Seed", img:IMG("seed")}, {name:"The Waiting", img:IMG("hourglass")}, {name:"The Tree", img:IMG("tree")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.field, speaker:PIP, pov:"Now YOU are the farmer!",
        props:[ {img:IMG("boaz"),x:26,y:56,s:170,name:"You, the farmer"}, {img:IMG("seed"),x:56,y:58,s:26,name:"One tiny mustard seed"}, {img:IMG("plant"),x:80,y:66,s:90,name:"Your field"} ],
        line:"Jesus told a story about a farmer with a mustard seed. It was the smallest seed of all, smaller than a crumb.",
        ask:"It’s so tiny! What would you do with it?",
        choices:[ {img:IMG("shrug"),label:"It’s too small to matter"}, {img:IMG("seedling"),label:"Plant it in the ground"} ],
        taken:1, who:"The farmer chose",
        same:"The farmer planted it too!",
        diff:"The farmer planted it.",
        why:"He planted it in his field. Small doesn’t mean it doesn’t matter.",
        trait:"humility", grownAsk:"What small thing do you do that matters a lot?" },

      { type:"choice", act:1, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("moon"),x:20,y:26,s:90,name:"Night"}, {img:IMG("farmersleep"),x:30,y:58,s:120,name:"The farmer, sleeping"}, {img:IMG("seed"),x:66,y:76,s:24,name:"The seed, growing under the ground"}, {img:IMG("sun"),x:84,y:26,s:90,name:"Then morning"} ],
        line:"The farmer slept and woke, night and day, again and again. Under the ground, the seed was growing, but nobody could see it.",
        ask:"Nothing shows yet. What do you do?",
        choices:[ {img:IMG("shrug"),label:"Dig it up to check"}, {img:IMG("hourglass"),label:"Wait and trust"} ],
        taken:1, who:"The farmer chose",
        same:"The farmer waited too.",
        diff:"The farmer waited.",
        why:"Jesus said the seed grows all by itself, even though the farmer doesn’t know how. Some growing happens where you can’t see it.",
        trait:"restraint", grownAsk:"What’s something in you that’s growing, even if you can’t see it yet?" },

      { type:"lens", act:2, bg:BG.field, speaker:PIP,
        props:[ {img:IMG("seed"),x:16,y:74,s:24,name:"The seed"}, {img:IMG("seedling"),x:34,y:66,s:80,name:"A sprout"}, {img:IMG("plant"),x:52,y:60,s:110,name:"A stalk"}, {img:IMG("tree"),x:76,y:46,s:220,name:"The biggest plant in the garden!"} ],
        line:"Then a sprout! Then a stalk! The tiny seed grew into the biggest plant in the garden, as big as a tree.",
        ask:"How do you want to look at the tiny seed?",
        lenses:[
          { k:"sense",       shows:"See it: at first, a speck. Later, a tree. Your eyes only see one moment at a time.", misses:"Eyes can’t see the tree hiding inside the seed. You have to wait to see what something will become." },
          { k:"imagination", shows:"Imagine it, and try it! Curl up small like a seed. Now grow slowly, up, up, until your arms are branches!", misses:"Imagining is quick, but real growing is slow. You can grow a tree in your mind in five seconds. Real ones take weeks and weeks." }
        ],
        grownAsk:"Can we grow like a seed together? Curl up small, then stretch up tall." },

      { type:"choice", act:2, bg:BG.sky, speaker:PIP, pov:"Now YOU are a little bird!",
        props:[ {img:IMG("bird"),x:20,y:30,s:110,name:"You, a tired little bird"}, {img:IMG("tree"),x:62,y:50,s:240,name:"The big mustard plant"}, {img:IMG("nest"),x:66,y:36,s:80,name:"A cozy spot for a nest"} ],
        line:"Birds flew by, looking for somewhere to rest. They saw the big branches and the cool shade.",
        ask:"You’re a tired little bird. Where do you go?",
        choices:[ {img:IMG("bird"),label:"Keep flying"}, {img:IMG("nest"),label:"Make a nest in the branches"} ],
        taken:1, who:"The birds chose",
        same:"The birds made nests there too!",
        diff:"The birds made nests there.",
        why:"Jesus said the birds came and made their nests in its shade. The tiny seed became a home for others.",
        trait:"mercy", grownAsk:"How can something small you do make room for someone else?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("seed"),x:22,y:66,s:26,name:"Small"}, {img:IMG("tree"),x:56,y:48,s:210,name:"Big"}, {img:IMG("heart"),x:84,y:40,s:100,name:"God’s kingdom"} ],
        line:"Jesus said God’s kingdom is like that mustard seed. It starts out tiny, and it grows bigger than anyone expects.",
        ask:"What do you think Jesus meant?",
        lenses:[
          { k:"faith",  shows:"Trust it: God can take something tiny, like one small kindness, and grow it into something big.", misses:"Trusting doesn’t mean we see it grow right away. Most seeds grow while we’re asleep." },
          { k:"reason", shows:"Think it through: Jesus started with just twelve friends. Today people all over the world follow him. Small, then big.", misses:"Big isn’t the only thing that matters. The plant was good because birds could rest in it, not just because it was tall." }
        ],
        grownAsk:"What tiny thing could you plant this week: a kind word, a prayer, a helping hand?" }
    ],
    noticed:"The seed didn’t try to be big. It just grew, a little at a time, mostly while nobody was watching. And when it was big, it made room for others.",
    bigIdea:{ title:"Small things grow", body:"A tiny seed became a home for birds. One small kindness, one small prayer, one small yes can grow into something bigger than you can imagine." },
    talk:[ "What small thing did you do today that mattered?", "Why did the farmer have to wait?", "Who could you make room for, like the tree did for the birds?" ],
    calmNote:"Our shortest and gentlest story, made for the youngest players (ages 4–7). It combines two of Jesus’ seed parables: the seed that grows by itself (Mark 4:26–29) and the mustard seed (Matthew 13:31–32)."
  },

  /* ------------------------------------------------------------ CREATION */
  "creation": {
    page:"creation.html",
    title:"In the Beginning", q:"Where did everything come from?",
    ref:"Genesis 1–2", theme:"trust", art:IMG("globe"),
    cover:"linear-gradient(135deg,#FFF1C2 0%,#7FB0EE 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/creation-and-the-fall/",
    verse:{ t:"“In the beginning God created the heavens and the earth.”", r:"Genesis 1:1" },
    acts:[ {name:"Light", img:IMG("sunrise")}, {name:"Filling it up", img:IMG("tropicalfish")}, {name:"Very good", img:IMG("globe")}, {name:"Rest", img:IMG("moon")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("sparkles"),x:50,y:34,s:150,name:"God speaks"}, {img:IMG("sunrise"),x:50,y:70,s:200,name:"The very first light"} ],
        line:"In the beginning, God made the sky and the earth. Everything was dark and empty and quiet. Then God said, “Let there be light.” And there was light.",
        ask:"The very first light! How do you want to look at it?",
        lenses:[
          { k:"sense",       shows:"See it: first dark, then light. Close your eyes tight. Now open them. That’s a tiny bit of what the first morning was like.", misses:"Eyes need light to see anything at all. So nobody saw the dark before. There was nobody there yet, except God." },
          { k:"imagination", shows:"Imagine it: nothing, then everything starting. Not a bang or a crash. Just God speaking, the way you might say “good morning.”", misses:"Imagining is fun, but the Bible only gives us a few words about it. The rest we don’t know, and that’s okay." }
        ],
        grownAsk:"What’s your favorite kind of light: morning, a candle, a flashlight under the covers?" },

      { type:"choice", act:1, bg:BG.sea, speaker:PIP, pov:"Now YOU are a brand-new fish!",
        props:[ {img:IMG("sun"),x:14,y:16,s:80,name:"The sun"}, {img:IMG("moon"),x:30,y:14,s:56,name:"The moon"}, {img:IMG("star"),x:44,y:12,s:40,name:"The stars"}, {img:IMG("bird"),x:72,y:22,s:90,name:"Birds in the sky"}, {img:IMG("tropicalfish"),x:36,y:66,s:190,name:"You, a brand-new fish"}, {img:IMG("whale"),x:76,y:70,s:150,name:"A big whale"} ],
        line:"Next God made the sky, the sea, the land and the trees, and the sun, moon and stars. Then God filled the sea with fish and the sky with birds.",
        ask:"You’re a brand-new fish in a brand-new sea. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Stay very still"}, {img:IMG("wave"),label:"Swim everywhere!"} ],
        taken:1, who:"The fish chose",
        same:"The fish swam everywhere too! God told them to fill up the seas.",
        diff:"The fish swam everywhere. God told them to fill up the seas.",
        why:"God blessed the fish and the birds and said, “Fill the waters of the seas.” A brand-new world is for exploring.",
        trait:"courage", grownAsk:"If you could be any sea animal for one day, which one, and where would you swim?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are the first man, Adam!",
        props:[ {img:IMG("man"),x:22,y:60,s:170,name:"You, Adam"}, {img:IMG("elephant"),x:54,y:60,s:160,name:"A big grey animal with a long nose"}, {img:IMG("giraffe"),x:78,y:50,s:150,name:"A tall spotty one"}, {img:IMG("rabbit"),x:66,y:80,s:60,name:"A small soft one"} ],
        line:"Then God made the animals, and God made a man. God brought the animals to the man, one by one, to see what he would call them.",
        ask:"A big grey animal with a long nose walks right up to you. What do you do?",
        choices:[ {img:IMG("run"),label:"Hide behind a tree"}, {img:IMG("speech"),label:"Give it a name"} ],
        taken:1, who:"Adam chose",
        same:"Adam gave it a name too! And the tall one, and the small soft one, and all the rest.",
        diff:"Adam gave it a name. And the tall one, and the small soft one, and all the rest.",
        why:"The Bible says whatever the man called each animal, that was its name. The first job in the world was a naming job.",
        trait:"courage", grownAsk:"If you found a brand-new animal, what would you name it?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("globe"),x:50,y:50,s:200,name:"The whole world"}, {img:IMG("man"),x:18,y:70,s:100,name:"The man"}, {img:IMG("woman"),x:82,y:70,s:100,name:"The woman"}, {img:IMG("butterfly"),x:24,y:24,s:70,name:"A butterfly"}, {img:IMG("deer"),x:78,y:28,s:80,name:"A deer"} ],
        line:"God made a woman too, so the man wouldn’t be alone. Then God looked at everything he had made, and it was very good.",
        ask:"God said it was very good. How do you want to look at that?",
        lenses:[
          { k:"emotion", shows:"Feel it: “very good” is what you say when you’re glad about something. God was glad about the world. And God was glad about people.", misses:"Feelings can’t tell us why it was good. Was it the colors? The animals? The people? The Bible just says: all of it." },
          { k:"reason",  shows:"Think it through: first a place, then something to fill it. Sky, then birds. Sea, then fish. Land, then animals and people. Step, step, step.", misses:"The steps make it sound like a to-do list. But the Bible says God just spoke, and it was. We don’t know how that works. Nobody does." }
        ],
        grownAsk:"What’s one thing in the world you’re glad God made?" },

      { type:"choice", act:2, bg:BG.home, speaker:PIP, pov:"Now YOU live in the garden!",
        props:[ {img:IMG("tree"),x:22,y:50,s:200,name:"A fruit tree"}, {img:IMG("sunflower"),x:54,y:70,s:100,name:"Flowers"}, {img:IMG("droplet"),x:70,y:40,s:70,name:"A river"}, {img:IMG("woman"),x:84,y:66,s:130,name:"You, in the garden"} ],
        line:"God planted a garden called Eden, with a river and every kind of fruit tree. God put the people there to work it and take care of it.",
        ask:"God has given you a whole garden to look after. What do you do first?",
        choices:[ {img:IMG("droplet"),label:"Water the plants"}, {img:IMG("apple"),label:"Taste the fruit"} ],
        taken:null, who:"",
        same:"The Bible doesn’t say what they did first! Both were allowed. God said they could eat from the trees, and asked them to take care of the garden.",
        diff:"The Bible doesn’t say what they did first! Both were allowed. God said they could eat from the trees, and asked them to take care of the garden.",
        why:"A garden is a gift and a job at the same time. You get to enjoy it, and you get to look after it.",
        trait:"loyalty", grownAsk:"What’s one thing we take care of together: a pet, a plant, a room?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("moon"),x:20,y:22,s:90,name:"Evening"}, {img:IMG("globe"),x:50,y:60,s:170,name:"The finished world"}, {img:IMG("zzz"),x:76,y:34,s:80,name:"Rest"} ],
        line:"Day six was done, and everything was made. Then came day seven. If it were your world, what would you do next?",
        ask:"Everything is finished. What now?",
        choices:[ {img:IMG("hammer"),label:"Keep making more"}, {img:IMG("sleep"),label:"Stop and rest"} ],
        taken:1, who:"God chose",
        same:"That’s what God did. On the seventh day, God rested.",
        diff:"On the seventh day, God rested.",
        why:"God blessed the seventh day and made it special. Resting isn’t what happens when you run out of things to do. It’s part of the plan.",
        trait:"restraint", grownAsk:"What does a good rest look like in our house?" }
    ],
    noticed:"God made the light, and the sea, and the animals, and the people, and said it was very good. Then God rested. Making things and resting are both part of the plan. And so are you.",
    bigIdea:{ title:"It was very good", body:"God made the whole world on purpose, and looked at it, and was glad. That includes you. And when it was done, God rested, which means rest is good too." },
    talk:[ "What’s your favorite thing God made?", "Why do you think God rested on the seventh day?", "What could we take care of together this week?" ],
    calmNote:"Nothing scary in this one. The story stops at the end of Genesis 2, before the snake. The man and the woman are shown dressed, as in all our pictures. God is shown as sparkles, never as a person."
  },

  /* ------------------------------------------------------------ JESUS AND THE CHILDREN */
  "children": {
    page:"jesus-and-the-children.html",
    title:"Jesus and the Children", q:"Is anyone too small for Jesus?",
    ref:"Mark 10:13–16", theme:"kind", art:IMG("child"),
    cover:"linear-gradient(135deg,#FFE0E8 0%,#F4A3BC 100%)", minutes:4,
    freescripture:"https://freescripture.org/stories/jesus-blesses-the-children/",
    verse:{ t:"“Let the little children come to Me, and do not hinder them! For the kingdom of God belongs to such as these.”", r:"Mark 10:14" },
    acts:[ {name:"Go away", img:IMG("stop")}, {name:"Come", img:IMG("glow")}, {name:"Held", img:IMG("hugging")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.road, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("peter"),x:22,y:56,s:170,name:"You, one of Jesus’ friends"}, {img:IMG("glow"),x:50,y:40,s:150,name:"Jesus, teaching"}, {img:IMG("relative"),x:76,y:58,s:140,name:"Moms and dads"}, {img:IMG("child"),x:88,y:76,s:80,name:"Their children"} ],
        line:"One day, moms and dads brought their children to Jesus. They wanted him to touch them and bless them. Jesus was busy, and the crowd was big.",
        ask:"More kids keep coming. What do you do?",
        choices:[ {img:IMG("stop"),label:"Tell them to go away"}, {img:IMG("openhands"),label:"Let them through"} ],
        taken:0, who:"Jesus’ friends chose",
        same:"That’s what Jesus’ friends did too. They told the families to go away.",
        diff:"That’s kind. But Jesus’ friends told the families to go away.",
        why:"Maybe they thought Jesus had bigger things to do. Jesus was upset with them. “Let the little children come to me,” he said. “Don’t stop them.”",
        trait:"mercy", grownAsk:"Have you ever been told you were too little for something? What happened?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are a kid in the crowd!",
        props:[ {img:IMG("girl"),x:24,y:62,s:160,name:"You"}, {img:IMG("boy"),x:40,y:74,s:110,name:"Another kid"}, {img:IMG("glow"),x:70,y:44,s:190,name:"Jesus"}, {img:IMG("peter"),x:88,y:68,s:110,name:"Jesus’ friends, stepping back"} ],
        line:"The grown-ups said go away. Then Jesus said come. He said God’s kingdom belongs to people like you.",
        ask:"Everyone is looking. What do you do?",
        choices:[ {img:IMG("shush"),label:"Hang back, shy"}, {img:IMG("run"),label:"Go to Jesus"} ],
        taken:1, who:"The children chose",
        same:"The children went to him too. And Jesus took them in his arms.",
        diff:"That’s okay. Shy is allowed. The children went to him, and Jesus took them in his arms.",
        why:"He didn’t just let them stand nearby. He picked them up, put his hands on them, and blessed them.",
        trait:"courage", grownAsk:"What does it feel like when someone big makes room for you?" },

      { type:"lens", act:1, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("glow"),x:34,y:44,s:170,name:"Jesus"}, {img:IMG("child"),x:62,y:60,s:140,name:"A child"}, {img:IMG("heart"),x:82,y:30,s:90,name:"God’s kingdom"} ],
        line:"Jesus said something surprising. “Whoever doesn’t receive God’s kingdom like a little child will never enter it.” The kids weren’t in the way. They were the example.",
        ask:"How do you want to look at that?",
        lenses:[
          { k:"faith",    shows:"Trust it: when someone you love says “come,” you just go. You don’t check first. Jesus said that’s the way into God’s kingdom.", misses:"Trusting like a child doesn’t mean never asking questions. Kids ask more questions than anyone. Jesus liked that too." },
          { k:"reason",   shows:"Think it through: the grown-ups thought the kids had nothing to give. Jesus turned it around. The kids had the one thing that mattered: they came when called.", misses:"Thinking can make you feel you have to earn your way in. Jesus said it’s a gift you receive, like a child receives a hug." }
        ],
        grownAsk:"What do kids do easily that grown-ups find hard?" },

      { type:"lens", act:2, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("hugging"),x:36,y:52,s:190,name:"Held and blessed"}, {img:IMG("boy"),x:68,y:66,s:120,name:"A happy kid"}, {img:IMG("sparkles"),x:80,y:30,s:90,name:"A blessing"} ],
        line:"Then Jesus took the children in his arms, put his hands on them, and blessed them. That’s how the story ends. Nobody was too small.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"emotion",  shows:"Feel it: picked up, held, and told you belong. Warm all the way through. That’s what a blessing feels like.", misses:"A feeling doesn’t last forever, and that’s okay. The blessing was still true the next day, even when the warm feeling faded." },
          { k:"language", shows:"Name it: Jesus said the kingdom “belongs” to them. Not “they’re allowed in.” Belongs. Like your own bed belongs to you.", misses:"One word can’t hold everything. Jesus didn’t explain what the kingdom is like inside. He just said whose it is." }
        ],
        grownAsk:"Who makes you feel like you belong? Could we tell them?" }
    ],
    noticed:"The grown-ups were sure the children were in the way. Jesus was sure they weren’t. He stopped everything, picked them up, and blessed them. Nobody is too small for Jesus. Not then, not now, not you.",
    bigIdea:{ title:"Nobody is too small", body:"Jesus’ friends tried to send the children away. Jesus called them close, held them, and said God’s kingdom belongs to people like them. You don’t have to be big to belong." },
    talk:[ "Why do you think the grown-ups told the kids to go away?", "What did Jesus do that showed the kids mattered?", "Who could we make room for this week?" ],
    calmNote:"Our gentlest story, for the youngest players. The only tense moment is grown-ups saying “go away,” and Jesus answers it in the same screen. Jesus is a soft light, never a person."
  },

  /* ------------------------------------------------------------ THE LORD’S PRAYER */
  "lords-prayer": {
    page:"the-lords-prayer.html",
    title:"The Lord’s Prayer", q:"How do you talk to God?",
    ref:"Matthew 6:5–15; Luke 11:1–4", theme:"trust", art:IMG("pray"),
    cover:"linear-gradient(135deg,#ECE3FF 0%,#B7A1F2 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/the-lords-prayer/",
    verse:{ t:"“Our Father in heaven, hallowed be Your name. Your kingdom come, Your will be done, on earth as it is in heaven.”", r:"Matthew 6:9–10" },
    acts:[ {name:"Teach us", img:IMG("raisehand")}, {name:"The quiet room", img:IMG("door")}, {name:"The words", img:IMG("pray")}, {name:"Every day", img:IMG("bread")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.dusk, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("glow"),x:28,y:40,s:160,name:"Jesus, praying"}, {img:IMG("peter"),x:62,y:60,s:170,name:"You, watching"}, {img:IMG("think"),x:84,y:34,s:90,name:"A question"} ],
        line:"Jesus prayed a lot. Early in the morning, late at night, on hills, by the water. His friends watched him. They wanted to pray like that too.",
        ask:"You want to pray, but you don’t know how. What do you do?",
        choices:[ {img:IMG("shush"),label:"Keep quiet and copy"}, {img:IMG("raisehand"),label:"Ask Jesus to teach you"} ],
        taken:1, who:"One friend chose",
        same:"One of them asked too! “Lord, teach us to pray.” And Jesus did.",
        diff:"That works for a while. But one of them asked: “Lord, teach us to pray.” And Jesus did.",
        why:"Nobody is born knowing how to pray. Jesus’ friends had to ask, and Jesus wasn’t annoyed. He was glad to teach them.",
        trait:"humility", grownAsk:"Who taught you to pray, or who would you ask?" },

      { type:"choice", act:1, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("megaphone"),x:22,y:34,s:110,name:"Praying loudly, to be seen"}, {img:IMG("lawteacher"),x:30,y:66,s:150,name:"People on the street corner"}, {img:IMG("door"),x:72,y:56,s:170,name:"A quiet room, door shut"} ],
        line:"Jesus said: some people pray loudly on street corners, so everyone sees how holy they are. “Don’t be like them,” he said.",
        ask:"Where do you want to pray?",
        choices:[ {img:IMG("megaphone"),label:"Where everyone can see me"}, {img:IMG("door"),label:"Somewhere quiet"} ],
        taken:1, who:"Jesus said",
        same:"That’s what Jesus said: go into your room, shut the door, and pray to your Father, who is unseen.",
        diff:"Jesus said the opposite: go into your room, shut the door, and pray to your Father, who is unseen.",
        why:"Praying isn’t a show. God sees what happens in secret, Jesus said, and that’s where prayer is real.",
        trait:"honesty", grownAsk:"Where’s a quiet spot in our home where you could pray?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("pray"),x:30,y:56,s:180,name:"Praying"}, {img:IMG("sparkles"),x:64,y:30,s:120,name:"Our Father in heaven"}, {img:IMG("heart"),x:82,y:62,s:90,name:"Your kingdom come"} ],
        line:"Then Jesus gave them the words. “Our Father in heaven, hallowed be your name. Your kingdom come, your will be done, on earth as it is in heaven.”",
        ask:"People have said these words for two thousand years. How do you want to look at them?",
        lenses:[
          { k:"language", shows:"Name it: the first word is “our.” Not “my.” Jesus taught a prayer you can’t say alone, even when you’re by yourself.", misses:"One word can carry a lot, but “hallowed” is a strange old word. It means “holy,” or “treated as special.” Words need explaining sometimes." },
          { k:"memory",   shows:"Remember it: your grandparents said these words, and theirs, all the way back. When you say them, you’re joining a very long line.", misses:"Jesus warned about saying words over and over without thinking. Remembering the words isn’t the same as meaning them." }
        ],
        grownAsk:"Which line of the prayer do you like best? Which one is confusing?" },

      { type:"choice", act:3, bg:BG.home, speaker:PIP, pov:"Now YOU are asking God for something!",
        props:[ {img:IMG("bread"),x:30,y:60,s:170,name:"Today’s bread"}, {img:IMG("moneybag"),x:66,y:58,s:130,name:"A whole year’s worth"}, {img:IMG("sun"),x:82,y:26,s:90,name:"Today"} ],
        line:"The next line is about food. “Give us this day our daily bread.” Not a year’s worth. Today’s.",
        ask:"What do you ask God for?",
        choices:[ {img:IMG("moneybag"),label:"Everything I’ll ever need"}, {img:IMG("bread"),label:"What I need today"} ],
        taken:1, who:"Jesus taught",
        same:"That’s what Jesus taught: ask for today. Tomorrow can ask for itself.",
        diff:"Jesus taught something smaller: ask for today. Tomorrow can ask for itself.",
        why:"When you ask for enough for today, you have to come back tomorrow. Maybe that’s the point. Praying every day keeps you close.",
        trait:"restraint", grownAsk:"What did we have today that we could say thank you for?" },

      { type:"choice", act:3, bg:BG.field, speaker:PIP, pov:"Now YOU are saying the forgiving line!",
        props:[ {img:IMG("hurt"),x:26,y:58,s:150,name:"Someone was unkind to you today"}, {img:IMG("pray"),x:60,y:60,s:160,name:"You, praying"}, {img:IMG("heart"),x:82,y:32,s:90,name:"Forgive us, as we forgive"} ],
        line:"Then comes the hard line. “Forgive us our debts, as we also have forgiven our debtors.” Someone was unkind to you today. Now it’s this line’s turn.",
        ask:"What do you do?",
        choices:[ {img:IMG("shrug"),label:"Skip that line today"}, {img:IMG("openhands"),label:"Say it, and mean it"} ],
        taken:1, who:"Jesus taught",
        same:"That’s what Jesus taught. He even said it twice: if you forgive others, your Father will forgive you.",
        diff:"That’s honest, and lots of people feel that way. But Jesus taught the line on purpose: if you forgive others, your Father will forgive you.",
        why:"Forgiving someone doesn’t mean what they did was okay. It means you’re not going to carry it around anymore.",
        trait:"mercy", grownAsk:"Is there someone it’s hard to forgive right now? You don’t have to say who." },

      { type:"lens", act:3, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("window"),x:28,y:46,s:160,name:"A window at night"}, {img:IMG("pray"),x:62,y:62,s:150,name:"Praying before sleep"}, {img:IMG("star"),x:84,y:24,s:70,name:"Your Father knows"} ],
        line:"Jesus said one more thing. “Your Father knows what you need before you ask him.” So you don’t have to get the words perfect.",
        ask:"How do you want to look at that?",
        lenses:[
          { k:"faith",     shows:"Trust it: God already knows. So praying isn’t telling God news. It’s sitting with someone who already loves you.", misses:"If God already knows, why pray at all? Jesus didn’t say. He just kept praying, so it must matter." },
          { k:"intuition", shows:"Gut feeling: sometimes you don’t have words at all. Just a feeling. Jesus said that’s enough to start with.", misses:"A gut feeling can be too quiet to notice when you’re upset. That’s why Jesus gave words too, for the days when the feeling is hiding." }
        ],
        grownAsk:"Could we say the Lord’s Prayer together tonight, one line each?" }
    ],
    noticed:"Jesus’ friends didn’t know how to pray, so they asked. Jesus gave them simple words, a quiet room, and a promise: your Father already knows. You don’t have to be good at it. You just have to come.",
    bigIdea:{ title:"You just have to come", body:"Jesus gave his friends a short prayer: Our Father. Today’s bread. Forgive, as we forgive. And he said God already knows what you need. You don’t need big words. You need to show up." },
    talk:[ "Why do you think Jesus said to pray somewhere quiet?", "Why only ask for today’s bread?", "What’s one thing you’d say to God right now?" ],
    calmNote:"Nothing scary here. The only tense moment is deciding whether to forgive someone who was unkind. The prayer’s words follow the Berean Standard Bible and are marked “Words from the Bible.”"
  },

  /* ------------------------------------------------------------ THE BOY WHO SHARED HIS LUNCH */
  "feeding": {
    page:"jesus-feeds-five-thousand.html",
    title:"The Boy Who Shared His Lunch", q:"Is a small lunch enough?",
    ref:"John 6:1–14", theme:"kind", art:IMG("bread"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#F7A866 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/jesus-feeds-the-5000/",
    verse:{ t:"“Then Jesus took the loaves and the fish, gave thanks, and distributed to those who were seated as much as they wanted.”", r:"John 6:11" },
    acts:[ {name:"The crowd", img:IMG("clap")}, {name:"The lunch", img:IMG("fish")}, {name:"Enough", img:IMG("bread")}, {name:"Leftovers", img:IMG("basket")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.field, speaker:PIP, pov:"Now YOU are Philip, one of Jesus’ friends!",
        props:[ {img:IMG("glow"),x:22,y:40,s:150,name:"Jesus"}, {img:IMG("peter"),x:44,y:62,s:160,name:"You, Philip"}, {img:IMG("clap"),x:74,y:56,s:170,name:"Thousands of hungry people"}, {img:IMG("mountain"),x:88,y:28,s:90,name:"A hillside by the lake"} ],
        line:"A huge crowd followed Jesus up a hill. Thousands of people, and it was getting late. Jesus asked Philip, “Where can we buy bread for all these people?”",
        ask:"Jesus is asking you. What do you say?",
        choices:[ {img:IMG("moneybag"),label:"We can’t. There are too many."}, {img:IMG("walk"),label:"Let’s go and try."} ],
        taken:0, who:"Philip chose",
        same:"That’s what Philip said too. Half a year’s pay wouldn’t buy everyone one bite.",
        diff:"Philip did the math instead. Half a year’s pay wouldn’t buy everyone one bite, he said.",
        why:"Philip was being honest, and right about the money. The Bible says Jesus already knew what he would do. He was asking to see what Philip would say.",
        trait:"honesty", grownAsk:"When was a problem too big for you to fix on your own?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are the boy with the lunch!",
        props:[ {img:IMG("boy"),x:26,y:60,s:170,name:"You, with your lunch"}, {img:IMG("bread"),x:50,y:70,s:90,name:"Five small barley loaves"}, {img:IMG("fish"),x:64,y:72,s:70,name:"Two little fish"}, {img:IMG("peter"),x:82,y:52,s:140,name:"Andrew, looking for food"} ],
        line:"Andrew found a boy with a lunch: five small barley loaves and two little fish. That was all the food in the whole crowd.",
        ask:"It’s your lunch. What do you do?",
        choices:[ {img:IMG("shush"),label:"Keep it. It won’t help anyway."}, {img:IMG("openhands"),label:"Give it to Jesus"} ],
        taken:1, who:"The boy chose",
        same:"The boy gave it too! Andrew brought it to Jesus, and said, “But what good is that for so many?”",
        diff:"That’s fair. It was his lunch. But the boy gave it. Andrew brought it to Jesus, and said, “But what good is that for so many?”",
        why:"The boy didn’t know what would happen. He just handed over what he had. That’s the whole story, really, before the amazing part.",
        trait:"mercy", grownAsk:"Have you ever shared something and it turned out bigger than you expected?" },

      { type:"choice", act:2, bg:BG.field, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("glow"),x:24,y:40,s:150,name:"Jesus"}, {img:IMG("peter"),x:50,y:62,s:150,name:"You"}, {img:IMG("clap"),x:78,y:60,s:170,name:"The crowd, still standing"}, {img:IMG("leaf"),x:60,y:84,s:60,name:"Lots of grass"} ],
        line:"Jesus said, “Have the people sit down.” There was lots of grass. But there was still only one lunch.",
        ask:"Jesus hasn’t explained the plan. What do you do?",
        choices:[ {img:IMG("think"),label:"Ask what the plan is first"}, {img:IMG("walk"),label:"Do it"} ],
        taken:1, who:"The friends chose",
        same:"They did it too. About five thousand men sat down, plus women and children. The hill was full.",
        diff:"The friends just did it. About five thousand men sat down, plus women and children. The hill was full.",
        why:"Sometimes you do the next thing before you understand the whole plan. Sitting down was the next thing.",
        trait:"loyalty", grownAsk:"Is it hard for you to do something before you know why? When is that okay?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("glow"),x:26,y:40,s:150,name:"Jesus, giving thanks"}, {img:IMG("bread"),x:52,y:64,s:140,name:"Bread, and more bread"}, {img:IMG("fish"),x:70,y:74,s:90,name:"Fish, and more fish"}, {img:IMG("clap"),x:84,y:46,s:130,name:"Everyone eating"} ],
        line:"Jesus took the loaves, gave thanks, and handed them out. Then the fish. Everyone ate as much as they wanted. Everyone.",
        ask:"One lunch, thousands of people. How do you want to look at it?",
        lenses:[
          { k:"sense",  shows:"See it: one basket of lunch going out, and bread coming back, and back, and back. Your eyes would have said: that’s impossible.", misses:"Nobody in the story saw how it happened. They saw the start and the end. The middle, where the bread grew, nobody could see." },
          { k:"reason", shows:"Think it through: Jesus gave thanks first. Before there was enough. Thank you came before the miracle, not after.", misses:"Thinking it through gets you to “we don’t know how.” The Bible doesn’t explain it. Some things you can only tell, not explain." }
        ],
        grownAsk:"Why do you think Jesus said thank you before there was enough?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP, pov:"Now YOU are cleaning up!",
        props:[ {img:IMG("peter"),x:26,y:60,s:150,name:"You, with a basket"}, {img:IMG("basket"),x:50,y:72,s:110,name:"A basket"}, {img:IMG("bread"),x:66,y:80,s:60,name:"Leftover pieces, everywhere"}, {img:IMG("bread"),x:82,y:66,s:50,name:"More pieces"}, {img:IMG("sun"),x:84,y:24,s:80,name:"Evening"} ],
        line:"Everyone was full. There were bits of bread all over the grass. Jesus said, “Gather the pieces that are left over, so that nothing is wasted.”",
        ask:"There’s plenty. What do you do?",
        choices:[ {img:IMG("shrug"),label:"Leave them. There’s plenty."}, {img:IMG("basket"),label:"Pick up every piece"} ],
        taken:1, who:"The friends chose",
        same:"They picked them all up. Twelve baskets full, from five little loaves.",
        diff:"Jesus asked them to pick them all up. Twelve baskets full, from five little loaves.",
        why:"Even when there’s plenty, Jesus didn’t waste any. Twelve baskets, one for each friend who had wondered how it could be enough.",
        trait:"restraint", grownAsk:"What do we have plenty of that we could take better care of?" },

      { type:"lens", act:3, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("basket"),x:24,y:62,s:150,name:"Twelve baskets"}, {img:IMG("boy"),x:54,y:60,s:140,name:"The boy"}, {img:IMG("clap"),x:80,y:50,s:150,name:"The crowd, amazed"} ],
        line:"The people said, “This is truly the Prophet who was to come into the world.” And the boy went home with no lunch and the best story ever.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",  shows:"Trust it: what you have is never too small to hand to God. Five loaves. Two fish. One kid.", misses:"Trusting doesn’t mean every lunch turns into a feast. Most days, sharing just means less for you. That’s still good." },
          { k:"memory", shows:"Remember it: God fed people in the desert long ago too, with bread called manna. The crowd would have remembered that story as they ate.", misses:"Memories can make you expect a repeat. But Jesus didn’t do this every day. It happened once, so people would remember who he was." }
        ],
        grownAsk:"What’s something small you could hand over this week: time, a snack, a turn?" }
    ],
    noticed:"Philip counted the money. Andrew counted the loaves. The boy didn’t count anything. He just gave what he had, and it was enough for everyone, with baskets to spare.",
    bigIdea:{ title:"Small, given, is enough", body:"A boy’s lunch fed thousands because he handed it over. Jesus gave thanks before there was enough. What you have isn’t too small. It just has to be given." },
    talk:[ "Why did Philip say it couldn’t be done?", "What do you think the boy was thinking when he handed over his lunch?", "Why did Jesus want the leftovers picked up?" ],
    calmNote:"Nothing scary here. A hungry crowd and not enough food, solved by the end. Jesus is a soft light, never a person. We follow John 6, the only Gospel that mentions the boy; the other three tell the story without him."
  },

  /* ------------------------------------------------------------ THE TWO BUILDERS */
  "builders": {
    page:"the-two-builders.html",
    title:"The Two Builders", q:"What is your house standing on?",
    ref:"Matthew 7:24–27", theme:"trust", art:IMG("brick"),
    cover:"linear-gradient(135deg,#FFE7A8 0%,#F2B266 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/the-wise-and-foolish-builders/",
    verse:{ t:"“Therefore everyone who hears these words of Mine and acts on them is like a wise man who built his house on the rock.”", r:"Matthew 7:24" },
    acts:[ {name:"Two spots", img:IMG("beach")}, {name:"The storm", img:IMG("storm")}, {name:"The rock", img:IMG("rock")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.beach, speaker:PIP, pov:"Now YOU are a builder!",
        props:[ {img:IMG("beach"),x:24,y:60,s:170,name:"Soft sand by the water. Easy digging."}, {img:IMG("rock"),x:68,y:62,s:170,name:"Hard rock up the hill. Slow digging."}, {img:IMG("hammer"),x:88,y:34,s:80,name:"Your tools"} ],
        line:"Jesus told a story about two builders. One spot was soft sand by the water, quick and easy. The other was hard rock. Digging rock takes all day.",
        ask:"Where do you build your house?",
        choices:[ {img:IMG("beach"),label:"On the sand. It’s quick!"}, {img:IMG("rock"),label:"On the rock. It’s hard."} ],
        taken:null, who:"",
        same:"In Jesus’ story, one builder did each! One picked the sand, and one dug down to the rock. Let’s see what happened.",
        diff:"In Jesus’ story, one builder did each! One picked the sand, and one dug down to the rock. Let’s see what happened.",
        why:"On a sunny day, both houses looked fine. You couldn’t tell the difference by looking. Not yet.",
        trait:"restraint", grownAsk:"What’s something you did the slow, careful way? Was it worth it?" },

      { type:"lens", act:1, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("storm"),x:50,y:22,s:150,name:"A big storm",calmHide:true}, {img:IMG("rain"),x:50,y:24,s:120,name:"Rain"}, {img:IMG("hut"),x:24,y:66,s:150,name:"The sand house"}, {img:IMG("home"),x:76,y:62,s:150,name:"The rock house"}, {img:IMG("wind"),x:88,y:30,s:90,name:"Wind"} ],
        line:"Then the rain came down, the rivers rose, and the wind blew hard. It hit the sand house. It hit the rock house. The very same storm.",
        calmLine:"Then it rained and rained, and the wind blew. It blew on the sand house, and it blew on the rock house. The very same storm.",
        ask:"The same storm on both houses. How do you want to look at that?",
        lenses:[
          { k:"sense",  shows:"See it: both houses got the same rain, the same wind, the same river. The storm didn’t pick a side.", misses:"Your eyes see the storm. They can’t see what’s under the houses. The important part is the part you can’t see." },
          { k:"reason", shows:"Think it through: if the storm was the same, the difference must be underneath. Sand moves. Rock doesn’t.", misses:"You can only work that out afterwards. Before the storm, both builders could have argued all day, and nobody could prove anything." }
        ],
        grownAsk:"What are some things that are hard to see until something goes wrong?" },

      { type:"choice", act:1, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("collision"),x:26,y:60,s:150,name:"The sand house, falling down",calmHide:true}, {img:IMG("hut"),x:26,y:62,s:130,name:"The sand house, wobbling"}, {img:IMG("home"),x:72,y:60,s:160,name:"The rock house, standing"}, {img:IMG("rain"),x:50,y:22,s:100,name:"Rain"} ],
        line:"The sand house fell down, with a great big crash. The rock house didn’t move. Jesus said: hearing my words and doing them is building on rock.",
        calmLine:"The sand house slid and fell. The rock house didn’t move. Jesus said: hearing my words and doing them is building on rock.",
        ask:"Jesus said hearing isn’t enough. You have to do. Which part is the rock?",
        choices:[ {img:IMG("ear"),label:"Hearing the words"}, {img:IMG("walk"),label:"Doing the words"} ],
        taken:1, who:"Jesus said",
        same:"That’s what Jesus said! The one who hears and does is the wise builder. The one who only hears is building on sand.",
        diff:"Hearing is the start. But Jesus said the one who hears and does is the wise builder. The one who only hears is building on sand.",
        why:"Both builders heard the same words, maybe. Only one of them picked up a shovel.",
        trait:"loyalty", grownAsk:"What’s one thing Jesus said that we could actually do this week?" },

      { type:"choice", act:2, bg:BG.field, speaker:PIP, pov:"Now YOU are on the playground!",
        props:[ {img:IMG("child"),x:24,y:60,s:160,name:"You"}, {img:IMG("boy"),x:54,y:58,s:150,name:"A kid who took your turn"}, {img:IMG("rock"),x:82,y:72,s:100,name:"The rock: Jesus’ words"} ],
        line:"Jesus’ words from that same talk: “Treat others the way you want them to treat you.” At the playground, a kid takes your turn on the swing.",
        ask:"Doing the words, not just hearing them. What do you do?",
        choices:[ {img:IMG("steam"),label:"Grab it back"}, {img:IMG("talk"),label:"Say: can I go after you?"} ],
        taken:null, who:"",
        same:"Jesus’ story doesn’t have a swing in it! But doing his words in small things, that’s digging down to rock.",
        diff:"Jesus’ story doesn’t have a swing in it! But doing his words in small things, that’s digging down to rock.",
        why:"Building on rock isn’t one big thing. It’s lots of little digs, on ordinary days, when nobody’s watching.",
        trait:"restraint", grownAsk:"Where could you “do the words” tomorrow: at school, at home, with a brother or sister?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("home"),x:36,y:56,s:190,name:"The rock house, after the storm"}, {img:IMG("sun"),x:72,y:24,s:100,name:"Sunshine again"}, {img:IMG("rainbow"),x:82,y:52,s:110,name:"After the rain"} ],
        line:"The storm passed. The rock house was still there, a bit wet. Jesus finished his talk, and the people were amazed at how he taught.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",    shows:"Trust it: digging to rock is slow, and you can’t see why it matters until the storm. Doing Jesus’ words is like that. You trust before you see.", misses:"Trust isn’t a magic wall. The rock house still got rained on. Doing the right thing doesn’t stop storms. It helps you stand in them." },
          { k:"language", shows:"Name it: Jesus didn’t say “hears.” He said “hears and does.” Two words. The second one is the rock.", misses:"Words can be heard and still not understood. Sometimes you need someone to explain what “doing” looks like before you can do it." }
        ],
        grownAsk:"Can we build something together this week, slowly, the careful way?" }
    ],
    noticed:"Both houses looked fine on a sunny day. The storm showed what was underneath. Jesus said the rock is hearing his words and doing them. Not big things. Little digs, every day, until the storm finds you standing.",
    bigIdea:{ title:"Hear it, then do it", body:"Two builders, the same storm, two very different mornings after. Jesus said the rock is doing what he says, not just hearing it. Every small kind thing you do is another shovel of digging." },
    talk:[ "Why did the sand house look fine until the storm?", "What’s the difference between hearing and doing?", "What’s one of Jesus’ words we could do tomorrow?" ],
    calmNote:"The sand house falls with nobody inside. Calm mode hides the storm and crash pictures and softens the wording. It’s the last story in Jesus’ Sermon on the Mount (Matthew 5–7); the playground scene is ours, built on Matthew 7:12 from the same talk."
  },

  /* ------------------------------------------------------------ A PATH THROUGH THE SEA */
  "red-sea": {
    page:"moses-and-the-red-sea.html",
    title:"A Path Through the Sea", q:"What do you do when there’s no way out?",
    ref:"Exodus 14:5–31; 15:20–21", theme:"brave", art:IMG("wave"),
    cover:"linear-gradient(135deg,#CDEBFF 0%,#6AA6E4 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/crossing-the-red-sea/",
    verse:{ t:"“The Lord will fight for you; you need only to be still.”", r:"Exodus 14:14" },
    acts:[ {name:"Leaving", img:IMG("cloud")}, {name:"Trapped", img:IMG("pharaoh")}, {name:"The path", img:IMG("wave")}, {name:"The song", img:IMG("music")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.hot, speaker:PIP, pov:"Now YOU are a kid leaving Egypt!",
        props:[ {img:IMG("child"),x:22,y:62,s:160,name:"You, with everything you own"}, {img:IMG("moses"),x:46,y:58,s:150,name:"Moses, leading"}, {img:IMG("cloud"),x:70,y:26,s:150,name:"A tall cloud that moves ahead of you"}, {img:IMG("desert"),x:88,y:66,s:100,name:"The desert"} ],
        line:"After a long, hard fight, Pharaoh finally let God’s people go. They left that night, a whole nation walking. A tall cloud went ahead to show the way.",
        ask:"The cloud is moving. Your feet are already tired. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Wait for a better road"}, {img:IMG("walk"),label:"Follow the cloud"} ],
        taken:1, who:"The people chose",
        same:"They followed it too, by day as a cloud and by night as a pillar of fire. It never left them.",
        diff:"The people followed the cloud, by day as a cloud and by night as a pillar of fire. It never left them.",
        why:"The cloud didn’t take the short road. It took the road God chose. Following doesn’t always feel like the quick way.",
        trait:"loyalty", grownAsk:"When have you had to keep going even though you were tired?" },

      { type:"choice", act:1, bg:BG.dusk, speaker:PIP, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:30,y:58,s:180,name:"You, Moses, with your staff"}, {img:IMG("wave"),x:62,y:72,s:160,name:"The sea, right in front of you"}, {img:IMG("pharaoh"),x:84,y:36,s:120,name:"Pharaoh’s army, coming fast",calmHide:true}, {img:IMG("horse"),x:90,y:56,s:80,name:"Horses and chariots",calmHide:true}, {img:IMG("clap"),x:14,y:36,s:110,name:"The people, shouting at you"} ],
        line:"Then Pharaoh changed his mind and sent his army. The people were trapped: sea in front, chariots behind. They shouted at Moses, “Why did you bring us here?”",
        calmLine:"Then Pharaoh changed his mind and sent his army to bring them back. Sea in front, army behind. The people shouted, “Moses, why did you bring us here?”",
        ask:"Everyone is scared, and they’re all shouting at you. What do you do?",
        choices:[ {img:IMG("megaphone"),label:"Shout back"}, {img:IMG("stop"),label:"Say: Don’t be afraid. Stand still."} ],
        taken:1, who:"Moses chose",
        same:"That’s what Moses said. “Don’t be afraid. Stand firm, and you will see what the Lord will do today.”",
        diff:"Moses didn’t shout back. He said, “Don’t be afraid. Stand firm, and you will see what the Lord will do today.”",
        why:"Moses was probably scared too. He didn’t have a plan. He had a promise: “The Lord will fight for you. You need only to be still.”",
        trait:"courage", grownAsk:"What helps you be still when you’re scared?" },

      { type:"lens", act:1, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("sparkles"),x:30,y:30,s:130,name:"God speaks to Moses"}, {img:IMG("moses"),x:30,y:64,s:160,name:"Moses"}, {img:IMG("staff"),x:52,y:54,s:120,name:"His staff, lifted up"}, {img:IMG("wave"),x:78,y:68,s:160,name:"The sea"} ],
        line:"God said to Moses, “Why are you crying out to me? Tell the people to go forward. Lift up your staff and stretch out your hand.”",
        ask:"God said “go forward” before the sea had opened. How do you want to look at that?",
        lenses:[
          { k:"faith",     shows:"Trust it: the order was go forward, then the sea opens. Not the other way round. Trusting means taking the step while the water’s still there.", misses:"Trust isn’t the same as being sure. Nobody on that beach was sure. They were scared and they went anyway. That still counts." },
          { k:"intuition", shows:"Gut feeling: everything inside you says run. Sometimes a gut feeling is just fear wearing a disguise.", misses:"Gut feelings keep you safe too. The trick is telling the two apart, and that’s hard when an army is coming." }
        ],
        grownAsk:"Have you ever had to take a step before you knew how it would turn out?" },

      { type:"choice", act:2, bg:BG.sea, speaker:PIP, pov:"Now YOU are a kid on the beach!",
        props:[ {img:IMG("wave"),x:16,y:46,s:170,name:"A wall of water on the left"}, {img:IMG("walker"),x:50,y:66,s:150,name:"You, on dry ground"}, {img:IMG("wave"),x:84,y:46,s:170,name:"A wall of water on the right"}, {img:IMG("wind"),x:50,y:22,s:100,name:"A strong wind all night"} ],
        line:"Moses stretched out his hand. A strong wind blew all night, and the sea opened. A dry path, with water standing up like walls on both sides.",
        ask:"A path through the sea. What do you do?",
        choices:[ {img:IMG("think"),label:"Wait and see if it holds"}, {img:IMG("walk"),label:"Walk through"} ],
        taken:1, who:"The people chose",
        same:"They walked, every one of them, on dry ground, with the water standing up on their right and on their left.",
        diff:"The people walked through, every one of them, on dry ground, with the water standing up on their right and on their left.",
        why:"The Bible says it twice: dry ground. Not mud. Not puddles. God doesn’t do things halfway.",
        trait:"courage", grownAsk:"What would you have been looking at: the walls of water, or the path?" },

      { type:"lens", act:2, bg:BG.beach, speaker:PIP,
        props:[ {img:IMG("clap"),x:28,y:58,s:170,name:"The people, safe on the far shore"}, {img:IMG("moses"),x:56,y:60,s:140,name:"Moses"}, {img:IMG("wave"),x:82,y:66,s:160,name:"The sea, back in its place"}, {img:IMG("sunrise"),x:76,y:22,s:110,name:"Morning"} ],
        line:"By morning, everyone was across. The army tried to follow. Moses stretched out his hand again, and the sea went back. The army could not follow.",
        calmLine:"By morning, everyone was across. Moses stretched out his hand again, and the sea went back. The army could not follow. Everyone on the shore was safe.",
        ask:"Safe on the far shore. How do you want to look at it?",
        lenses:[
          { k:"memory",  shows:"Remember it: God’s people told this story every single year after, at a meal called Passover. They still do. Some stories are too big to forget.", misses:"A story that’s told a lot can start to sound ordinary. The people who were there were shaking. Remembering means feeling that too." },
          { k:"emotion", shows:"Feel it: safe. Then shaking. Then laughing, maybe, the way you do after something scary ends. All of that at once.", misses:"Feelings don’t tell you what just happened or why. The people felt safe. The story says who saved them. Both parts matter." }
        ],
        grownAsk:"What does it feel like right after something scary is over?" },

      { type:"choice", act:3, bg:BG.beach, speaker:PIP, pov:"Now YOU are Miriam, Moses’ sister!",
        props:[ {img:IMG("dancer"),x:30,y:58,s:180,name:"You, Miriam"}, {img:IMG("music"),x:56,y:34,s:100,name:"A tambourine"}, {img:IMG("clap"),x:78,y:60,s:160,name:"All the women, ready to dance"} ],
        line:"Everyone was safe. Moses’ sister Miriam looked around at the whole nation, standing on the sand, alive.",
        ask:"What do you do?",
        choices:[ {img:IMG("sleep"),label:"Sit down. What a day."}, {img:IMG("music"),label:"Grab a tambourine and sing"} ],
        taken:1, who:"Miriam chose",
        same:"Miriam grabbed a tambourine, and all the women followed her, dancing. “Sing to the Lord,” she sang, “for he is highly exalted.”",
        diff:"Sitting down sounds fair! But Miriam grabbed a tambourine, and all the women followed her, dancing. “Sing to the Lord,” she sang, “for he is highly exalted.”",
        why:"The first thing they did on the other side wasn’t rest or plan. It was say thank you, loudly, with dancing.",
        trait:"humility", grownAsk:"How does our family say thank you when something good happens?" }
    ],
    noticed:"The people were trapped, and they shouted. Moses was scared, and he stood still. God said go forward before the path was there. And on the far side, the first thing anyone did was sing.",
    bigIdea:{ title:"Be still, then go forward", body:"Sea ahead, army behind, no way out. Moses said be still. God said go forward. The path opened under their feet, and the first thing they did on the other side was sing thank you." },
    talk:[ "Why did the people shout at Moses?", "What was the difference between “be still” and “go forward”?", "Why do you think Miriam sang first, before anything else?" ],
    calmNote:"The scary part is an army chasing the people and the sea closing behind them. We tell it from the far shore, with the people who were safe, and never show anyone in the water. Calm mode hides the chariot pictures and softens two lines. Exodus 14:28 says the army drowned; that’s in the grown-ups note, not the story."
  },

  /* ------------------------------------------------------------ TEN GOOD RULES */
  "commandments": {
    page:"the-ten-commandments.html",
    title:"Ten Good Rules", q:"Why would God give rules?",
    ref:"Exodus 19:16–20:21", theme:"trust", art:IMG("scroll2"),
    cover:"linear-gradient(135deg,#FFF0B3 0%,#F6B26B 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/the-ten-commandments/",
    verse:{ t:"“I am the Lord your God, who brought you out of the land of Egypt, out of the house of slavery.”", r:"Exodus 20:2" },
    acts:[ {name:"The mountain", img:IMG("mountain")}, {name:"The words", img:IMG("scroll2")}, {name:"Trying them", img:IMG("home")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.storm, speaker:PIP, pov:"Now YOU are at the foot of the mountain!",
        props:[ {img:IMG("mountain"),x:50,y:44,s:230,name:"Mount Sinai"}, {img:IMG("cloud"),x:50,y:20,s:150,name:"Thick cloud and smoke",calmHide:true}, {img:IMG("bolt"),x:30,y:24,s:90,name:"Thunder and lightning",calmHide:true}, {img:IMG("crowd"),x:22,y:74,s:130,name:"You, with everyone"}, {img:IMG("tent"),x:82,y:76,s:100,name:"The camp"} ],
        line:"Three months after leaving Egypt, the people camped at a mountain. On the third morning came thunder, lightning, thick cloud, and a trumpet so loud everyone shook.",
        calmLine:"Three months after leaving Egypt, the people camped at a mountain. On the third morning a thick cloud covered it, and a trumpet sound grew louder and louder.",
        ask:"Moses says God is coming down to the mountain. What do you do?",
        choices:[ {img:IMG("run"),label:"Run back to the tent"}, {img:IMG("walk"),label:"Go and stand at the bottom"} ],
        taken:1, who:"The people chose",
        same:"They stood at the bottom too, shaking. Moses had led them out of the camp to meet God.",
        diff:"The people went and stood at the bottom, shaking. Moses had led them out of the camp to meet God.",
        why:"God had told them to get ready for three days. Big things don’t happen by accident. They happen when you show up.",
        trait:"courage", grownAsk:"What’s the biggest thing you’ve ever seen? A storm, a mountain, the ocean?" },

      { type:"lens", act:1, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("sparkles"),x:50,y:28,s:160,name:"God speaks"}, {img:IMG("mountain"),x:50,y:60,s:200,name:"The mountain, smoking",calmHide:true}, {img:IMG("mountain"),x:50,y:60,s:200,name:"The mountain"}, {img:IMG("moses"),x:80,y:70,s:130,name:"Moses"} ],
        line:"Then God spoke. The first thing he said wasn’t a rule. It was: “I am the Lord your God, who brought you out of Egypt, out of slavery.”",
        ask:"God started with who he is, not with what to do. How do you want to look at that?",
        lenses:[
          { k:"memory", shows:"Remember it: before any rules, God reminded them of the sea, the path, the freedom. The rules come from someone who already rescued you.", misses:"Remembering a rescue doesn’t make rules easy. The people forgot within weeks. Memories need refreshing, which is partly what the rules were for." },
          { k:"reason", shows:"Think it through: rules from a stranger feel like a cage. Rules from someone who saved your life feel like a map.", misses:"Thinking can’t tell you whether to trust the rule-giver. That part you have to decide with the rest of you." }
        ],
        grownAsk:"Who gives you rules because they love you? How can you tell?" },

      { type:"choice", act:1, bg:BG.hot, speaker:PIP,
        props:[ {img:IMG("scroll2"),x:30,y:56,s:180,name:"The ten commandments"}, {img:IMG("sparkles"),x:62,y:30,s:110,name:"God’s words"}, {img:IMG("heart"),x:80,y:66,s:100,name:"Four about God, six about people"} ],
        line:"Ten commandments. The first four are about God: no other gods, no idols, don’t misuse his name, keep a rest day. The other six are about people.",
        ask:"God gave ten. If you were writing them, which comes first?",
        choices:[ {img:IMG("heart"),label:"How to treat people"}, {img:IMG("sparkles"),label:"How to treat God"} ],
        taken:1, who:"God put",
        same:"God put God first. Then people. Jesus later said the same thing: love God with everything, then love your neighbor as yourself.",
        diff:"Lots of people would start with people. God put God first, then people. Jesus later said the same: love God with everything, then love your neighbor.",
        why:"When God is first, the other six have something to stand on. Take God away and “don’t steal” is just somebody’s opinion.",
        trait:"humility", grownAsk:"Why do you think the God rules come before the people rules?" },

      { type:"choice", act:2, bg:BG.home, speaker:PIP, pov:"Now YOU are trying the rules at home!",
        props:[ {img:IMG("child"),x:24,y:60,s:160,name:"You"}, {img:IMG("father"),x:56,y:58,s:150,name:"Your dad, asking you to help"}, {img:IMG("scroll2"),x:84,y:36,s:90,name:"Honor your father and mother"} ],
        line:"Rule five: “Honor your father and your mother.” Your dad asks you to help bring in the shopping, right in the middle of your game.",
        ask:"What do you do?",
        choices:[ {img:IMG("shrug"),label:"Pretend you didn’t hear"}, {img:IMG("walk"),label:"Pause the game and help"} ],
        taken:null, who:"",
        same:"The Bible doesn’t have your game in it! But it has the rule, and the rule has a promise: honor them, so it may go well with you.",
        diff:"The Bible doesn’t have your game in it! But it has the rule, and the rule has a promise: honor them, so it may go well with you.",
        why:"Honor is a big word. It mostly means: treat them like they matter, even when you’d rather not. Especially then.",
        trait:"loyalty", grownAsk:"What’s one way you honor your parents that they might not notice?" },

      { type:"choice", act:2, bg:BG.field, speaker:PIP, pov:"Now YOU are trying another rule!",
        props:[ {img:IMG("collision"),x:24,y:62,s:130,name:"Something got broken"}, {img:IMG("child"),x:52,y:60,s:160,name:"You"}, {img:IMG("brother"),x:78,y:62,s:140,name:"Your brother, nearby"}, {img:IMG("scroll2"),x:86,y:30,s:80,name:"Do not lie about your neighbor"} ],
        line:"Rule nine: “Do not give false testimony against your neighbor.” That means: don’t lie about people. Something got broken, and it was you. Your brother was nearby.",
        ask:"Mom asks what happened. What do you say?",
        choices:[ {img:IMG("brother"),label:"“It was him!”"}, {img:IMG("talk"),label:"“It was me.”"} ],
        taken:null, who:"",
        same:"The Bible doesn’t say what you broke! But blaming your brother is the exact thing rule nine is about. Telling the truth costs more now, and less later.",
        diff:"The Bible doesn’t say what you broke! But blaming your brother is the exact thing rule nine is about. Telling the truth costs more now, and less later.",
        why:"A lie about someone else hurts two people: them, and the person you become when you tell it.",
        trait:"honesty", grownAsk:"Is there a time you told the truth even though it was hard? What happened?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("crowd"),x:26,y:60,s:150,name:"The people, standing far back"}, {img:IMG("moses"),x:54,y:56,s:160,name:"Moses, going up alone"}, {img:IMG("mountain"),x:80,y:44,s:180,name:"The mountain"} ],
        line:"When God finished, the people were so afraid they begged Moses: “You talk to us, not God, or we’ll die.” Moses said, “Don’t be afraid.”",
        ask:"Rules, and fear, and “don’t be afraid.” How do you want to look at it?",
        lenses:[
          { k:"emotion", shows:"Feel it: the people were terrified. Not of the rules. Of God’s bigness. Moses said that fear was to keep them from wrong, not to crush them.", misses:"Fear can make you run from the one who’s trying to help you. The people stood far off. Moses went closer. Same God, two feelings." },
          { k:"faith",   shows:"Trust it: ten rules from the God who opened the sea. If he could do that, maybe his rules are for your good, even the hard ones.", misses:"Trusting the rules isn’t the same as keeping them. The people said “we will do everything the Lord has said,” and then didn’t. Trust needs practice." }
        ],
        grownAsk:"Which of the ten do you think is hardest? Which is easiest?" }
    ],
    noticed:"God started with who he is, not with what to do. Then ten rules: four about God, six about each other. The people were scared of the mountain. But the rules weren’t a cage. They were a map, from someone who had already carried them out of Egypt.",
    bigIdea:{ title:"A map, not a cage", body:"Before a single rule, God said: I’m the one who rescued you. Then ten good rules, about God and about each other. Rules from someone who loves you aren’t a cage. They’re how you stay free." },
    talk:[ "Why did God say who he was before giving the rules?", "Which rule did we try today? How did it go?", "Why do you think the people were so scared?" ],
    calmNote:"The scary part is the mountain itself: thunder, lightning, smoke, a trumpet. Nobody is hurt. Calm mode hides the storm pictures and softens the first line. The two “trying the rules” scenes are ours, built on Exodus 20:12 and 20:16; the rest follows Exodus 19–20."
  },

  /* ------------------------------------------------------------ ABRAHAM COUNTS THE STARS */
  "abraham": {
    page:"abraham-and-the-stars.html",
    title:"Abraham Counts the Stars", q:"Can you trust a promise you can’t see yet?",
    ref:"Genesis 12:1–9; 15:1–6; 21:1–7", theme:"trust", art:IMG("nightstars"),
    cover:"linear-gradient(135deg,#2A2F66 0%,#7FB0EE 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/gods-promise-to-abraham/",
    verse:{ t:"“Abram believed the Lord, and it was credited to him as righteousness.”", r:"Genesis 15:6" },
    acts:[ {name:"Go", img:IMG("camel")}, {name:"The stars", img:IMG("nightstars")}, {name:"The wait", img:IMG("hourglass")}, {name:"Laughter", img:IMG("baby2")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.far, speaker:PIP, pov:"Now YOU are Abram!",
        props:[ {img:IMG("oldman2"),x:26,y:58,s:170,name:"You, Abram, 75 years old"}, {img:IMG("houses"),x:56,y:64,s:140,name:"Your home, your family, everything you know"}, {img:IMG("sparkles"),x:78,y:28,s:120,name:"God speaks"}, {img:IMG("camel"),x:86,y:68,s:110,name:"A long road"} ],
        line:"Long ago, God spoke to a man named Abram. “Leave your country, your people and your father’s house, and go to the land I will show you.”",
        ask:"Leave everything, and God hasn’t said where. What do you do?",
        choices:[ {img:IMG("home"),label:"Ask where first"}, {img:IMG("walk"),label:"Pack up and go"} ],
        taken:1, who:"Abram chose",
        same:"Abram went too. He was seventy-five years old. He took his wife Sarai, his nephew Lot, and everything they owned.",
        diff:"Asking first is fair! But Abram went. He was seventy-five years old. He took his wife Sarai, his nephew Lot, and everything they owned.",
        why:"God made a promise with the command: “I will make you into a great nation, and I will bless you.” Abram had no children. He went anyway.",
        trait:"courage", grownAsk:"Have you ever had to go somewhere new without knowing what it would be like?" },

      { type:"choice", act:1, bg:BG.night, speaker:PIP, pov:"Now YOU are Abram, years later!",
        props:[ {img:IMG("oldman2"),x:26,y:64,s:170,name:"You, Abram, older now"}, {img:IMG("tent"),x:54,y:72,s:120,name:"Your tent"}, {img:IMG("nightstars"),x:70,y:30,s:190,name:"The night sky, full of stars"} ],
        line:"Years went by. Still no children. Abram said to God, “What can you give me? I have no child.” God took him outside, into the night.",
        ask:"God says: “Look up. Count the stars, if you can. That’s how many your family will be.” What do you do?",
        choices:[ {img:IMG("think"),label:"Say: that’s impossible"}, {img:IMG("nightstars"),label:"Look up, and believe"} ],
        taken:1, who:"Abram chose",
        same:"Abram looked up, and he believed God. The Bible says that one thing, believing, counted with God as being right.",
        diff:"It did sound impossible. But Abram looked up, and he believed God. The Bible says that one thing, believing, counted with God as being right.",
        why:"He didn’t have a baby yet. He didn’t have a plan. He had a sky full of stars and a promise, and he decided that was enough.",
        trait:"humility", grownAsk:"Could we go outside tonight and try counting stars?" },

      { type:"lens", act:1, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("milkyway"),x:50,y:36,s:230,name:"More stars than anyone can count"}, {img:IMG("oldman2"),x:24,y:74,s:120,name:"Abram, looking up"} ],
        line:"Count the stars, if you can. Nobody can. That was the point. God’s promise was bigger than counting.",
        ask:"How do you want to look at the stars?",
        lenses:[
          { k:"sense",       shows:"See it: look up on a clear night, far from streetlights. Thousands of stars. Then more behind those. Your eyes give up before the sky does.", misses:"Eyes see the stars. They can’t see a family that hasn’t been born yet. Abram had to believe something his eyes couldn’t show him." },
          { k:"imagination", shows:"Imagine it: every star a person. Kids, grandkids, their grandkids, on and on. Abram, standing there, imagining a crowd he’d never meet.", misses:"Imagining a crowd is easy. Waiting twenty-five years for the first one is not. Imagination is quick. Promises take time." }
        ],
        grownAsk:"What’s something you believe is true even though you can’t see it?" },

      { type:"choice", act:2, bg:BG.far, speaker:PIP, pov:"Now YOU are Sarah!",
        props:[ {img:IMG("oldwoman"),x:28,y:60,s:170,name:"You, Sarah, ninety years old"}, {img:IMG("tent"),x:56,y:70,s:120,name:"The tent door"}, {img:IMG("glow"),x:78,y:36,s:150,name:"Three visitors, one of them the Lord"} ],
        line:"More years passed. Abram was now Abraham, and Sarai was Sarah. She was ninety. One day, a visitor said, “This time next year, Sarah will have a son.”",
        ask:"You’re ninety. You hear that from the tent door. What do you do?",
        choices:[ {img:IMG("hugface"),label:"Laugh. Ninety!"}, {img:IMG("pray"),label:"Say thank you, quietly"} ],
        taken:0, who:"Sarah chose",
        same:"Sarah laughed too, to herself, behind the tent door. Then the Lord asked, “Why did Sarah laugh? Is anything too hard for the Lord?”",
        diff:"Sarah laughed, to herself, behind the tent door. Then the Lord asked, “Why did Sarah laugh? Is anything too hard for the Lord?”",
        why:"Sarah got scared and said she hadn’t laughed. “Yes, you did,” the Lord said. God wasn’t angry. It was a good question, and God had the answer.",
        trait:"honesty", grownAsk:"Has anything ever happened that you were sure was impossible?" },

      { type:"choice", act:3, bg:BG.home, speaker:PIP, pov:"Now YOU are Sarah, one year later!",
        props:[ {img:IMG("oldwoman"),x:28,y:58,s:160,name:"You, Sarah"}, {img:IMG("baby2"),x:52,y:68,s:110,name:"A baby boy"}, {img:IMG("oldman2"),x:76,y:60,s:150,name:"Abraham, a hundred years old"} ],
        line:"And it happened. Sarah had a baby boy, just when God said. Abraham was a hundred years old. Now the baby needed a name.",
        ask:"What do you name him?",
        choices:[ {img:IMG("hourglassdone"),label:"Something serious"}, {img:IMG("hugface"),label:"“Laughter”"} ],
        taken:1, who:"They chose",
        same:"They named him Isaac, which means “he laughs.” Sarah said, “God has made me laugh, and everyone who hears will laugh with me.”",
        diff:"They named him Isaac, which means “he laughs.” Sarah said, “God has made me laugh, and everyone who hears will laugh with me.”",
        why:"Sarah had laughed because it was impossible. Now she laughed because it had happened. Same laugh, turned inside out.",
        trait:"humility", grownAsk:"What’s a good thing that made our family laugh out loud?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("baby2"),x:30,y:60,s:140,name:"Isaac, the first star"}, {img:IMG("nightstars"),x:66,y:36,s:170,name:"All the stars still to come"}, {img:IMG("heart"),x:84,y:68,s:90,name:"A promise kept"} ],
        line:"Twenty-five years from the first promise to the first baby. One star, out of a whole sky. The rest would take a very long time.",
        ask:"How do you want to look at a promise that took so long?",
        lenses:[
          { k:"faith",  shows:"Trust it: Abraham didn’t trust because he could see the end. He trusted the one who promised. That’s the only kind of trust there is, really.", misses:"Trusting doesn’t mean never doubting. Abraham and Sarah both wobbled along the way. Trust that never wobbles isn’t trust. It’s just knowing." },
          { k:"memory", shows:"Remember it: Abraham’s family became Israel. Then David. Then, two thousand years later, Jesus. The stars kept coming long after Abraham was gone.", misses:"Abraham never saw most of it. Remembering a promise is easier for us, looking back, than it was for him, looking up." }
        ],
        grownAsk:"What’s a promise someone kept to you, even though it took a long time?" }
    ],
    noticed:"Abraham left without knowing where. He believed without seeing a baby. He waited twenty-five years. And when the promise came, it came with laughter. God keeps promises on God’s own clock, and it’s slower than ours, and it never stops.",
    bigIdea:{ title:"Trust takes time", body:"God promised Abraham a family as big as the stars when he had no children at all. Abraham believed, and waited, and waited. Then came Isaac, whose name means laughter. Promises can be slow and still be true." },
    talk:[ "Why do you think Abram went without knowing where?", "Why did Sarah laugh?", "What’s something worth waiting a long time for?" ],
    calmNote:"Nothing scary here. We tell the main thread of Abraham’s story: the call, the stars, Sarah’s laugh, and Isaac. We leave out Lot, Hagar and Ishmael, and the near-sacrifice of Isaac in Genesis 22, which deserves its own careful telling later."
  },

  /* ------------------------------------------------------------ SAMUEL HEARS HIS NAME */
  "samuel": {
    page:"samuel-hears-his-name.html",
    title:"Samuel Hears His Name", q:"What if God called you in the night?",
    ref:"1 Samuel 3:1–10, 19", theme:"trust", art:IMG("candle"),
    cover:"linear-gradient(135deg,#2A2F66 0%,#8C6BB1 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/god-calls-samuel/",
    verse:{ t:"“Speak, for Your servant is listening.”", r:"1 Samuel 3:10" },
    acts:[ {name:"Night", img:IMG("candle")}, {name:"The voice", img:IMG("ear2")}, {name:"Listening", img:IMG("boy")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.night, speaker:PIP, pov:"Now YOU are Samuel!",
        props:[ {img:IMG("inbed"),x:30,y:64,s:170,name:"You, Samuel, asleep near God’s house"}, {img:IMG("candle"),x:58,y:40,s:100,name:"The lamp of God, still burning"}, {img:IMG("oldman"),x:82,y:66,s:130,name:"Old Eli, asleep in his room"} ],
        line:"Samuel was a boy who lived at God’s house and helped old Eli the priest. One night, while the lamp was still burning, a voice called: “Samuel!”",
        ask:"Someone called your name in the dark. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Roll over. Probably a dream."}, {img:IMG("run"),label:"Run to Eli: “Here I am!”"} ],
        taken:1, who:"Samuel chose",
        same:"Samuel ran to Eli too. “Here I am. You called me.” But Eli said, “I didn’t call you. Go back and lie down.”",
        diff:"Samuel didn’t roll over. He ran to Eli: “Here I am. You called me.” But Eli said, “I didn’t call you. Go back and lie down.”",
        why:"Samuel thought the only person who could be calling was Eli. He didn’t know God’s voice yet. The Bible says so: he hadn’t heard it before.",
        trait:"loyalty", grownAsk:"Who do you run to when something wakes you in the night?" },

      { type:"choice", act:1, bg:BG.night, speaker:PIP, pov:"Now YOU are old Eli!",
        props:[ {img:IMG("oldman"),x:30,y:60,s:170,name:"You, Eli, very old and nearly blind"}, {img:IMG("boy"),x:62,y:66,s:140,name:"Samuel, at your door again"}, {img:IMG("moon"),x:82,y:24,s:80,name:"Still the middle of the night"} ],
        line:"It happened again. “Samuel!” He ran to Eli. “I didn’t call you,” Eli said. Then a third time. Now the boy was at Eli’s door again.",
        ask:"Three times in one night. What do you say to him?",
        choices:[ {img:IMG("steam"),label:"“Stop waking me up!”"}, {img:IMG("think"),label:"Stop and think: who else could it be?"} ],
        taken:1, who:"Eli chose",
        same:"Eli stopped and thought. Then he understood: it was the Lord calling the boy.",
        diff:"Eli didn’t get cross. He stopped and thought. Then he understood: it was the Lord calling the boy.",
        why:"Eli had made plenty of mistakes in his life. But this time he got it right, and he gave Samuel the words to say.",
        trait:"restraint", grownAsk:"Has a grown-up ever helped you understand something you couldn’t work out alone?" },

      { type:"lens", act:1, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("oldman"),x:28,y:60,s:150,name:"Eli, explaining"}, {img:IMG("boy"),x:58,y:64,s:140,name:"Samuel, listening"}, {img:IMG("speech"),x:80,y:32,s:100,name:"The words to say"} ],
        line:"Eli said, “Go and lie down. If he calls you again, say: Speak, Lord, for your servant is listening.” So Samuel went back and lay down.",
        ask:"Eli gave Samuel words to say. How do you want to look at that?",
        lenses:[
          { k:"language",  shows:"Name it: “Speak, Lord.” Two words, and the whole thing changes. Samuel was answering the right person for the first time.", misses:"Having the right words isn’t the same as understanding them. Samuel said them. He didn’t know yet what God would say back." },
          { k:"intuition", shows:"Gut feeling: Samuel knew someone was calling. He didn’t know who. The feeling was right, even when the guess was wrong.", misses:"Three times the gut feeling sent him to the wrong room. Gut feelings need a wise old Eli sometimes, to point them the right way." }
        ],
        grownAsk:"What would you say if you thought God was speaking to you?" },

      { type:"choice", act:2, bg:BG.night, speaker:PIP, pov:"Now YOU are Samuel, back in bed!",
        props:[ {img:IMG("inbed"),x:30,y:64,s:170,name:"You, Samuel, lying very still"}, {img:IMG("sparkles"),x:64,y:34,s:150,name:"The Lord, standing there, calling"}, {img:IMG("ear2"),x:84,y:68,s:80,name:"Listening"} ],
        line:"Then the Lord came and stood there, and called like before: “Samuel! Samuel!” This time, Samuel knew.",
        ask:"God is calling your name. What do you say?",
        choices:[ {img:IMG("shush"),label:"Stay quiet. Too scared."}, {img:IMG("talk"),label:"“Speak, Lord. I’m listening.”"} ],
        taken:1, who:"Samuel chose",
        same:"Samuel said it: “Speak, for your servant is listening.” And God spoke to him.",
        diff:"Being scared makes sense. But Samuel said it: “Speak, for your servant is listening.” And God spoke to him.",
        why:"God didn’t need Samuel to be grown up, or important, or brave. God needed him to listen. That’s the whole job.",
        trait:"courage", grownAsk:"What does good listening look like? What does it feel like when someone really listens to you?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("boy"),x:30,y:60,s:160,name:"Samuel, growing up"}, {img:IMG("temple"),x:66,y:58,s:160,name:"God’s house"}, {img:IMG("sunrise"),x:82,y:24,s:100,name:"Morning"} ],
        line:"Samuel grew up, and the Lord was with him. Not one of his words fell to the ground, the Bible says. All Israel knew: God talks to him.",
        ask:"A boy who listened became someone everyone listened to. How do you want to look at that?",
        lenses:[
          { k:"faith",   shows:"Trust it: God calls kids. Not someday, when they’re grown. Now, at night, by name. Samuel is proof.", misses:"God’s voice isn’t usually out loud. For most people it’s quieter: a Bible verse, a nudge, a grown-up like Eli. Trusting means listening for the quiet kind too." },
          { k:"memory",  shows:"Remember it: Samuel’s first answer was “here I am,” before he knew who was calling. He remembered that answer his whole life.", misses:"Memory can make it sound like Samuel got it right first time. He didn’t. He got it wrong three times, and then right once. That was enough." }
        ],
        grownAsk:"Could we try a quiet minute tonight, just listening, before sleep?" }
    ],
    noticed:"Samuel got it wrong three times. He ran to the wrong room. But he kept getting up, and he kept saying “here I am.” And when he finally knew who was calling, he said the best thing anyone can say to God: I’m listening.",
    bigIdea:{ title:"Here I am. I’m listening.", body:"God called a boy by name in the middle of the night. Samuel didn’t know the voice at first, and that was okay. Old Eli helped. The answer God wanted was simple: speak, I’m listening. It still is." },
    talk:[ "Why did Samuel keep running to Eli?", "How did Eli figure out who was calling?", "What might God’s voice sound like for us?" ],
    calmNote:"Nothing scary here: a boy waking in the dark and a kind old priest. We stop at verse 10 and skip to verse 19. What God actually told Samuel that night (a hard message about Eli’s sons, verses 11–18) is in the grown-ups note."
  },

  /* ------------------------------------------------------------ BARTIMAEUS SHOUTS */
  "bartimaeus": {
    page:"bartimaeus-shouts.html",
    title:"Bartimaeus Shouts", q:"What do you do when everyone says be quiet?",
    ref:"Mark 10:46–52", theme:"brave", art:IMG("megaphone"),
    cover:"linear-gradient(135deg,#FFE7A8 0%,#F2B266 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/blind-bartimaeus/",
    verse:{ t:"“What do you want Me to do for you?” Jesus asked. “Rabboni,” said the blind man, “let me see again.”", r:"Mark 10:51" },
    acts:[ {name:"The road", img:IMG("blindman")}, {name:"Shouting", img:IMG("megaphone")}, {name:"Seeing", img:IMG("eyes")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.road, speaker:PIP, pov:"Now YOU are Bartimaeus!",
        props:[ {img:IMG("blindman"),x:26,y:62,s:170,name:"You, Bartimaeus, by the road"}, {img:IMG("coin"),x:42,y:80,s:50,name:"Your begging bowl"}, {img:IMG("crowd"),x:68,y:56,s:160,name:"A big, noisy crowd going past"}, {img:IMG("glow"),x:88,y:40,s:120,name:"Jesus, somewhere in the middle"} ],
        line:"Bartimaeus was blind. He sat by the road outside Jericho, asking people for coins. One day a big crowd came past, and someone said, “It’s Jesus.”",
        ask:"You can’t see him. You can’t get to him. What do you do?",
        choices:[ {img:IMG("shush"),label:"Stay quiet. He’s busy."}, {img:IMG("megaphone"),label:"Shout: “Jesus, help me!”"} ],
        taken:1, who:"Bartimaeus chose",
        same:"He shouted too! “Jesus, Son of David, have mercy on me!” As loud as he could.",
        diff:"Bartimaeus shouted. “Jesus, Son of David, have mercy on me!” As loud as he could.",
        why:"He couldn’t see Jesus. He couldn’t walk up to him. The only thing he had was his voice, so he used it.",
        trait:"courage", grownAsk:"When have you had to speak up loudly to get help?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are someone in the crowd!",
        props:[ {img:IMG("crowd"),x:30,y:58,s:170,name:"You, in the crowd"}, {img:IMG("blindman"),x:66,y:66,s:150,name:"Bartimaeus, shouting"}, {img:IMG("megaphone"),x:84,y:36,s:90,name:"Louder!"} ],
        line:"People in the crowd turned around. “Be quiet!” they told him. “Hush!” Bartimaeus shouted even louder. “Son of David, have mercy on me!”",
        ask:"He won’t stop shouting. What do you do?",
        choices:[ {img:IMG("stop"),label:"Tell him to hush"}, {img:IMG("openhands"),label:"Let him shout"} ],
        taken:0, who:"The crowd chose",
        same:"That’s what lots of them did. They told him to be quiet. But Jesus stopped and said, “Call him.”",
        diff:"Most of the crowd told him to hush. But Jesus stopped and said, “Call him.”",
        why:"The crowd thought he was in the way. Jesus thought he was the reason to stop. Then the same people said, “Cheer up! Get up, he’s calling you.”",
        trait:"mercy", grownAsk:"Have you ever been told to be quiet when you really needed something?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are Bartimaeus again!",
        props:[ {img:IMG("blindman"),x:30,y:62,s:170,name:"You, hearing “he’s calling you”"}, {img:IMG("coat"),x:52,y:78,s:90,name:"Your cloak, the only thing you own"}, {img:IMG("glow"),x:78,y:40,s:150,name:"Jesus, waiting"} ],
        line:"“He’s calling you!” Bartimaeus’ cloak was his coat, his blanket and his bed, all in one. It was the only thing he owned.",
        ask:"Jesus is calling. What do you do with your cloak?",
        choices:[ {img:IMG("coat"),label:"Fold it up carefully and bring it"}, {img:IMG("dash"),label:"Throw it off and jump up"} ],
        taken:1, who:"Bartimaeus chose",
        same:"He threw it off, jumped up, and came to Jesus. Blind, running toward a voice.",
        diff:"Bartimaeus threw it off, jumped up, and came to Jesus. Blind, running toward a voice.",
        why:"He left the only thing he owned on the ground. He wasn’t thinking about the cloak. He was thinking about who was calling.",
        trait:"loyalty", grownAsk:"What would you drop everything for?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("glow"),x:30,y:42,s:160,name:"Jesus"}, {img:IMG("blindman"),x:62,y:64,s:150,name:"Bartimaeus, standing in front of him"}, {img:IMG("speech"),x:84,y:30,s:90,name:"A question"} ],
        line:"Jesus asked him, “What do you want me to do for you?” Bartimaeus said, “Teacher, I want to see.”",
        ask:"Jesus asked instead of guessing. How do you want to look at that?",
        lenses:[
          { k:"language", shows:"Name it: Jesus asked what he wanted. He didn’t decide for him. Bartimaeus got to say it in his own words: I want to see.", misses:"Words can be hard to find when someone finally asks. Bartimaeus had been shouting for ages, but saying what you want, out loud, to someone listening, is different." },
          { k:"reason",   shows:"Think it through: everyone could see he was blind. Jesus asked anyway. Being asked is part of being treated like a person.", misses:"Reason might say the question was pointless. It wasn’t. The answer mattered because Bartimaeus got to give it." }
        ],
        grownAsk:"How does it feel when someone asks what you need instead of guessing?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("eyes"),x:30,y:50,s:140,name:"Seeing!"}, {img:IMG("walk"),x:58,y:64,s:140,name:"Bartimaeus, following Jesus down the road"}, {img:IMG("glow"),x:82,y:40,s:140,name:"Jesus, walking on"} ],
        line:"Jesus said, “Go. Your faith has healed you.” Right away, Bartimaeus could see. And he didn’t go. He followed Jesus down the road.",
        ask:"Jesus said go, and Bartimaeus followed. How do you want to look at the ending?",
        lenses:[
          { k:"emotion", shows:"Feel it: dark, then faces. Then the face of the one who stopped for you. Then not wanting to go anywhere he isn’t going.", misses:"The story doesn’t say what seeing felt like, just that he followed. Some feelings are too big to write down, and the Bible leaves them for us." },
          { k:"faith",   shows:"Trust it: Jesus said “your faith has healed you.” Bartimaeus’ faith was shouting when told to hush, and running toward a voice.", misses:"Faith isn’t a magic word. Most people who shout for help don’t get their eyes back. Jesus praised the shouting, not the result. That part everyone can do." }
        ],
        grownAsk:"Why do you think Bartimaeus followed Jesus instead of going home?" }
    ],
    noticed:"Everyone told Bartimaeus to be quiet. He shouted louder. Jesus stopped the whole crowd for one blind beggar, asked him what he wanted, and let him answer. Then Bartimaeus left his cloak in the dust and followed the voice.",
    bigIdea:{ title:"Shout anyway", body:"The crowd said hush. Bartimaeus shouted louder, and Jesus stopped for him. Jesus asked what he wanted instead of guessing. Your voice matters, even when people tell you it doesn’t. Especially then." },
    talk:[ "Why did the crowd tell him to be quiet?", "Why do you think Jesus asked what he wanted?", "What’s something you need help with that you could ask for out loud?" ],
    calmNote:"Nothing scary here. For kids who are blind or have low vision: Bartimaeus is the hero of this story because of what he does, not because of what changes. He shouts, he runs toward a voice, he answers for himself. The healing is in the Bible and we tell it plainly; the grown-ups note has words for a child who asks why they weren’t healed too."
  },

  /* ------------------------------------------------------------ WIND AND FIRE */
  "pentecost": {
    page:"pentecost.html",
    title:"Wind and Fire", q:"What happened when Jesus’ friends stopped hiding?",
    ref:"Acts 1:8; 2:1–41", theme:"brave", art:IMG("fire2"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#F4845F 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/pentecost/",
    verse:{ t:"“And they were all filled with the Holy Spirit and began to speak in other tongues as the Spirit enabled them.”", r:"Acts 2:4" },
    acts:[ {name:"Waiting", img:IMG("hourglass")}, {name:"Wind and fire", img:IMG("fire2")}, {name:"Every language", img:IMG("globe2")}, {name:"Peter stands up", img:IMG("peter")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("peter"),x:26,y:60,s:160,name:"You, waiting"}, {img:IMG("crowd"),x:52,y:64,s:150,name:"About 120 of Jesus’ followers, together"}, {img:IMG("window"),x:80,y:40,s:130,name:"A room in Jerusalem"}, {img:IMG("pray"),x:84,y:74,s:80,name:"Praying"} ],
        line:"Jesus had gone up to heaven. Before he went, he said, “Wait in Jerusalem. You will receive power when the Holy Spirit comes.” So his friends waited.",
        ask:"Ten days of waiting. Nothing has happened yet. What do you do?",
        choices:[ {img:IMG("walk"),label:"Go home. Maybe later."}, {img:IMG("pray"),label:"Keep waiting, together"} ],
        taken:1, who:"The friends chose",
        same:"They kept waiting, all together, in one place. About a hundred and twenty of them, praying.",
        diff:"The friends kept waiting, all together, in one place. About a hundred and twenty of them, praying.",
        why:"Jesus hadn’t said how long. Waiting with no end date is hard. They did it together, which is the only way anyone does.",
        trait:"loyalty", grownAsk:"What’s the longest you’ve had to wait for something good?" },

      { type:"lens", act:1, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("windface"),x:22,y:28,s:130,name:"A sound like a rushing wind"}, {img:IMG("fire2"),x:50,y:36,s:120,name:"Little flames, like fire"}, {img:IMG("peter"),x:40,y:70,s:140,name:"One friend"}, {img:IMG("crowd"),x:72,y:68,s:160,name:"All of them, a flame on each"} ],
        line:"Suddenly a sound like a rushing wind filled the whole house. Little flames, like fire, came and rested on each of them. Nobody was burned. Everyone was changed.",
        ask:"Wind and fire, on the day of Pentecost. How do you want to look at it?",
        lenses:[
          { k:"sense",       shows:"See it: a sound like wind, but the air didn’t move. Something like fire, but nothing burned. Luke, who wrote it down, kept saying “like.” On purpose.", misses:"Eyes and ears got the “like.” They couldn’t get the thing itself. The Holy Spirit isn’t wind or fire. Those were the closest words anyone had." },
          { k:"imagination", shows:"Imagine it: everyone in the room, a small flame over each head, like each person was a candle just lit.", misses:"Imagination can make it a light show. It wasn’t for watching. It was for what came next: a room full of people who weren’t afraid anymore." }
        ],
        grownAsk:"Why do you think God came as wind and fire, not as a person this time?" },

      { type:"choice", act:2, bg:BG.city, speaker:PIP, pov:"Now YOU are a visitor from far away!",
        props:[ {img:IMG("traveler"),x:26,y:60,s:160,name:"You, visiting Jerusalem for the festival"}, {img:IMG("globe2"),x:52,y:32,s:110,name:"People from every country"}, {img:IMG("crowd"),x:76,y:62,s:160,name:"A crowd gathering"}, {img:IMG("speakhead"),x:88,y:34,s:80,name:"Jesus’ friends, speaking"} ],
        line:"Jerusalem was full of visitors from every country. They heard the noise and came running. Then they heard Jesus’ friends speaking, and each one heard their own language.",
        ask:"You hear your home language, from people who’ve never learned it. What do you do?",
        choices:[ {img:IMG("eyebrow"),label:"Laugh. They must be drunk."}, {img:IMG("think"),label:"Ask: what does this mean?"} ],
        taken:null, who:"",
        same:"The crowd did both! Some laughed and said, “They’ve had too much wine.” Others asked, “What does this mean?”",
        diff:"The crowd did both! Some laughed and said, “They’ve had too much wine.” Others asked, “What does this mean?”",
        why:"Fifteen countries are listed, one after another. Every one of them heard about God’s wonders in the words they learned as babies.",
        trait:"humility", grownAsk:"What language does our family speak at home? Do we know anyone who speaks another one?" },

      { type:"choice", act:3, bg:BG.city, speaker:PIP, pov:"Now YOU are Peter!",
        props:[ {img:IMG("peter"),x:30,y:58,s:180,name:"You, Peter"}, {img:IMG("crowd"),x:66,y:62,s:170,name:"Thousands of people, some laughing"}, {img:IMG("megaphone"),x:86,y:32,s:80,name:"Time to speak"} ],
        line:"Peter had hidden once. The night Jesus was arrested, he said three times that he didn’t know him. Now thousands were staring, and some were laughing.",
        ask:"What do you do?",
        choices:[ {img:IMG("shush"),label:"Stay in the back"}, {img:IMG("megaphone"),label:"Stand up and tell them about Jesus"} ],
        taken:1, who:"Peter chose",
        same:"Peter stood up, with the other eleven, and raised his voice. “It’s only nine in the morning,” he said. “Nobody’s drunk. Listen.”",
        diff:"Peter stood up this time, with the other eleven, and raised his voice. “It’s only nine in the morning,” he said. “Nobody’s drunk. Listen.”",
        why:"Same Peter. Different Peter. The one who hid was now the one who stood up first. That’s what the Holy Spirit did.",
        trait:"courage", grownAsk:"Has there been a time you were brave about something you’d been scared of before?" },

      { type:"choice", act:3, bg:BG.city, speaker:PIP, pov:"Now YOU are in the crowd, listening!",
        props:[ {img:IMG("crowd"),x:30,y:60,s:170,name:"You, and thousands of others"}, {img:IMG("peter"),x:62,y:56,s:150,name:"Peter, telling them about Jesus"}, {img:IMG("heart"),x:84,y:34,s:90,name:"Cut to the heart"} ],
        line:"Peter told them about Jesus: how he lived, how he was killed, how God raised him. It cut them to the heart. “What should we do?” they asked.",
        ask:"Peter says: turn around, and be baptized, and you’ll receive the Holy Spirit too. What do you do?",
        choices:[ {img:IMG("walk"),label:"Think about it and go home"}, {img:IMG("droplet"),label:"Say yes, and be baptized"} ],
        taken:1, who:"Three thousand chose",
        same:"About three thousand people said yes that day, and were baptized. The church had begun.",
        diff:"Lots of people need time, and that’s fine. But about three thousand said yes that day, and were baptized. The church had begun.",
        why:"In the morning, a hundred and twenty. By night, three thousand. Not because of a plan. Because of wind, fire, and one scared man who stood up.",
        trait:"courage", grownAsk:"What do you know about your own baptism, or someone’s you’ve seen?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("crowd"),x:30,y:60,s:170,name:"The new church, sharing everything"}, {img:IMG("bread"),x:58,y:72,s:90,name:"Breaking bread together"}, {img:IMG("fire2"),x:80,y:30,s:110,name:"The Spirit, still with them"} ],
        line:"They met every day, ate together, prayed, and shared what they had with anyone in need. The Bible says they were glad, and more people joined every day.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",   shows:"Trust it: Jesus said wait, and power would come. It came. Not power to boss people, but power to speak up and share. That promise is still open.", misses:"Trusting the promise doesn’t mean expecting wind and fire every time. Most days the Spirit works quietly: a kind word, courage you didn’t have yesterday." },
          { k:"memory",  shows:"Remember it: Pentecost was already a festival, fifty days after Passover, remembering God giving the law at Sinai. Now it remembers God giving the Spirit.", misses:"Memory can turn Pentecost into a birthday party for the church. It was that. It was also the day scared people stopped hiding. Don’t let cake hide courage." }
        ],
        grownAsk:"Where do we see people sharing what they have, like the first church did?" }
    ],
    noticed:"They waited. The wind came, and the fire, and the words. Everyone heard in their own language. And Peter, who had hidden, stood up first. The Holy Spirit doesn’t make you someone else. It makes you brave enough to be who you were meant to be.",
    bigIdea:{ title:"From hiding to speaking", body:"Jesus’ friends waited, scared and together. Then wind, fire, and words everyone could understand. Peter stood up. Three thousand said yes. The Spirit who came that day is the same one who makes people brave now." },
    talk:[ "Why do you think they had to wait first?", "What changed in Peter?", "Why did everyone hear their own language?" ],
    calmNote:"The wind and flames are loud and surprising but harm no one; Luke says “like” wind and “like” fire, and we keep his wording. Peter’s denial is mentioned in one line. The sermon in Acts 2:14–36 is summarized, not quoted; its key points are in the grown-ups note."
  },

  /* ------------------------------------------------------------ SINGING IN THE DARK */
  "paul-silas": {
    page:"paul-and-silas-sing.html",
    title:"Singing in the Dark", q:"Can you sing when everything’s gone wrong?",
    ref:"Acts 16:16–34", theme:"brave", art:IMG("music"),
    cover:"linear-gradient(135deg,#2A2F66 0%,#4C5A8F 100%)", minutes:7,
    freescripture:"https://freescripture.org/stories/paul-and-silas-in-prison/",
    verse:{ t:"“About midnight Paul and Silas were praying and singing hymns to God, and the other prisoners were listening to them.”", r:"Acts 16:25" },
    acts:[ {name:"The jail", img:IMG("chains")}, {name:"Midnight", img:IMG("music")}, {name:"The shaking", img:IMG("collision")}, {name:"The jailer", img:IMG("key")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.night, speaker:PIP, pov:"Now YOU are Silas!",
        props:[ {img:IMG("traveler"),x:26,y:62,s:160,name:"You, Silas, hurt and tired"}, {img:IMG("peter"),x:50,y:64,s:150,name:"Paul, next to you"}, {img:IMG("chains"),x:74,y:76,s:100,name:"Your feet, locked in wooden stocks"}, {img:IMG("lock"),x:86,y:36,s:90,name:"The inner jail, locked tight"} ],
        line:"Paul and Silas were telling people about Jesus in Philippi. Some men got angry, had them beaten, and threw them in the deepest cell, feet locked in wood.",
        calmLine:"Paul and Silas were telling people about Jesus in Philippi. Some men got angry and had them thrown in the deepest cell, feet locked in wood.",
        ask:"It’s dark, you’re hurt, and you can’t move your feet. What do you do?",
        choices:[ {img:IMG("tears"),label:"Cry. It’s not fair."}, {img:IMG("music"),label:"Pray, and sing"} ],
        taken:1, who:"Paul and Silas chose",
        same:"They sang too. About midnight, they were praying and singing hymns to God, in the dark, in the stocks.",
        diff:"Crying would make sense. But about midnight, Paul and Silas were praying and singing hymns to God, in the dark, in the stocks.",
        why:"Singing didn’t mean they weren’t hurting. It meant the hurt wasn’t the only thing in the room.",
        trait:"courage", grownAsk:"What’s a song that helps you when you’re sad?" },

      { type:"choice", act:1, bg:BG.night, speaker:PIP, pov:"Now YOU are another prisoner!",
        props:[ {img:IMG("oldman"),x:26,y:62,s:150,name:"You, a prisoner in the next cell"}, {img:IMG("music"),x:54,y:34,s:110,name:"Singing, coming through the wall"}, {img:IMG("moon"),x:82,y:22,s:70,name:"Midnight"} ],
        line:"The other prisoners heard it. Singing, at midnight, from the two men who had been beaten that day. Nobody in that jail had ever heard anything like it.",
        ask:"What do you do?",
        choices:[ {img:IMG("steam"),label:"Shout at them to be quiet"}, {img:IMG("ear2"),label:"Listen"} ],
        taken:1, who:"The prisoners chose",
        same:"They listened. The Bible says it just like that: the other prisoners were listening to them.",
        diff:"The prisoners didn’t shout. They listened. The Bible says it just like that: the other prisoners were listening to them.",
        why:"Nobody told them to listen. A song in a dark place makes people go quiet.",
        trait:"restraint", grownAsk:"Have you ever heard someone being brave and it made you braver?" },

      { type:"lens", act:2, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("collision"),x:50,y:40,s:150,name:"The ground shakes!"}, {img:IMG("door"),x:24,y:68,s:130,name:"Every door, flung open"}, {img:IMG("chains"),x:76,y:72,s:110,name:"Every chain, falling loose"} ],
        line:"Suddenly the ground shook, hard. The jail’s foundations rattled. Every door flew open, and everyone’s chains fell off. And then, silence.",
        ask:"Open doors, loose chains, and nobody moving. How do you want to look at that?",
        lenses:[
          { k:"sense",  shows:"See it: doors swinging open, chains on the floor, dust in the air. Everything your eyes see says: run.", misses:"Eyes see the open door. They can’t see what Paul saw next: a frightened man with the keys who was about to do something terrible." },
          { k:"reason", shows:"Think it through: if everyone ran, the jailer would be punished for losing them. Paul worked that out in the dark, fast.", misses:"Reason can tell you the jailer would suffer. It can’t make you stay for someone who locked you up. That took something more than thinking." }
        ],
        grownAsk:"Why do you think nobody ran?" },

      { type:"choice", act:3, bg:BG.night, speaker:PIP, pov:"Now YOU are the jailer!",
        props:[ {img:IMG("guard"),x:30,y:60,s:170,name:"You, the jailer, just woken up"}, {img:IMG("key"),x:52,y:78,s:70,name:"Your keys"}, {img:IMG("door"),x:72,y:60,s:130,name:"Doors wide open"} ],
        line:"The jailer woke and saw the doors open. He thought every prisoner had escaped, and he’d be punished. He was more frightened than he had ever been.",
        ask:"Then a voice shouts from the dark: “Wait! Don’t be afraid! We’re all here!” What do you do?",
        choices:[ {img:IMG("run"),label:"Run away before anyone sees"}, {img:IMG("candle"),label:"Call for a light and go in"} ],
        taken:1, who:"The jailer chose",
        same:"He called for lights and rushed in, shaking, and fell down in front of Paul and Silas.",
        diff:"The jailer called for lights and rushed in, shaking, and fell down in front of Paul and Silas.",
        why:"The men he had locked up had just saved his life. He asked the only question that made sense: “What must I do to be saved?”",
        trait:"humility", grownAsk:"Has someone ever been kind to you when you didn’t deserve it?" },

      { type:"choice", act:3, bg:BG.home, speaker:PIP, pov:"Now YOU are the jailer, at home!",
        props:[ {img:IMG("guard"),x:26,y:60,s:150,name:"You"}, {img:IMG("peter"),x:50,y:62,s:130,name:"Paul and Silas, in your house"}, {img:IMG("crowd"),x:74,y:62,s:140,name:"Your whole family"}, {img:IMG("bread"),x:88,y:78,s:70,name:"A meal"} ],
        line:"Paul said, “Believe in the Lord Jesus, and you will be saved, you and your household.” It was still the middle of the night.",
        ask:"What do you do first?",
        choices:[ {img:IMG("sleep"),label:"Go back to bed. It’s late."}, {img:IMG("droplet"),label:"Wash their wounds, and be baptized"} ],
        taken:1, who:"The jailer chose",
        same:"He washed their wounds that same hour. Then he and his whole family were baptized, and he set a meal in front of them, full of joy.",
        diff:"The jailer didn’t wait. He washed their wounds that hour. Then he and his family were baptized, and he set a meal before them, full of joy.",
        why:"A few hours earlier, he’d locked their feet in wood. Now he was washing their backs and feeding them. That’s what believing looked like for him.",
        trait:"mercy", grownAsk:"What would it look like in our house to say sorry with actions, not just words?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("sunrise"),x:24,y:28,s:120,name:"Morning"}, {img:IMG("guard"),x:40,y:66,s:130,name:"The jailer"}, {img:IMG("peter"),x:62,y:66,s:130,name:"Paul"}, {img:IMG("traveler"),x:82,y:68,s:130,name:"Silas"}, {img:IMG("party"),x:70,y:30,s:90,name:"Joy"} ],
        line:"The story that started with a beating ended with a family party at two in the morning. The jailer’s house had become a church.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",   shows:"Trust it: Paul and Silas sang before the earthquake, not after. They didn’t know help was coming. They sang anyway.", misses:"Trusting God doesn’t mean an earthquake is coming to fix things. Most nights in jail, there isn’t one. Singing anyway is the point, not the rescue." },
          { k:"emotion", shows:"Feel it: pain, then singing, then shaking, then fear, then joy, all in one night. The jailer went from the worst moment of his life to the best.", misses:"Feelings swing fast in this story. If you only follow the feelings, you miss what held steady underneath: two men who kept choosing to stay." }
        ],
        grownAsk:"When did something that started badly end up good?" }
    ],
    noticed:"Beaten, locked up, feet in wood, and at midnight they sang. The other prisoners listened. The doors flew open and nobody ran. And the man who locked them up ended the night washing their wounds and feeding them. Singing in the dark changes who’s listening.",
    bigIdea:{ title:"Sing anyway", body:"Paul and Silas sang at midnight in the stocks, before any rescue came. The earthquake opened the doors; staying put saved the jailer. A bad night became a baptism and a feast. You can sing in the dark. People are listening." },
    talk:[ "Why do you think Paul and Silas sang instead of crying?", "Why didn’t anyone run when the doors opened?", "What did the jailer do to show he’d changed?" ],
    calmNote:"The hard parts: Paul and Silas are beaten (one line; calm mode removes it), and the jailer, thinking his prisoners have escaped, is “more frightened than he had ever been” until Paul’s shout reaches him. We don’t show or name what he reached for; the grown-ups note has the text and words for a child who asks. The earthquake hurts no one. The story ends with a family meal."
  },

  /* ------------------------------------------------------------ THE VOICE AT THE RIVER */
  "baptism": {
    page:"the-baptism-of-jesus.html",
    title:"The Voice at the River", q:"What did God say about Jesus?",
    ref:"Matthew 3:1–17; Mark 1:9–11", theme:"trust", art:IMG("dove2"),
    cover:"linear-gradient(135deg,#CDEBFF 0%,#9FD9E6 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/the-baptism-of-jesus/",
    verse:{ t:"“This is My beloved Son, in whom I am well pleased!”", r:"Matthew 3:17" },
    acts:[ {name:"The river", img:IMG("wave")}, {name:"John", img:IMG("oldman")}, {name:"The voice", img:IMG("dove2")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.beach, speaker:PIP, pov:"Now YOU are in the crowd at the river!",
        props:[ {img:IMG("oldman"),x:30,y:60,s:170,name:"John, standing in the river"}, {img:IMG("wave"),x:50,y:80,s:160,name:"The Jordan River"}, {img:IMG("crowd"),x:76,y:56,s:160,name:"People from everywhere, including you"} ],
        line:"John lived in the desert and ate locusts and honey. He stood in the river and said, “Turn your lives around. God’s kingdom is near.” Crowds came.",
        ask:"John says: come into the river, and start again. What do you do?",
        choices:[ {img:IMG("shrug"),label:"Watch from the bank"}, {img:IMG("droplet"),label:"Step into the water"} ],
        taken:1, who:"The people chose",
        same:"Lots of people stepped in. They said sorry for what they’d done wrong, and John baptized them in the river.",
        diff:"Lots of people stepped in. They said sorry for what they’d done wrong, and John baptized them in the river.",
        why:"Going under the water and coming up again was a way of saying: the old me is washed off. I want to start clean.",
        trait:"honesty", grownAsk:"What does it feel like to start again after you’ve messed up?" },

      { type:"choice", act:1, bg:BG.beach, speaker:PIP, pov:"Now YOU are John!",
        props:[ {img:IMG("oldman"),x:30,y:60,s:170,name:"You, John, in the river"}, {img:IMG("glow"),x:64,y:50,s:170,name:"Jesus, walking toward you"}, {img:IMG("wave"),x:50,y:82,s:150,name:"The river"} ],
        line:"Then Jesus came, walking into the water, and asked John to baptize him. John stopped. “I need to be baptized by you,” he said. “Why come to me?”",
        ask:"Jesus hasn’t done anything wrong. He doesn’t need washing. What do you do?",
        choices:[ {img:IMG("stop"),label:"Say no. It’s backwards."}, {img:IMG("droplet"),label:"Do what Jesus asks"} ],
        taken:1, who:"John chose",
        same:"John did it. Jesus had said, “Let it be so for now. This is the right thing to do.” So John baptized him.",
        diff:"John nearly said no. But Jesus said, “Let it be so for now. This is the right thing to do.” So John baptized him.",
        why:"Jesus didn’t need washing. He went into the water anyway, to stand where everyone else was standing. That’s the kind of king he was going to be.",
        trait:"humility", grownAsk:"Why do you think Jesus wanted to be baptized like everyone else?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("glow"),x:36,y:62,s:170,name:"Jesus, coming up out of the water"}, {img:IMG("cloud"),x:66,y:20,s:130,name:"The sky, opened"}, {img:IMG("dove2"),x:66,y:40,s:110,name:"The Spirit, coming down like a dove"} ],
        line:"As Jesus came up out of the water, the sky opened. The Spirit of God came down on him, gently, like a dove landing.",
        ask:"The sky opened. How do you want to look at it?",
        lenses:[
          { k:"sense",       shows:"See it: water running off him, the sky split open, something coming down soft and white. Everyone on the bank looking up.", misses:"Eyes saw a dove, or something like one. The Bible says “like a dove.” The Spirit isn’t a bird. That was the closest picture anyone had." },
          { k:"imagination", shows:"Imagine it: not a crash or a lightning bolt. A dove. The quietest, gentlest way God could have come down.", misses:"Imagination can make it a cartoon. It wasn’t for show. It was for Jesus: a sign that the work he was about to start had God behind it." }
        ],
        grownAsk:"Why do you think the Spirit came like a dove and not like fire or thunder?" },

      { type:"choice", act:2, bg:BG.sky, speaker:PIP, pov:"Now YOU are a kid on the riverbank!",
        props:[ {img:IMG("child"),x:24,y:64,s:150,name:"You, on the bank"}, {img:IMG("glow"),x:54,y:60,s:160,name:"Jesus, in the river"}, {img:IMG("sparkles"),x:76,y:22,s:140,name:"A voice from heaven"}, {img:IMG("dove2"),x:84,y:46,s:80,name:"The dove"} ],
        line:"Then a voice came from heaven: “This is my Son, whom I love. With him I am well pleased.” Everyone heard it.",
        ask:"You just heard God speak. What do you do?",
        choices:[ {img:IMG("shush"),label:"Keep very quiet and remember it"}, {img:IMG("run"),label:"Run and tell someone"} ],
        taken:null, who:"",
        same:"The Bible doesn’t say what the people on the bank did! Some must have told the story, though, because here we are, hearing it.",
        diff:"The Bible doesn’t say what the people on the bank did! Some must have told the story, though, because here we are, hearing it.",
        why:"Jesus hadn’t done any miracles yet. No teaching, no healing. And God said “I love him, and I’m pleased with him” before any of it.",
        trait:"loyalty", grownAsk:"Who tells you they love you before you’ve done anything to earn it?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("heart"),x:30,y:40,s:120,name:"My Son, whom I love"}, {img:IMG("glow"),x:56,y:62,s:150,name:"Jesus"}, {img:IMG("droplet"),x:82,y:70,s:90,name:"Water, and a promise"} ],
        line:"That was the beginning. Right after this, Jesus started teaching and healing. He began with those words in his ears: my Son, whom I love.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"language", shows:"Name it: “whom I love” and “well pleased” came first, before Jesus did anything. Loved first. Pleased first. Then the work.", misses:"Words from heaven are easy to remember and hard to believe about yourself. Jesus heard them out loud. Most of us have to hear them from someone else." },
          { k:"faith",    shows:"Trust it: when you’re baptized, Christians believe God says something like this over you too. Mine. Loved. Before you’ve done anything.", misses:"Trusting it doesn’t mean feeling it every day. Jesus went straight from the river into the desert, hungry and tested. The words held when the feeling didn’t." }
        ],
        grownAsk:"Were you baptized? What do we know about that day?" }
    ],
    noticed:"John said turn around and start again, and crowds came. Jesus, who didn’t need to, stepped into the same water. And before he had done one single thing, God said: my Son, whom I love. That’s where everything else started.",
    bigIdea:{ title:"Loved before anything", body:"Jesus went into the river with everyone else. The sky opened, the Spirit came down like a dove, and God said: my Son, whom I love. Before any miracle. Baptism is where that kind of love gets said out loud." },
    talk:[ "Why did John say it was backwards?", "What did the voice say?", "What do you think it felt like to hear that?" ],
    calmNote:"Nothing scary here. We don’t picture Jesus; a soft light marks him in the river. John’s warnings to the religious leaders (Matthew 3:7–12) are left out; the grown-ups note mentions them. This is the story read at Epiphany, and a good one before a baptism in the family."
  },

  /* ------------------------------------------------------------ THE FARMER AND THE FOUR SOILS */
  "sower": {
    page:"the-sower.html",
    title:"The Farmer and the Four Soils", q:"What kind of ground are you?",
    ref:"Mark 4:1–20", theme:"trust", art:IMG("herb"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#7CC46E 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/the-sower/",
    verse:{ t:"“Still other seed fell on good soil, where it sprouted, grew up, and produced a crop—thirtyfold, sixtyfold, or even a hundredfold.”", r:"Mark 4:8" },
    acts:[ {name:"The farmer", img:IMG("boaz")}, {name:"Four soils", img:IMG("seed")}, {name:"The harvest", img:IMG("herb")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.field, speaker:PIP, pov:"Now YOU are the farmer!",
        props:[ {img:IMG("boaz"),x:28,y:58,s:180,name:"You, the farmer, with a bag of seed"}, {img:IMG("seed"),x:50,y:72,s:40,name:"Seed"}, {img:IMG("rock"),x:70,y:74,s:70,name:"Rocky ground"}, {img:IMG("cactus"),x:84,y:60,s:90,name:"Thorns"}, {img:IMG("leaf"),x:56,y:52,s:70,name:"Good dark soil"} ],
        line:"Jesus sat in a boat and told a story. A farmer went out to sow. His field had a path across it, rocky bits, thorns, and good soil.",
        ask:"You’ve got one bag of seed. Where do you throw it?",
        choices:[ {img:IMG("leaf"),label:"Only on the good soil"}, {img:IMG("openhands"),label:"Everywhere, big handfuls"} ],
        taken:1, who:"The farmer chose",
        same:"The farmer threw it everywhere too! On the path, on the rocks, in the thorns, on the good soil. Big, generous handfuls.",
        diff:"That’s careful. But the farmer threw it everywhere: on the path, on the rocks, in the thorns, on the good soil. Big, generous handfuls.",
        why:"He didn’t check the ground first. He didn’t save seed for the best spots. Jesus said that’s how God gives his word: to everyone, all over the place.",
        trait:"mercy", grownAsk:"Who do you know who gives generously, without checking first whether it’s worth it?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are the hard path!",
        props:[ {img:IMG("seed"),x:40,y:70,s:50,name:"A seed, lying on top of you"}, {img:IMG("bird"),x:68,y:34,s:120,name:"A bird, swooping"}, {img:IMG("footprints"),x:24,y:78,s:80,name:"The hard-packed path"} ],
        line:"Some seed fell on the path, where everyone walks and the ground is hard as a floor. The seed just sat there on top.",
        ask:"You’re the path. A seed lands on you. What happens?",
        choices:[ {img:IMG("seedling"),label:"I let it sink in"}, {img:IMG("bird"),label:"I’m too hard. The birds get it."} ],
        taken:1, who:"The path",
        same:"Birds came and ate it. Jesus said: that’s someone who hears God’s word and it never gets in. It’s snatched away before it can start.",
        diff:"The path can’t let anything in. Birds came and ate the seed. Jesus said: that’s someone who hears God’s word and it never gets in.",
        why:"The path isn’t bad ground. It’s just packed down from being walked on. Hard ground usually got that way for a reason.",
        trait:"honesty", grownAsk:"What makes it hard to really hear something, even when someone’s telling you?" },

      { type:"choice", act:1, bg:BG.hot, speaker:PIP, pov:"Now YOU are the rocky ground!",
        props:[ {img:IMG("rock"),x:30,y:72,s:130,name:"You, a thin layer of dirt over rock"}, {img:IMG("seedling"),x:50,y:56,s:100,name:"A sprout, up fast!"}, {img:IMG("sun"),x:78,y:24,s:120,name:"The hot sun"} ],
        line:"Some seed fell on rocky ground, with just a little dirt on top. It sprang up fast, because the dirt was shallow. Then the sun came out.",
        ask:"You’re the rocky ground. The sprout is up, and the sun is hot. What happens?",
        choices:[ {img:IMG("hourglass"),label:"My roots go deep, and it holds"}, {img:IMG("sun"),label:"No roots. It dries up."} ],
        taken:1, who:"The rocky ground",
        same:"It dried up and died. Jesus said: that’s someone who hears the word and is excited right away, but when things get hard, there’s nothing underneath.",
        diff:"Rocky ground can’t grow roots. The sprout dried up. Jesus said: that’s someone who’s excited right away, but when things get hard, there’s nothing underneath.",
        why:"Fast isn’t the same as deep. The best-looking sprout in the field was the one with no roots.",
        trait:"restraint", grownAsk:"Have you ever been really excited about something, and then given up when it got hard?" },

      { type:"choice", act:1, bg:BG.field, speaker:PIP, pov:"Now YOU are the thorny ground!",
        props:[ {img:IMG("cactus"),x:30,y:60,s:140,name:"Thorns, all around"}, {img:IMG("plant"),x:52,y:66,s:90,name:"A plant, trying to grow"}, {img:IMG("cactus"),x:72,y:58,s:140,name:"More thorns"}, {img:IMG("moneybag"),x:88,y:34,s:70,name:"Worries, and wanting more stuff"} ],
        line:"Some seed fell among thorns. It grew, but the thorns grew faster and bigger, and squeezed it until it couldn’t make any grain.",
        ask:"You’re the thorny ground. What happens?",
        choices:[ {img:IMG("herb"),label:"I push the thorns back"}, {img:IMG("cactus"),label:"The thorns win"} ],
        taken:1, who:"The thorny ground",
        same:"The thorns won. Jesus said the thorns are worries, and wanting lots of things. They crowd in, and the word gets choked.",
        diff:"Thorns don’t move on their own. They won. Jesus said the thorns are worries, and wanting lots of things. They crowd in, and the word is choked.",
        why:"The thorny plant didn’t die. It just never made anything. Being too busy and too worried can look alive and still be empty.",
        trait:"restraint", grownAsk:"What are the thorns in our house: the things that crowd out the important stuff?" },

      { type:"lens", act:2, bg:BG.field, speaker:PIP,
        props:[ {img:IMG("herb"),x:26,y:58,s:150,name:"Grain!"}, {img:IMG("herb"),x:50,y:54,s:170,name:"More grain!"}, {img:IMG("herb"),x:76,y:58,s:150,name:"So much grain!"}, {img:IMG("sun"),x:84,y:22,s:80,name:"A good year"} ],
        line:"And some seed fell on good soil. It sprouted, grew, and made a crop: thirty times as much, sixty times, a hundred times. Bigger than anyone expected.",
        ask:"A hundred times over. How do you want to look at that?",
        lenses:[
          { k:"reason",  shows:"Think it through: three soils failed and one worked. Sounds like bad odds. But a hundred times over from one patch pays for every seed the birds ate.", misses:"Reason wants to sort people into soils. Jesus didn’t say you’re stuck as one kind. Ground can be dug. Thorns can be pulled. Paths can be broken open." },
          { k:"faith",   shows:"Trust it: the farmer kept throwing seed where it probably wouldn’t grow. God’s word goes out to everyone, and some of it lands on ground nobody expected.", misses:"Trusting the farmer doesn’t mean doing nothing. Good soil is soil someone worked. Hearing and holding on are things you do, not things that happen to you." }
        ],
        grownAsk:"Which soil do you feel like today? It can be different tomorrow." },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("boaz"),x:30,y:60,s:160,name:"The farmer, still sowing"}, {img:IMG("seed"),x:54,y:40,s:40,name:"Seed"}, {img:IMG("seed"),x:62,y:50,s:36,name:"Seed"}, {img:IMG("seed"),x:70,y:36,s:44,name:"Seed"}, {img:IMG("ear"),x:84,y:68,s:100,name:"Whoever has ears, let them hear"} ],
        line:"Jesus finished: “Whoever has ears to hear, let them hear.” Later, his friends asked him what it meant, and he explained it to them, patiently, every soil.",
        ask:"How do you want to look at the whole story?",
        lenses:[
          { k:"language", shows:"Name it: Jesus called it a story about the sower, not the soils. The farmer is the main character: the one who keeps throwing seed, no matter what.", misses:"Names shift what you see. Call it “the four soils” and you start grading yourself. Call it “the sower” and you see how generous God is." },
          { k:"memory",   shows:"Remember it: Jesus’ friends didn’t get it the first time either. They had to ask. Remembering that makes it okay not to understand right away.", misses:"Remembering the explanation isn’t the same as being good soil. You can know all four soils by heart and still let the birds take everything." }
        ],
        grownAsk:"What’s one thing we could do this week to be better ground: less busy, less worried, more listening?" }
    ],
    noticed:"The farmer threw seed everywhere, even where it wouldn’t grow. Birds, sun and thorns took three parts out of four. And the fourth made more than anyone could use. Jesus named it after the farmer, not the dirt. The one who keeps sowing is the point.",
    bigIdea:{ title:"The farmer keeps sowing", body:"Jesus told about a farmer who threw seed on paths, rocks, thorns and good soil, without checking first. God’s word goes out like that, to everyone. And you’re not stuck being one kind of ground. Soil can be dug." },
    talk:[ "Why did the farmer throw seed on bad ground too?", "Which soil did you find easiest to understand?", "What could make hard ground soft again?" ],
    calmNote:"Nothing scary here. We follow Mark 4:1–20, including Jesus’ own explanation to his disciples. The “you are the ground” choices are ours, so kids feel each soil from the inside; the last lens makes sure nobody leaves thinking they’re stuck as one kind."
  },

  /* ------------------------------------------------------------ JESUS CRIED TOO */
  "lazarus": {
    page:"jesus-and-lazarus.html",
    title:"Jesus Cried Too", q:"What does Jesus do when someone dies?",
    ref:"John 11:1–44", theme:"feelings", art:IMG("happytear"),
    cover:"linear-gradient(135deg,#ECE6F6 0%,#8A6CC0 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/jesus-raises-lazarus/",
    verse:{ t:"“Jesus wept.”", r:"John 11:35" },
    acts:[ {name:"Too late", img:IMG("hourglass")}, {name:"Martha", img:IMG("naomi")}, {name:"Tears", img:IMG("crying")}, {name:"Come out!", img:IMG("happytear")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are Martha!",
        props:[ {img:IMG("naomi"),x:26,y:60,s:160,name:"You, Martha"}, {img:IMG("ruth"),x:46,y:66,s:130,name:"Your sister Mary"}, {img:IMG("inbed"),x:72,y:70,s:140,name:"Your brother Lazarus, very sick"}, {img:IMG("glow"),x:88,y:30,s:90,name:"Jesus, far away"} ],
        line:"Lazarus was Jesus’ friend. He lived with his sisters, Martha and Mary, in a village called Bethany. One day he got very sick.",
        ask:"Jesus is far away. What do you do?",
        choices:[ {img:IMG("shrug"),label:"Don’t bother him. He’s busy."}, {img:IMG("scroll"),label:"Send a message: your friend is sick"} ],
        taken:1, who:"The sisters chose",
        same:"They sent the message too: “Lord, the one you love is sick.” And then they waited.",
        diff:"The sisters sent a message: “Lord, the one you love is sick.” And then they waited.",
        why:"When Jesus got the message, he stayed where he was for two more days. The Bible says plainly that he loved them. And he waited anyway.",
        trait:"honesty", grownAsk:"Have you ever asked for help and had to wait a long time for it?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are Martha, on the road!",
        props:[ {img:IMG("naomi"),x:30,y:60,s:170,name:"You, Martha, running to meet him"}, {img:IMG("glow"),x:66,y:46,s:160,name:"Jesus, finally here"}, {img:IMG("tomb"),x:88,y:72,s:80,name:"The tomb, four days closed",calmHide:true} ],
        line:"By the time Jesus came, Lazarus had died. He had been in the tomb four days. Martha heard Jesus was coming and ran out to meet him.",
        calmLine:"By the time Jesus came, Lazarus had died. It had been four days. Martha heard Jesus was coming and ran out to meet him.",
        ask:"You’re so sad, and a little bit angry. He could have come sooner. What do you say?",
        choices:[ {img:IMG("shush"),label:"Nothing. Just cry."}, {img:IMG("talk"),label:"“If you’d been here, he wouldn’t have died.”"} ],
        taken:1, who:"Martha chose",
        same:"Martha said it to his face: “Lord, if you had been here, my brother would not have died.” Then: “But I know God gives you whatever you ask.”",
        diff:"Martha said it to his face: “Lord, if you had been here, my brother would not have died.” Then: “But I know God gives you whatever you ask.”",
        why:"Martha told Jesus how she felt, and he didn’t tell her off. He said, “Your brother will rise again.” You can be upset with Jesus and trust him.",
        trait:"honesty", grownAsk:"Is it okay to tell God when you’re upset with him? What would you say?" },

      { type:"lens", act:2, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("glow"),x:34,y:46,s:160,name:"Jesus, crying"}, {img:IMG("ruth"),x:62,y:66,s:130,name:"Mary, at his feet, crying"}, {img:IMG("tears"),x:82,y:60,s:100,name:"Everyone, crying"} ],
        line:"Then Mary came, and fell at his feet, crying. Everyone was crying. When Jesus saw it, he was deeply troubled. And Jesus wept.",
        ask:"Jesus cried. How do you want to look at that?",
        lenses:[
          { k:"emotion", shows:"Feel it: Jesus knew what he was about to do. He cried anyway. Sad is sad, even when you know it will be okay later.", misses:"Feelings can make you think crying means giving up. Jesus cried and then got up and went to the tomb. Both things." },
          { k:"reason",  shows:"Think it through: why cry if you’re about to fix it? Because the people he loved were hurting right now. Their hurt was real, so his tears were.", misses:"Reason can’t explain tears all the way down. “Jesus wept” is the shortest verse in the Bible. Sometimes two words are all there is." }
        ],
        grownAsk:"Has a grown-up ever cried with you? What was that like?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("peter"),x:24,y:62,s:150,name:"You"}, {img:IMG("glow"),x:50,y:46,s:150,name:"Jesus"}, {img:IMG("rock"),x:76,y:62,s:150,name:"A big stone across the tomb"}, {img:IMG("tomb"),x:88,y:76,s:70,name:"The tomb",calmHide:true} ],
        line:"Jesus went to the tomb, a cave with a stone across it. “Take away the stone,” he said. Martha said, “Lord, it’s been four days. It will smell.”",
        calmLine:"Jesus went to the tomb. It was a cave with a stone across it. “Take away the stone,” he said. Martha said, “Lord, it’s been four days.”",
        ask:"Jesus says move the stone. What do you do?",
        choices:[ {img:IMG("think"),label:"Ask why first"}, {img:IMG("strong"),label:"Roll it away"} ],
        taken:1, who:"They chose",
        same:"They rolled it away. Jesus looked up and said, “Father, thank you that you have heard me.”",
        diff:"They rolled the stone away. Jesus looked up and said, “Father, thank you that you have heard me.”",
        why:"Jesus said thank you before anything had happened. He was sure. The people rolling the stone weren’t, and they rolled it anyway.",
        trait:"loyalty", grownAsk:"Have you ever done something hard just because someone you trusted asked?" },

      { type:"choice", act:3, bg:BG.dusk, speaker:PIP, pov:"Now YOU are Lazarus!",
        props:[ {img:IMG("robe"),x:30,y:62,s:150,name:"You, wrapped up, in the dark"}, {img:IMG("door"),x:60,y:56,s:140,name:"The way out, open now"}, {img:IMG("glow"),x:84,y:40,s:140,name:"A voice outside: your name"} ],
        line:"Then Jesus shouted, as loud as he could: “Lazarus, come out!”",
        ask:"You hear your name. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Stay where you are"}, {img:IMG("walk"),label:"Get up and walk out"} ],
        taken:1, who:"Lazarus chose",
        same:"Lazarus came out, still wrapped in grave cloths. Jesus said, “Unwrap him, and let him go.”",
        diff:"Lazarus came out, still wrapped in grave cloths. Jesus said, “Unwrap him, and let him go.”",
        why:"Jesus called him by name. Not “everyone, come out.” Just Lazarus. He knows your name too.",
        trait:"courage", grownAsk:"What would you do first if you were Lazarus, walking out into the light?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("happytear"),x:28,y:50,s:140,name:"Laughing and crying at once"}, {img:IMG("naomi"),x:52,y:66,s:120,name:"Martha"}, {img:IMG("ruth"),x:66,y:68,s:110,name:"Mary"}, {img:IMG("oldman"),x:82,y:62,s:130,name:"Lazarus, alive"} ],
        line:"Lazarus was alive. His sisters had him back. Jesus had said, before any of it: “I am the resurrection and the life. Whoever believes in me will live.”",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",  shows:"Trust it: Jesus didn’t just fix Lazarus. He said who he is: the resurrection. Dying isn’t the end of the story for people who belong to him.", misses:"Trusting that doesn’t mean everyone we love gets up again now. Lazarus did, once, as a sign. The promise is for later. The tears, Jesus shares now." },
          { k:"memory", shows:"Remember it: a few weeks later, Jesus himself died, and got up on the third day. Lazarus was a preview. The friends who saw it would remember.", misses:"Remembering Lazarus can make death sound small. It isn’t. Jesus cried. The story lets us cry too, and then it lets us hope." }
        ],
        grownAsk:"Who do we miss? Could we tell a story about them tonight?" }
    ],
    noticed:"Jesus came late, on purpose, and let his friends be sad. Martha told him off, and he let her. Then he cried. Then he called a dead man by name, and the dead man came. Jesus takes sad seriously. He just doesn’t let it have the last word.",
    bigIdea:{ title:"Jesus cried too", body:"When his friend died, Jesus didn’t rush past the sadness. He cried with the sisters. Then he called Lazarus out of the tomb and said: I am the resurrection. Sad is real, and it isn’t the end." },
    talk:[ "Why do you think Jesus waited two days?", "Why did Jesus cry if he knew what he was going to do?", "What did Jesus mean by ‘I am the resurrection and the life’?" ],
    calmNote:"This story is about death, and we don’t pretend otherwise: Lazarus dies, his sisters grieve, Jesus weeps. We never show the body; Lazarus in the tomb is a wrapped robe in the dark. Calm mode hides the tomb pictures and removes Martha’s line about the smell. If your child has lost someone recently, play it together; the grown-ups note has words to use."
  },

  /* ------------------------------------------------------------ HANNAH’S QUIET PRAYER */
  "hannah": {
    page:"hannahs-prayer.html",
    title:"Hannah’s Quiet Prayer", q:"Can God hear a prayer with no sound?",
    ref:"1 Samuel 1:1–28; 2:1–2", theme:"feelings", art:IMG("pray"),
    cover:"linear-gradient(135deg,#F7E2E0 0%,#C8564F 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/hannahs-prayer/",
    verse:{ t:"“I prayed for this boy, and since the Lord has granted me what I asked of Him, I now dedicate the boy to the Lord.”", r:"1 Samuel 1:27–28" },
    acts:[ {name:"No child", img:IMG("tears")}, {name:"The prayer", img:IMG("pray")}, {name:"Eli", img:IMG("oldman")}, {name:"Samuel", img:IMG("baby2")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are Hannah!",
        props:[ {img:IMG("woman"),x:26,y:60,s:170,name:"You, Hannah"}, {img:IMG("father"),x:52,y:62,s:140,name:"Your husband, Elkanah, who loves you"}, {img:IMG("hamanangry"),x:78,y:58,s:140,name:"Peninnah, who has children and teases you"}, {img:IMG("child"),x:90,y:76,s:70,name:"Her kids"} ],
        line:"Hannah wanted a baby more than anything, and year after year, none came. Another woman in the house had lots of children, and teased Hannah until she cried.",
        ask:"She’s teasing you again. What do you do?",
        choices:[ {img:IMG("steam"),label:"Tease her back"}, {img:IMG("tears"),label:"Cry, and go to God’s house"} ],
        taken:1, who:"Hannah chose",
        same:"Hannah cried, and wouldn’t eat. Then she got up and went to God’s house to pray.",
        diff:"Hannah didn’t fight back. She cried, and wouldn’t eat. Then she got up and went to God’s house to pray.",
        why:"Her husband asked, “Why are you crying? Aren’t I better than ten sons?” He meant well. It didn’t help. Some sadness has only one place to go.",
        trait:"restraint", grownAsk:"When someone is unkind to you, where do you take the hurt?" },

      { type:"choice", act:1, bg:BG.dusk, speaker:PIP, pov:"Now YOU are Hannah, praying!",
        props:[ {img:IMG("woman"),x:30,y:60,s:170,name:"You, praying, lips moving, no sound"}, {img:IMG("temple"),x:62,y:52,s:160,name:"God’s house at Shiloh"}, {img:IMG("oldman"),x:86,y:68,s:110,name:"Eli the priest, watching from his seat"} ],
        line:"Hannah prayed and cried. Her lips moved, but no sound came out. She promised God: “If you give me a son, I will give him back to you.”",
        ask:"How do you pray?",
        choices:[ {img:IMG("megaphone"),label:"Out loud, so God hears"}, {img:IMG("shush"),label:"Silently, in your heart"} ],
        taken:1, who:"Hannah chose",
        same:"Hannah prayed silently, in her heart. God heard every word. Eli, watching her lips move, did not.",
        diff:"Hannah prayed silently, in her heart. God heard every word. Eli, watching her lips move, did not.",
        why:"This is the first time in the Bible anyone prays silently. Hannah was pouring out her whole heart, and only God could hear it.",
        trait:"honesty", grownAsk:"Do you ever pray without words? What do you think God hears?" },

      { type:"choice", act:2, bg:BG.dusk, speaker:PIP, pov:"Now YOU are Eli!",
        props:[ {img:IMG("oldman"),x:30,y:60,s:170,name:"You, Eli, old and tired"}, {img:IMG("woman"),x:66,y:62,s:150,name:"A woman, swaying, lips moving, no sound"}, {img:IMG("cup"),x:86,y:78,s:60,name:"Too much wine? That’s what it looks like."} ],
        line:"Eli watched her lips moving with no sound, and he got it wrong. “How long will you be drunk?” he said. “Put away your wine!”",
        ask:"She says: “No, sir. I haven’t been drinking. I’m pouring out my soul to the Lord.” What do you do?",
        choices:[ {img:IMG("stop"),label:"Send her away anyway"}, {img:IMG("openhands"),label:"Say sorry, and bless her"} ],
        taken:1, who:"Eli chose",
        same:"Eli blessed her: “Go in peace, and may the God of Israel give you what you asked.” Hannah went away, ate, and wasn’t sad anymore.",
        diff:"Eli changed his mind and blessed her: “Go in peace, and may God give you what you asked.” Hannah went away, ate, and wasn’t sad anymore.",
        why:"Eli got it wrong, then got it right. Hannah didn’t have her baby yet. She just had a blessing. And that was enough to make her eat again.",
        trait:"humility", grownAsk:"Has someone ever misunderstood you? How did it get fixed?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("woman"),x:30,y:58,s:160,name:"Hannah, not sad anymore"}, {img:IMG("bread"),x:54,y:74,s:80,name:"Eating again"}, {img:IMG("hourglass"),x:78,y:40,s:110,name:"Still waiting"} ],
        line:"Hannah went home. Nothing had changed yet. No baby, not even a promise from God. Just an old priest’s blessing. And she wasn’t sad anymore.",
        ask:"Nothing changed, and everything changed. How do you want to look at that?",
        lenses:[
          { k:"emotion",   shows:"Feel it: Hannah had carried that sadness for years. She set it down in God’s house and walked home lighter. Before anything was fixed.", misses:"Feeling better isn’t the same as being answered. Hannah still had to wait. Her face changed first. The baby came later." },
          { k:"intuition", shows:"Gut feeling: Hannah somehow knew she’d been heard. Not from a sign. From the quiet after pouring everything out.", misses:"Gut feelings can be wrong. Hannah’s wasn’t, but she couldn’t have proved it that night. She just trusted it enough to eat." }
        ],
        grownAsk:"Have you ever felt better after telling someone everything, even before anything was fixed?" },

      { type:"choice", act:3, bg:BG.home, speaker:PIP, pov:"Now YOU are Hannah, a few years later!",
        props:[ {img:IMG("woman"),x:28,y:58,s:160,name:"You, Hannah"}, {img:IMG("child"),x:50,y:70,s:110,name:"Samuel, your little boy"}, {img:IMG("temple"),x:80,y:50,s:160,name:"God’s house, far away"} ],
        line:"God remembered Hannah. She had a baby boy and named him Samuel, which sounds like “heard by God.” She loved him. And she had made a promise.",
        ask:"Samuel is old enough now. You promised to give him back to God, to live at God’s house. What do you do?",
        choices:[ {img:IMG("hug"),label:"Keep him. God will understand."}, {img:IMG("walk"),label:"Keep the promise"} ],
        taken:1, who:"Hannah chose",
        same:"Hannah kept her promise. She took Samuel to Eli: “I prayed for this boy, and the Lord gave him to me. Now I give him back.”",
        diff:"Keeping him makes sense. But Hannah kept her promise. She took Samuel to Eli: “I prayed for this boy, and God gave him. Now I give him back.”",
        why:"She visited every year with a new little coat she’d made. God gave her five more children. And Samuel grew up to hear God’s voice in the night.",
        trait:"loyalty", grownAsk:"What’s the hardest promise you’ve ever kept?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("woman"),x:30,y:56,s:160,name:"Hannah, singing"}, {img:IMG("music"),x:56,y:30,s:100,name:"Her song"}, {img:IMG("child"),x:78,y:66,s:120,name:"Samuel, at God’s house"} ],
        line:"Then Hannah sang. “My heart rejoices in the Lord. There is no one holy like the Lord. There is no rock like our God.” Mary sang it later.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"faith",  shows:"Trust it: Hannah gave back the thing she’d prayed hardest for. She trusted that what God gives is still God’s, and that God is good at keeping things.", misses:"Trusting doesn’t make giving something up easy. Hannah cried the first time. She probably cried every year, sewing the coat. Trust and tears go together." },
          { k:"memory", shows:"Remember it: Hannah’s silent prayer, Eli’s mistake, the little coat each year. Samuel heard this story all his life. It said he was wanted before he was born.", misses:"Memory can make Hannah sound like she had it all planned. She didn’t. She was a sad woman who prayed with no sound. The plan was God’s." }
        ],
        grownAsk:"What’s a story about when you were born, or when you came to our family?" }
    ],
    noticed:"Hannah was teased until she cried, and she took the crying to God. She prayed with no sound, and God heard all of it. The priest got her wrong, then blessed her. And when the baby came, she kept her hard promise. Quiet prayers count. So do kept promises.",
    bigIdea:{ title:"God hears the quiet ones", body:"Hannah prayed with her lips moving and no sound, and God heard every word. She walked home lighter before anything had changed. Then she kept her promise, which was the hardest part. Quiet prayers reach all the way." },
    talk:[ "Why do you think Hannah prayed without sound?", "Why did Eli think she was drunk, and what did he do about it?", "Why did Hannah give Samuel back?" ],
    calmNote:"The hard parts: Hannah is teased for having no children, and she gives her young son to live at God’s house. We tell both plainly and gently. Peninnah’s teasing is one line; Hannah’s yearly visits and the little coat (1 Samuel 2:19) soften the goodbye. This story leads into Samuel Hears His Name."
  },

  /* ------------------------------------------------------------ PETER STEPS OUT */
  "peter-water": {
    page:"peter-walks-on-water.html",
    title:"Peter Steps Out", q:"What happens when you look down?",
    ref:"Matthew 14:22–33", theme:"brave", art:IMG("wave"),
    cover:"linear-gradient(135deg,#4E6299 0%,#8FB3D9 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/jesus-walks-on-water/",
    verse:{ t:"“Take courage! It is I. Do not be afraid.”", r:"Matthew 14:27" },
    acts:[ {name:"Night", img:IMG("moon")}, {name:"A ghost?", img:IMG("glow")}, {name:"Come", img:IMG("wave")}, {name:"Caught", img:IMG("hug")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.storm, speaker:PIP, pov:"Now YOU are in the boat!",
        props:[ {img:IMG("boat"),x:40,y:66,s:170,name:"The boat, far from shore"}, {img:IMG("peter"),x:40,y:56,s:90,name:"You and the other friends, rowing"}, {img:IMG("wind"),x:76,y:28,s:120,name:"Wind against you",calmHide:true}, {img:IMG("storm"),x:20,y:24,s:100,name:"Wild waves",calmHide:true}, {img:IMG("moon"),x:86,y:16,s:60,name:"The middle of the night"} ],
        line:"Jesus sent his friends across the lake while he went up a hill to pray. In the night the wind turned against them. They rowed and barely moved.",
        calmLine:"Jesus sent his friends across the lake while he went up a hill to pray. In the night the wind came up, and they rowed and barely moved.",
        ask:"It’s late, your arms ache, and Jesus is miles away. What do you do?",
        choices:[ {img:IMG("sleep"),label:"Stop rowing. Drift."}, {img:IMG("rower"),label:"Keep rowing"} ],
        taken:1, who:"The friends chose",
        same:"They kept rowing too, all night, getting nowhere.",
        diff:"The friends kept rowing, all night, getting nowhere.",
        why:"Jesus had sent them. They didn’t know he could see them from the hill, but he could. Keeping on when it feels pointless is sometimes all there is.",
        trait:"loyalty", grownAsk:"When have you kept going even though it felt like it wasn’t working?" },

      { type:"choice", act:1, bg:BG.storm, speaker:PIP, pov:"Now YOU are still in the boat!",
        props:[ {img:IMG("boat"),x:30,y:68,s:160,name:"The boat"}, {img:IMG("glow"),x:70,y:50,s:170,name:"A figure, walking on the water"}, {img:IMG("wave"),x:70,y:74,s:130,name:"Waves"} ],
        line:"Just before dawn, they saw something coming across the water. Someone walking on the waves, toward the boat. They screamed. “It’s a ghost!”",
        ask:"A voice calls over the wind: “Take courage! It’s me. Don’t be afraid.” What do you do?",
        choices:[ {img:IMG("run"),label:"Hide in the bottom of the boat"}, {img:IMG("talk"),label:"Call back: “If it’s you, tell me to come!”"} ],
        taken:1, who:"Peter chose",
        same:"That’s what Peter shouted. “Lord, if it’s you, tell me to come to you on the water.” And Jesus said one word: “Come.”",
        diff:"Most of them probably did hide. But Peter shouted, “Lord, if it’s you, tell me to come to you on the water.” And Jesus said one word: “Come.”",
        why:"Peter didn’t say “come to us.” He said “tell me to come.” He wanted to be where Jesus was, even if that was on top of a lake.",
        trait:"courage", grownAsk:"What’s the bravest thing you’ve ever asked for?" },

      { type:"choice", act:2, bg:BG.storm, speaker:PIP, pov:"Now YOU are Peter!",
        props:[ {img:IMG("peter"),x:34,y:60,s:170,name:"You, Peter, one leg over the side"}, {img:IMG("wave"),x:34,y:82,s:120,name:"The water"}, {img:IMG("glow"),x:74,y:46,s:160,name:"Jesus, standing on the waves"} ],
        line:"Jesus said “Come.” Peter put one leg over the side of the boat. The water was right there. The wind was still blowing.",
        ask:"What do you do?",
        choices:[ {img:IMG("boat"),label:"Pull your leg back in"}, {img:IMG("walker"),label:"Step out onto the water"} ],
        taken:1, who:"Peter chose",
        same:"Peter stepped out. And he walked. On the water. Toward Jesus.",
        diff:"Peter stepped out. And he walked. On the water. Toward Jesus.",
        why:"For a few steps, it worked. Peter was looking at Jesus, and his feet were on the waves, and he was walking.",
        trait:"courage", grownAsk:"What would it feel like, that first step onto the water?" },

      { type:"choice", act:2, bg:BG.storm, speaker:PIP, pov:"Now YOU are Peter, on the water!",
        props:[ {img:IMG("walker"),x:36,y:62,s:150,name:"You, Peter, walking on the waves"}, {img:IMG("wind"),x:20,y:26,s:130,name:"The wind, loud and strong",calmHide:true}, {img:IMG("wave"),x:36,y:84,s:140,name:"Big waves under your feet"}, {img:IMG("glow"),x:76,y:46,s:150,name:"Jesus, close now"} ],
        line:"Then Peter noticed the wind. How strong it was. How big the waves were. How deep the water must be.",
        ask:"Where do you look?",
        choices:[ {img:IMG("wave"),label:"Down, at the waves"}, {img:IMG("glow"),label:"At Jesus"} ],
        taken:0, who:"Peter chose",
        same:"Peter looked at the wind too. He got scared, and he started to sink. “Lord, save me!”",
        diff:"Peter looked at the wind, and the waves. He got scared, and he started to sink. “Lord, save me!”",
        why:"Right away, Jesus reached out his hand and caught him. Right away. Not after a lesson. “Why did you doubt?” he asked, holding on.",
        trait:"honesty", grownAsk:"When you’re scared, what do you look at? What helps you look up?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("hug"),x:40,y:56,s:170,name:"Caught, and held"}, {img:IMG("boat"),x:76,y:70,s:140,name:"The boat, close by"}, {img:IMG("sunrise"),x:82,y:22,s:100,name:"Dawn"} ],
        line:"Jesus and Peter climbed into the boat together, and the wind stopped. The friends fell down and said, “You really are the Son of God.”",
        ask:"Peter sank, and Jesus caught him. How do you want to look at that?",
        lenses:[
          { k:"emotion",   shows:"Feel it: wet, shaking, embarrassed, and held. All at once. Peter sank, and the first thing he felt after was a hand.", misses:"Feelings can make you remember only the sinking. Peter also walked. Both are true. The sinking was one step out of several." },
          { k:"intuition", shows:"Gut feeling: looking down felt like common sense. Of course you check the waves. But the gut that says “look down” is the same gut that says “sink.”", misses:"Gut feelings aren’t always wrong. Peter’s gut also said “call to Jesus,” and that one saved him. The trick is which feeling you follow." }
        ],
        grownAsk:"Why do you think Jesus asked “why did you doubt?” while he was already holding on?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("peter"),x:30,y:60,s:160,name:"Peter, drying off"}, {img:IMG("glow"),x:62,y:46,s:150,name:"Jesus"}, {img:IMG("wave"),x:84,y:74,s:110,name:"The lake, calm now"} ],
        line:"Peter is the only person in the Bible, apart from Jesus, who ever walked on water. He also sank. Both things happened in the same minute.",
        ask:"How do you want to look at Peter?",
        lenses:[
          { k:"faith",  shows:"Trust it: faith isn’t never sinking. It’s getting out of the boat, and shouting for help when you go under. Peter did both.", misses:"Trusting Jesus didn’t make the wind stop while Peter was walking. The wind stopped after. Trust is for during the wind, not instead of it." },
          { k:"reason", shows:"Think it through: eleven friends stayed in the boat and stayed dry. One got out and got wet. Which one walked on water?", misses:"Reason can turn this into a scoreboard. Jesus didn’t scold the eleven. He caught the one. Staying in the boat wasn’t wrong. It just wasn’t the story." }
        ],
        grownAsk:"Is it better to try and sink, or stay safe and never try? What does this story say?" }
    ],
    noticed:"Peter asked to come, and Jesus said come. He walked. He looked down, got scared, and sank. And right away, Jesus caught him. Not after a speech. Right away. The hand was closer than the waves.",
    bigIdea:{ title:"The hand is closer than the waves", body:"Peter got out of the boat, walked a few steps, looked at the wind, and sank. Jesus caught him at once. Being brave and being scared can happen in the same minute, and Jesus is close for both." },
    talk:[ "Why did Peter want to walk on the water?", "What made him start to sink?", "What did Jesus do first: catch him, or ask the question?" ],
    calmNote:"The scary part is a windy night and Peter sinking; he’s caught in the same breath. Calm mode hides the storm and wind pictures and softens the opening line. Jesus is a soft light on the water, never a person. Mark 6 and John 6 tell the same night without Peter’s walk; we follow Matthew."
  },

  /* ------------------------------------------------------------ THE THREE SERVANTS */
  "talents": {
    page:"the-three-servants.html",
    title:"The Three Servants", q:"What do you do with what you’ve been given?",
    ref:"Matthew 25:14–30", theme:"trust", art:IMG("moneybag2"),
    cover:"linear-gradient(135deg,#FFF1D6 0%,#F2C47C 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/the-talents/",
    verse:{ t:"“Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things. Enter into the joy of your master!”", r:"Matthew 25:21" },
    acts:[ {name:"Three bags", img:IMG("moneybag2")}, {name:"Put to work", img:IMG("chart")}, {name:"The hole", img:IMG("hole2")}, {name:"Well done", img:IMG("trophy")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("king"),x:26,y:56,s:160,name:"The master, about to leave"}, {img:IMG("servant"),x:54,y:64,s:130,name:"Three servants"}, {img:IMG("moneybag2"),x:74,y:76,s:80,name:"Five bags"}, {img:IMG("moneybag2"),x:84,y:76,s:60,name:"Two bags"}, {img:IMG("coin2"),x:92,y:78,s:40,name:"One bag"} ],
        line:"Jesus told a story. A man going on a long trip gave three servants his money to look after: five bags, two bags, one bag. Then he left.",
        ask:"Five, two, one. How do you want to look at that?",
        lenses:[
          { k:"reason",  shows:"Think it through: the master gave each one what he could handle, the story says. Not the same amount. The right amount for each.", misses:"Reason might say the one-bag servant was being told he was worth less. The story never says that. One bag was still a fortune." },
          { k:"emotion", shows:"Feel it: if you got one bag and watched someone else get five, how would that feel? The story doesn’t say. It lets you feel it.", misses:"Feelings about what others got can stop you looking at what you got. One bag of this money was twenty years’ pay. Nobody was given nothing." }
        ],
        grownAsk:"Has it ever felt unfair when someone else got more? What did you do with what you had?" },

      { type:"choice", act:1, bg:BG.city, speaker:PIP, pov:"Now YOU are the servant with five bags!",
        props:[ {img:IMG("servant"),x:28,y:60,s:160,name:"You, with five bags of money"}, {img:IMG("moneybag2"),x:52,y:74,s:100,name:"Five bags"}, {img:IMG("chart"),x:78,y:44,s:120,name:"Put it to work?"} ],
        line:"The first servant looked at his five bags. The master was gone, and might not be back for years.",
        ask:"It’s not your money. What do you do with it?",
        choices:[ {img:IMG("lock"),label:"Lock it up safe"}, {img:IMG("chart"),label:"Put it to work"} ],
        taken:1, who:"The first servant chose",
        same:"He put it to work right away, and made five bags more. So did the servant with two: he made two more.",
        diff:"The first servant put it to work right away, and made five bags more. So did the servant with two: he made two more.",
        why:"They took a risk with something that wasn’t theirs. They could have lost it. They trusted that the master wanted it used, not just kept.",
        trait:"courage", grownAsk:"What’s something you’re good at that you could use for someone else?" },

      { type:"choice", act:2, bg:BG.night, speaker:PIP, pov:"Now YOU are the servant with one bag!",
        props:[ {img:IMG("servant"),x:30,y:60,s:160,name:"You, with one bag"}, {img:IMG("coin2"),x:52,y:76,s:70,name:"One bag"}, {img:IMG("hole2"),x:76,y:76,s:120,name:"A hole in the ground"}, {img:IMG("moon"),x:84,y:24,s:70,name:"Night"} ],
        line:"The third servant looked at his one bag. He thought about the master, who seemed hard and strict. What if he lost it?",
        ask:"You’re scared of getting it wrong. What do you do?",
        choices:[ {img:IMG("hole2"),label:"Bury it. Keep it safe."}, {img:IMG("chart"),label:"Put it to work anyway"} ],
        taken:0, who:"The third servant chose",
        same:"That’s what he did. He dug a hole at night and buried the master’s money. Nothing lost. Nothing gained.",
        diff:"The third servant was too scared. He dug a hole at night and buried the master’s money. Nothing lost. Nothing gained.",
        why:"Burying it felt safe. But the master hadn’t said “keep it safe.” He had trusted them with it. Fear made the servant hear something the master never said.",
        trait:"honesty", grownAsk:"Have you ever not tried something because you were scared of getting it wrong?" },

      { type:"choice", act:3, bg:BG.city, speaker:PIP, pov:"Now YOU are the servant with two bags!",
        props:[ {img:IMG("king"),x:28,y:56,s:160,name:"The master, home at last"}, {img:IMG("servant"),x:58,y:64,s:140,name:"You, with your bags"}, {img:IMG("moneybag2"),x:76,y:78,s:80,name:"Four bags now"} ],
        line:"After a long time, the master came home and called the servants to see what they had done.",
        ask:"You started with two. You have four. What do you say?",
        choices:[ {img:IMG("shrug"),label:"“It’s only four. He got ten.”"}, {img:IMG("openhands"),label:"“You gave me two. Here are four.”"} ],
        taken:1, who:"The second servant chose",
        same:"He said it plainly. And the master said what he’d said to the first: “Well done, good and faithful servant! Come and share my joy.”",
        diff:"He didn’t compare. He said it plainly. And the master said what he’d said to the first: “Well done, good and faithful servant! Come and share my joy.”",
        why:"Ten bags and four bags got the very same words. The master wasn’t counting bags. He was looking for faithful.",
        trait:"humility", grownAsk:"What would it feel like to hear “well done” from someone you look up to?" },

      { type:"lens", act:3, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("king"),x:28,y:56,s:160,name:"The master"}, {img:IMG("servant"),x:58,y:64,s:140,name:"The third servant"}, {img:IMG("coin2"),x:76,y:78,s:70,name:"One bag, dug up, exactly the same"} ],
        line:"Then the third came. “I knew you were a hard man, so I was afraid. I hid your money. Here it is.” The master was angry.",
        calmLine:"Then the third came. “I knew you were a hard man, so I was afraid. I hid your money. Here it is.” The master was upset.",
        ask:"The master was angry. How do you want to look at that?",
        lenses:[
          { k:"language", shows:"Name it: the servant called the master “hard.” The other two never said that. They knew the same master. Fear gave him a different name.", misses:"Words can hide the real problem. The servant said “afraid.” The master said “lazy.” Maybe both were true. Fear and laziness can look identical from outside." },
          { k:"faith",    shows:"Trust it: the first two trusted the master enough to risk his money. The third didn’t trust him at all. That was the whole difference.", misses:"Trusting doesn’t guarantee the money doubles. The story skips what would have happened if the first servant had lost it. We don’t know. He risked it anyway." }
        ],
        grownAsk:"Why do you think the master was so upset about the one bag?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("trophy"),x:30,y:54,s:140,name:"Well done"}, {img:IMG("servant"),x:58,y:66,s:130,name:"Faithful with a few things"}, {img:IMG("moneybag2"),x:82,y:74,s:80,name:"Many things"} ],
        line:"“You have been faithful with a few things,” the master said. “I will put you in charge of many things.” Jesus told this just before he died.",
        ask:"How do you want to look at the whole story?",
        lenses:[
          { k:"memory",  shows:"Remember it: “talent” used to mean a bag of money. Now it means something you’re good at. This story changed the word. People have remembered it that long.", misses:"Memory can make it a story about being talented. It’s not. It’s about what you do with whatever you got, which might be one bag, and still counts." },
          { k:"reason",  shows:"Think it through: nobody was punished for having one bag. The servant was punished for doing nothing with it. The amount never mattered.", misses:"Reason can make it a math problem. The master’s words were “well done” and “share my joy.” It was a relationship story that happened to involve money." }
        ],
        grownAsk:"What’s one small thing you’ve been given that you could put to work this week?" }
    ],
    noticed:"Five bags, two bags, one bag. Two servants took a risk and heard “well done.” One was afraid, buried it, and gave back exactly what he got. The master wasn’t counting. He was looking for people who trusted him enough to try.",
    bigIdea:{ title:"Use what you were given", body:"Three servants, three different amounts. The two who put it to work heard the same “well done.” The one who buried his out of fear lost it. It was never about how much you have. It’s about not hiding it." },
    talk:[ "Why did the third servant bury the money?", "Why did the four-bag servant get the same “well done” as the ten-bag one?", "What has God given you that you could use for someone?" ],
    calmNote:"The hard part is the ending: the master is angry with the third servant and takes the money away. Matthew 25:30 adds that he is thrown outside into darkness; we leave that line to the grown-ups note. Calm mode softens “angry” to “upset.” The word “talent” was a sum of money, about twenty years’ wages."
  },

  /* ------------------------------------------------------------ THE BROTHERS WHO MADE UP */
  "jacob-esau": {
    page:"jacob-and-esau.html",
    title:"The Brothers Who Made Up", q:"Can brothers come back from a big fight?",
    ref:"Genesis 25:27–34; 27:1–45; 32:3–33:11", theme:"home", art:IMG("hugpeople"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#92CF86 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/jacob-and-esau/",
    verse:{ t:"“But Esau ran to meet him and embraced him, threw his arms around his neck, and kissed him. And they wept.”", r:"Genesis 33:4" },
    acts:[ {name:"The stew", img:IMG("stew")}, {name:"The trick", img:IMG("goat")}, {name:"Running away", img:IMG("run")}, {name:"Coming home", img:IMG("hugpeople")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.home, speaker:PIP, pov:"Now YOU are Esau!",
        props:[ {img:IMG("brotherangry"),x:26,y:60,s:160,name:"You, Esau, back from hunting, starving"}, {img:IMG("jacob"),x:58,y:62,s:150,name:"Jacob, your twin, cooking"}, {img:IMG("stew"),x:78,y:78,s:90,name:"Red lentil stew. It smells amazing."} ],
        line:"Jacob and Esau were twins, and never got along. Esau was older, by a minute. He came in from hunting, starving, and Jacob was cooking stew.",
        ask:"Jacob says: “I’ll give you some, if you give me your birthright.” That’s your whole future as the older son. What do you do?",
        choices:[ {img:IMG("stew"),label:"Deal. I’m starving."}, {img:IMG("stop"),label:"No way. I’ll find food somewhere else."} ],
        taken:0, who:"Esau chose",
        same:"That’s what Esau did. “What good is a birthright if I starve?” He ate, and he swapped his whole future for a bowl of stew.",
        diff:"That would have been wiser. But Esau said, “What good is a birthright if I starve?” He ate, and swapped his whole future for a bowl of stew.",
        why:"The Bible says Esau didn’t care about his birthright. And Jacob cared too much, enough to trick his hungry brother. Neither of them comes out of this well.",
        trait:"restraint", grownAsk:"Have you ever wanted something right now so badly you gave up something that mattered more?" },

      { type:"choice", act:1, bg:BG.home, speaker:PIP, pov:"Now YOU are Jacob!",
        props:[ {img:IMG("jacob"),x:28,y:60,s:160,name:"You, Jacob"}, {img:IMG("oldman"),x:62,y:62,s:150,name:"Your father Isaac, old and blind"}, {img:IMG("goat"),x:84,y:76,s:80,name:"Goat skins, to feel hairy like Esau"} ],
        line:"Years later, blind old Isaac sent Esau to hunt, so he could bless him. But their mother wanted Jacob blessed. “Wear Esau’s clothes and goat skin,” she said.",
        ask:"Your mom says do it. Your blind father won’t know. What do you do?",
        choices:[ {img:IMG("talk"),label:"Say: I can’t lie to Dad"}, {img:IMG("goat"),label:"Put on the goat skins"} ],
        taken:1, who:"Jacob chose",
        same:"Jacob did it. “I am Esau, your firstborn,” he told his blind father. And Isaac blessed the wrong son.",
        diff:"Jacob should have said that. Instead he put on the skins. “I am Esau, your firstborn,” he told his blind father. And Isaac blessed the wrong son.",
        why:"When Esau came home and found out, he cried out loud, a great and bitter cry. And he said: when Dad is gone, I will kill my brother.",
        trait:"honesty", grownAsk:"Has anyone ever asked you to lie for them? What did you do?" },

      { type:"lens", act:2, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("jacob"),x:30,y:62,s:150,name:"Jacob, running, alone"}, {img:IMG("moon"),x:60,y:20,s:80,name:"Night"}, {img:IMG("desert"),x:76,y:68,s:120,name:"A long road to his uncle’s house"} ],
        line:"Jacob ran for his life, with nothing. He walked for days to his uncle’s house, far away. He would be gone twenty years.",
        ask:"Jacob got the blessing, and lost everything else. How do you want to look at that?",
        lenses:[
          { k:"reason",  shows:"Think it through: Jacob got what he wanted, the blessing. And he had to leave his home, his parents and his brother to keep it. A win?", misses:"Reason adds it up and says Jacob lost. But God met Jacob on that road, in a dream, and promised to be with him. The story outlasts math." },
          { k:"emotion", shows:"Feel it: Esau’s cry when he found out. The Bible calls it great and bitter. Even though Esau sold the birthright, that cry is real.", misses:"If you only feel Esau’s side, you miss Jacob’s: alone on a road with a rock for a pillow, having gotten everything and nothing. Both brothers were hurting." }
        ],
        grownAsk:"Which brother do you feel more sorry for? Why?" },

      { type:"choice", act:3, bg:BG.far, speaker:PIP, pov:"Now YOU are Jacob, twenty years later!",
        props:[ {img:IMG("jacob"),x:26,y:60,s:160,name:"You, Jacob, older now, with a big family"}, {img:IMG("camel"),x:52,y:70,s:110,name:"Gifts: hundreds of goats, sheep, camels"}, {img:IMG("brotherangry"),x:82,y:50,s:140,name:"Esau, coming to meet you with 400 men"} ],
        line:"Twenty years later, God told Jacob to go home. Jacob sent a message to Esau. The messengers came back: “Esau is coming. With four hundred men.”",
        ask:"Four hundred men. The last thing Esau said was that he’d kill you. What do you do?",
        choices:[ {img:IMG("run"),label:"Turn around and run again"}, {img:IMG("gift"),label:"Send gifts ahead, and pray all night"} ],
        taken:1, who:"Jacob chose",
        same:"Jacob sent gifts ahead, hundreds of animals, and prayed: “God, I am not worthy of your kindness. Save me from my brother.”",
        diff:"Jacob didn’t run this time. He sent gifts ahead, hundreds of animals, and prayed: “God, I am not worthy of your kindness. Save me from my brother.”",
        why:"That prayer is the first time Jacob says he doesn’t deserve something. Twenty years of being tricked himself, by his uncle, had changed him a little.",
        trait:"humility", grownAsk:"What does it take to go back and face someone you’ve wronged?" },

      { type:"choice", act:3, bg:BG.road, speaker:PIP, pov:"Now YOU are Esau!",
        props:[ {img:IMG("brotherangry"),x:28,y:58,s:170,name:"You, Esau, with four hundred men behind you"}, {img:IMG("jacob"),x:66,y:66,s:140,name:"Jacob, bowing to the ground, seven times"}, {img:IMG("child"),x:84,y:76,s:70,name:"His children, behind him"} ],
        line:"Then Esau saw him. Jacob, walking ahead of his family, bowing to the ground. Seven times. The brother who had cheated him twice.",
        ask:"Twenty years of being angry. What do you do?",
        choices:[ {img:IMG("swords"),label:"Make him pay"}, {img:IMG("hugpeople"),label:"Run to him"} ],
        taken:1, who:"Esau chose",
        same:"Esau ran to him, threw his arms around his neck, and kissed him. And they both cried.",
        diff:"Esau ran to him, threw his arms around his neck, and kissed him. And they both cried.",
        why:"Nobody knows what Esau was thinking on the way. Maybe he came to fight. When he saw his brother bowing, he ran. That’s what the Bible says.",
        trait:"mercy", grownAsk:"Is there someone you’ve been angry at for a long time? What would running to them look like?" },

      { type:"choice", act:3, bg:BG.road, speaker:PIP, pov:"Now YOU are Esau, still!",
        props:[ {img:IMG("hugpeople"),x:36,y:56,s:170,name:"The brothers, hugging and crying"}, {img:IMG("camel"),x:74,y:70,s:110,name:"All those gifts"}, {img:IMG("gift"),x:88,y:40,s:70,name:"Hundreds of animals"} ],
        line:"Jacob said, “Please, take my gifts.” Esau said, “I have plenty, brother. Keep what you have.”",
        ask:"He’s begging you to take them. What do you do?",
        choices:[ {img:IMG("stop"),label:"Say no. I don’t need them."}, {img:IMG("openhands"),label:"Take them, because he needs to give them"} ],
        taken:1, who:"Esau chose",
        same:"Jacob kept asking, and Esau took them. Jacob said, “Seeing your face is like seeing the face of God, now that you’ve welcomed me.”",
        diff:"Jacob kept asking, and Esau took them. Jacob said, “Seeing your face is like seeing the face of God, now that you’ve welcomed me.”",
        why:"Esau didn’t need the gifts. He took them because his brother needed to give them. Forgiving someone sometimes means letting them say sorry in their own way.",
        trait:"mercy", grownAsk:"When someone says sorry, what helps you believe them?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("hugpeople"),x:40,y:56,s:180,name:"Brothers again"}, {img:IMG("sun"),x:78,y:24,s:100,name:"A new day"}, {img:IMG("home"),x:84,y:70,s:100,name:"Home"} ],
        line:"Twenty years, two tricks, one bowl of stew, and four hundred men. And it ended with a hug on the road, and two grown men crying.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"memory",    shows:"Remember it: Esau had every reason to remember the stew and the goat skins. He chose to remember that this was his brother.", misses:"Forgetting isn’t forgiving. Esau didn’t forget. He remembered everything and ran anyway. That’s harder, and better." },
          { k:"faith",     shows:"Trust it: Jacob prayed all night that God would save him from Esau. God did, by changing Esau’s heart instead of stopping his army.", misses:"Trusting God didn’t get Jacob out of facing his brother. He still had to walk up the road and bow. Prayer got him there. It didn’t carry him." }
        ],
        grownAsk:"Who in our family has made up after a big fight? How did it happen?" }
    ],
    noticed:"Jacob cheated his brother twice and ran. Esau swore to kill him. Twenty years later, Jacob came back bowing, and Esau came running. Nobody said sorry in words, exactly. They just held on to each other and cried. Sometimes that’s how it goes.",
    bigIdea:{ title:"He ran to him", body:"Jacob did the wrong thing twice and had to run. Twenty years later, scared and bowing, he came home. Esau could have made him pay. He ran and hugged him instead. Families can come back from a lot." },
    talk:[ "Why did Esau swap his birthright for stew?", "Why do you think Esau ran to Jacob instead of fighting?", "Why did Esau take the gifts he didn’t need?" ],
    calmNote:"The hard parts: Jacob lies to his blind father; Esau says he will kill his brother (one line); and Jacob faces four hundred men. We stop at the hug in Genesis 33. Jacob’s wrestling with God at the river (Genesis 32:22–32), his name change to Israel, and Rebekah’s part in the trick are in the grown-ups note. The story ends before the brothers go their separate ways again."
  },

  /* ------------------------------------------------------------ THE KING ON A DONKEY */
  "palm-sunday": {
    page:"palm-sunday.html",
    title:"The King on a Donkey", q:"What kind of king rides a donkey?",
    ref:"Mark 11:1–11; Luke 19:28–40", theme:"trust", art:IMG("donkey2"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#FFD66B 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/palm-sunday/",
    verse:{ t:"“Hosanna! Blessed is He who comes in the name of the Lord!”", r:"Mark 11:9" },
    acts:[ {name:"The donkey", img:IMG("donkey2")}, {name:"The road", img:IMG("coat2")}, {name:"Hosanna", img:IMG("palmtree")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.road, speaker:PIP, pov:"Now YOU are one of Jesus’ friends!",
        props:[ {img:IMG("glow"),x:22,y:40,s:140,name:"Jesus, on the hill outside Jerusalem"}, {img:IMG("peter"),x:46,y:62,s:150,name:"You"}, {img:IMG("houses"),x:72,y:58,s:140,name:"A village ahead"}, {img:IMG("donkey2"),x:88,y:74,s:90,name:"A young donkey, tied up"} ],
        line:"Jesus and his friends came to a hill outside Jerusalem. “Go into the village,” he said. “You’ll find a young donkey nobody has ridden. Bring it.”",
        ask:"Untie someone else’s donkey? What do you do?",
        choices:[ {img:IMG("think"),label:"Ask Jesus for a better plan"}, {img:IMG("walk"),label:"Go and do it"} ],
        taken:1, who:"The friends chose",
        same:"They went. And there it was, tied by a door, exactly like Jesus said.",
        diff:"The friends went. And there it was, tied by a door, exactly like Jesus said.",
        why:"Jesus said: “If anyone asks, say the Lord needs it, and will send it back.” He had thought of everything, including the owner.",
        trait:"loyalty", grownAsk:"Have you ever been asked to do something that sounded strange, and it turned out fine?" },

      { type:"choice", act:0, bg:BG.city, speaker:PIP, pov:"Now YOU own the donkey!",
        props:[ {img:IMG("traveler"),x:26,y:60,s:160,name:"You, the donkey’s owner"}, {img:IMG("donkey2"),x:54,y:72,s:110,name:"Your donkey, being untied"}, {img:IMG("peter"),x:80,y:60,s:140,name:"Two strangers"} ],
        line:"Some people standing there said, “What are you doing, untying that donkey?” The friends said, “The Lord needs it.”",
        ask:"Strangers are taking your donkey. “The Lord needs it,” they say. What do you do?",
        choices:[ {img:IMG("stop"),label:"Say no. It’s my donkey."}, {img:IMG("openhands"),label:"Let them take it"} ],
        taken:1, who:"The owner chose",
        same:"They let it go. Just like that. The Bible doesn’t say why. Maybe they knew who the Lord was.",
        diff:"The owner let it go. Just like that. The Bible doesn’t say why. Maybe they knew who the Lord was.",
        why:"Jesus’ ride into the city depended on someone handing over a donkey. Small yeses make big days possible.",
        trait:"mercy", grownAsk:"What’s something of yours you’d lend if Jesus needed it?" },

      { type:"lens", act:1, bg:BG.road, speaker:PIP,
        props:[ {img:IMG("glow"),x:40,y:44,s:160,name:"Jesus, riding"}, {img:IMG("donkey2"),x:40,y:66,s:150,name:"The young donkey"}, {img:IMG("coat2"),x:70,y:80,s:90,name:"Cloaks spread on the road"}, {img:IMG("cityscape"),x:84,y:36,s:120,name:"Jerusalem"} ],
        line:"The friends put their cloaks on the donkey, and Jesus rode it down the hill. People spread their cloaks on the road, like a carpet for a king.",
        ask:"A king, on a donkey, on a road of coats. How do you want to look at that?",
        lenses:[
          { k:"memory", shows:"Remember it: long before, a prophet named Zechariah wrote: “See, your king comes to you, gentle and riding on a donkey.” The crowd would have remembered.", misses:"Remembering old words didn’t tell them what kind of king he’d be. They expected one who would fight. They got one who would die. Memory can’t see ahead." },
          { k:"sense",  shows:"See it: kings came on war horses. Jesus came on a baby donkey, feet nearly touching the ground. If you were watching, you’d know something was different.", misses:"Your eyes see a humble king. They can’t see that in five days the city will turn on him. The picture was true. Just not all of it." }
        ],
        grownAsk:"Why a donkey instead of a horse? What was Jesus saying without words?" },

      { type:"choice", act:2, bg:BG.city, speaker:PIP, pov:"Now YOU are a kid in the crowd!",
        props:[ {img:IMG("child"),x:24,y:64,s:150,name:"You, with a palm branch"}, {img:IMG("palmtree"),x:40,y:40,s:100,name:"Palm branches, waving"}, {img:IMG("crowd"),x:64,y:60,s:160,name:"A huge, loud crowd"}, {img:IMG("glow"),x:86,y:44,s:130,name:"Jesus, coming"} ],
        line:"The crowd cut palm branches and waved them. They shouted, “Hosanna! Blessed is he who comes in the name of the Lord!” Hosanna means “save us!”",
        ask:"Everyone is shouting. What do you do?",
        choices:[ {img:IMG("shush"),label:"Watch quietly"}, {img:IMG("megaphone"),label:"Shout Hosanna with everyone"} ],
        taken:1, who:"The children chose",
        same:"The children shouted too! Later, in the temple, kids were still shouting “Hosanna!” and the leaders complained. Jesus said, “Haven’t you read: from children’s lips comes praise?”",
        diff:"Lots of children shouted. Later, in the temple, kids were still shouting “Hosanna!” and the leaders complained. Jesus said, “Haven’t you read: from children’s lips comes praise?”",
        why:"The grown-up leaders wanted quiet. Jesus wanted the kids. He said if the people stopped, the stones would shout.",
        trait:"courage", grownAsk:"What would you shout if Jesus came down our street?" },

      { type:"lens", act:2, bg:BG.dusk, speaker:PIP,
        props:[ {img:IMG("glow"),x:36,y:46,s:150,name:"Jesus, looking at the city"}, {img:IMG("cityscape"),x:70,y:50,s:160,name:"Jerusalem at evening"}, {img:IMG("palmtree"),x:20,y:76,s:70,name:"A dropped palm branch"} ],
        line:"Jesus rode into Jerusalem and went to the temple. He looked around at everything. Then, since it was late, he went back out. The parade was over.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"emotion", shows:"Feel it: the shouting, the branches, the king arriving. And then quiet. Jesus looking around and walking out. He knew what the week would bring.", misses:"Feelings can’t hold both at once: the joy of Sunday and the sadness of Friday. The Bible holds them in one week. That’s why it’s called Holy." },
          { k:"faith",   shows:"Trust it: a king on a donkey is a king who won’t force you. He came gently, so that whoever follows him follows because they want to.", misses:"Trusting a gentle king is harder than cheering one. The same crowd that shouted Hosanna was quiet by Friday. Cheering is easy. Following takes the whole week." }
        ],
        grownAsk:"Could we wave something and shout Hosanna this Sunday, like they did?" }
    ],
    noticed:"A borrowed donkey, a road of coats, kids shouting Hosanna. Jesus came into the city like a king, but the gentle kind, on a donkey instead of a horse. The grown-ups wanted quiet. Jesus said even the stones would shout.",
    bigIdea:{ title:"A gentle king", body:"Jesus rode into Jerusalem on a borrowed donkey while the crowd shouted Hosanna. Not a war horse. A donkey. He came gently, so people could choose him. And he wanted the kids shouting." },
    talk:[ "Why did Jesus ride a donkey instead of a horse?", "What does Hosanna mean?", "Why did Jesus like the kids shouting?" ],
    calmNote:"Nothing scary here: a parade and a lot of shouting. This story opens Holy Week and stops before it gets sad; the last lens hints that the week turns hard, so kids aren’t surprised by The Easter Story. Jesus is a soft light on the donkey. The children in the temple are from Matthew 21:15–16."
  },

  /* ------------------------------------------------------------ THE ONE WHO CAME BACK */
  "ten-lepers": {
    page:"the-one-who-came-back.html",
    title:"The One Who Came Back", q:"Ten were healed. Why did only one say thank you?",
    ref:"Luke 17:11–19", theme:"kind", art:IMG("hearthands"),
    cover:"linear-gradient(135deg,#FFE0E8 0%,#F4A3BC 100%)", minutes:5,
    freescripture:"https://freescripture.org/stories/jesus-heals-ten-lepers/",
    verse:{ t:"“Were not all ten cleansed? Where then are the other nine?”", r:"Luke 17:17" },
    acts:[ {name:"Far off", img:IMG("mask")}, {name:"Healed", img:IMG("walk")}, {name:"Thank you", img:IMG("hearthands")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.road, speaker:PIP, pov:"Now YOU are one of the ten!",
        props:[ {img:IMG("mask"),x:22,y:60,s:140,name:"You, sick, standing far away"}, {img:IMG("crowd"),x:40,y:66,s:150,name:"Nine others, sick like you"}, {img:IMG("houses"),x:70,y:58,s:140,name:"A village you’re not allowed in"}, {img:IMG("glow"),x:88,y:40,s:120,name:"Jesus, on the road"} ],
        line:"Ten men had a skin disease. They had to live outside the village, away from their families, and shout “Unclean!” so nobody came near. Then Jesus walked by.",
        ask:"You’re not allowed to get close. What do you do?",
        choices:[ {img:IMG("shush"),label:"Stay quiet. He won’t want us near."}, {img:IMG("megaphone"),label:"Shout from far off: “Jesus, have pity on us!”"} ],
        taken:1, who:"The ten chose",
        same:"They shouted, all ten, from far away: “Jesus, Master, have pity on us!”",
        diff:"The ten shouted, from far away: “Jesus, Master, have pity on us!”",
        why:"They couldn’t come close. They could still call. Being far away doesn’t mean being out of reach.",
        trait:"courage", grownAsk:"When have you felt left out, like you weren’t allowed in?" },

      { type:"choice", act:1, bg:BG.road, speaker:PIP, pov:"Now YOU are still one of the ten!",
        props:[ {img:IMG("mask"),x:24,y:60,s:140,name:"You, still sick"}, {img:IMG("glow"),x:56,y:44,s:150,name:"Jesus"}, {img:IMG("priest"),x:84,y:62,s:130,name:"The priests, far away in town"} ],
        line:"Jesus didn’t touch them. He said, “Go, show yourselves to the priests.” Only priests could say you were well again. But the men weren’t well yet.",
        ask:"You’re still sick. Jesus says go. What do you do?",
        choices:[ {img:IMG("think"),label:"Wait until I’m healed, then go"}, {img:IMG("walk"),label:"Go now, still sick"} ],
        taken:1, who:"The ten chose",
        same:"They went, still sick. And as they went, they were healed. On the road, between here and there.",
        diff:"The ten went, still sick. And as they went, they were healed. On the road, between here and there.",
        why:"The healing happened while they were obeying, not before. If they’d waited to be well first, they’d still be waiting.",
        trait:"loyalty", grownAsk:"Have you ever had to start something before you felt ready?" },

      { type:"choice", act:2, bg:BG.road, speaker:PIP, pov:"Now YOU are healed!",
        props:[ {img:IMG("walk"),x:30,y:62,s:150,name:"You, healed, on the road to town"}, {img:IMG("houses"),x:70,y:56,s:140,name:"Home, your family, the priests, all ahead"}, {img:IMG("glow"),x:10,y:40,s:100,name:"Jesus, back there"} ],
        line:"Ten men looked at their arms. Clean. Healed. Home was ahead of them. Their families. The priests who would say “you can come back.”",
        ask:"You’re healed. Everything you want is ahead. Jesus is behind. What do you do?",
        choices:[ {img:IMG("manrun"),label:"Run home. Say thanks later."}, {img:IMG("pointup"),label:"Turn around first"} ],
        taken:null, who:"",
        same:"Nine ran on. One turned around. He came back shouting praise to God, and threw himself at Jesus’ feet, and said thank you.",
        diff:"Nine ran on. One turned around. He came back shouting praise to God, and threw himself at Jesus’ feet, and said thank you.",
        why:"And he was a Samaritan, a foreigner, the kind of person the other nine wouldn’t normally even talk to. The outsider was the one who came back.",
        trait:"humility", grownAsk:"When something good happens, who do you thank first?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("glow"),x:34,y:44,s:160,name:"Jesus"}, {img:IMG("kneel"),x:62,y:68,s:140,name:"The one who came back"}, {img:IMG("hearthands"),x:84,y:36,s:90,name:"Thank you"} ],
        line:"Jesus asked, “Weren’t all ten healed? Where are the other nine? Did only this foreigner come back to give thanks to God?”",
        ask:"Nine out of ten didn’t come back. How do you want to look at that?",
        lenses:[
          { k:"reason",  shows:"Think it through: the nine weren’t bad. They did what Jesus said. They went to the priests. They just forgot the person who sent them.", misses:"Reason can excuse the nine all day. Jesus still asked where they were. Doing the task isn’t the same as remembering who gave it." },
          { k:"emotion", shows:"Feel it: the nine were overjoyed. Running home. That’s a good feeling. The one who came back felt it too, and felt something more: thankful.", misses:"Being happy and being thankful can feel the same from the inside. The difference shows up in your feet: which way they turn." }
        ],
        grownAsk:"Why do you think the other nine didn’t come back?" },

      { type:"lens", act:2, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("kneel"),x:30,y:64,s:140,name:"The Samaritan, at Jesus’ feet"}, {img:IMG("glow"),x:60,y:44,s:150,name:"Jesus"}, {img:IMG("sparkles"),x:84,y:30,s:90,name:"Made well"} ],
        line:"Then Jesus said to him, “Rise and go. Your faith has made you well.” All ten were healed. Only one was told that.",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"language", shows:"Name it: ten were “healed.” One was “made well.” Different words. The one who came back got something the other nine didn’t: being whole, not just fixed.", misses:"We don’t know exactly what the second word means. The Bible doesn’t explain. But the one who said thank you went home with more. That much is clear." },
          { k:"faith",    shows:"Trust it: the Samaritan didn’t belong, by the rules of the day. He’s the one Jesus praised. Thank you is a door anyone can walk through.", misses:"Trusting that doesn’t mean the other nine were thrown out. They were healed too. Jesus gives to people who never come back. He just wishes they would." }
        ],
        grownAsk:"Could we each say one thing we’re thankful for, right now, out loud?" }
    ],
    noticed:"Ten called out. Ten went. Ten were healed. Nine ran home. One turned around, and he was the one nobody expected. Jesus noticed who came back, and he noticed who didn’t. Thank you is the shortest way back to him.",
    bigIdea:{ title:"Turn around first", body:"Ten men were healed on the road. Nine kept running. One turned around to say thank you, and he was the outsider. Jesus asked where the others were. Saying thank you isn’t extra. It’s how you come back." },
    talk:[ "Why couldn’t the ten men come close?", "Why did only one come back?", "What could we say thank you for today, before we run off?" ],
    calmNote:"Nothing scary here. The men’s skin disease is told plainly: it meant living outside the village and shouting “unclean.” We don’t show sores; a mask stands for being kept apart. Luke 17:11–19 is the whole story; nothing is left out."
  },

  /* ------------------------------------------------------------ DANIEL */
  "daniel": {
    page:"daniel-and-the-lions.html",
    title:"Daniel and the Lions", q:"Would you keep praying if it were against the rules?",
    ref:"Daniel 6", theme:"brave", art:IMG("lion"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#D9944A 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/daniel-in-the-lions-den/",
    verse:{ t:"“My God sent His angel and shut the mouths of the lions. They have not hurt me…”", r:"Daniel 6:22" },
    acts:[ {name:"The Rule", img:IMG("scroll")}, {name:"The Window", img:IMG("window")}, {name:"The Den", img:IMG("lion")}, {name:"The Morning", img:IMG("sun")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.palace, speaker:PIP,
        props:[ {img:IMG("daniel"),x:24,y:58,s:170,name:"Daniel, honest and hard-working"}, {img:IMG("darius"),x:52,y:54,s:170,name:"King Darius"}, {img:IMG("officials"),x:80,y:60,s:150,name:"The other officials, jealous"} ],
        line:"Daniel worked for King Darius. He was so honest and so good at his job that the king planned to put him in charge of everything.",
        ask:"How do you want to look at the other officials?",
        lenses:[
          { k:"emotion", shows:"Feel it: the other officials were jealous. Jealousy is the sour feeling that someone else got what you wanted.", misses:"Jealousy only looks at the other person. It never asks, “What could I do better?”" },
          { k:"reason",  shows:"Think it through: they searched and searched for something Daniel did wrong, and found nothing at all.", misses:"Their thinking was clever, but aimed the wrong way. They used it to trap someone instead of to help." }
        ],
        grownAsk:"What do you do when you feel jealous of someone?" },

      { type:"choice", act:0, bg:BG.palace, speaker:{img:IMG("officials"),name:"The jealous officials"}, pov:"Now YOU are King Darius!",
        props:[ {img:IMG("darius"),x:22,y:54,s:170,name:"You, King Darius"}, {img:IMG("scroll"),x:46,y:62,s:110,name:"A new law"}, {img:IMG("ring"),x:60,y:44,s:70,name:"Your royal ring, to seal it"}, {img:IMG("officials"),x:80,y:58,s:150,name:"The officials, smiling"} ],
        line:"O king, make a new law! For thirty days, nobody may pray to any god or person except you. Anyone who does goes to the lions!",
        ask:"Everyone says it’s a great idea. Will you sign it?",
        choices:[ {img:IMG("think"),label:"Ask some questions first"}, {img:IMG("scroll"),label:"Sign it"} ],
        taken:1, who:"King Darius chose",
        same:"King Darius signed it too.",
        diff:"King Darius signed it.",
        why:"He didn’t notice the trap. And in that kingdom, once the king signed a law, nobody could change it, not even the king.",
        trait:"restraint", grownAsk:"Why is it smart to ask questions before you agree to something?" },

      { type:"choice", act:1, bg:BG.home, speaker:PIP, pov:"Now YOU are Daniel!",
        props:[ {img:IMG("daniel"),x:26,y:58,s:170,name:"You, Daniel"}, {img:IMG("window"),x:58,y:40,s:130,name:"Your window, facing Jerusalem"}, {img:IMG("houses"),x:84,y:64,s:100,name:"Home, far away"} ],
        line:"Daniel heard about the new law. He went home to his upstairs room, where the windows faced Jerusalem, the city he loved.",
        ask:"Praying to God is against the law now. What do you do?",
        choices:[ {img:IMG("lock"),label:"Pray in secret, windows shut"}, {img:IMG("window"),label:"Pray like always"} ],
        taken:1, who:"Daniel chose",
        same:"Daniel prayed like always too!",
        diff:"Daniel prayed like always.",
        why:"Three times a day he knelt down, prayed and thanked God, just as he had always done. He didn’t hide, and he didn’t show off.",
        trait:"courage", grownAsk:"What would you keep doing, even if it got hard?" },

      { type:"lens", act:1, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("kneel"),x:34,y:60,s:160,name:"Daniel, praying"}, {img:IMG("window"),x:62,y:38,s:120,name:"The open window"}, {img:IMG("heart"),x:84,y:56,s:100,name:"Thank you, God"} ],
        line:"Daniel had prayed this way for years. When everything changed around him, he didn’t change his habit. He kept talking to God.",
        ask:"How do you want to look at Daniel’s praying?",
        lenses:[
          { k:"memory", shows:"Remember it: good habits are like paths. The more often you walk them, the easier they are to find in the dark.", misses:"Habits can turn into autopilot, things we do without thinking. They help most when we still mean them." },
          { k:"faith",  shows:"Trust it: Daniel trusted God more than he feared the king’s law.", misses:"Trusting didn’t promise Daniel a safe ending. He prayed not knowing what would happen next." }
        ],
        grownAsk:"What habits help you when you’re scared?" },

      { type:"choice", act:2, bg:BG.dusk, speaker:{img:IMG("darius"),name:"King Darius"}, pov:"Now YOU are King Darius!",
        props:[ {img:IMG("darius"),x:24,y:54,s:170,name:"You, King Darius, very upset"}, {img:IMG("daniel"),x:52,y:58,s:150,name:"Daniel"}, {img:IMG("officials"),x:78,y:60,s:130,name:"The officials"}, {img:IMG("lion"),x:90,y:36,s:80,name:"The lions’ den",calmHide:true} ],
        line:"Oh no. Daniel is my best helper, and my own law says he must go to the lions. I tried all day to find a way out.",
        ask:"The law can’t be changed. What do you say to Daniel?",
        choices:[ {img:IMG("shrug"),label:"Nothing at all"}, {img:IMG("pray"),label:"“May your God save you”"} ],
        taken:1, who:"King Darius chose",
        same:"That’s what the king said too.",
        diff:"The king hoped Daniel’s God would save him.",
        why:"He said, “May your God, whom you serve continually, deliver you!” Then Daniel was put in the den, and a stone was rolled over the opening.",
        trait:"mercy", grownAsk:"Why do you think the king hoped Daniel’s God would help?" },

      { type:"lens", act:2, bg:BG.night, speaker:PIP,
        props:[ {img:IMG("lion"),x:22,y:62,s:120,name:"A lion",calmHide:true}, {img:IMG("daniel"),x:50,y:60,s:140,name:"Daniel"}, {img:IMG("glow"),x:50,y:30,s:100,name:"God’s angel"}, {img:IMG("lion"),x:80,y:62,s:120,name:"Another lion",calmHide:true} ],
        line:"All night long, Daniel was in the den with the lions. And all night long, back at the palace, the king couldn’t sleep.",
        calmLine:"All night long, Daniel was in the den. And all night long, back at the palace, the king couldn’t sleep.",
        ask:"How do you want to look at that long night?",
        lenses:[
          { k:"sense",       shows:"See it: the king saw the stone, the seal and the dark den. Everything his eyes saw said Daniel was lost.", misses:"Nobody could see inside the den. The most important thing was happening where no eyes could look." },
          { k:"imagination", shows:"Imagine it: a dark den, big lions and a heavy stone. It’s okay if imagining it feels a bit scary.", misses:"Imagination can only picture the lions. It can’t picture what God was doing in the dark." }
        ],
        grownAsk:"What helps you at night when you feel worried?" },

      { type:"choice", act:3, bg:BG.dawn, speaker:{img:IMG("daniel"),name:"Daniel"}, pov:"Now YOU are King Darius!",
        props:[ {img:IMG("darius"),x:22,y:54,s:160,name:"You, the king, running"}, {img:IMG("rock"),x:48,y:66,s:120,name:"The stone"}, {img:IMG("daniel"),x:70,y:58,s:150,name:"Daniel, without a scratch"}, {img:IMG("lion"),x:90,y:66,s:90,name:"A lion with its mouth shut"} ],
        line:"O king, may you live forever! My God sent his angel and shut the lions’ mouths. They have not hurt me.",
        ask:"Daniel is safe! What do you do?",
        choices:[ {img:IMG("party"),label:"Pull him out and celebrate"}, {img:IMG("zip"),label:"Pretend nothing happened"} ],
        taken:0, who:"King Darius chose",
        same:"That’s what the king did!",
        diff:"The king pulled Daniel out, overjoyed.",
        why:"There wasn’t a single scratch on Daniel, because he had trusted in his God. The king was overjoyed.",
        trait:"loyalty", grownAsk:"How do you think the king felt when he heard Daniel’s voice?" },

      { type:"lens", act:3, bg:BG.dawn, speaker:{img:IMG("darius"),name:"King Darius"},
        props:[ {img:IMG("darius"),x:26,y:54,s:170,name:"King Darius"}, {img:IMG("scroll"),x:52,y:62,s:110,name:"A letter to every nation"}, {img:IMG("daniel"),x:78,y:58,s:150,name:"Daniel"} ],
        line:"Everyone in my kingdom must honor the God of Daniel. He is the living God. He rescues and he saves!",
        ask:"How do you want to look at the ending?",
        lenses:[
          { k:"language",  shows:"Name it: the king called God “the living God.” Not a statue, not a law. Someone alive, who acts.", misses:"Words about God can be true and still too small. Even a king’s best words can’t hold all of who God is." },
          { k:"intuition", shows:"Gut feeling: deep down, the king hoped Daniel’s God was real, even before the morning came.", misses:"Hoping isn’t the same as knowing. The king still had to run to the den at dawn to find out." }
        ],
        grownAsk:"Who could you tell about something good God has done?" }
    ],
    noticed:"Daniel didn’t argue, hide or make a speech. He just kept doing the right thing, three times a day, out in the open. Sometimes that’s the bravest thing of all.",
    bigIdea:{ title:"Keep doing what’s right", body:"Daniel didn’t stop praying when it got hard. Being brave can mean quietly keeping on, even when others don’t like it." },
    talk:[ "What would you keep doing, even if others didn’t like it?", "Why were the officials so jealous of Daniel?", "How did the king change by the end?" ],
    calmNote:"This kids’ version ends when Daniel is lifted out safe and the king praises God. It leaves out what happened to the accusers (Daniel 6:24). Calm mode hides the lions in the den."
  },

  /* ------------------------------------------------------------ JOSEPH, PART 1 */
  "joseph-1": {
    page:"joseph-part-1.html", next:"joseph-2",
    title:"Joseph, Part 1: The Dreamer", q:"What do you do when life isn’t fair?",
    ref:"Genesis 37–41", theme:"feelings", art:IMG("coat"),
    cover:"linear-gradient(135deg,#FFE0E8 0%,#B98BE0 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/joseph-and-his-brothers/",
    verse:{ t:"“…the Lord was with him and extended kindness to him…”", r:"Genesis 39:21" },
    acts:[ {name:"The Coat", img:IMG("coat")}, {name:"The Pit", img:IMG("hole")}, {name:"The Prison", img:IMG("lock")}, {name:"The Palace", img:IMG("pharaoh")} ],
    scenes:[
      { type:"lens", act:0, bg:BG.field, speaker:PIP,
        props:[ {img:IMG("jacob"),x:20,y:56,s:150,name:"Jacob, the dad"}, {img:IMG("josephj"),x:44,y:58,s:150,name:"Joseph, the favorite"}, {img:IMG("coat"),x:62,y:44,s:100,name:"A robe of many colors"}, {img:IMG("brothers"),x:84,y:58,s:140,name:"Joseph’s big brothers"} ],
        line:"Jacob had twelve sons, but Joseph was his favorite. He gave Joseph a beautiful robe of many colors. His brothers couldn’t say one kind word to him.",
        ask:"How do you want to look at the brothers’ feelings?",
        lenses:[
          { k:"emotion", shows:"Feel it: the brothers felt jealous and left out. Their dad loved Joseph most, and everybody knew it.", misses:"Feelings grow when you feed them. Jealousy that gets fed every day can turn into hate." },
          { k:"sense",   shows:"See it: every time the brothers looked at that bright robe, they saw who Dad liked best.", misses:"Eyes see the robe. They can’t see what Joseph felt, or whether he knew how much it hurt." }
        ],
        grownAsk:"What does it feel like when someone seems to get more than you?" },

      { type:"choice", act:0, bg:BG.field, speaker:{img:IMG("josephj"),name:"Joseph"}, pov:"Now YOU are Joseph!",
        props:[ {img:IMG("josephj"),x:22,y:58,s:160,name:"You, Joseph"}, {img:IMG("thought"),x:46,y:34,s:100,name:"A dream"}, {img:IMG("sun"),x:64,y:28,s:80,name:"The sun"}, {img:IMG("moon"),x:78,y:30,s:70,name:"The moon"}, {img:IMG("star"),x:90,y:40,s:60,name:"Eleven stars"}, {img:IMG("rice"),x:72,y:68,s:100,name:"Bundles of grain"} ],
        line:"Listen to this dream! Your bundles of grain all bowed down to mine. Then the sun, the moon and eleven stars bowed down to me!",
        ask:"Your brothers already feel jealous. What do you do with your dreams?",
        choices:[ {img:IMG("zip"),label:"Keep them to myself"}, {img:IMG("megaphone"),label:"Tell everyone"} ],
        taken:1, who:"Joseph chose",
        same:"Joseph told them too.",
        diff:"Joseph told everyone.",
        why:"His brothers hated him even more. Even his father scolded him, but Jacob kept thinking about those dreams.",
        trait:"restraint", grownAsk:"Is there a kind way to share good news when others feel left out?" },

      { type:"choice", act:1, bg:BG.far, speaker:{img:IMG("brothers"),name:"Joseph’s brothers"}, pov:"Now YOU are Reuben, the oldest brother!",
        props:[ {img:IMG("reuben"),x:20,y:56,s:150,name:"You, Reuben"}, {img:IMG("brothers"),x:44,y:58,s:140,name:"The other brothers"}, {img:IMG("hole"),x:64,y:72,s:110,name:"An empty pit"}, {img:IMG("josephj"),x:86,y:50,s:100,name:"Joseph, far away, coming closer"} ],
        line:"Here comes that dreamer! Let’s get rid of him. Then we’ll see what becomes of his dreams!",
        ask:"Your brothers have a terrible plan. What do you do?",
        choices:[ {img:IMG("shrug"),label:"Go along with it"}, {img:IMG("shield"),label:"Try to save Joseph"} ],
        taken:1, who:"Reuben chose",
        same:"Reuben tried to save him too!",
        diff:"Reuben tried to save him.",
        why:"Reuben said, “Don’t hurt him. Just put him in this empty pit.” He secretly planned to come back and take Joseph home.",
        trait:"courage", grownAsk:"What can you do when friends want to do something mean?" },

      { type:"lens", act:1, bg:BG.far, speaker:PIP,
        props:[ {img:IMG("hole"),x:20,y:72,s:110,name:"The empty pit"}, {img:IMG("camel"),x:44,y:60,s:140,name:"Traders on their way to Egypt"}, {img:IMG("coin"),x:64,y:66,s:80,name:"Twenty silver coins"}, {img:IMG("coat"),x:84,y:52,s:100,name:"Joseph’s robe"} ],
        line:"But while Reuben was away, the other brothers sold Joseph to traders for twenty silver coins. Then they took his robe home to their father.",
        ask:"How do you want to look at what the brothers told their dad?",
        lenses:[
          { k:"language", shows:"Name it: the brothers said, “We found this robe.” Every word was true, but together the words told a lie.", misses:"Words can be true and still trick someone. Honesty means making sure people understand what really happened." },
          { k:"memory",   shows:"Remember it: Jacob held the robe and remembered his son. He was so sad that nobody could comfort him.", misses:"Jacob remembered Joseph, but what he believed was wrong. Joseph was alive, far away in Egypt." }
        ],
        grownAsk:"Can you trick someone without saying anything false?" },

      { type:"choice", act:2, bg:BG.night, speaker:PIP, pov:"Now YOU are Joseph!",
        props:[ {img:IMG("josephj"),x:26,y:58,s:160,name:"You, Joseph"}, {img:IMG("lock"),x:52,y:46,s:100,name:"A prison door"}, {img:IMG("hearthands"),x:76,y:58,s:110,name:"Helping the other prisoners"} ],
        line:"In Egypt, Joseph worked hard as a servant. Then someone told a lie about him, and he was put in prison for something he didn’t do.",
        ask:"It isn’t fair! What do you do in prison?",
        choices:[ {img:IMG("steam"),label:"Give up and stay angry"}, {img:IMG("hearthands"),label:"Keep working and helping"} ],
        taken:1, who:"Joseph chose",
        same:"Joseph kept going too!",
        diff:"Joseph kept working and helping.",
        why:"The Bible says the Lord was with Joseph, even in prison. Soon the warden put him in charge of all the other prisoners.",
        trait:"loyalty", grownAsk:"What helps you keep going when something isn’t fair?" },

      { type:"choice", act:3, bg:BG.palace, speaker:{img:IMG("pharaoh"),name:"Pharaoh, king of Egypt"},
        props:[ {img:IMG("pharaoh"),x:24,y:54,s:170,name:"Pharaoh"}, {img:IMG("cow"),x:50,y:64,s:100,name:"Seven fat cows, seven thin cows"}, {img:IMG("rice"),x:66,y:66,s:90,name:"Seven full ears of grain, seven dry ones"}, {img:IMG("josephj"),x:86,y:58,s:140,name:"Joseph, out of prison"} ],
        line:"I had a dream, and nobody can tell me what it means. I hear that you can explain dreams.",
        ask:"This is your big chance! What do you say?",
        choices:[ {img:IMG("star"),label:"Yes, I’m great at dreams!"}, {img:IMG("pray"),label:"I can’t, but God can"} ],
        taken:1, who:"Joseph chose",
        same:"Joseph said that too!",
        diff:"Joseph gave God the credit.",
        why:"He said, “I cannot do it, but God will give Pharaoh an answer.” The dream meant seven years of plenty, then seven hungry years.",
        trait:"humility", grownAsk:"Why do you think Joseph gave God the credit?" },

      { type:"lens", act:3, bg:BG.palace, speaker:PIP,
        props:[ {img:IMG("pharaoh"),x:22,y:54,s:150,name:"Pharaoh"}, {img:IMG("josephj"),x:48,y:56,s:160,name:"Joseph, ruler of Egypt"}, {img:IMG("rice"),x:74,y:64,s:110,name:"Grain, stored up"}, {img:IMG("crown"),x:48,y:28,s:70,name:"In charge of all Egypt"} ],
        line:"Pharaoh put Joseph in charge of all Egypt. For seven years Joseph stored up grain, so there would be food when the hungry years came.",
        ask:"How do you want to look at Joseph’s story so far?",
        lenses:[
          { k:"faith",  shows:"Trust it: in the pit, in prison and in the palace, the Bible keeps saying the same thing: God was with Joseph.", misses:"Trusting God didn’t stop the hard parts from happening. Joseph waited years for things to change." },
          { k:"reason", shows:"Think it through: seven years of plenty, then seven of hunger. So save now, eat later. Step, step, step.", misses:"Good planning saved Egypt. But Joseph still had a hard question waiting: what about his brothers?" }
        ],
        grownAsk:"Where do you think God was during the hardest parts of Joseph’s story?" }
    ],
    noticed:"Joseph went from favorite son to the pit, to servant, to prisoner, to ruler of Egypt. In every place, good or bad, the Bible says the same thing: God was with him.",
    bigIdea:{ title:"God is with you in the hard parts", body:"Life wasn’t fair to Joseph. But he kept doing good, and God was with him all the way. And his brothers? That’s Part 2." },
    talk:[ "What wasn’t fair in Joseph’s story?", "How did Joseph keep going in prison?", "What do you think Joseph will do if he sees his brothers again?" ],
    calmNote:"Part 1 of 2. It leaves out why Joseph was put in prison (Genesis 39:7–20), saying only that someone lied about him."
  },

  /* ------------------------------------------------------------ JOSEPH, PART 2 */
  "joseph-2": {
    page:"joseph-part-2.html", prev:"joseph-1",
    title:"Joseph, Part 2: The Brothers Come Back", q:"Can you forgive someone who hurt you?",
    ref:"Genesis 42–50", theme:"home", art:IMG("brothers"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#B98BE0 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/joseph-and-his-brothers/",
    verse:{ t:"“As for you, what you intended against me for evil, God intended for good, in order to accomplish a day like this—to preserve the lives of many people.”", r:"Genesis 50:20" },
    acts:[ {name:"The Hunger", img:IMG("rice")}, {name:"The Test", img:IMG("cup")}, {name:"The Secret", img:IMG("tears")}, {name:"The Family", img:IMG("hugface")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.palace, speaker:PIP, pov:"Now YOU are Joseph!",
        props:[ {img:IMG("josephj"),x:24,y:56,s:170,name:"You, Joseph, ruler of Egypt"}, {img:IMG("bow"),x:52,y:66,s:110,name:"Ten men, bowing"}, {img:IMG("brothers"),x:76,y:58,s:140,name:"Your brothers! They don’t know it’s you."}, {img:IMG("rice"),x:90,y:70,s:80,name:"Grain to buy"} ],
        line:"The hungry years came. One day, ten men bowed down to Joseph to buy grain. It was his brothers! They didn’t recognize him.",
        ask:"The brothers who hurt you are bowing to you. What do you do?",
        choices:[ {img:IMG("speech"),label:"Tell them who you are"}, {img:IMG("think"),label:"Wait to see if they’ve changed"} ],
        taken:1, who:"Joseph chose",
        same:"Joseph waited too.",
        diff:"Joseph waited to see.",
        why:"He spoke to them like a stranger, to test them. Then he turned away and cried where they couldn’t see.",
        trait:"restraint", grownAsk:"Why do you think Joseph didn’t tell them right away?" },

      { type:"lens", act:0, bg:BG.palace, speaker:{img:IMG("brothers"),name:"Joseph’s brothers"},
        props:[ {img:IMG("brothers"),x:28,y:58,s:150,name:"The brothers, whispering"}, {img:IMG("josephtears"),x:68,y:56,s:160,name:"Joseph, listening, with secret tears"} ],
        line:"This is happening because of what we did to Joseph. We saw how scared he was when he begged us, and we wouldn’t listen.",
        ask:"The brothers didn’t know Joseph understood every word. How do you want to look at them?",
        lenses:[
          { k:"memory",  shows:"Remember it: after all those years, the brothers still remembered Joseph begging them for help.", misses:"Remembering a wrong is a start. Being sorry means doing something different next time." },
          { k:"emotion", shows:"Feel it: guilt is the heavy feeling of knowing you did wrong. The brothers had carried it for years.", misses:"Guilt can push you to change, or just make you miserable. It depends what you do with it." }
        ],
        grownAsk:"What can you do when you feel guilty about something?" },

      { type:"choice", act:1, bg:BG.palace, speaker:{img:IMG("josephj"),name:"Joseph"}, pov:"Now YOU are Judah, one of the brothers!",
        props:[ {img:IMG("judah"),x:20,y:56,s:150,name:"You, Judah"}, {img:IMG("benjamin"),x:42,y:60,s:130,name:"Benjamin, the youngest brother"}, {img:IMG("cup"),x:62,y:66,s:80,name:"Joseph’s silver cup, found in Benjamin’s sack!"}, {img:IMG("josephj"),x:84,y:56,s:150,name:"Joseph"} ],
        line:"My silver cup was in Benjamin’s sack! He must stay here as my servant. The rest of you may go home to your father.",
        ask:"Years ago, you sold one brother. Now you could leave another behind. What do you do?",
        choices:[ {img:IMG("walk"),label:"Go home without him"}, {img:IMG("shield"),label:"Offer to stay instead"} ],
        taken:1, who:"Judah chose",
        same:"Judah offered to stay too!",
        diff:"Judah offered to stay instead.",
        why:"Judah said, “Please let me stay as your servant instead of the boy. How can I go back to my father without him?”",
        trait:"loyalty", grownAsk:"How did Judah show that he had changed?" },

      { type:"choice", act:2, bg:BG.palace, speaker:{img:IMG("josephj"),name:"Joseph"}, pov:"Now YOU are Joseph!",
        props:[ {img:IMG("josephtears"),x:30,y:56,s:170,name:"You, Joseph, crying at last"}, {img:IMG("brothers"),x:74,y:58,s:150,name:"Your brothers, very scared"} ],
        line:"Send everyone out! … I am Joseph, your brother, the one you sold into Egypt!",
        ask:"Your brothers are terrified. You have all the power. What do you do?",
        choices:[ {img:IMG("steam"),label:"Get back at them"}, {img:IMG("hugface"),label:"Hug them"} ],
        taken:1, who:"Joseph chose",
        same:"Joseph hugged them too!",
        diff:"Joseph hugged them.",
        why:"He cried so loudly that the whole palace heard. He hugged Benjamin and kissed all his brothers. Then, at last, they talked.",
        trait:"mercy", grownAsk:"Is forgiving someone the same as saying what they did was okay?" },

      { type:"lens", act:2, bg:BG.palace, speaker:{img:IMG("josephj"),name:"Joseph"},
        props:[ {img:IMG("josephj"),x:28,y:56,s:160,name:"Joseph"}, {img:IMG("sparkles"),x:52,y:30,s:90,name:"God, at work all along"}, {img:IMG("brothers"),x:76,y:58,s:140,name:"The brothers"} ],
        line:"Don’t be upset or angry with yourselves for selling me here. God sent me ahead of you to save lives.",
        ask:"How do you want to look at Joseph’s forgiveness?",
        lenses:[
          { k:"faith",       shows:"Trust it: Joseph believed God had been working the whole time, even through the worst thing that ever happened to him.", misses:"Trusting God didn’t make what the brothers did okay. Joseph still called it what it was: “you sold me.”" },
          { k:"imagination", shows:"Imagine it: what would you want to say to brothers who did that? Now imagine saying the kindest thing instead.", misses:"Imagining forgiveness is easier than doing it. It took Joseph years, and many tears, to get there." }
        ],
        grownAsk:"Why do you think forgiving can take a long time?" },

      { type:"choice", act:3, bg:BG.home, speaker:PIP, pov:"Now YOU are Jacob, the dad!",
        props:[ {img:IMG("jacob"),x:24,y:56,s:170,name:"You, Jacob"}, {img:IMG("brothers"),x:50,y:60,s:130,name:"Your sons, back from Egypt"}, {img:IMG("donkey"),x:76,y:62,s:130,name:"Donkeys and wagons for the trip"} ],
        line:"The brothers came home and told their father, “Joseph is alive! He’s ruler over all Egypt!” At first, Jacob couldn’t believe it.",
        ask:"The son you thought was gone is alive! What do you do?",
        choices:[ {img:IMG("home"),label:"Stay home"}, {img:IMG("walk"),label:"Go to Egypt to see him"} ],
        taken:1, who:"Jacob chose",
        same:"Jacob went to Egypt too!",
        diff:"Jacob went to Egypt.",
        why:"Jacob traveled all the way to Egypt. When Joseph saw his father, he threw his arms around him and cried for a long time.",
        trait:"courage", grownAsk:"Who would you travel a long way to see?" },

      { type:"lens", act:3, bg:BG.home, speaker:{img:IMG("josephj"),name:"Joseph"},
        props:[ {img:IMG("josephj"),x:24,y:56,s:160,name:"Joseph"}, {img:IMG("heart"),x:48,y:40,s:100,name:"Forgiveness"}, {img:IMG("brothers"),x:74,y:58,s:150,name:"The brothers, still worried"} ],
        line:"Don’t be afraid. You intended to harm me, but God intended it for good, to save many lives. I will take care of you and your children.",
        ask:"Years later, the brothers still worried. How do you want to look at the whole story?",
        lenses:[
          { k:"language",  shows:"Name it: Joseph used one word twice: intended, which means planned. The brothers intended harm. God intended good.", misses:"Joseph didn’t pretend the bad part was good. He named both, honestly, side by side." },
          { k:"intuition", shows:"Gut feeling: the brothers’ guilt told them Joseph must secretly want to get even with them.", misses:"Their gut was wrong. Joseph had already forgiven them. Sometimes our fears are louder than the truth." }
        ],
        grownAsk:"Is there someone you need to forgive, or ask to forgive you?" }
    ],
    noticed:"Joseph had every reason, and all the power, to get even. Instead he cried, hugged and fed the brothers who sold him. Forgiveness didn’t erase what happened. It changed what happened next.",
    bigIdea:{ title:"Forgiveness changes what comes next", body:"Joseph’s brothers did something terrible, and Joseph forgave them. Forgiving isn’t pretending it didn’t hurt. It’s choosing what happens next." },
    talk:[ "Is forgiving the same as saying it was okay?", "How could Joseph tell his brothers had changed?", "Is there someone you need to forgive, or ask to forgive you?" ],
    calmNote:"Part 2 of 2. Joseph’s tests of his brothers are shortened. Forgiving someone never means a child has to stay close to a person who isn’t safe; that’s worth saying out loud with older children."
  },

  /* ------------------------------------------------------------ ZACCHAEUS */
  "zacchaeus": {
    page:"zacchaeus.html",
    title:"Zacchaeus Climbs a Tree", q:"Can someone really change?",
    ref:"Luke 19:1–10", theme:"kind", art:IMG("tree"),
    cover:"linear-gradient(135deg,#E0F5D6 0%,#E8B95A 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/zacchaeus/",
    verse:{ t:"“For the Son of Man came to seek and to save the lost.”", r:"Luke 19:10" },
    acts:[ {name:"The Crowd", img:IMG("brothers")}, {name:"The Tree", img:IMG("tree")}, {name:"The Dinner", img:IMG("bread")}, {name:"The Change", img:IMG("coin")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.city, speaker:PIP, pov:"Now YOU are Zacchaeus!",
        props:[ {img:IMG("zacchaeus"),x:20,y:64,s:120,name:"You, Zacchaeus. Not very tall."}, {img:IMG("brothers"),x:48,y:54,s:170,name:"A big crowd, in the way"}, {img:IMG("glow"),x:66,y:30,s:80,name:"Jesus, somewhere up ahead"}, {img:IMG("tree"),x:86,y:48,s:170,name:"A sycamore tree"} ],
        line:"Jesus was coming to Jericho, and Zacchaeus wanted to see him. But Zacchaeus was short, and the crowd was in the way.",
        ask:"You can’t see over all these people! What do you do?",
        choices:[ {img:IMG("shrug"),label:"Give up and go home"}, {img:IMG("tree"),label:"Climb a tree"} ],
        taken:1, who:"Zacchaeus chose",
        same:"Zacchaeus climbed a tree too!",
        diff:"Zacchaeus climbed a tree!",
        why:"He ran ahead and climbed a sycamore tree. A grown-up, rich man, up a tree! He really wanted to see Jesus.",
        trait:"humility", grownAsk:"What would you be willing to look a bit silly for?" },

      { type:"lens", act:0, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("officials"),x:22,y:60,s:150,name:"Grumbling neighbors"}, {img:IMG("zacchaeus"),x:54,y:32,s:100,name:"Zacchaeus, up the tree"}, {img:IMG("tree"),x:54,y:56,s:200,name:"The tree"}, {img:IMG("moneybag"),x:84,y:64,s:100,name:"Lots of money"} ],
        line:"Nobody in Jericho liked Zacchaeus. He was a chief tax collector, and people said he took more money than he should.",
        ask:"How do you want to look at Zacchaeus?",
        lenses:[
          { k:"language", shows:"Name it: people had a label for him: “sinner.” Once a label sticks, it’s hard to see anything else.", misses:"A label says what someone did. It can’t say who that person might become." },
          { k:"sense",    shows:"See it: everyone could see his big house and his money. They knew where some of it came from.", misses:"Eyes see the money. They can’t see whether someone is lonely, or ready to change." }
        ],
        grownAsk:"Has anyone ever given you a label that didn’t feel fair?" },

      { type:"choice", act:1, bg:BG.sky, speaker:{img:IMG("glow"),name:"Jesus"}, pov:"Now YOU are Zacchaeus!",
        props:[ {img:IMG("tree"),x:46,y:52,s:240,name:"The sycamore tree"}, {img:IMG("zacchaeus"),x:50,y:30,s:100,name:"You, hiding in the leaves"}, {img:IMG("glow"),x:80,y:66,s:100,name:"Jesus, looking up"}, {img:IMG("brothers"),x:16,y:66,s:120,name:"The crowd"} ],
        line:"Zacchaeus, hurry down! I must stay at your house today.",
        ask:"Jesus knows your name! He wants to come to your house. What do you do?",
        choices:[ {img:IMG("zip"),label:"Stay hidden in the leaves"}, {img:IMG("run"),label:"Hurry down"} ],
        taken:1, who:"Zacchaeus chose",
        same:"Zacchaeus hurried down too!",
        diff:"Zacchaeus hurried down.",
        why:"He climbed down as fast as he could and welcomed Jesus, full of joy.",
        trait:"courage", grownAsk:"How do you think it felt when Jesus called his name?" },

      { type:"choice", act:1, bg:BG.city, speaker:{img:IMG("officials"),name:"The grumbling crowd"}, pov:"Now YOU are in the crowd!",
        props:[ {img:IMG("officials"),x:22,y:58,s:150,name:"Grumbling people"}, {img:IMG("brothers"),x:48,y:58,s:140,name:"More grumbling people"}, {img:IMG("zacchaeus"),x:72,y:60,s:110,name:"Zacchaeus, very happy"}, {img:IMG("glow"),x:88,y:44,s:80,name:"Jesus"} ],
        line:"Jesus is going to be the guest of a sinner!",
        ask:"Everyone around you is grumbling. What do you do?",
        choices:[ {img:IMG("steam"),label:"Grumble along with them"}, {img:IMG("think"),label:"Wait and see what happens"} ],
        taken:0, who:"The crowd chose",
        same:"The crowd grumbled too.",
        diff:"The crowd grumbled.",
        why:"Everyone who saw it started complaining. They thought Jesus should have picked a better person’s house.",
        trait:"restraint", grownAsk:"Why is it so easy to join in when everyone is complaining?" },

      { type:"choice", act:2, bg:BG.home, speaker:PIP, pov:"Now YOU are Zacchaeus!",
        props:[ {img:IMG("zacchaeus"),x:22,y:58,s:140,name:"Zacchaeus, standing up"}, {img:IMG("glow"),x:44,y:42,s:90,name:"Jesus"}, {img:IMG("bread"),x:60,y:66,s:90,name:"Dinner"}, {img:IMG("moneybag"),x:80,y:62,s:110,name:"Zacchaeus’s money"} ],
        line:"Jesus came to Zacchaeus’s house. Then, in front of everyone, Zacchaeus stood up to say something important.",
        ask:"What would you say?",
        choices:[ {img:IMG("moneybag"),label:"I’m keeping my money"}, {img:IMG("coin"),label:"I’ll give it away and pay back more"} ],
        taken:1, who:"Zacchaeus chose",
        same:"That’s what Zacchaeus said!",
        diff:"Zacchaeus chose to give.",
        why:"He said, “I’ll give half of everything I own to the poor. And if I cheated anyone, I’ll pay them back four times as much!”",
        trait:"honesty", grownAsk:"Why do you think Zacchaeus wanted to pay people back?" },

      { type:"choice", act:3, bg:BG.city, speaker:PIP, pov:"Now YOU are someone Zacchaeus cheated!",
        props:[ {img:IMG("door"),x:22,y:52,s:150,name:"Your front door"}, {img:IMG("zacchaeus"),x:50,y:58,s:120,name:"Zacchaeus, knocking"}, {img:IMG("coin"),x:68,y:66,s:70,name:"Your money back"}, {img:IMG("coin"),x:80,y:66,s:70,name:"Times two"}, {img:IMG("coin"),x:74,y:56,s:70,name:"Times four!"} ],
        line:"Knock, knock. It’s Zacchaeus, the tax collector who took too much from you. He’s holding out four times what he took.",
        ask:"What do you do?",
        choices:[ {img:IMG("stop"),label:"Shut the door"}, {img:IMG("hugface"),label:"Forgive him"} ],
        taken:null, who:"",
        same:"Luke doesn’t tell us!",
        diff:"Luke doesn’t tell us!",
        why:"The Bible stops before anyone opens their door. So you decide: would you believe that Zacchaeus had really changed?",
        trait:"mercy", grownAsk:"Is it hard to believe someone has really changed? What would help?" },

      { type:"lens", act:3, bg:BG.home, speaker:{img:IMG("glow"),name:"Jesus"},
        props:[ {img:IMG("zacchaeus"),x:28,y:58,s:140,name:"Zacchaeus, a changed man"}, {img:IMG("glow"),x:56,y:40,s:100,name:"Jesus"}, {img:IMG("heart"),x:80,y:58,s:100,name:"Found!"} ],
        line:"Today salvation has come to this house. I came to seek and to save the lost.",
        ask:"How do you want to look at what Jesus did?",
        lenses:[
          { k:"reason",  shows:"Think it through: Jesus didn’t tell Zacchaeus to change first and then he’d come. He came first. Then Zacchaeus changed.", misses:"That doesn’t mean cheating was okay. Zacchaeus still had to make things right with the people he hurt." },
          { k:"emotion", shows:"Feel it: being chosen when everyone else has given up on you is a feeling you never forget.", misses:"Feelings can fade fast. What showed Zacchaeus had really changed was what he did next." }
        ],
        grownAsk:"Is there someone everyone leaves out that you could be kind to?" }
    ],
    noticed:"Everyone in Jericho had already decided who Zacchaeus was. Jesus called him by name and came to his house anyway. And the man everyone had given up on changed in one afternoon.",
    bigIdea:{ title:"Nobody is too far gone", body:"Jesus didn’t wait for Zacchaeus to be good before he came to dinner. Kindness came first, and the change came after." },
    talk:[ "Why did the crowd grumble?", "What changed in Zacchaeus?", "Is there someone everyone leaves out that you could be kind to?" ],
    calmNote:"A short, gentle story. It’s a good one for talking about labels, and about making things right after you’ve done something wrong."
  },

  /* ------------------------------------------------------------ FOUR FRIENDS AND A ROOF */
  "four-friends": {
    page:"four-friends-and-a-roof.html",
    title:"Four Friends and a Roof", q:"How far would you go to help a friend?",
    ref:"Mark 2:1–12", theme:"kind", art:IMG("mat"),
    cover:"linear-gradient(135deg,#FFE0E8 0%,#F2B266 100%)", minutes:6,
    freescripture:"https://freescripture.org/stories/jesus-heals-the-paralyzed-man/",
    verse:{ t:"“When Jesus saw their faith, He said to the paralytic, ‘Son, your sins are forgiven.’”", r:"Mark 2:5" },
    acts:[ {name:"The Carry", img:IMG("hearthands")}, {name:"The Roof", img:IMG("ladder")}, {name:"The Mat", img:IMG("mat")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.road, speaker:{img:IMG("brothers"),name:"The four friends"}, pov:"Now YOU are one of four friends!",
        props:[ {img:IMG("brothers"),x:24,y:56,s:170,name:"You and your friends"}, {img:IMG("mat"),x:56,y:64,s:170,name:"Your friend, on his mat"}, {img:IMG("houses"),x:86,y:56,s:110,name:"The house where Jesus is"} ],
        line:"Our friend can’t walk. Jesus is in a house nearby. Let’s carry him there on his mat!",
        ask:"It’s a long, heavy carry. What do you do?",
        choices:[ {img:IMG("home"),label:"Stay home, it’s too hard"}, {img:IMG("hearthands"),label:"Carry him together"} ],
        taken:1, who:"The four friends chose",
        same:"The friends carried him too!",
        diff:"The friends carried him together.",
        why:"Each friend took one corner of the mat. Four friends, four corners, one big job.",
        trait:"mercy", grownAsk:"Who are the friends who would carry you?" },

      { type:"choice", act:0, bg:BG.city, speaker:PIP,
        props:[ {img:IMG("houses"),x:30,y:50,s:170,name:"The house, packed full"}, {img:IMG("door"),x:56,y:58,s:100,name:"The door. No room!"}, {img:IMG("brothers"),x:78,y:60,s:130,name:"The friends"}, {img:IMG("ladder"),x:16,y:58,s:120,name:"A way up"} ],
        line:"But the house was packed! People filled every room and crowded around the door. There was no way in.",
        ask:"You can’t get through the door. What now?",
        choices:[ {img:IMG("home"),label:"Try another day"}, {img:IMG("ladder"),label:"Climb up on the roof"} ],
        taken:1, who:"The friends chose",
        same:"The friends went up too!",
        diff:"The friends went up to the roof!",
        why:"Houses there often had flat roofs you could climb onto. Up they went, carrying their friend with them.",
        trait:"loyalty", grownAsk:"What do you do when the easy way is blocked?" },

      { type:"lens", act:1, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("brothers"),x:26,y:36,s:130,name:"The friends, on the roof"}, {img:IMG("hole"),x:54,y:44,s:120,name:"A hole in the roof!"}, {img:IMG("mat"),x:54,y:70,s:150,name:"Down comes the mat"}, {img:IMG("glow"),x:84,y:66,s:90,name:"Jesus, looking up"} ],
        line:"They dug a hole right through the roof, above Jesus, and lowered their friend down on his mat. (Pip hopes somebody offered to fix the roof.)",
        ask:"How do you want to look at the friends’ idea?",
        lenses:[
          { k:"imagination", shows:"Imagine it: dust falling, a hole opening in the ceiling, a mat coming slowly down! Imagination finds a way when the door is shut.", misses:"Mark doesn’t mention ropes, or what the house owner said. Imagination adds details. Fun, as long as we know which parts we added." },
          { k:"intuition",   shows:"Gut feeling: the friends just knew Jesus could help, if they could only get close to him.", misses:"Their gut needed their hands too. Believing wasn’t enough on its own. They still had to carry, climb and dig." }
        ],
        grownAsk:"When have you solved a problem in a surprising way?" },

      { type:"choice", act:2, bg:BG.home, speaker:{img:IMG("glow"),name:"Jesus"}, pov:"Now YOU are the man on the mat!",
        props:[ {img:IMG("mat"),x:38,y:64,s:170,name:"You, on your mat"}, {img:IMG("glow"),x:68,y:42,s:110,name:"Jesus"}, {img:IMG("hole"),x:40,y:20,s:80,name:"The hole your friends made"} ],
        line:"Son, your sins are forgiven.",
        ask:"Jesus looks at you kindly and calls you “son.” How do you feel?",
        choices:[ {img:IMG("heart"),label:"Loved"}, {img:IMG("think"),label:"Surprised"} ],
        taken:null, who:"",
        same:"Mark doesn’t say how he felt!",
        diff:"Mark doesn’t say how he felt!",
        why:"But Mark does say why Jesus spoke: when he saw their faith. The friends’ faith carried him, just like their arms did.",
        trait:"humility", grownAsk:"How do you think the man felt when Jesus called him “son”?" },

      { type:"lens", act:2, bg:BG.home, speaker:PIP,
        props:[ {img:IMG("lawteacher"),x:22,y:58,s:150,name:"Teachers of the law, thinking"}, {img:IMG("thought"),x:38,y:30,s:90,name:"“Only God can forgive sins!”"}, {img:IMG("glow"),x:62,y:44,s:100,name:"Jesus"}, {img:IMG("mat"),x:82,y:66,s:130,name:"The man on the mat"} ],
        line:"Some teachers of the law were thinking, “Only God can forgive sins!” Jesus knew exactly what they were thinking.",
        ask:"How do you want to look at what Jesus said?",
        lenses:[
          { k:"reason", shows:"Think it through: the teachers were right that only God can forgive sins. So what does that say about Jesus?", misses:"They followed their thinking almost all the way, then stopped just before the surprising answer." },
          { k:"faith",  shows:"Trust it: Jesus cared about the man’s whole self, his heart first, and then his legs.", misses:"This doesn’t mean the man couldn’t walk because of something he did. Jesus never said that, and another time he said the opposite." }
        ],
        grownAsk:"Why do you think Jesus forgave the man before anything else?" },

      { type:"choice", act:2, bg:BG.home, speaker:{img:IMG("glow"),name:"Jesus"}, pov:"Now YOU are the man!",
        props:[ {img:IMG("mat"),x:30,y:66,s:150,name:"Your mat"}, {img:IMG("glow"),x:58,y:42,s:100,name:"Jesus"}, {img:IMG("walk"),x:82,y:58,s:130,name:"Walking!"} ],
        line:"Get up, pick up your mat, and go home.",
        ask:"Jesus tells you to get up! What do you do?",
        choices:[ {img:IMG("sleep"),label:"Stay lying down"}, {img:IMG("walk"),label:"Get up and walk"} ],
        taken:1, who:"The man chose",
        same:"He got up too!",
        diff:"He got up and walked!",
        why:"He picked up his mat and walked out in front of everyone. They were amazed and said, “We have never seen anything like this!”",
        trait:"courage", grownAsk:"Who could you help carry this week?" }
    ],
    noticed:"The man on the mat didn’t climb the roof or dig the hole. His friends did all of that. And Mark says Jesus acted when he saw their faith. Sometimes you get to carry someone else’s hope for them.",
    bigIdea:{ title:"Good friends carry you", body:"Four friends wouldn’t give up until their friend got to Jesus. Being a good friend sometimes means doing the heavy lifting." },
    talk:[ "Who are the friends who would carry you?", "Who could you help carry this week?", "Why do you think Jesus forgave the man first?" ],
    calmNote:"Children who use a wheelchair or can’t walk may wonder about this story. It’s worth saying clearly: the man was loved and valuable before he ever walked, and his friends knew it. Jesus never said he couldn’t walk because of something he did (see also John 9:3)."
  },

  /* ------------------------------------------------------------ MOSES SPEAKS UP */
  "moses": {
    page:"moses-and-the-burning-bush.html",
    title:"Moses Speaks Up", q:"What if you don’t feel good at talking?",
    ref:"Exodus 3–4", theme:"brave", art:IMG("bush"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#E8935A 100%)", minutes:8,
    freescripture:"https://freescripture.org/stories/the-burning-bush/",
    verse:{ t:"“Now go! I will help you as you speak, and I will teach you what to say.”", r:"Exodus 4:12" },
    acts:[ {name:"The Bush", img:IMG("bush")}, {name:"The Job", img:IMG("pharaoh")}, {name:"The Worry", img:IMG("speech")}, {name:"The Helper", img:IMG("hearthands")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.far, speaker:PIP, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:20,y:58,s:150,name:"You, Moses"}, {img:IMG("ewe"),x:38,y:70,s:90,name:"Your sheep"}, {img:IMG("bush"),x:66,y:56,s:190,name:"A bush on fire, but not burning up!"}, {img:IMG("mountain"),x:88,y:40,s:110,name:"God’s mountain"} ],
        line:"Moses was looking after sheep in the desert. Then he saw something strange: a bush on fire, but it wasn’t burning up!",
        ask:"A bush is on fire, but it isn’t burning up. What do you do?",
        choices:[ {img:IMG("run"),label:"Run away"}, {img:IMG("eye"),label:"Go closer and look"} ],
        taken:1, who:"Moses chose",
        same:"Moses went to look too!",
        diff:"Moses went closer to look.",
        why:"When God saw Moses coming to look, he called from the bush, “Moses, Moses!” And Moses said, “Here I am.”",
        trait:"courage", grownAsk:"What makes you curious enough to go and look?" },

      { type:"lens", act:0, bg:BG.far, speaker:{img:IMG("sparkles"),name:"God"},
        props:[ {img:IMG("bush"),x:56,y:52,s:200,name:"The burning bush"}, {img:IMG("moses"),x:22,y:58,s:140,name:"Moses, hiding his face"}, {img:IMG("sandal"),x:30,y:80,s:70,name:"Moses’ sandals, off"} ],
        line:"Take off your sandals, for you are standing on holy ground. I have seen my people suffering in Egypt, and I have heard them crying.",
        ask:"How do you want to look at the burning bush?",
        lenses:[
          { k:"sense", shows:"See it: fire that burns but doesn’t burn anything up. Moses had never seen anything like it.", misses:"Eyes noticed the fire. But the most important part was a voice. Moses had to listen, too." },
          { k:"faith", shows:"Trust it: God said, “I have seen. I have heard.” God notices people who are hurting.", misses:"Trusting that God noticed didn’t tell Moses how the rescue would happen, or what his part would be." }
        ],
        grownAsk:"Is there a place that feels special or holy to you?" },

      { type:"choice", act:1, bg:BG.far, speaker:{img:IMG("sparkles"),name:"God"}, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:24,y:58,s:160,name:"You, Moses"}, {img:IMG("bush"),x:50,y:52,s:150,name:"The bush"}, {img:IMG("pharaoh"),x:80,y:54,s:140,name:"Pharaoh, the king of Egypt, far away"} ],
        line:"Go! I am sending you to Pharaoh to bring my people out of Egypt.",
        ask:"God is giving you a huge job. What do you say?",
        choices:[ {img:IMG("star"),label:"I’m the perfect person!"}, {img:IMG("shrug"),label:"Who, me?"} ],
        taken:1, who:"Moses chose",
        same:"Moses said that too!",
        diff:"Moses said, “Who, me?”",
        why:"Moses said, “Who am I, that I should go to Pharaoh?” And God answered, “I will surely be with you.”",
        trait:"humility", grownAsk:"When have you felt too small for a big job?" },

      { type:"lens", act:1, bg:BG.far, speaker:PIP,
        props:[ {img:IMG("moses"),x:26,y:58,s:160,name:"Moses, asking questions"}, {img:IMG("thought"),x:48,y:32,s:90,name:"What if…?"}, {img:IMG("sparkles"),x:74,y:42,s:110,name:"I AM"} ],
        line:"Moses asked what God’s name was, so he could tell the people. God said, “I AM WHO I AM.”",
        ask:"How do you want to think about God’s name?",
        lenses:[
          { k:"language", shows:"Name it: most names are labels, like Moses or Pip. God’s name is different. It just says: I am. Always here, always being.", misses:"No name can hold all of God. Even God’s own name leaves us wondering, and that’s okay." },
          { k:"reason",   shows:"Think it through: Moses worried the people wouldn’t believe him. Knowing God’s name was his answer.", misses:"Moses’ thinking kept finding new worries, one after another. Thinking can’t always quiet a worried heart." }
        ],
        grownAsk:"What do you think “I am who I am” means?" },

      { type:"choice", act:2, bg:BG.far, speaker:{img:IMG("moses"),name:"Moses"}, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:24,y:58,s:150,name:"You, Moses"}, {img:IMG("staff"),x:50,y:56,s:150,name:"Your shepherd’s staff"}, {img:IMG("snake"),x:76,y:68,s:110,name:"A snake?!"} ],
        line:"What if the people don’t believe me?",
        ask:"God tells you to throw your shepherd’s staff on the ground. What do you do?",
        choices:[ {img:IMG("stop"),label:"Hold on tight"}, {img:IMG("staff"),label:"Throw it down"} ],
        taken:1, who:"Moses chose",
        same:"Moses threw it down too!",
        diff:"Moses threw it down.",
        why:"It turned into a snake, and Moses ran from it! Then God told him to grab its tail, and it turned back into a staff.",
        trait:"courage", grownAsk:"Why do you think God gave Moses signs to show people?" },

      { type:"choice", act:2, bg:BG.far, speaker:{img:IMG("moses"),name:"Moses"}, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:30,y:58,s:170,name:"You, Moses"}, {img:IMG("speech"),x:58,y:34,s:100,name:"Words that won’t come out right"}, {img:IMG("sparkles"),x:80,y:50,s:100,name:"God, listening"} ],
        line:"Please, Lord, I have never been good with words. I am slow of speech and slow of tongue.",
        ask:"Talking is hard for you. What do you ask God?",
        choices:[ {img:IMG("speech"),label:"Please help me speak"}, {img:IMG("walk"),label:"Please send someone else"} ],
        taken:1, who:"Moses chose",
        same:"Moses asked that too.",
        diff:"Moses asked God to send someone else.",
        why:"God said, “Who made your mouth? I will help you as you speak.” But Moses still said, “Please, Lord, send someone else.”",
        trait:"honesty", grownAsk:"What is something that’s hard for you? Who helps you with it?" },

      { type:"lens", act:2, bg:BG.far, speaker:{img:IMG("sparkles"),name:"God"},
        props:[ {img:IMG("moses"),x:28,y:58,s:160,name:"Moses"}, {img:IMG("heart"),x:56,y:40,s:100,name:"Chosen anyway"}, {img:IMG("bush"),x:80,y:56,s:130,name:"The bush"} ],
        line:"Who gave people their mouths? Is it not I, the Lord? Now go! I will help you as you speak.",
        ask:"How do you want to look at what God said?",
        lenses:[
          { k:"emotion", shows:"Feel it: when something is hard for you, it’s easy to feel like you’re not good enough.", misses:"Feeling “not good enough” isn’t the same as being not good enough. God chose Moses, slow speech and all." },
          { k:"faith",   shows:"Trust it: God didn’t say, “Now talking will be easy.” He said, “I will help you.”", misses:"Trusting God’s help didn’t make the worry vanish. Moses still asked God to send someone else." }
        ],
        grownAsk:"Does finding something hard mean you can’t do big things?" },

      { type:"choice", act:3, bg:BG.field, speaker:PIP, pov:"Now YOU are Moses!",
        props:[ {img:IMG("moses"),x:22,y:58,s:150,name:"Moses"}, {img:IMG("hearthands"),x:44,y:44,s:90,name:"A team"}, {img:IMG("aaron"),x:64,y:58,s:150,name:"Aaron, Moses’ brother"}, {img:IMG("brothers"),x:88,y:62,s:110,name:"The people"} ],
        line:"God wasn’t pleased that Moses kept saying no. But he gave Moses a helper: his brother Aaron, who was good at speaking.",
        ask:"Your brother is coming to help you. What do you do?",
        choices:[ {img:IMG("shield"),label:"Do it all myself"}, {img:IMG("hearthands"),label:"Work as a team"} ],
        taken:1, who:"Moses chose",
        same:"Moses and Aaron worked together too!",
        diff:"Moses and Aaron worked together.",
        why:"Aaron was glad to see him. Moses told Aaron everything God said, Aaron spoke to the people, and the people believed.",
        trait:"loyalty", grownAsk:"Who is your Aaron, the person who helps you with hard things?" }
    ],
    noticed:"Moses gave God every excuse he could think of: who am I, what if they don’t believe me, I’m no good with words. God didn’t take the hard thing away. He gave Moses help, and a brother.",
    bigIdea:{ title:"God uses people who struggle", body:"Moses wasn’t good at talking, and God chose him anyway. Needing help isn’t failing. It’s how God’s teams work." },
    talk:[ "What’s something that’s hard for you?", "Who is your Aaron, the person who helps you?", "Why do you think God chose someone who wasn’t good at talking?" ],
    calmNote:"A good story for children with speech, language or reading differences. The Bible doesn’t say exactly why Moses was “slow of speech,” so we don’t guess. The snake turns back into a staff right away. This version stops before the plagues and the escape from Egypt."
  },

  /* ------------------------------------------------------------ ELIJAH AND THE QUIET VOICE */
  "elijah": {
    page:"elijah-and-the-quiet-voice.html",
    title:"Elijah and the Quiet Voice", q:"Where do you hear God when it’s noisy?",
    ref:"1 Kings 19:1–18", theme:"feelings", art:IMG("elijahlisten"),
    cover:"linear-gradient(135deg,#D6EBFF 0%,#9C8FD8 100%)", minutes:7,
    freescripture:"https://freescripture.org/bsb/1-kings/19/",
    verse:{ t:"“…And after the fire came a still, small voice.”", r:"1 Kings 19:12" },
    acts:[ {name:"The Running", img:IMG("run")}, {name:"The Tree", img:IMG("tree")}, {name:"The Cave", img:IMG("mountain")}, {name:"The Whisper", img:IMG("ear")} ],
    scenes:[
      { type:"choice", act:0, bg:BG.far, speaker:PIP, pov:"Now YOU are Elijah!",
        props:[ {img:IMG("elijah"),x:24,y:58,s:160,name:"You, Elijah"}, {img:IMG("run"),x:50,y:62,s:110,name:"Running"}, {img:IMG("cactus"),x:80,y:56,s:140,name:"The desert"} ],
        line:"Elijah was one of God’s prophets. A cruel queen named Jezebel said she would hurt him. Elijah was scared, and he ran.",
        ask:"You’re scared and far from home. What do you do?",
        choices:[ {img:IMG("run"),label:"Keep running"}, {img:IMG("speech"),label:"Tell someone how you feel"} ],
        taken:0, who:"Elijah chose",
        same:"Elijah kept running too.",
        diff:"Elijah kept running.",
        why:"He left his servant behind and went far into the desert, all alone. Then he sat down under a small tree.",
        trait:"courage", grownAsk:"When you’re scared, who could you tell?" },

      { type:"choice", act:1, bg:BG.hot, speaker:{img:IMG("elijah"),name:"Elijah"},
        props:[ {img:IMG("tree"),x:42,y:48,s:200,name:"A broom tree"}, {img:IMG("elijahsleep"),x:40,y:70,s:100,name:"Elijah, so tired"}, {img:IMG("tears"),x:72,y:40,s:80,name:"A very sad heart"} ],
        line:"I have had enough, Lord.",
        ask:"Elijah is so tired and so sad. What do you think he needs most?",
        choices:[ {img:IMG("book"),label:"A talking-to"}, {img:IMG("bread"),label:"Food and sleep"} ],
        taken:1, who:"God chose",
        same:"That’s what God gave him!",
        diff:"God gave him food and sleep.",
        why:"Elijah fell asleep. An angel woke him and said, “Get up and eat.” There was warm bread and a jar of water. Then he slept again.",
        trait:"mercy", grownAsk:"What helps you when you feel very tired and sad?" },

      { type:"lens", act:1, bg:BG.hot, speaker:{img:IMG("glow"),name:"An angel"},
        props:[ {img:IMG("glow"),x:26,y:36,s:100,name:"An angel"}, {img:IMG("bread"),x:48,y:66,s:100,name:"Warm bread"}, {img:IMG("amphora"),x:64,y:64,s:90,name:"A jar of water"}, {img:IMG("elijah"),x:84,y:58,s:130,name:"Elijah, waking up"} ],
        line:"Get up and eat, or the journey will be too much for you.",
        ask:"God took care of Elijah’s body first. How do you want to look at that?",
        lenses:[
          { k:"emotion", shows:"Feel it: sometimes sad feelings are partly tired and hungry feelings. Food and rest can make a big difference.", misses:"Food and sleep help, but they don’t fix everything. Elijah still had a lot on his heart." },
          { k:"reason",  shows:"Think it through: a long journey needs fuel. So first eat, then rest, then go. Step, step, step.", misses:"Thinking makes it sound simple. When you’re very sad, even eating can feel hard. That’s when we need someone to help." }
        ],
        grownAsk:"When you feel grumpy or sad, could you be hungry or tired too?" },

      { type:"choice", act:2, bg:BG.dusk, speaker:{img:IMG("sparkles"),name:"God"}, pov:"Now YOU are Elijah!",
        props:[ {img:IMG("mountain"),x:56,y:46,s:220,name:"God’s mountain"}, {img:IMG("hole"),x:56,y:66,s:90,name:"A cave"}, {img:IMG("elijah"),x:24,y:60,s:140,name:"You, Elijah"} ],
        line:"What are you doing here, Elijah?",
        ask:"You walked forty days to God’s mountain and slept in a cave. Now God asks you this. What do you say?",
        choices:[ {img:IMG("tears"),label:"Tell God everything"}, {img:IMG("zip"),label:"Say “nothing”"} ],
        taken:0, who:"Elijah chose",
        same:"Elijah told God everything too.",
        diff:"Elijah told God everything.",
        why:"He said, “I’ve worked so hard for you. Everyone has turned away, and I’m the only one left.” He told God exactly how he felt.",
        trait:"honesty", grownAsk:"Is it okay to tell God exactly how you feel?" },

      { type:"lens", act:2, bg:BG.storm, speaker:PIP,
        props:[ {img:IMG("wind"),x:22,y:32,s:110,name:"A huge wind",calmHide:true}, {img:IMG("collision"),x:48,y:64,s:110,name:"An earthquake",calmHide:true}, {img:IMG("fire"),x:76,y:58,s:110,name:"A fire",calmHide:true}, {img:IMG("mountain"),x:50,y:40,s:150,name:"The mountain"} ],
        line:"Then a huge wind tore at the mountain. Then an earthquake! Then a fire! But God was not in the wind, the earthquake or the fire.",
        calmLine:"Then came a big wind, then the ground shook, then a fire. But God was not in any of them.",
        ask:"How do you want to look at all that noise?",
        lenses:[
          { k:"sense",       shows:"See it, hear it: wind roaring, ground shaking, fire crackling. Big and loud!", misses:"Loud things grab all our attention. But God wasn’t in any of the loud things." },
          { k:"imagination", shows:"Imagine it, and try it: cover your ears like the noise is too much. Now slowly, slowly take your hands away.", misses:"Imagining noise can make your body feel tight. That’s a sign it’s time to find somewhere quiet." }
        ],
        grownAsk:"What helps you when things get too loud?" },

      { type:"choice", act:3, bg:BG.night, speaker:PIP, pov:"Now YOU are Elijah!",
        props:[ {img:IMG("hole"),x:30,y:62,s:120,name:"The cave"}, {img:IMG("elijah"),x:50,y:58,s:140,name:"You, Elijah"}, {img:IMG("ear"),x:76,y:42,s:100,name:"A still, small voice"} ],
        line:"After the fire came a still, small voice, quiet like a whisper.",
        ask:"You hear a quiet, gentle whisper. What do you do?",
        choices:[ {img:IMG("hole"),label:"Stay hidden in the cave"}, {img:IMG("ear"),label:"Go out and listen"} ],
        taken:1, who:"Elijah chose",
        same:"Elijah went out to listen too.",
        diff:"Elijah went out to listen.",
        why:"He wrapped his face in his cloak and stood at the mouth of the cave. The quiet voice was God.",
        trait:"restraint", grownAsk:"Where is your quiet place?" },

      { type:"lens", act:3, bg:BG.dawn, speaker:{img:IMG("sparkles"),name:"God"},
        props:[ {img:IMG("elijah"),x:24,y:58,s:150,name:"Elijah"}, {img:IMG("brothers"),x:54,y:58,s:140,name:"Seven thousand others!"}, {img:IMG("heart"),x:80,y:42,s:100,name:"Not alone"} ],
        line:"You are not the only one left. Seven thousand others still follow me. Go back. I have work for you, and a friend named Elisha to help you.",
        ask:"How do you want to look at God’s answer?",
        lenses:[
          { k:"intuition", shows:"Gut feeling: Elijah felt completely alone. His gut said, “Nobody else is left.”", misses:"His gut was wrong. There were seven thousand others. Lonely feelings can be very sure, and very wrong." },
          { k:"faith",     shows:"Trust it: God didn’t scold Elijah. He let him rest, listened to him, and gave him a friend.", misses:"Trusting God didn’t make the danger disappear. Elijah still had to go back, but not alone." }
        ],
        grownAsk:"Who could you talk to when you feel alone?" }
    ],
    noticed:"Elijah expected God in the wind, the earthquake and the fire. God came in a whisper. And before any big talk, God gave a tired, scared man bread, water and sleep.",
    bigIdea:{ title:"God is gentle with tired hearts", body:"When Elijah was scared and worn out, God didn’t shout. He fed him, let him rest, listened, and spoke quietly. God is gentle like that with us too." },
    talk:[ "What helps you when you’re tired and sad?", "Where is your quiet place?", "Who could you talk to when you feel alone?" ],
    calmNote:"In the Bible, Elijah is so worn out that he asks God to take his life (1 Kings 19:4). This version keeps his words “I have had enough.” If a child ever says they don’t want to be alive, take it seriously, stay with them, and get help; in the US you can call or text 988. It leaves out the fighting in 1 Kings 18 and 19:17. Calm mode hides the wind, earthquake and fire."
  }
};

/* Order on the shelf, plus stories still being made */
var STORY_ORDER = ["creation","jonah","good-samaritan","lost-sheep","prodigal-son","david","esther","ruth","storm","noah","mustard-seed","daniel","joseph-1","joseph-2","zacchaeus","four-friends","moses","elijah","christmas","easter","children","lords-prayer","feeding","builders","red-sea","commandments","abraham","samuel","bartimaeus","pentecost","paul-silas","baptism","sower","lazarus","hannah","peter-water","talents","jacob-esau","palm-sunday","ten-lepers"];

/* Painted backgrounds for the two big Home cards. A story listed here shows its painting
   behind the words; every other story keeps its picture on a colored card.
   Paintings are 3:2, with the left half quiet and dark so white words are easy to read. */
var CARD_ART = {
  "creation": "img/scenes/card-creation.webp",
  "christmas": "img/scenes/card-christmas.webp"
};

/* Seasonal stories: shown instead of "Story of the week" while in season.
   Fixed dates use from/to (month-day, can wrap the new year).
   Easter moves every year, so it uses days before/after Easter Sunday instead. */
/* The church year on Home (first match wins). Dates are month-day; easter* are days from Easter Sunday;
   thanksgiving* are days from U.S. Thanksgiving (the fourth Thursday of November). */
var SEASONAL = [
  { id:"ten-lepers", thanksgivingBefore:6, thanksgivingAfter:3, label:"Thanksgiving story" },
  { id:"christmas", from:"11-15", to:"01-06", label:"Christmas story" },
  { id:"baptism", from:"01-07", to:"01-14", label:"Epiphany story" },
  { id:"palm-sunday", easterFrom:-10, easterTo:-7, label:"Palm Sunday story" },
  { id:"easter", easterBefore:21, easterAfter:14, label:"Easter story" },
  { id:"pentecost", easterFrom:42, easterTo:52, label:"Pentecost story" }
];
/* Easter Sunday for a year (Western churches; anonymous Gregorian method). */
function easterSunday(y) {
  var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}
/* Which seasonal story is on today (or null). */
function seasonalNow(d) {
  d = d || new Date();
  var md = ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  var today = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  for (var i = 0; i < SEASONAL.length; i++) {
    var x = SEASONAL[i], on;
    if (x.easterBefore != null || x.easterFrom != null) {
      var days = Math.round((today - easterSunday(d.getFullYear())) / 86400000);
      on = x.easterFrom != null ? (days >= x.easterFrom && days <= x.easterTo) : (days >= -x.easterBefore && days <= x.easterAfter);
    } else if (x.thanksgivingBefore != null) {
      var nov1 = new Date(d.getFullYear(), 10, 1), thu = new Date(d.getFullYear(), 10, 1 + ((4 - nov1.getDay() + 7) % 7) + 21);
      var td = Math.round((today - thu) / 86400000);
      on = td >= -x.thanksgivingBefore && td <= x.thanksgivingAfter;
    } else on = x.from <= x.to ? (md >= x.from && md <= x.to) : (md >= x.from || md <= x.to);
    if (on && STORIES[x.id]) return x;
  }
  return null;
}
/* Shelf order: the seasonal story moves to the front while it's in season. */
function shelfOrder() {
  var s = seasonalNow();
  return s ? [s.id].concat(STORY_ORDER.filter(function (id) { return id !== s.id; })) : STORY_ORDER.slice();
}
/* "New" tag: only the newest stories wear it, so it still means something.
   When you add a story, put its id first and drop the oldest (keep 3). */
/* ============================================================
   ONE COLOUR RULE (Oct 2026)
   Text on a colour is always white. So any coloured card that holds
   words uses the DEEP version of its colour: same hue, dark enough
   that white text reaches at least 4.8:1. Pastels are only for
   picture tiles with no words on them.
   deepGrad("#E0F5D6") -> "linear-gradient(135deg, hsl(...), hsl(...))"
   ============================================================ */
function deepGrad(c) {
  var hex = (String(c).match(/#[0-9a-f]{6}/gi) || ["#6B4FD8"]);
  hex = hex[hex.length - 1];                       /* use the end (richer) colour of a gradient */
  var r = parseInt(hex.substr(1, 2), 16) / 255, g = parseInt(hex.substr(3, 2), 16) / 255, b = parseInt(hex.substr(5, 2), 16) / 255;
  var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, d = mx - mn;
  if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360; }
  var sat = d ? ((h >= 15 && h <= 60) ? 0.78 : 0.58) : 0.2;  /* warm hues need more colour or they turn brown */
  function rgb(H, S, L) {
    var C = (1 - Math.abs(2 * L - 1)) * S, X = C * (1 - Math.abs((H / 60) % 2 - 1)), m = L - C / 2, a;
    a = H < 60 ? [C, X, 0] : H < 120 ? [X, C, 0] : H < 180 ? [0, C, X] : H < 240 ? [0, X, C] : H < 300 ? [X, 0, C] : [C, 0, X];
    return a.map(function (v) { return v + m; });
  }
  function lum(a) { return a.map(function (v) { return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce(function (t, v, i) { return t + v * [.2126, .7152, .0722][i]; }, 0); }
  var L = 0.46;
  while (L > 0.18 && 1.05 / (lum(rgb(h, sat, L)) + .05) < 4.8) L -= 0.01;
  var L2 = Math.max(0.14, L - 0.11);
  return "linear-gradient(135deg,hsl(" + h + "," + Math.round(sat * 100) + "%," + Math.round(L * 100) + "%) 0%,hsl(" + ((h + 352) % 360) + "," + Math.round(sat * 100) + "%," + Math.round(L2 * 100) + "%) 100%)";
}

/* What to play next: the first story in STORY_ORDER (season first) that isn't
   finished and isn't the one just played. Used by Home ("Up next") and story endings. */
function suggestNext(exclude, progress) {
  var order = (typeof shelfOrder === "function") ? shelfOrder() : STORY_ORDER;
  for (var i = 0; i < order.length; i++) {
    var id = order[i], p = progress(id);
    if (id !== exclude && STORIES[id] && !(p && p.done)) return id;
  }
  return null;
}

var NEWEST = ["ten-lepers","palm-sunday","jacob-esau"];

var COMING_SOON = [
];

/* ============================================================
   APP FRAMEWORK: the different ways into the library
   Each story gets: era (Bible timeline), order, ages [min,max]
   and feelings. Paths and feelings list story ids in order.
   Add a new story to these lists and every hub page updates.
   ============================================================ */
var ERAS = [
  { id:"beginning", name:"In the beginning",         img:IMG("rainbow") },
  { id:"families",  name:"The first families",       img:IMG("royalrobe") },
  { id:"exodus",    name:"Out of Egypt",             img:IMG("bush") },
  { id:"kings",     name:"Judges, kings and prophets", img:IMG("crown") },
  { id:"exile",     name:"Far from home",            img:IMG("lion") },
  { id:"jesus",     name:"Jesus is born",            img:IMG("star") },
  { id:"ministry",  name:"Jesus teaches and heals",  img:IMG("heart") },
  { id:"easter",    name:"Easter",                   img:IMG("sun") }
];
var STORY_META = {
  "ten-lepers": { era:"ministry", order:18.6, ages:[4,9], feelings:["thankful", "alone"],
                     heads:"Nothing scary. Ten sick men who have to live outside the village are healed, and one comes back." },
  "palm-sunday": { era:"easter", order:18.9, ages:[4,9], feelings:["thankful"],
                     heads:"Nothing scary. A parade, a donkey, palm branches and a lot of shouting. The sad week comes after; this story stops before it." },
  "jacob-esau": { era:"families", order:1.8, ages:[6,12], feelings:["angry", "messed-up"],
                     heads:"A brother cheats his twin and runs away; the twin is angry enough to want to hurt him. Twenty years later they meet, and it ends with a hug." },
  "talents": { era:"ministry", order:18.8, ages:[6,12], feelings:["not-enough", "scared"],
                     heads:"A master is angry with one servant at the end and sends him away. We tell it honestly and keep it short." },
  "peter-water": { era:"ministry", order:13.7, ages:[5,10], feelings:["scared", "messed-up"],
                     heads:"A windy night on the lake, and Peter starts to sink. Jesus catches him right away." },
  "hannah": { era:"kings", order:5.2, ages:[5,10], feelings:["sad", "not-enough"],
                     heads:"Hannah is very sad because she has no children, and someone teases her. It ends with a baby and a song." },
  "lazarus": { era:"ministry", order:18.7, ages:[6,12], feelings:["sad", "angry"],
                     heads:"Someone dies, and his sisters are very sad. Jesus cries with them, and then calls him back to life. Told gently; calm mode softens the sad parts." },
  "sower": { era:"ministry", order:14.3, ages:[5,10], feelings:["not-enough", "messed-up"],
                     heads:"Nothing scary. Birds eat some seeds, the sun dries some out, and weeds choke some. The good ground grows a huge crop." },
  "baptism": { era:"ministry", order:11.5, ages:[4,9], feelings:["not-enough", "thankful"],
                     heads:"Nothing scary. A river, a lot of people, a dove, and a voice from heaven." },
  "paul-silas": { era:"easter", order:19.7, ages:[5,11], feelings:["scared", "sad"],
                     heads:"Two men are beaten and locked up, and an earthquake shakes the jail. Nobody is hurt in the earthquake, the jailer is very frightened for a moment, and it ends with a party." },
  "pentecost": { era:"easter", order:19.5, ages:[5,11], feelings:["scared", "thankful"],
                     heads:"A loud wind and little flames that don’t burn anyone. Big and surprising, not dangerous." },
  "bartimaeus": { era:"ministry", order:18.5, ages:[4,9], feelings:["alone", "not-enough"],
                     heads:"Nothing scary. A crowd tells a blind man to be quiet, and he shouts louder." },
  "samuel": { era:"kings", order:5.3, ages:[4,9], feelings:["not-enough", "alone"],
                     heads:"Nothing scary. A boy keeps waking up in the night because someone is calling his name, and it turns out to be God." },
  "abraham": { era:"families", order:1.5, ages:[5,10], feelings:["not-enough", "thankful"],
                     heads:"Nothing scary. A very long wait, and an old couple who laugh when the promise finally comes true." },
  "commandments": { era:"exodus", order:4.7, ages:[6,12], feelings:["messed-up", "scared"],
                     heads:"A mountain with thunder, smoke and a loud trumpet sound. Everyone is safe; it’s big, not dangerous." },
  "red-sea": { era:"exodus", order:4.5, ages:[5,11], feelings:["scared", "thankful"],
                     heads:"An army chases God’s people, and the sea closes behind them. We stay on the far shore with the people who are safe, and never show anyone in the water." },
  "builders": { era:"ministry", order:14.6, ages:[4,8], feelings:["scared", "not-enough"],
                     heads:"A big storm, and one house falls down. Nobody is inside, and nobody gets hurt." },
  "feeding": { era:"ministry", order:13.5, ages:[4,9], feelings:["not-enough", "thankful"],
                     heads:"Nothing scary. A huge hungry crowd, and not enough food, until there is." },
  "lords-prayer": { era:"ministry", order:14.5, ages:[5,11], feelings:["not-enough", "messed-up"],
                     heads:"Nothing scary. One moment where you decide whether to forgive someone." },
  "children": { era:"ministry", order:18.3, ages:[4,7], feelings:["not-enough", "alone"],
                     heads:"Nothing scary. Some grown-ups say “go away,” and Jesus says “come.”" },
  "creation":      { era:"beginning", order:0,  ages:[4,8],  feelings:["thankful","not-enough"],
                     heads:"Nothing scary. The story stops before the snake, with the whole world finished and God resting." },
  "noah":          { era:"beginning", order:1,  ages:[4,9],  feelings:["thankful"],
                     heads:"Lots of rain and a very long wait inside a boat. Everyone in the boat is safe." },
  "joseph-1":      { era:"families",  order:2,  ages:[6,12], feelings:["angry"],
                     heads:"Joseph’s brothers are jealous and mean to him. He’s sent far away and put in prison, but God is with him." },
  "joseph-2":      { era:"families",  order:3,  ages:[6,12], feelings:["messed-up"],
                     heads:"The brothers feel guilty and scared. There’s lots of crying, and then lots of hugging." },
  "moses":         { era:"exodus",    order:4,  ages:[5,11], feelings:["not-enough"],
                     heads:"A bush on fire, and a staff that turns into a snake for a moment. Nobody gets hurt." },
  "ruth":          { era:"kings",     order:5,  ages:[5,11], feelings:["sad"],
                     heads:"It starts with sad news: Naomi’s husband and sons have died. Then it gets kinder and happier." },
  "david":         { era:"kings",     order:6,  ages:[5,11], feelings:["not-enough","scared"],
                     heads:"A giant shouts and dares people to fight. David wins with one stone, and the story stops when Goliath falls." },
  "elijah":        { era:"kings",     order:7,  ages:[5,11], feelings:["sad","alone"],
                     heads:"Elijah is scared and very tired. A loud wind, an earthquake and a fire pass by, then comes a gentle whisper." },
  "jonah":         { era:"exile",     order:8,  ages:[5,11], feelings:["angry"],
                     heads:"A big storm at sea, and Jonah is swallowed by a giant fish. He’s safe inside, and the fish spits him out on a beach." },
  "daniel":        { era:"exile",     order:9,  ages:[5,11], feelings:["scared"],
                     heads:"Daniel spends a night in a den with lions. God keeps him safe, and he comes out without a scratch." },
  "esther":        { era:"exile",     order:10, ages:[6,12], feelings:["scared"],
                     heads:"A bad man makes a plan to hurt Esther’s people. Esther is brave, and her people are saved." },
  "christmas":     { era:"jesus",     order:11, ages:[4,11], feelings:["thankful"],
                     heads:"Nothing scary. A long trip, no room at the inn, and a baby is born." },
  "four-friends":  { era:"ministry",  order:12, ages:[4,9],  feelings:["alone"],
                     heads:"Nothing scary. Some friends dig a hole in a roof!" },
  "storm":         { era:"ministry",  order:13, ages:[4,9],  feelings:["scared"],
                     heads:"A short storm on a lake. Nobody gets hurt, and Jesus makes it calm." },
  "mustard-seed":  { era:"ministry",  order:14, ages:[4,7],  feelings:["not-enough"],
                     heads:"Nothing scary at all. A tiny seed grows into a big plant." },
  "good-samaritan":{ era:"ministry",  order:15, ages:[5,11], feelings:["alone"],
                     heads:"A man is robbed and hurt by the road. We don’t see it happen, only the helping afterward." },
  "lost-sheep":    { era:"ministry",  order:16, ages:[4,9],  feelings:["alone","thankful"],
                     heads:"A sheep gets lost, and there’s a wolf far away. The shepherd finds it. A gentle story." },
  "prodigal-son":  { era:"ministry",  order:17, ages:[6,12], feelings:["messed-up","angry"],
                     heads:"A son runs away and runs out of money. There’s a happy homecoming, and a brother who feels left out." },
  "zacchaeus":     { era:"ministry",  order:18, ages:[4,9],  feelings:["messed-up","alone"],
                     heads:"Nothing scary. A crowd grumbles, and a man changes." },
  "easter":        { era:"easter",    order:19, ages:[5,12], feelings:["sad","messed-up"],
                     heads:"The saddest part of the Bible: Jesus dies on a cross. It’s told gently, and the story ends on Easter morning: Jesus is alive." }
};
Object.keys(STORY_META).forEach(function (id) { if (STORIES[id]) { var m = STORY_META[id]; for (var k in m) STORIES[id][k] = m[k]; } });
/* Stories in Bible order (for the timeline) */
function timelineOrder() {
  return STORY_ORDER.slice().sort(function (a, b) { return (STORIES[a].order || 99) - (STORIES[b].order || 99); });
}

/* "How are you feeling?" — Pip says one kind line, then offers stories and one small thing to try. */
var FEELINGS = [
  { id:"scared",     name:"Scared",            img:IMG("storm"),    color:"#D6EBFF",
    pip:"Everybody feels scared sometimes, even the bravest people in the Bible. These stories are about being scared and not being alone.",
    tryThis:"Breathe in slowly… and out… like big waves getting smaller.", stories:["storm","daniel","esther","david","builders","red-sea","commandments","pentecost","paul-silas","peter-water","talents"] },
  { id:"sad",        name:"Sad or tired",      img:IMG("tears"),    color:"#ECE6F6",
    pip:"It’s okay to feel sad. In these stories, God is gentle with people whose hearts are heavy.",
    tryThis:"Ask yourself: am I hungry, thirsty or tired? Elijah needed a snack and a nap.", stories:["elijah","ruth","easter","paul-silas","lazarus","hannah"] },
  { id:"angry",      name:"Angry or “not fair!”", img:IMG("steam"), color:"#F7E2E0",
    pip:"Angry feelings are real feelings. These stories have people who felt it wasn’t fair, and what they did next.",
    tryThis:"Squeeze your hands into fists, count to five, then let them go floppy.", stories:["jonah","joseph-1","prodigal-son","lazarus","jacob-esau"] },
  { id:"messed-up",  name:"I messed up",       img:IMG("shrug"),    color:"#FFF1C9",
    pip:"Everyone messes up. These stories are about second chances, and they’re some of the happiest in the Bible.",
    tryThis:"Saying sorry is brave. Who could you say it to today?", stories:["prodigal-son","zacchaeus","easter","joseph-2","lords-prayer","commandments","sower","peter-water","jacob-esau"] },
  { id:"alone",      name:"Left out or alone", img:IMG("ewe"),      color:"#E0F5D6",
    pip:"Feeling left out is hard. In these stories, nobody stays forgotten.",
    tryThis:"Think of one person who loves you. Say their name out loud.", stories:["lost-sheep","elijah","zacchaeus","four-friends","good-samaritan","children","samuel","bartimaeus","ten-lepers"] },
  { id:"not-enough", name:"Not good enough",   img:IMG("seedling"), color:"#FFE3C2",
    pip:"Lots of people in the Bible thought they were too small, too young or not good at things. God chose them anyway.",
    tryThis:"Name one thing you’re still learning. Learning counts!", stories:["creation","moses","david","mustard-seed","children","lords-prayer","feeding","builders","abraham","samuel","bartimaeus","baptism","sower","hannah","talents"] },
  { id:"thankful",   name:"Happy or thankful", img:IMG("party"),    color:"#FFE0F0",
    pip:"Hooray! These stories have big celebrations and thank-yous in them.",
    tryThis:"Think of three things you’re thankful for today.", stories:["creation","noah","christmas","lost-sheep","feeding","red-sea","abraham","pentecost","baptism","palm-sunday","ten-lepers"] }
];

/* Paths: short guided sets of stories. Finish them all to earn the path’s stamp. */
var PATHS = [
  { id:"start-here",   title:"First steps",            img:IMG("seedling"), ages:"Ages 4–8",
    blurb:"Five short, gentle stories. A perfect first adventure.", color:"#E0F5D6",
    stories:["creation","children","mustard-seed","lost-sheep","storm"] },
  { id:"christmas",    title:"Christmas",             img:IMG("star"),     ages:"Ages 4–11",
    blurb:"From Bethlehem’s first family to the first Christmas night, and the day God called Jesus “my Son.”", color:"#ECE3FF",
    stories:["ruth","christmas","baptism"] },
  { id:"easter",       title:"Holy Week and Easter",  img:IMG("sun"),  ages:"Ages 5–12",
    blurb:"Meet the people Jesus welcomed, then walk through the first Easter.", color:"#FFE3C2",
    stories:["palm-sunday","zacchaeus","four-friends","easter","pentecost"] },
  { id:"brave-hearts", title:"Brave hearts",          img:IMG("lion"),     ages:"Ages 5–11",
    blurb:"A shepherd boy, a queen, a man who prayed, and two friends who sang in jail.", color:"#FFE3C2",
    stories:["david","esther","daniel","paul-silas"] },
  { id:"out-of-egypt", title:"Out of Egypt",          img:IMG("staff"),    ages:"Ages 5–12",
    blurb:"A burning bush, a path through the sea, and ten good rules for a free people.", color:"#FFF1C2",
    stories:["moses","red-sea","commandments"] },
  { id:"second-chances", title:"Second chances",      img:IMG("hugface"),      ages:"Ages 5–12",
    blurb:"People who ran away, messed up or let others down, and found their way back.", color:"#FFE0E8",
    stories:["jonah","prodigal-son","zacchaeus","easter"] },
  { id:"family",       title:"Family stories",        img:IMG("home"),     ages:"Ages 6–12",
    blurb:"Brothers, sisters, moms and dads: what it means to stick together.", color:"#D6EBFF",
    stories:["jacob-esau","joseph-1","joseph-2","ruth","prodigal-son"] },
  { id:"big-feelings", title:"Big feelings",          img:IMG("steam"),    ages:"Ages 4–11",
    blurb:"Storms outside and storms inside, sad days too, and what helps.", color:"#D6EBFF",
    stories:["storm","elijah","jonah","peter-water","lazarus"] },
  { id:"in-the-beginning", title:"In the beginning",  img:IMG("globe"),    ages:"Ages 4–12",
    blurb:"The first light, a big boat, a sky full of stars, and two brothers who made up.", color:"#FFF1C2",
    stories:["creation","noah","abraham","jacob-esau"] },
  { id:"parables",     title:"Stories Jesus told",    img:IMG("seed"),     ages:"Ages 4–12",
    blurb:"Seeds, soils, a lost sheep, two builders, three servants and a son who came home.", color:"#E0F5D6",
    stories:["mustard-seed","sower","lost-sheep","good-samaritan","builders","prodigal-son","talents"] },
  { id:"listening",    title:"Listening for God",     img:IMG("ear2"),     ages:"Ages 4–11",
    blurb:"A quiet prayer, a voice in the night, a still small whisper, and learning how to pray.", color:"#ECE6F6",
    stories:["hannah","samuel","elijah","lords-prayer"] },
  { id:"everyone",     title:"Everyone belongs",      img:IMG("hearthands"), ages:"Ages 4–9",
    blurb:"Kids, a hungry crowd, a blind man, a man up a tree, four friends and a roof, and the one who said thank you.", color:"#FFE0E8",
    stories:["children","feeding","four-friends","zacchaeus","bartimaeus","ten-lepers"] }
];
/* The path order on screen: a path holding the seasonal story comes first while in season. */
function pathOrder() {
  var s = typeof seasonalNow === "function" ? seasonalNow() : null;
  if (!s) return PATHS.slice();
  var first = PATHS.filter(function (p) { return p.id === s.id; });
  return first.concat(PATHS.filter(function (p) { return p.id !== s.id; }));
}

/* ============================================================
   OLDER-KIDS MODE (ages 10–12) — the Twain voice
   Same scenes, same choices. When a grown-up or child turns on
   "Older kids" mode, these lines replace the younger ones.
   scenes[i] matches STORIES[id].scenes[i]. Leave a field out
   (or use {}) to keep the younger wording for that scene.
   ============================================================ */
var OLDER = {
  "ten-lepers": {
    scenes:[
      { line:"Ten men with leprosy stood at a distance, because the law required it, and called out. Leprosy then meant any serious skin disease, and it meant exile: outside town, away from family.",
        why:"They couldn’t approach, so they shouted. Distance was the rule. It wasn’t a reason to stay silent." },
      { line:"Jesus didn’t touch them. He told them to go show the priests, the only ones who could certify a cure. They set off while still sick, and were healed on the way.",
        why:"Nothing happened until they moved. If they had waited to be clean before obeying, Luke would have had a shorter story." },
      { line:"Nine kept going toward home, family, and a priest’s signature. One turned around, came back loudly praising God, and fell at Jesus’ feet. Luke adds, almost a punchline: a Samaritan.",
        why:"Samaritans and Jews didn’t mix. The nine would have crossed the road to avoid him on a normal day. He was the one who got the thank-you right." },
      { line:"Jesus asked three questions nobody answered: weren’t ten cleansed? Where are the nine? Was no one found to return and give praise except this foreigner? He sounds disappointed. He probably was." },
      { line:"To the one man he said: rise and go, your faith has made you well. The word is bigger than “healed.” All ten got clean skin. One was called whole." }
    ],
    noticed:"Ten were healed and one said thank you, and he was the outsider. Jesus counted the missing nine out loud. Gratitude turned out to be the difference between being fixed and being whole, which is a lot to hang on one word."
  },
  "palm-sunday": {
    scenes:[
      { line:"On the hill outside Jerusalem, Jesus sent two disciples to fetch a colt nobody had ridden. He told them where it was and what to say if challenged. It was all there.",
        why:"Jesus arranged this. The donkey wasn’t a convenience. Zechariah had said the king would come on one, and Jesus was quoting the prophet with his transport." },
      { line:"The owners asked what they were doing. “The Lord needs it,” the disciples said, and the owners let it go. Mark doesn’t explain. Either it was arranged, or the words were enough.",
        why:"Somebody gave up a donkey and never got a verse with their name in it. Most of the help Jesus got was like that." },
      { line:"They threw cloaks on the colt, and Jesus rode down the Mount of Olives into the city, the crowd carpeting the road with cloaks and branches. Kings got that. On war horses." },
      { line:"The crowd shouted Hosanna, which means “save us now,” and blessed the coming kingdom of David. Some Pharisees told Jesus to quiet them. He said the stones would cry out instead.",
        why:"Matthew adds children shouting in the temple and leaders objecting. Jesus quoted a psalm back at them: from the lips of children, praise. He wanted the kids loud." },
      { line:"Mark ends the day flatly: Jesus went into the temple, looked around, and since it was late, went back to Bethany. By Friday the same city would call for his death." }
    ],
    noticed:"A king on a borrowed donkey, cheered by children and told to hush by officials. He came gently on purpose, so following him would be a choice. Five days later it was. Palm Sunday is the loud start of the hardest week in the Bible."
  },
  "jacob-esau": {
    scenes:[
      { line:"Twins, fighting since the womb, Genesis says. Esau came out first, red and hairy, a hunter. Jacob came out holding his heel, a schemer. “Jacob” means roughly “heel-grabber.”",
        why:"Esau sold his birthright for lentils because he was hungry right now. Genesis says he despised it. Jacob bought it because he wanted it too much. No heroes in this chapter." },
      { line:"Isaac, old and blind, sent Esau hunting so he could bless him. Rebekah overheard, dressed Jacob in Esau’s clothes and goat skin, and sent him in with a lie. It worked, barely.",
        why:"When Esau found out, Genesis says he cried out with a great and bitter cry. Then he said what he’d do once their father died. Jacob left that week." },
      { line:"Jacob ran north with nothing, slept with a rock for a pillow, and dreamed of a stairway to heaven and God promising to go with him. Then twenty years away." },
      { line:"God told Jacob to go home. He sent word to Esau and got back: he’s coming, with four hundred men. Jacob split his camp, sent gifts ahead, and prayed: I am unworthy.",
        why:"That night, alone, he wrestled with a stranger until dawn, got his hip knocked out of joint, and a new name: Israel. He limped toward his brother the next morning." },
      { line:"Esau saw him coming and bowing, seven times, like a servant. And Esau ran. Threw his arms around his neck, kissed him, and both wept. Nobody says what the men were for.",
        why:"Maybe Esau came to fight and changed his mind on the road. Maybe he’d forgiven him years ago. The text just says he ran. It leaves the rest to him." },
      { line:"Esau refused the gifts; he had plenty. Jacob insisted, and Esau took them. Jacob said seeing Esau’s face was like seeing God’s. He’d wrestled with God the night before. He meant it." },
      { line:"The brothers didn’t live together after; they parted in peace. Twenty years, two frauds, a death threat, and it closed with a hug and some livestock. This family made it." }
    ],
    noticed:"Jacob was a cheat, Esau was a hothead, and their mother picked a favorite. It should have ended badly. Instead the wronged brother ran, and the guilty one bowed, and they cried on each other. Families can come back from almost anything, if somebody runs."
  },
  "talents": {
    scenes:[
      { line:"A man leaving on a journey handed his property to three servants: five talents, two, and one. A talent was silver worth about twenty years’ wages. One bag was a fortune." },
      { line:"The first two put the money to work at once and doubled it. Matthew doesn’t say how. They traded with money that wasn’t theirs, for a master who might be gone years.",
        why:"They could have lost everything. They read the master as someone who would rather have it risked than hoarded, and they were right." },
      { line:"The third dug a hole and buried his. He explains later: the master was hard, and he was afraid. So he did the one thing that couldn’t be a mistake. It was.",
        why:"Fear is very good at disguising itself as caution. He didn’t lose a coin, and that turned out to be the problem." },
      { line:"The master came back and settled accounts. The ten-bag servant and the four-bag servant got word-for-word the same speech: well done, good and faithful servant, enter my joy.",
        why:"If the master had been keeping score, the second servant would have gotten a smaller speech. He didn’t. Faithful was the measure, not the total." },
      { line:"The third handed back exactly what he’d been given, with a speech about the master being harsh. The master called him wicked and lazy and gave his talent to the first servant.",
        why:"The servant’s picture of the master was wrong, and his fear made it true for him. He was judged by the master he imagined, not the one who said “well done” twice." },
      { line:"Jesus told this in his last week, between a story about staying ready and one about sheep and goats. “Talent” has meant a natural gift ever since. The story outran the word." }
    ],
    noticed:"Two servants risked money that wasn’t theirs and got identical praise. One buried his to stay safe and lost everything. The amounts never mattered; the master was looking for trust. Fear that calls itself caution is still fear."
  },
  "peter-water": {
    scenes:[
      { line:"After feeding the crowd, Jesus sent the disciples across the lake and went up the hill to pray. By the small hours they were miles out, rowing into a headwind, going nowhere.",
        why:"They were out there because he sent them. Mark adds that he could see them straining at the oars. He let them row for a while." },
      { line:"Around the fourth watch, before dawn, they saw a figure walking on the water and screamed that it was a ghost. Jesus called out: take courage, it’s me, don’t be afraid.",
        why:"Peter’s reply is pure Peter: if it’s you, tell me to come. Not “come to us.” He wanted to be out there. Jesus said one word." },
      { line:"Peter got out of the boat and walked on the water toward Jesus. Matthew says it flatly. It happened. For a few steps, a fisherman stood on the Sea of Galilee." },
      { line:"Then he noticed the wind. Matthew’s word is “saw.” He looked at the thing that could kill him instead of the one who called him, and went down. “Lord, save me.”",
        why:"Jesus caught him immediately, Matthew says, and asked why he doubted. The question came while he was already holding on, which changes how it sounds." },
      { line:"They climbed in, the wind dropped, and the whole boat worshiped him: truly you are the Son of God. The eleven who stayed dry said it too. They’d seen enough." },
      { line:"Peter is the only person besides Jesus who ever walked on water, and he sank. Both in the same minute. People have argued ever since about which half matters. Matthew kept both." }
    ],
    noticed:"Peter walked on water and sank, in that order, inside sixty seconds. Jesus caught him before the lecture. If you only remember the sinking, you missed the walking; if you only remember the walking, you missed the hand."
  },
  "hannah": {
    scenes:[
      { line:"Hannah couldn’t have children, and in that world that was a public failure. Her husband’s other wife, Peninnah, had plenty, and reminded her of it until she cried.",
        why:"Elkanah, her husband, asked whether he wasn’t worth more to her than ten sons. He meant it kindly. It missed completely. She went to the sanctuary instead." },
      { line:"She prayed in bitterness of soul, the text says, weeping, lips moving, no sound. She vowed: a son, and she would give him to God for life. The Bible’s first silent prayer.",
        why:"Hannah didn’t perform. She poured out everything to the only one who could hear it. That turned out to be the right audience." },
      { line:"Eli the priest, watching from his chair, decided she was drunk and told her to sober up. She corrected him, politely. He blessed her and asked God to grant her request, unasked.",
        why:"Eli got her completely wrong and then did the right thing anyway. He was better at blessing than at guessing." },
      { line:"She went home, ate, and her face was no longer sad. Nothing had happened. No baby, no promise, just an old man’s blessing. That was enough to change her face." },
      { line:"God remembered her, the text says, and she had a son, Samuel. When he was weaned, she took him to Shiloh and left him with Eli, as vowed. She visited every year.",
        why:"She gave back the one thing she’d begged for. God gave her five more children, which she hadn’t asked for. The ledger in this story doesn’t balance the way you’d expect." },
      { line:"Then she sang. My heart rejoices in the Lord; there is no rock like our God. A thousand years later Mary, pregnant with Jesus, sang a song with the same shape." }
    ],
    noticed:"A sad woman prayed with no sound, got misjudged by the priest, walked home lighter with nothing in hand, and then kept the hardest promise in the book. Her son became the man who heard God in the night. Quiet prayers echo a long way."
  },
  "lazarus": {
    scenes:[
      { line:"Lazarus of Bethany got sick, and his sisters sent Jesus a message: the one you love is sick. John says Jesus loved all three. Then he stayed put for two days.",
        why:"The delay was deliberate; Jesus says so to his disciples. He let it get worse. That’s hard to read, and John doesn’t soften it." },
      { line:"By the time Jesus arrived, Lazarus had been buried four days. Martha went out to meet him and said the thing everyone was thinking: if you’d been here, he wouldn’t have died.",
        why:"She said it to his face, and then said she still trusted him. Jesus didn’t correct the first part. Honest grief and faith turn out to fit in the same sentence." },
      { line:"Mary came and said the same words, weeping, and the crowd wept, and John says Jesus was deeply troubled. Then the shortest verse in the Bible: Jesus wept." },
      { line:"At the tomb, Jesus ordered the stone moved. Martha, practical, pointed out that four days in, there would be a smell. They moved it. Jesus thanked his Father out loud, in advance.",
        why:"The stone-movers didn’t know what was coming. They did the heavy, awkward thing because he asked. That’s most of faith, most days." },
      { line:"Then Jesus shouted: Lazarus, come out. And the dead man walked out, hands and feet wrapped, face covered. “Unbind him,” Jesus said, “and let him go.” Freeing him was his friends’ job.",
        why:"He called one name. Not “everyone, come out,” which John’s readers would notice. Lazarus was a sign, not the general rule. Yet." },
      { line:"On the road, Jesus had told Martha: I am the resurrection and the life; whoever believes in me will live, even though they die. Lazarus was the demonstration. Easter was the proof." }
    ],
    noticed:"Jesus let his friend die, let the sisters say so, cried with them, and then called the man out by name. He never skipped the sadness to get to the miracle. Grief and hope in the same afternoon. That order is the whole gospel."
  },
  "sower": {
    scenes:[
      { line:"Jesus taught from a boat because the crowd was too big. A farmer, he said, went out to sow, throwing seed the way farmers did then: by the handful, before plowing.",
        why:"The farmer didn’t ration seed for the good patches. That wastefulness is the first clue about who the farmer is." },
      { line:"Seed on the path got eaten by birds before it could do anything. Jesus said that’s the word landing on someone and being snatched away before it gets in." },
      { line:"Seed on shallow soil over rock came up fast and looked great, then withered in the sun, no roots. That’s someone who takes the word with joy and quits when trouble comes.",
        why:"The fastest sprout in the field is often the shallowest. Enthusiasm and roots are different things, and only one survives August." },
      { line:"Seed among thorns grew but got choked and never produced grain. Jesus named the thorns: worries, the lure of wealth, wanting other things. Not evil. Just crowded.",
        why:"The thorny plant didn’t die. It stayed alive and useless. A busy, anxious life can look fine from the road." },
      { line:"Seed on good soil produced thirty, sixty, a hundred times over. For a farmer then, a sevenfold return was a good year. A hundredfold wasn’t a harvest. It was a miracle." },
      { line:"The disciples asked what it meant, and Jesus walked them through it, soil by soil. If the people closest to him needed the explanation, needing one yourself is no failure." }
    ],
    noticed:"Three soils out of four failed, and the farmer threw seed on all of them anyway. Jesus named the story after him, not the dirt. Whatever ground you are today, the sower hasn’t stopped."
  },
  "baptism": {
    scenes:[
      { line:"John the Baptist wore camel hair, ate locusts and honey, and stood in the Jordan telling people to repent, which means turn around. Crowds came from all Judea to be baptized.",
        why:"Baptism in the river was a public way of saying: I’ve been going the wrong way, and I’m done with it. People lined up to say it." },
      { line:"Then Jesus came from Galilee to be baptized. John balked. He knew who this was, and said he should be the one getting baptized. Jesus said let it happen; it was right.",
        why:"Jesus had nothing to repent of, and got in the water anyway. He chose to stand with everyone else instead of above them. It set the pattern for the next three years." },
      { line:"Coming up out of the water, Jesus saw the heavens torn open and the Spirit descending like a dove. All three Gospels say “like.” It was the gentlest picture they had." },
      { line:"And a voice: this is my beloved Son, with whom I am well pleased. Jesus hadn’t taught, healed, or done anything public yet. The approval came first, before the résumé.",
        why:"That order matters. God’s love for Jesus wasn’t payment for a good job. Christians say the same is true at any baptism: named and loved first, and the living comes after." },
      { line:"Immediately, Mark says, the Spirit drove him into the desert for forty days of hunger and testing. The voice at the river didn’t promise an easy road. Just a true one." }
    ],
    noticed:"Jesus got in line with sinners at the river and God called him beloved before he had done a thing. Baptism is that moment, repeated: you’re named and loved before the proving starts, and the proving never was the point."
  },
  "paul-silas": {
    scenes:[
      { line:"In Philippi, Paul freed a slave girl from a fortune-telling spirit, which cost her owners money. They had Paul and Silas beaten with rods and jailed, feet in stocks.",
        why:"They hadn’t been tried. They were Roman citizens, which should have protected them, and nobody asked. At midnight, bleeding, they sang. Luke reports it without comment." },
      { line:"The other prisoners were listening. Luke says that, and nothing more. You can picture the jail going quiet, men who’d heard every sound a prison makes hearing a new one.",
        why:"Nobody told the prisoners to listen. A hymn in the inner cell at midnight is the kind of thing that stops a room." },
      { line:"Then an earthquake, strong enough to shake the foundations, open every door and loosen every chain. And, strangely, nobody left. Luke doesn’t explain that either." },
      { line:"The jailer woke, saw open doors, and assumed the worst. Losing prisoners could cost a jailer his life, and he despaired. Paul shouted: do yourself no harm, we’re all here.",
        why:"Paul had every reason to walk out. He stayed for the man who had locked him up, and the man knew it. He came in shaking and asked how to be saved." },
      { line:"Believe in the Lord Jesus, Paul said, you and your household. The jailer washed their wounds, was baptized with his family, and fed them. Luke says the house was full of joy.",
        why:"He answered a beating with a basin of water and a meal. Repentance usually looks like something practical done fast." },
      { line:"In the morning the magistrates sent word to release them quietly. Paul refused: they had beaten Roman citizens without trial, and could come apologize in person. They did." }
    ],
    noticed:"Two men sang in the worst cell in the jail before any help arrived. When the doors opened, they stayed for the guard. By two in the morning he was feeding them. Singing in the dark turns out to be contagious."
  },
  "pentecost": {
    scenes:[
      { line:"Jesus went up to heaven and left instructions: wait in Jerusalem for the Holy Spirit. No date. About a hundred and twenty people waited together for ten days, praying and, presumably, wondering.",
        why:"They could have drifted off one at a time. Instead they stayed in the room, which turned out to be where it happened." },
      { line:"On Pentecost morning: a sound like a violent wind filling the house, and what looked like tongues of fire resting on each person. Luke says “like” both times. He chose words carefully." },
      { line:"Jerusalem was packed with pilgrims from fifteen regions, and each heard Galilean fishermen speaking their home language. Some were amazed. Some blamed wine. It was nine in the morning.",
        why:"Luke lists every nation. The point of the list is that no one was left out. The good news arrived in everybody’s first language, which is still how it works best." },
      { line:"Peter, who seven weeks earlier had denied knowing Jesus three times to a servant girl, stood up in front of thousands. Same man. Something had changed, and it wasn’t his personality.",
        why:"Courage from the Spirit isn’t a louder voice. It’s the old fear losing its grip. Peter was still Peter. He just wasn’t hiding anymore." },
      { line:"Peter preached Jesus: his life, his death, God raising him. The crowd was cut to the heart and asked what to do. Repent and be baptized, he said. Three thousand did.",
        why:"The church went from 120 to 3,000 in a day, which no growth strategy can explain. Wind, fire, one sermon, and a lot of people who’d been waiting for something true." },
      { line:"Acts 2 ends with the new church eating together, praying, and selling things to help whoever needed it. Luke says they had glad and sincere hearts. People kept joining." }
    ],
    noticed:"They waited, the Spirit came, and the first thing it did was get scared people talking. Peter, the one who hid, stood up first. Pentecost is the church’s birthday, but the real story is about courage arriving."
  },
  "bartimaeus": {
    scenes:[
      { line:"Jericho, a big crowd, and a blind man named Bartimaeus begging by the road. Mark gives his name, which he doesn’t do for most people Jesus healed. Someone remembered him.",
        why:"He called Jesus “Son of David,” which was a royal title. A beggar on the roadside had worked out who Jesus was before most of the crowd had." },
      { line:"The crowd told him to shut up. Mark says “many” did. He shouted louder. Then Jesus stopped, and suddenly the same people were saying “cheer up, he’s calling you.” Crowds turn fast.",
        why:"The crowd’s idea was that Jesus had better things to do. Jesus’ idea was that this was the thing to do. He stopped the whole procession for one man." },
      { line:"Bartimaeus threw off his cloak, which for a beggar was coat, bed and coin collector in one, and jumped up. A blind man leaving his only possession to run toward a voice.",
        why:"He wasn’t careful with the cloak because the cloak had stopped being the point. That’s what being called does." },
      { line:"Jesus asked what he wanted. Everyone could see he was blind. Jesus asked anyway, because being asked is part of being a person, and Bartimaeus answered: Teacher, I want to see." },
      { line:"“Go, your faith has healed you.” He could see at once, and he didn’t go. He followed Jesus down the road to Jerusalem and the cross. All of it." }
    ],
    noticed:"The crowd said be quiet. Bartimaeus got louder. Jesus stopped for him, asked what he wanted, and let him say it. If you’ve ever been told your voice doesn’t matter, this story disagrees."
  },
  "samuel": {
    scenes:[
      { line:"Samuel was a boy living at the tabernacle at Shiloh, helping Eli, the old priest. Messages from God were rare then, the text says. Nobody expected one, least of all a kid.",
        why:"Samuel ran to Eli because Eli was the only person who ever called him. He hadn’t heard God’s voice before, the text says, so he had no way to recognize it." },
      { line:"Three times the voice, three times the boy at Eli’s door, three times “I didn’t call you.” Eli was nearly blind, but on the third trip he worked it out.",
        why:"Eli could have been annoyed. Instead he figured out that God was calling a child and not him, and he helped anyway. That took some humility." },
      { line:"Eli’s instructions were exact: lie down, and if it happens again, say “Speak, Lord, for your servant is listening.” He gave the boy a script, which is what good teachers do." },
      { line:"The fourth time, the text says the Lord came and stood there. Samuel said the words, almost. He left out “Lord,” which the writer noticed. God spoke to him anyway.",
        why:"What God said was hard: judgment on Eli’s family for his sons’ corruption. Samuel was afraid to tell Eli in the morning. Eli made him, and took it." },
      { line:"Samuel grew up to be the prophet who anointed Israel’s first two kings. It started with a boy who got the wrong room three times, and kept getting up anyway." }
    ],
    noticed:"Samuel went to the wrong room three times before he said the right thing once. God didn’t mind the practice runs. The whole requirement was: show up and listen. That part hasn’t changed."
  },
  "abraham": {
    scenes:[
      { line:"Abram was seventy-five, living in Haran, when God told him to leave his country, his relatives and his father’s house for a land he’d point out later. No map. Abram went.",
        why:"The promise came with the order: a great nation, a great name, a blessing for everyone on earth through him. Abram had zero children at the time. He went anyway." },
      { line:"Years later, still childless, Abram said what anyone would: what good is any of this without an heir? God walked him outside and told him to count the stars. That many.",
        why:"Genesis 15:6 is one of the most quoted lines in the Bible: Abram believed the Lord, and it was credited to him as righteousness. He didn’t do anything. He believed." },
      { line:"Nobody can count the stars. That was the point. The promise was sized so Abram couldn’t check it. He had to take God’s word, which is all a promise ever is." },
      { line:"By Genesis 18, Abram is Abraham, Sarai is Sarah, and she’s ninety. Three visitors, one of them the Lord, announce a son within the year. Sarah, listening at the tent, laughs.",
        why:"The Lord asked why she laughed, and whether anything was too hard for him. She got scared and denied it. “Yes, you did laugh.” God wasn’t offended. It was a fair laugh." },
      { line:"A year later the boy arrived, Abraham a hundred, Sarah ninety. They named him Isaac, “he laughs.” Sarah said God had made her laugh, and everyone who heard would laugh with her.",
        why:"The first laugh was disbelief. The second was joy. Naming the kid after both of them was either a joke or a confession. Probably both." },
      { line:"Twenty-five years, one baby, and the promise was only getting started. Israel, David, and eventually Jesus all trace back to this family. Abraham saw one star and trusted the rest." }
    ],
    noticed:"Abraham left without a map, believed without a baby, and waited a quarter of a century. The Bible’s word for that is faith, and it says God counts it as being right with him. That’s a low bar and a high one at the same time."
  },
  "commandments": {
    scenes:[
      { line:"Three months out of Egypt, the people camped at Sinai. God told them to wash, get ready, and not touch the mountain. On the third morning it shook and smoked.",
        why:"They had three days’ warning. Meeting God wasn’t something you wandered into. You prepared, and then you went and stood there, scared." },
      { line:"The first words out of the cloud weren’t a command. They were a reminder: I’m the Lord your God, who brought you out of slavery. Everything after that rests on it." },
      { line:"Then ten commandments. Four about God: no rivals, no idols, no misusing his name, a rest day. Six about people: honor parents; no murder, adultery, stealing, lying, coveting.",
        why:"God first, then people. Jesus boiled it down the same way: love God with everything, and your neighbor as yourself. The order isn’t random." },
      { line:"Number five, honor your father and mother, is the only one with a promise attached: so that it may go well with you. The shopping is ours; the rule isn’t.",
        why:"Honor doesn’t mean agree. It means treat them as people who matter, including when the game is at a good part." },
      { line:"Number nine is about lying, specifically lying about other people. In a court it gets someone punished. At home it gets your brother blamed. Same rule, smaller room.",
        why:"The truth usually costs you now and saves you later. A lie is the other way round, and the bill always comes." },
      { line:"The people were so shaken they asked Moses to be the go-between. Moses said God came to test them, so fear of him would keep them from sin. Then he went up." }
    ],
    noticed:"God introduced himself before giving a single rule. The rules were from the one who had just carried them out of Egypt, which changes what a rule is. A map from a rescuer, not a cage from a stranger."
  },
  "red-sea": {
    scenes:[
      { line:"After ten plagues, Pharaoh let the Israelites go, and they left that night. God led them with a pillar of cloud by day and fire by night, avoiding the short coast road.",
        why:"Exodus says God avoided the short road on purpose, because it ran through a war zone and the people might turn back. The slow road was the kind one." },
      { line:"Pharaoh changed his mind, as he did a lot, and sent six hundred chariots after them. The Israelites saw the dust and panicked. “Were there no graves in Egypt?” they asked Moses.",
        why:"Moses answered with the only thing he had: don’t be afraid, stand firm, the Lord will fight for you. He didn’t know how. He said it anyway." },
      { line:"God’s reply to Moses is direct: why are you crying out to me? Tell the people to move. Lift your staff. The instruction came before the sea did anything." },
      { line:"A strong east wind blew all night, and the sea divided. Exodus says dry ground, twice, with the water standing like walls on either side. The whole nation walked through before dawn.",
        why:"Nobody is recorded hesitating. When the only way out is a path that shouldn’t exist, you take it." },
      { line:"The Egyptians followed them in, and at dawn Moses stretched out his hand and the sea returned. Exodus 14:28 says not one of the army survived. Israel watched from the far shore.",
        why:"It’s the hard part of the story, and the Bible doesn’t soften it. Israel was free. The army that came to drag them back was gone." },
      { line:"Miriam, Moses’ sister and a prophet herself, took a tambourine, and the women followed her dancing. Her song is one verse long: sing to the Lord, for he has triumphed gloriously." }
    ],
    noticed:"Trapped people shout. Scared leaders say “be still.” God says “go forward” before the way opens. On the other side, the first thing anyone did was sing. That order has held up for a long time."
  },
  "builders": {
    scenes:[
      { line:"This is the last thing Jesus said in the Sermon on the Mount, the closing argument. Two builders. One dug down to bedrock, which takes forever. One built on sand.",
        why:"Jesus doesn’t say the sand builder was lazy. Luke’s version says he just didn’t dig a foundation. On a dry day, nobody could tell." },
      { line:"Then the weather, which in that country means a dry riverbed turning into a flood in an hour. Rain, torrents, wind. Matthew uses the same words for both houses." },
      { line:"The sand house fell, and Matthew adds, “great was its collapse.” Jesus’ point: the two builders are people who hear his words. One does them. One just hears.",
        why:"Hearing was never the hard part. Crowds heard him. The difference was whoever went home and did something about it." },
      { line:"The playground is ours, not Matthew’s. The rule is his, from the same sermon: treat people the way you’d want to be treated. Doing that when someone takes your turn is digging.",
        why:"Nobody builds a foundation in one afternoon. It’s a lot of ordinary digging that no one notices until the storm." },
      { line:"Matthew says the crowds were amazed, because Jesus taught with authority. He had just told them their lives were houses, and a storm was coming. That tends to get attention." }
    ],
    noticed:"Same storm, same rain, two different foundations. Jesus said hearing him isn’t the rock. Doing what he said is. Most of it happens in small, unwatched moments."
  },
  "feeding": {
    scenes:[
      { line:"Thousands followed Jesus up a hill, mostly because of the healings, and nobody had packed dinner. Jesus asked Philip where to buy bread. John says he already knew what he would do.",
        why:"Philip answered like an accountant: two hundred denarii, about eight months’ wages, wouldn’t buy a bite each. He wasn’t wrong. He just wasn’t answering the real question." },
      { line:"Andrew turned up a boy with five barley loaves and two small fish. Barley was the cheap bread. A poor kid’s lunch, and the only food on the hill.",
        why:"Andrew handed it over with a shrug: “what good is that among so many?” The boy handed it over without a speech. John doesn’t even give his name." },
      { line:"Jesus told the disciples to seat everyone. There was plenty of grass, John notes, the kind of detail you remember if you were there. Five thousand men sat down, plus families.",
        why:"The disciples had no idea what came next. They seated the crowd anyway. Sometimes the instruction is the whole plan you get." },
      { line:"Jesus took the bread, gave thanks, and handed it out. Then the fish. Everyone ate as much as they wanted. John doesn’t explain how. Nobody does." },
      { line:"When they were full, Jesus had the leftovers gathered so nothing was wasted. Twelve baskets, one per disciple, from five loaves. The math had gone the other direction.",
        why:"Even with a miracle on the table, Jesus didn’t waste bread. Plenty isn’t a reason to be careless." },
      { line:"The crowd decided he must be the promised Prophet, and in the next verse they try to make him king by force. He leaves. The boy, presumably, went home hungry and famous." }
    ],
    noticed:"Philip counted money. Andrew counted loaves. The boy gave what he had without counting, and that turned out to be the only number that mattered."
  },
  "lords-prayer": {
    scenes:[
      { line:"Luke says Jesus was praying somewhere and, when he finished, one of the disciples asked him to teach them how. Nobody is born knowing. They had to ask.",
        why:"Jesus didn’t tell them to figure it out. He gave them actual words, short enough to memorize on the spot." },
      { line:"In Matthew, Jesus first says what not to do: pray on street corners so people can see how religious you are. His word for those people was “hypocrites,” which means actors.",
        why:"His alternative was a shut door and a Father who sees in secret. If nobody is watching, you find out fast whether you were praying to God or to the audience." },
      { line:"Then the prayer itself. It starts with “Our,” so even alone you’re praying with everybody. “Hallowed” is an old word for holy. “Your kingdom come” asks for God’s way to win." },
      { line:"“Give us this day our daily bread” asks for one day’s worth. That isn’t a lack of ambition. It’s a plan to come back tomorrow.",
        why:"A year’s supply would mean you didn’t need to talk to God again until next year. Daily bread keeps the conversation going." },
      { line:"“Forgive us our debts, as we also have forgiven our debtors.” Jesus added, right after the prayer, that if you don’t forgive others, don’t expect it yourself. He meant it.",
        why:"Forgiving doesn’t make what happened okay. It means you stop carrying it. Jesus seems to think you can’t hold a grudge and God’s forgiveness in the same hand." },
      { line:"Before the prayer, Jesus said something that makes it easier: your Father knows what you need before you ask. So the words don’t have to be clever. They have to be yours." }
    ],
    noticed:"The disciples asked for a lesson and got a short prayer, a shut door, and a promise that God already knows. Two thousand years later, people still say the same words. They work."
  },
  "children": {
    scenes:[
      { line:"Parents were bringing their kids to Jesus for a blessing, and the disciples were turning them away. Mark doesn’t say why. Probably they thought they were protecting his time.",
        why:"Jesus was indignant, which is a strong word for him. He told them to let the children come and stop getting in the way." },
      { line:"Then he said the part people remember: God’s kingdom belongs to people like these. Not the clever ones in the crowd, or the important ones. The kids.",
        why:"The children didn’t have to earn their place. They just came when he called. Mark says he took them in his arms, which is more than a pat on the head." },
      { line:"The hard line comes next: whoever doesn’t receive the kingdom like a little child will never enter it. He said it to the grown-ups, who were the ones with the problem." },
      { line:"He held them, put his hands on them, and blessed them. That’s the whole scene. Four verses, and the disciples never quite live it down." }
    ],
    noticed:"The disciples assumed children were an interruption. Jesus made them the point. If you ever feel too small to count, this is the story to remember."
  },
  "creation": {
    scenes:[
      { line:"The Bible starts with God making everything, and the first thing he makes is light. Before that, the text says, the earth was formless and empty. Nothing to look at yet." },
      { line:"Days two to five go fast: sky, sea, land and plants, then sun, moon and stars, then fish and birds. God tells them to fill the place up, and they do.",
        why:"Nobody told the fish to be careful. The instruction was to fill the seas, which is hard to do from one spot." },
      { line:"Genesis 2 tells it close up. God makes a man, then brings him every animal to see what he’ll call them. Whatever he said, that stuck. So “elephant” is Adam’s fault.",
        why:"It’s an odd first job, naming things. But you can’t look after something properly until you know what to call it." },
      { line:"God makes a woman too, since it wasn’t good for the man to be alone. Then God looks at everything and calls it very good. Before, it was only good." },
      { line:"The garden was theirs to work and to keep, and they could eat from any tree in it, with one exception this story doesn’t reach. Genesis doesn’t say what they did first.",
        why:"A garden you only eat from goes bad fast. A garden you only work in isn’t much of a gift. The job was both." },
      { line:"On the seventh day God stopped. Not because anything was unfinished, since it wasn’t, and not because he was tired. He stopped, and he made the stopping day special.",
        why:"People who never stop usually think the world will fall apart if they do. The Bible’s answer is that God himself stopped, and it didn’t." }
    ],
    noticed:"Genesis says God made it all, looked at it, and called it very good, people included. Then he rested. If the one who made everything can stop for a day, so can you."
  },
  "jonah": {
    scenes:[
      { line:"God told Jonah to go to Nineveh and warn the people. Nineveh was the capital of the empire that had been bullying Jonah’s people for years.",
        why:"Jonah had a pretty good idea what would happen. The people would say sorry, God would forgive them, and Jonah would have helped his enemies. So he bought a boat ticket instead." },
      { line:"Jonah headed for Tarshish, which was about as far the other way as a ship could take him. He seems to have thought God’s reach stopped at the shoreline." },
      { line:"How can you sleep through this? Get up and call on your God! Maybe he’ll notice us.",
        why:"Jonah slept through the storm like a boy who has decided that a problem he can’t see isn’t really there. Even awake, he kept his secret a while longer." },
      { line:"What must we do to you to calm this sea?",
        why:"Jonah ran from God, but he never lied to the sailors. Once they asked him straight out, he told them everything and took the blame." },
      { line:"You’re a sailor. This stranger caused the storm, admitted it, and told you to throw him overboard. You could. Nobody would blame you.",
        why:"They rowed until they couldn’t, then prayed to Jonah’s God before they let go. The sailors, who barely knew God, were kinder to Jonah than Jonah wanted to be to Nineveh." },
      { line:"Jonah spent three days and three nights inside a great fish. It was not, by any measure, a comfortable way to think things over." },
      { line:"The fish spat him onto dry land, and God gave him the very same job, word for word, as if the whole running-away business had never happened.",
        why:"Jonah walked into the biggest city of his people’s enemies with no army and no bodyguard, just a message. Whatever else you say about Jonah, he wasn’t a coward." },
      { line:"Forty more days and Nineveh will be overturned!",
        why:"The king took off his royal robe, sat in ashes, and made the whole city fast, cows included. A stranger with one sentence had turned the most powerful city around." },
      { line:"Jonah’s message worked. The whole city changed. As far as Jonah was concerned, this was the worst thing that could possibly have happened." },
      { line:"God gave Jonah a shady plant, and Jonah loved it. God sent a worm to eat it, and Jonah was furious. God had a question waiting.",
        why:"The book ends on God’s question, with no answer from Jonah. The writer left a blank on purpose, and you’re the one holding the pencil." }
    ],
    noticed:"Jonah was brave, honest and stubborn, all at once. He didn’t mind God forgiving him for running away. He just couldn’t stand to see God forgive Nineveh. That’s a very human problem."
  },

  "good-samaritan": {
    scenes:[
      { line:"I know the law: love God, and love your neighbor as yourself. But where exactly does “neighbor” stop?" },
      { line:"Jesus answered with a story. A man was robbed on the road to Jericho, a lonely road with plenty of places for robbers to hide." },
      { line:"You’re a priest, and you know the rules about staying clean for temple work by heart. A man is lying by the road. He might even be dead.",
        why:"Then a Levite, a temple helper, came along and did the very same thing. Two religious professionals, two walks past, and not one rule broken." },
      { line:"Two people who worked for God had walked past. Jesus’ listeners were probably waiting for a hero next. They were not expecting the one they got." },
      { line:"You’re a Samaritan. The people hearing this story don’t like Samaritans, and they’re fairly sure you don’t like them either. There’s a hurt man by the road.",
        why:"He didn’t stop to ask whose side the man was on. He bandaged him, put him on his own donkey, and walked." },
      { line:"I’ve paid for one night. I can’t stay. I could leave now and still have done more than anyone else did.",
        why:"He paid two days’ wages for a stranger and promised more. That’s the kind of kindness that costs real money, not just a nice feeling." },
      { line:"Jesus asked, “Which of these three was a neighbor to the man?” The teacher had to answer, and everyone was listening.",
        why:"Notice that he couldn’t quite bring himself to say “the Samaritan.” He said “the one who showed mercy.” Then Jesus said, “Go and do likewise.”" },
      { line:"The teacher wanted to know where the line was. Jesus answered by erasing it." }
    ],
    noticed:"The teacher wanted a list of who counted as his neighbor. Jesus gave him a job instead. The people who knew the most rules missed the point, and the outsider didn’t."
  },

  "lost-sheep": {
    scenes:[
      {},
      { line:"You’re a shepherd with a hundred sheep, and one has wandered off. Ninety-nine percent is a great score on a test. It’s a terrible score for a shepherd.",
        why:"He left the ninety-nine in the pasture and went after the one, and he didn’t come back until he found it. That’s not good math. It’s good shepherding." },
      { line:"You’re the lost sheep. Nobody decides to get lost. You just follow one good idea after another until you look up and nothing looks familiar." },
      { line:"Your shepherd is calling. You know that voice.",
        why:"Jesus doesn’t say what the sheep did, and maybe that’s the point. The story isn’t about how good the sheep was at being found. It’s about the shepherd." },
      { line:"There it is: tangled, tired and muddy. If you were going to give a lecture, this would be the moment.",
        why:"He didn’t lecture. He put it on his shoulders and carried it home, happy. That’s exactly what the grumblers didn’t expect Jesus to say." },
      { why:"Jesus said heaven celebrates more over one person who turns back than over ninety-nine who don’t need to. The grumblers were listening. They probably noticed." }
    ],
    noticed:"The grumblers thought being close to God meant staying away from sinners. Jesus told a story where God is the one out searching for them."
  },

  "prodigal-son": {
    scenes:[
      { line:"A father had two sons. The younger one asked for his share of the family money early, which is a bit like saying, “I can’t wait for you to be gone.”",
        why:"He went far away and spent every coin on wild living. It went about as well as you’d expect." },
      { line:"Then came a famine. The boy who had wanted to be free was now feeding someone else’s pigs, and envying what they got for dinner." },
      { line:"I will go back to my father and say, ‘Father, I have sinned against heaven and against you.’",
        why:"He rehearsed a whole speech on the way home. He planned to ask to be hired as a worker, since he figured he’d lost the right to be a son." },
      { line:"You’re the father. Your son took his share of everything and wasted it. And now, way down the road, here he comes.",
        why:"In those days a respectable old man didn’t run. This one ran anyway, and hugged his son before the speech was even finished." },
      { line:"Bring the best robe and put it on him! This son of mine was dead and is alive again! He was lost and is found!" },
      { line:"You’re the older brother. You never asked for your share early. You never ran off. You worked every single day. And there’s a party, and it isn’t for you.",
        why:"He refused to go in. He said, “All these years I’ve worked for you, and you never gave me even a young goat to party with!” He wasn’t entirely wrong." },
      { line:"The father left his own party to go and plead with his angry son. That’s twice in one day he went out to find a son who was lost." },
      { why:"The story stops with the door open and the older brother outside. Jesus told it to people who kept every rule. He left the ending for them to write." }
    ],
    noticed:"One son was lost far away. The other was lost standing right outside the door. The father went out to both. Jesus told this story to people who were sure they were the good son."
  },

  "david": {
    scenes:[
      { line:"Jesse brought his sons to Samuel, oldest first. The oldest, Eliab, looked so much like a king that Samuel was sure the job was done.",
        why:"Nobody had even bothered to call David in from the fields. When your own father forgets to invite you, you’re not expecting to be picked." },
      { line:"God told Samuel something that’s easy to say and hard to do: people judge by the outside, but God looks at the heart." },
      { line:"Goliath was over nine feet tall, and his armor alone weighed more than most fourth graders. Every day he shouted the same dare.",
        why:"For forty days, the whole army found reasons to stay in line. Nobody wanted to be the first to volunteer to lose." },
      { line:"David showed up with lunch for his brothers and started asking questions. His big brother told him, in front of everyone, that he was just a show-off.",
        why:"David said, “What have I done now? It was just a question.” Then he walked away and kept asking. Not every argument needs winning." },
      { line:"I’ve chased off lions and bears to save my father’s sheep. The Lord who rescued me from them will rescue me from this giant." },
      { line:"Saul dressed David in his own armor, which is like being handed your dad’s suit for a job interview. It didn’t fit, and David couldn’t walk.",
        why:"David took it all off. He went to fight with five stones and a sling, the tools he actually knew how to use." },
      { line:"You come against me with sword and spear and javelin, but I come against you in the name of the Lord of Hosts.",
        why:"Goliath laughed at him. Then David ran at him, slung one stone, and the giant fell face-first. The stone did the work. The other four just watched." },
      { line:"The army had spent forty days measuring Goliath. David took about five minutes, and his measurement came out different." }
    ],
    noticed:"Everyone, Samuel included, kept judging by size: the tall brother, the huge giant, the king’s armor. Every time, God chose the opposite. Watch how often that happens in the Bible."
  },

  "christmas": {
    scenes:[
      { line:"An angel appeared to a young woman in a small town nobody had heard of, and told her she would be the mother of God’s promised King.",
        why:"Mary asked the sensible question: “How can this be?” The angel answered, and Mary said yes. Being brave doesn’t mean you stop asking questions." },
      { line:"Mary said yes without a map, a plan, or any idea what to tell the neighbors. She had one step in front of her, and she took it." },
      { line:"The emperor wanted everyone counted, mostly so he could tax them. So Joseph and Mary, very close to having her baby, had to travel to Bethlehem.",
        why:"Joseph could have gone alone. He brought Mary with him and stayed by her side, which is what you do when you’ve promised to look after someone." },
      { line:"They reached Bethlehem and found every room taken. The most important birth in history was about to happen, and nobody had saved them a spot.",
        why:"So God’s Son was born and laid in a feeding box. If you were planning a royal arrival, you would not plan it like this. That seems to be the point." },
      { line:"All over town, people were sleeping, cooking and counting their coins. Not one of them had any idea what had just happened down the street." },
      { line:"Shepherds worked nights, smelled like sheep, and weren’t invited to many fancy dinners. They were exactly who heaven sent its announcement to first.",
        why:"First one angel, then a whole sky full of them. When they left, the shepherds looked at each other and said, “Let’s go see.” Nobody wrote down who watched the sheep." },
      { line:"The shepherds told everyone they met, and everyone was amazed. Mary, the one person with the most to say, said the least.",
        why:"She treasured all these things and turned them over in her heart. Sometimes the person who talks least has understood the most." },
      { line:"The wise men studied the sky the way other people study maps. When a new star rose, they packed for a very long trip to meet a king." },
      { line:"Go and search carefully for the child. When you find him, report to me, so that I too may go and worship him.",
        why:"They found Jesus, bowed down, and gave him gold, frankincense and myrrh. Then a dream warned them about Herod, so they went home by another road. Wise men indeed." }
    ],
    noticed:"The powerful people in this story, the emperor and King Herod, never once saw the baby. Shepherds and foreigners did. Heaven sent its news to the people nobody would have picked."
  },

  "esther": {
    scenes:[
      { line:"Esther was an orphan raised by her cousin Mordecai. Then the king of Persia held a royal search for a new queen, and Esther was chosen.",
        why:"Mordecai told her not to mention that she was Jewish, and she didn’t. In a palace like that, the less people knew about you, the safer you were." },
      { line:"Haman got a big promotion and a rule that everyone had to bow when he walked by. He enjoyed this very much. Mordecai wouldn’t do it.",
        why:"Haman could have shrugged it off. Instead he decided one man not bowing was reason enough to destroy a whole people. That tells you all you need to know about Haman." },
      { line:"Haman told the king about “a certain people” with different laws, and offered him a fortune to sign an order against them. The king signed without even asking who." },
      { line:"Don’t think you’ll escape just because you live in the palace. And who knows? Maybe you became queen for such a time as this.",
        why:"Esther knew the rule: walk in uninvited and you might be put to death. She said, “If I perish, I perish,” and went anyway, after three days of fasting." },
      { line:"The book of Esther never mentions God, not once. Some readers think that’s the whole point: God was at work even where nobody could see him." },
      { line:"The king held out his gold scepter, which meant she would live. Then he offered her half his kingdom. She asked him to dinner.",
        why:"Two dinners, actually. Esther understood that timing matters, and that a well-fed king is a better listener." },
      { line:"That night the king couldn’t sleep, so he had the royal records read to him, which would put most people right to sleep. Instead he learned Mordecai had saved his life.",
        why:"Haman described the parade he was dreaming of, robe, horse and all. Then he had to give it to Mordecai, and lead the horse himself. Not a good day for Haman." },
      { line:"We have been sold, my people and I, to be destroyed. If we had only been sold as slaves, I would have kept quiet.",
        why:"When the king asked who, Esther pointed across the table: “This wicked Haman!” Haman, who had come for a nice dinner, suddenly lost his appetite." },
      { line:"Jewish families still celebrate Purim every year. They read Esther’s story out loud and make as much noise as they can whenever Haman’s name comes up." }
    ],
    noticed:"Haman had power, money and the king’s ring. Esther had one chance and a dinner invitation. God is never mentioned, and yet everything keeps lining up. Readers have been noticing that for a very long time."
  },

  "ruth": {
    scenes:[
      { line:"Naomi had lost her husband and both her sons in a foreign country. She was heading home with nothing, and told her daughters-in-law to save themselves.",
        why:"Orpah went home, and nobody blamed her. Ruth refused. She made a lifelong promise to an old woman with no money, no sons and no plan." },
      { line:"Back in Bethlehem, Naomi told everyone to stop calling her Naomi, which means pleasant, and call her Mara, which means bitter. Grief can do that to a person." },
      { line:"Ruth was a foreigner from Moab, which in Bethlehem was not a point in her favor. She went out anyway to pick up leftovers in a stranger’s field.",
        why:"God’s law said farmers had to leave some grain for poor people and foreigners. Ruth was both, and she worked from morning to night." },
      { line:"Boaz owned the field, and he’d already heard about the foreign woman who had stuck by her mother-in-law. People in small towns talk.",
        why:"He gave her water, lunch and a safe place to work. Then he told his workers to leave extra grain for her on purpose, and not to make a fuss about it." },
      {},
      { line:"Ruth came home with a huge sack of barley. Naomi asked whose field it was, and when she heard the name Boaz, things suddenly got interesting.",
        why:"Ruth handed over her saved lunch too. Naomi, who had wanted to be called Bitter, said, “May the Lord bless him!” It was the first hopeful thing she’d said in a while." },
      { line:"Boaz wanted to marry Ruth, but by the custom of the time, a closer relative had first say. Boaz could have quietly ignored that. He didn’t.",
        why:"He settled it at the town gate in front of ten leaders. The other man said no and handed over his sandal, which was how you sealed a deal back then." },
      { line:"Ruth and Boaz had a son named Obed. Obed had a son named Jesse, and Jesse had a son named David. Yes, that David. The one with the sling." }
    ],
    noticed:"Nobody in Ruth’s story sees an angel or a miracle. There’s a widow, a foreigner and a fair-minded farmer doing the decent thing. Somehow that was enough to give Israel its greatest king."
  },

  "easter": {
    scenes:[
      { line:"The crowd wanted a king who would throw out the Romans. Jesus rode in on a young donkey, which is not how you start a war. Not everyone noticed." },
      { line:"At supper Jesus did the job nobody else in the room would volunteer for. He got down on the floor and washed twelve pairs of very dusty feet.",
        why:"Peter went from “never” to “wash all of me” in about two sentences. Peter rarely did anything halfway." },
      { line:"On his last night, Jesus could have said anything at all. He chose bread, a cup, and one instruction: love one another, the way I have loved you." },
      { line:"Peter had promised he would follow Jesus anywhere, even to prison. Now a servant girl was looking at him, and that promise felt a lot heavier.",
        why:"Three times he said he didn’t know Jesus. Then the rooster crowed, and Jesus turned and looked at him. Peter went outside and wept bitterly." },
      { line:"The next day Jesus was crucified. Even then, he prayed for the people doing it: “Father, forgive them, for they do not know what they are doing.”" },
      { line:"Early Sunday, while it was still dark, Mary Magdalene went to the tomb. The stone had been rolled away, and the body of Jesus was gone.",
        why:"Peter and another disciple ran to look, then went home. Mary stayed, crying outside the tomb. Sometimes the person who stays is the one who sees what happens next." },
      { line:"She thought he was the gardener, which tells you how little anyone expected this. Then he said her name, and she knew.",
        why:"Mary was the first to carry the news of Easter. When the women told the disciples, the disciples decided it was nonsense. They were wrong." },
      { line:"Peter had denied Jesus three times. When he saw Jesus on the beach, he jumped out of a perfectly good boat and swam for it.",
        why:"Three times Jesus asked, “Do you love me?” Three times Peter said yes. Nobody had to explain why it was three." },
      { line:"Jesus’ friends had cheered, then run, then hidden behind locked doors. Easter is the story of him coming back for them anyway." }
    ],
    noticed:"Every one of Jesus’ friends let him down that week, Peter most of all. The first thing Jesus did when he came back was go and find them. That’s the whole point of Easter, really."
  },

  "storm": {
    scenes:[
      { line:"After a long day of teaching crowds, Jesus said, “Let us cross to the other side.” Several of his friends were fishermen, so a night crossing was nothing new.",
        why:"The Sea of Galilee sits in a bowl of hills, and wind can rush down into it with almost no warning. The fishermen knew that. They went anyway." },
      { line:"The storm hit so hard that the boat began filling with water. In the back, on a cushion, Jesus slept through all of it." },
      { line:"These were professional fishermen. If they were scared, it was a real storm. Being an expert doesn’t help much when the boat is filling faster than you can empty it.",
        why:"Mark doesn’t say what they tried first. He just makes it clear that none of it was working." },
      { line:"Teacher, don’t you care that we are perishing?",
        why:"It’s not the most polite way to wake someone up. But it was honest. Jesus didn’t scold them for it. He just got up." },
      { line:"Jesus told the wind and the sea, “Silence! Be still!” And it obeyed, which is not something wind generally does." },
      { line:"Then Jesus asked them, “Why are you so afraid? Do you still have no faith?” It was a fair question, and an awkward one.",
        why:"Mark doesn’t record an answer. They turned to each other: “Who is this, that even the wind and the sea obey him?” They were more scared after the calm than during the storm." },
      { line:"Stormy feelings are like stormy lakes: you can’t always stop them from blowing in. Slow breathing won’t calm a sea, but it does help with the storm inside." }
    ],
    noticed:"The disciples went from being scared of the storm to being amazed by the person who stopped it. Mark ends the story on their question, and leaves it for the reader to answer."
  },

  "noah": {
    scenes:[
      { line:"The earth was full of violence, and the Bible says God was grieved in his heart. That’s a strong thing to say about God. Noah, meanwhile, walked with God." },
      { line:"God gave Noah exact measurements for a boat about one and a half football fields long. Noah lived nowhere near the sea.",
        why:"The Bible says it twice: Noah did everything just as God commanded him. No arguing, no counter-offers. That’s rare in the Bible. Most people argue." },
      { line:"Building the ark took a very long time. Picture books like to add laughing neighbors. Genesis doesn’t mention any, which suggests the writer thought the boat was the point, not the audience." },
      { line:"The animals arrived two by two, including the ones nobody would pick: beetles, snakes and things with too many legs.",
        why:"God’s instructions said every kind. Not the useful ones, not the cute ones. Every kind. Noah ran a floating zoo with no gift shop." },
      { line:"Then the Lord shut them in. The rain lasted forty days, and the water stayed for months. Nobody wrote down what it smelled like in there, which was probably kind.",
        why:"Genesis says God remembered Noah and every animal in the ark. In the Bible, God remembering usually means God is about to act." },
      { line:"The ark settled on the mountains of Ararat. Noah sent out a raven, which just flew back and forth, and then a dove, which was more helpful.",
        why:"Noah waited a week, then another, sending the dove each time. The olive leaf told him the water was going down. Patience isn’t exciting, but it got everyone out alive." },
      { line:"After more than a year in a boat full of animals, the ground was dry and God told Noah to come out.",
        why:"Before he explored anything, Noah built an altar and thanked God. Then God made a promise, not just to Noah but to every living creature." },
      { line:"Never again will the waters become a flood to destroy all life. Whenever the rainbow appears in the clouds, I will see it and remember." }
    ],
    noticed:"God made the promise to Noah and to every living creature, including the beetles. The sign wasn’t a law or a building. It was a rainbow, something anyone, anywhere, can look up and see."
  },

  "mustard-seed": {
    scenes:[
      { line:"A mustard seed is about the size of the period at the end of this sentence. Jesus’ listeners would have known that well, because mustard grew everywhere.",
        why:"The farmer planted it anyway. If you only plant the things that look important, you will plant very little." },
      { line:"In another of Jesus’ stories, a farmer plants seed and goes to sleep. It grows while he sleeps, and he doesn’t know how. Farmers then didn’t, and honestly, the wait hasn’t changed.",
        why:"Digging it up to check would undo the growing. Some things only work if you leave them alone long enough." },
      { line:"The seed grew into the largest plant in the garden, big enough to be called a tree. Nobody looking at the seed would have guessed." },
      { line:"Birds came and built nests in the branches. A plant that started as a speck was now somebody’s home.",
        why:"Old prophets had pictured God’s kingdom as a mighty cedar where every kind of bird could nest. Jesus picked a garden plant instead. That was probably on purpose." },
      { line:"Jesus’ followers began as twelve ordinary people in a small, unimportant country. Whatever you think about the rest, that seed did grow." }
    ],
    noticed:"Jesus could have compared God’s kingdom to a mighty cedar or a royal palace. He chose an ordinary garden plant with a tiny seed. Small beginnings were the point."
  },

  "daniel": {
    scenes:[
      { line:"Daniel worked for King Darius, far from his homeland. He was so trustworthy that the other officials couldn’t find one thing wrong with him, which annoyed them enormously." },
      { line:"The officials’ plan was clever: they couldn’t catch Daniel doing wrong, so they made doing right illegal. Then they flattered the king until he signed it.",
        why:"In Persia, a signed law couldn’t be undone, even by the king who signed it. Darius had just trapped his own best official, and himself along with him." },
      { line:"Daniel knew the law had been signed. He went home anyway, to the room with windows facing Jerusalem, a city hundreds of miles away that he hadn’t seen in years.",
        why:"He prayed three times a day, just as he had done before. No protest signs, no speeches. He simply refused to stop, which turned out to be much harder to argue with." },
      { line:"Daniel had kept this habit for years before anybody made it dangerous. When the test came, he didn’t have to decide who he was. He’d already decided." },
      { line:"The king spent the whole day trying to find a legal way out, and couldn’t. Being the most powerful man in the empire turned out to be not quite powerful enough.",
        why:"He said, “May your God, whom you serve continually, deliver you!” It was an odd thing for a king to say about a god he didn’t worship, but he meant it." },
      { line:"The king went back to the palace, refused his dinner and his entertainment, and lay awake all night. Of the two of them, Daniel may have slept better." },
      { line:"At first light the king ran to the den and called out in a voice full of fear. Then he heard Daniel answer, politely, as if nothing unusual had happened.",
        why:"Daniel came out without a scratch, because he had trusted in his God. The officials who’d set the trap were not having a good morning." },
      { line:"The king wrote to every nation: Daniel’s God is the living God, and his kingdom will never end. A plan to silence Daniel’s prayers ended with an emperor announcing them." }
    ],
    noticed:"The officials tried to use the law to stop Daniel praying. By the end, the king himself was telling the whole empire about Daniel’s God. Plans to silence people have a way of backfiring."
  },

  "joseph-1": {
    scenes:[
      { line:"Jacob had twelve sons and one favorite, and he wasn’t subtle about it. Giving Joseph that robe was like handing one kid a crown at the dinner table." },
      { line:"Joseph had two dreams in which his whole family bowed down to him. A wiser seventeen-year-old might have kept them private. Joseph told everyone, twice.",
        why:"His brothers hated him even more. His father scolded him, then kept thinking about it. Dreams in this family had a habit of coming true." },
      { line:"When the brothers saw Joseph coming across the fields, alone, in that robe, they decided this was their chance. It was a terrible idea, and only one of them said so.",
        why:"Reuben talked them into throwing Joseph in a pit instead, planning to sneak back and rescue him. It was brave, but it was only half a plan." },
      { line:"While Reuben was away, Judah suggested selling him. Twenty pieces of silver later, he was gone. Then they dipped his robe in goat’s blood and let their father draw his own conclusions." },
      { line:"Joseph went from favorite son to slave in a stranger’s house, then to prison for something he hadn’t done. If anyone in the Bible had earned a long sulk, it was Joseph.",
        why:"Instead he kept working, and the Bible keeps repeating one line: the Lord was with Joseph. The warden ended up putting him in charge of the whole prison." },
      { line:"Pharaoh had dreams no one could explain. Someone finally remembered the young prisoner who was good with dreams, and Joseph was cleaned up and rushed to the palace.",
        why:"This was Joseph’s chance to make himself look impressive. Instead he said, “I can’t do it. God will give Pharaoh an answer.” The dreamer had grown up." },
      { line:"At thirty, Joseph was running Egypt’s food supply. He had the job, the power and the palace. He had no idea what he’d do if his brothers walked in." }
    ],
    noticed:"The boy who bragged about his dreams became the man who gave God the credit for them. Somewhere between the pit and the palace, Joseph changed. In Part 2, we find out if his brothers did too."
  },

  "joseph-2": {
    scenes:[
      { line:"The famine reached Joseph’s family, and ten brothers came to Egypt to buy food. They bowed to the governor, exactly like the dream said, and had no idea who he was.",
        why:"Joseph called them spies and tested them. He wanted to know something important before he trusted them: had they changed, or were they the same men who sold him?" },
      { line:"Surely we are being punished because of our brother. We saw his anguish when he pleaded with us, but we would not listen." },
      { line:"Joseph framed young Benjamin with a silver cup and said he’d keep him as a slave. It was the old situation again: a chance to get rid of Dad’s favorite.",
        why:"This time Judah, the brother who had suggested selling Joseph, offered himself instead. That’s how Joseph knew. The brothers had changed." },
      { line:"Joseph sent all his servants out of the room, then told his brothers who he was. They were terrified, which was reasonable. The last time they’d seen him, they’d sold him.",
        why:"He wept so loudly that people heard it all over the palace. Then he hugged every one of them. The ruler of Egypt had decided not to use his power." },
      { line:"Joseph told them not to be angry with themselves, because God had sent him ahead to save lives. He didn’t say it was fine. He said God worked through it." },
      { line:"When the brothers told Jacob that Joseph was alive and ruling Egypt, he didn’t believe them. After twenty-odd years, you stop expecting good news.",
        why:"Jacob packed up the whole family and went. When Joseph saw his father, he threw his arms around him and wept for a long time." },
      { line:"After Jacob died, the brothers panicked that Joseph had only been waiting to get even. They sent him a message, said to be from their father, asking him to forgive them." }
    ],
    noticed:"Joseph didn’t forgive his brothers because they deserved it, or because what they did wasn’t that bad. He forgave them knowing exactly how bad it was. That’s the hard kind, and the real kind."
  },

  "zacchaeus": {
    scenes:[
      { line:"Zacchaeus was a chief tax collector, very rich and very short. When Jesus came through Jericho, the crowd made a wall, and nobody was going to let him through.",
        why:"So the wealthiest man in town ran ahead and climbed a tree like a ten-year-old. It’s hard to look important from up a sycamore. He didn’t seem to care." },
      { line:"Tax collectors worked for Rome, and they could charge extra and keep the difference. Zacchaeus was the boss of the tax collectors. You can guess how popular that made him." },
      { line:"Zacchaeus, hurry down, for I must stay at your house today.",
        why:"Out of the whole crowd, Jesus picked the one person everyone agreed was the worst choice, and invited himself over. Zacchaeus practically fell out of the tree." },
      { line:"He has gone to be the guest of a sinful man!",
        why:"The whole crowd grumbled, which is easy to do when you’re standing in a crowd. None of them, as far as we know, had invited Jesus to their house." },
      { line:"At some point during the visit, Zacchaeus stood up. Nobody had lectured him, as far as we know. Something had simply changed.",
        why:"Half his possessions to the poor, and four times back to anyone he’d cheated. The law usually asked much less than that. Zacchaeus wasn’t doing the minimum anymore." },
      { line:"Picture being one of the people Zacchaeus cheated, and hearing a knock. Luke doesn’t tell us how those conversations went. They must have been memorable.",
        why:"Paying people back is the easy half of being forgiven. The hard half is waiting for them to believe you’ve changed." },
      { line:"Jesus said salvation had come to the house, and that he came to seek and save the lost. The crowd had called Zacchaeus a sinner. Jesus called him found." }
    ],
    noticed:"The crowd decided who Zacchaeus was and stopped looking. Jesus looked up, said his name, and came to dinner. The change came after the kindness, not before."
  },

  "four-friends": {
    scenes:[
      { line:"Four men decided their friend, who couldn’t walk, should meet Jesus. So they picked him up, mat and all, and carried him across town.",
        why:"Mark doesn’t tell us their names, or his. He just tells us there were four of them, which is exactly how many corners a mat has." },
      { line:"Jesus was teaching in a house so crowded that people were standing outside the door. A man on a mat was not getting through that crowd.",
        why:"Most people would have gone home. These four looked at the roof instead. Roofs there were often beams, branches and packed mud. You can dig through that, if you’re determined enough." },
      { line:"They dug a hole in somebody else’s roof, during a sermon, and lowered their friend down. Mark doesn’t record what the homeowner said, which may be a mercy." },
      { line:"Son, your sins are forgiven.",
        why:"Everyone expected Jesus to heal his legs. Jesus started somewhere else. Mark notes he spoke when he saw their faith, meaning the friends’, not just the man’s." },
      { line:"The teachers of the law thought, only God can forgive sins. They were right about that. They just weren’t ready for what it meant about the person standing in front of them." },
      { line:"Get up, pick up your mat, and go home.",
        why:"The man got up and walked out through the same crowd that had blocked the door. Everyone said, “We have never seen anything like this,” which was probably true." }
    ],
    noticed:"The man on the mat didn’t do a single thing in this story until the very end. His friends did the carrying, the climbing and the digging. Sometimes faith is something your friends have for you."
  },

  "moses": {
    scenes:[
      { line:"Moses had grown up in Pharaoh’s palace. Now he was minding his father-in-law’s sheep in the middle of nowhere. Then a bush caught fire and kept not burning down.",
        why:"Moses went to look, and God called his name. One way to find out what God wants is to notice when something strange is happening, and go see." },
      { line:"God told Moses to take off his sandals, then said he had seen his people suffering and heard them crying. The God of the universe had been paying attention to slaves." },
      { line:"Go. I am sending you to Pharaoh to bring my people out of Egypt.",
        why:"Moses asked, “Who am I?” It was a fair question for a wanted man turned shepherd. God didn’t answer it. He said, “I will be with you,” which was a better answer." },
      { line:"Moses asked for God’s name, in case anyone asked. God said, “I AM WHO I AM.” People have spent three thousand years thinking about that answer and haven’t finished." },
      { line:"Moses’ next worry was that nobody would believe him. So God turned his staff into a snake. Moses, to his credit, ran.",
        why:"Then God told him to pick it up by the tail, which is the opposite of what anyone who knows snakes would advise. It turned back into a staff." },
      { line:"Please, Lord, I have never been eloquent, neither in the past nor since you have spoken to your servant, for I am slow of speech and tongue.",
        why:"God said he made mouths and would help this one. Moses had run out of reasons, so he just said it plainly: “Please send someone else.”" },
      { line:"Notice that God didn’t say, “You’re actually a great speaker.” He didn’t fix Moses’ speech on the spot. He promised to help, which is different." },
      { line:"God was angry that Moses kept refusing, but he still sent help: Moses’ brother Aaron, who was good with words and already on his way.",
        why:"Moses had the message and Aaron had the words. The man who said he couldn’t speak went on to lead a whole nation, with his brother beside him." }
    ],
    noticed:"Moses tried four different excuses, and God answered each one. The last one, “I’m not good at talking,” God didn’t argue with. He just gave Moses a partner. Some problems are solved by teams, not by being fixed."
  },

  "elijah": {
    scenes:[
      { line:"Elijah had just had the biggest day of his life as a prophet. Then Queen Jezebel promised he’d be dead by tomorrow. He ran, all the way out of the country.",
        why:"It’s worth noticing that even one of the boldest prophets in the Bible could go from brave to terrified overnight. Courage isn’t a permanent setting." },
      { line:"I have had enough, Lord.",
        why:"God didn’t answer with a lecture or a list of Elijah’s mistakes. An angel brought warm bread and water, and Elijah slept again. Sometimes the holiest thing is a nap." },
      { line:"The angel came back a second time: get up and eat, or the journey will be too much for you. Even angels, apparently, know that you can’t run on empty." },
      { line:"Elijah walked forty days to God’s mountain and slept in a cave. God asked a very simple question: “What are you doing here, Elijah?”",
        why:"Elijah gave a long, honest answer: he’d worked hard, everyone else had given up, and he was the only one left. God let him say all of it." },
      { line:"Then came a wind strong enough to break rocks, an earthquake and a fire. Elijah had seen God send fire before. This time, God wasn’t in any of it." },
      { line:"After the fire came a still, small voice. After all that noise, it would have been easy to miss.",
        why:"Elijah heard it, covered his face and stepped out. God asked the same question again, and Elijah gave the same answer. God was patient enough to hear it twice." },
      { line:"God told Elijah he wasn’t alone: seven thousand people were still faithful. Then he gave him a job and a successor, Elisha. Loneliness had been lying to him." }
    ],
    noticed:"Elijah was used to God showing up with fire from the sky. When he was at his lowest, God came quietly instead: bread, sleep, a question, a whisper. God knew exactly what kind of help Elijah needed."
  }
};

/* BIBLE_WORDS: pages whose words are close to the Bible's own words (shortened for kids).
   story id -> { page index (0 = first page): reference }. Checked line by line against the text.
   The reader shows a small "Words from the Bible" note with the reference on these pages. */
var BIBLE_WORDS = {
 "ten-lepers": {
  "0": "Luke 17:12–13",
  "1": "Luke 17:14",
  "2": "Luke 17:15–16",
  "3": "Luke 17:17–18",
  "4": "Luke 17:19"
 },
 "palm-sunday": {
  "0": "Mark 11:1–3",
  "1": "Mark 11:4–6",
  "2": "Mark 11:7–8",
  "3": "Mark 11:9; Matthew 21:15–16",
  "4": "Mark 11:11"
 },
 "jacob-esau": {
  "0": "Genesis 25:29–34",
  "1": "Genesis 27:15–19, 34, 41",
  "2": "Genesis 28:10–15",
  "3": "Genesis 32:6–11",
  "4": "Genesis 33:3–4",
  "5": "Genesis 33:9–11",
  "6": "Genesis 33:4"
 },
 "talents": {
  "0": "Matthew 25:14–15",
  "1": "Matthew 25:16–17",
  "2": "Matthew 25:18, 25",
  "3": "Matthew 25:22–23",
  "4": "Matthew 25:24–28",
  "5": "Matthew 25:21"
 },
 "peter-water": {
  "0": "Matthew 14:22–24",
  "1": "Matthew 14:26–29",
  "2": "Matthew 14:29",
  "3": "Matthew 14:30–31",
  "4": "Matthew 14:32–33"
 },
 "hannah": {
  "0": "1 Samuel 1:6–8",
  "1": "1 Samuel 1:10–13",
  "2": "1 Samuel 1:14–18",
  "3": "1 Samuel 1:18",
  "4": "1 Samuel 1:20, 27–28",
  "5": "1 Samuel 2:1–2"
 },
 "lazarus": {
  "0": "John 11:3–6",
  "1": "John 11:21–23",
  "2": "John 11:33–35",
  "3": "John 11:39–41",
  "4": "John 11:43–44",
  "5": "John 11:25"
 },
 "sower": {
  "0": "Mark 4:3",
  "1": "Mark 4:4, 15",
  "2": "Mark 4:5–6, 16–17",
  "3": "Mark 4:7, 18–19",
  "4": "Mark 4:8, 20",
  "5": "Mark 4:9–10"
 },
 "baptism": {
  "0": "Matthew 3:1–6",
  "1": "Matthew 3:13–15",
  "2": "Matthew 3:16",
  "3": "Matthew 3:17",
  "4": "Mark 1:12"
 },
 "paul-silas": {
  "0": "Acts 16:23–25",
  "1": "Acts 16:25",
  "2": "Acts 16:26",
  "3": "Acts 16:27–30",
  "4": "Acts 16:31–34"
 },
 "pentecost": {
  "0": "Acts 1:4–8",
  "1": "Acts 2:1–4",
  "2": "Acts 2:5–13",
  "3": "Acts 2:14–15",
  "4": "Acts 2:37–41",
  "5": "Acts 2:42–47"
 },
 "bartimaeus": {
  "0": "Mark 10:47",
  "1": "Mark 10:48–49",
  "2": "Mark 10:50",
  "3": "Mark 10:51",
  "4": "Mark 10:52"
 },
 "samuel": {
  "0": "1 Samuel 3:3–5",
  "2": "1 Samuel 3:9",
  "3": "1 Samuel 3:10",
  "4": "1 Samuel 3:19–20"
 },
 "abraham": {
  "0": "Genesis 12:1–2",
  "1": "Genesis 15:2–6",
  "3": "Genesis 18:10–15",
  "4": "Genesis 21:1–6"
 },
 "commandments": {
  "1": "Exodus 20:2",
  "2": "Exodus 20:3–17",
  "3": "Exodus 20:12",
  "4": "Exodus 20:16",
  "5": "Exodus 20:18–20"
 },
 "red-sea": {
  "1": "Exodus 14:13–14",
  "2": "Exodus 14:15–16",
  "3": "Exodus 14:21–22",
  "5": "Exodus 15:20–21"
 },
 "builders": {
  "1": "Matthew 7:25",
  "2": "Matthew 7:24–27",
  "3": "Matthew 7:12",
  "4": "Matthew 7:28"
 },
 "feeding": {
  "0": "John 6:5",
  "1": "John 6:9",
  "3": "John 6:11",
  "4": "John 6:12",
  "5": "John 6:14"
 },
 "lords-prayer": {
  "1": "Matthew 6:5–6",
  "2": "Matthew 6:9–10",
  "3": "Matthew 6:11",
  "4": "Matthew 6:12, 14",
  "5": "Matthew 6:8"
 },
 "children": {
  "0": "Mark 10:14",
  "2": "Mark 10:15",
  "3": "Mark 10:16"
 },
 "creation": {
  "0": "Genesis 1:1–3",
  "3": "Genesis 1:31"
 },
 "jonah": {
  "7": "Jonah 3:4"
 },
 "good-samaritan": {
  "0": "Luke 10:27–29",
  "6": "Luke 10:36"
 },
 "lost-sheep": {
  "0": "Luke 15:2",
  "5": "Luke 15:6"
 },
 "prodigal-son": {
  "0": "Luke 15:11–12",
  "2": "Luke 15:18–19",
  "4": "Luke 15:22–24",
  "7": "Luke 15:31–32"
 },
 "david": {
  "1": "1 Samuel 16:7",
  "2": "1 Samuel 17:10",
  "3": "1 Samuel 17:28",
  "4": "1 Samuel 17:34–37",
  "6": "1 Samuel 17:45",
  "7": "1 Samuel 17:47"
 },
 "esther": {
  "3": "Esther 4:13–14",
  "5": "Esther 5:3",
  "7": "Esther 7:3–4"
 },
 "ruth": {
  "0": "Ruth 1:8",
  "1": "Ruth 1:19–20",
  "2": "Ruth 2:2",
  "4": "Ruth 2:11–12",
  "5": "Ruth 2:19–20"
 },
 "storm": {
  "0": "Mark 4:35",
  "3": "Mark 4:38",
  "4": "Mark 4:39",
  "5": "Mark 4:40"
 },
 "noah": {
  "1": "Genesis 6:14–18",
  "7": "Genesis 9:13–15"
 },
 "mustard-seed": {
  "4": "Mark 4:30–32"
 },
 "daniel": {
  "1": "Daniel 6:6–7",
  "6": "Daniel 6:21–22",
  "7": "Daniel 6:26–27"
 },
 "joseph-1": {
  "1": "Genesis 37:7–9",
  "2": "Genesis 37:19–20",
  "5": "Genesis 41:15"
 },
 "joseph-2": {
  "1": "Genesis 42:21",
  "3": "Genesis 45:1–4",
  "4": "Genesis 45:5",
  "5": "Genesis 45:26",
  "6": "Genesis 50:19–20"
 },
 "zacchaeus": {
  "2": "Luke 19:5",
  "3": "Luke 19:7",
  "6": "Luke 19:9–10"
 },
 "four-friends": {
  "3": "Mark 2:5",
  "4": "Mark 2:7",
  "5": "Mark 2:11"
 },
 "moses": {
  "1": "Exodus 3:5–7",
  "2": "Exodus 3:10",
  "3": "Exodus 3:14",
  "4": "Exodus 4:1",
  "5": "Exodus 4:10",
  "6": "Exodus 4:11–12"
 },
 "elijah": {
  "1": "1 Kings 19:4",
  "2": "1 Kings 19:7",
  "3": "1 Kings 19:9",
  "6": "1 Kings 19:15–18"
 },
 "christmas": {
  "0": "Luke 1:30–31",
  "5": "Luke 2:10–11",
  "8": "Matthew 2:8"
 },
 "easter": {
  "0": "John 12:13",
  "2": "Luke 22:19; John 13:34",
  "3": "Luke 22:56",
  "4": "Luke 23:34",
  "6": "John 20:15–16"
 }
};

/* ============================================================
   READY FOR MORE? — the hand-off to Luther's World
   Shown only in Older kids mode, at the end of a story, once per
   story per player (or until "Not now"). Plus one milestone card on
   Me and one section in the grown-ups corner. The only other links to
   sister sites are inside the "For grown-ups" fold at the end of a
   story (GROWN_UPS, below) and in the grown-ups corner. Kids' screens
   never link out.
   Each story points to the place on Luther's World that continues it.
   ============================================================ */
var LW_HOME = "https://luthersworld.com/";
var LW_NEXT = {
  "ten-lepers": { u:"learn/thanksgiving", t:"Thanksgiving", line:"One of ten came back to say thank you. Luther’s World looks at thanksgiving as a way of life, and why the Lord’s Supper is literally called “thanks.”" },
  "palm-sunday": { u:"learn/hosanna", t:"Hosanna", line:"Jesus rode into Jerusalem on a donkey while the crowd shouted Hosanna. Luther’s World walks through Holy Week from here, one day at a time." },
  "jacob-esau": { u:"learn/saying-sorry", t:"Saying Sorry", line:"Jacob bowed seven times, and Esau ran to him. Luther’s World looks at confession and forgiveness, and why saying sorry is at the center of the Christian life." },
  "talents": { u:"learn/holy-calling", t:"Holy Calling", line:"Three servants, three bags, one “well done.” Luther’s World looks at vocation: the idea that whatever you’ve been given is a calling, not just a possession." },
  "peter-water": { u:"learn/in-trust", t:"In Trust", line:"Peter walked on water for a few steps, and sank when he looked at the wind. Luther’s World looks at what faith is, and why it’s more like a hand than a feeling." },
  "hannah": { u:"learn/women-of-faith", t:"Women of Faith", line:"Hannah prayed with no sound and kept a hard promise. Luther’s World looks at the women of the Bible and the church whose faith changed everything." },
  "lazarus": { u:"learn/all-things-new", t:"All Things New", line:"Jesus said, “I am the resurrection and the life.” Luther’s World looks at what Christians hope for after death, and why it starts with Easter." },
  "sower": { u:"learn/the-word", t:"The Word", line:"Jesus said the seed is God’s word, thrown everywhere. Luther’s World looks at what the Bible is, and what happens when it lands on good ground." },
  "baptism": { u:"learn/water-and-word", t:"Water and Word", line:"Jesus was baptized in the Jordan, and a voice said “my Son, whom I love.” Luther’s World looks at what baptism means, and why churches do it." },
  "paul-silas": { u:"learn/called-and-sent", t:"Called and Sent", line:"Paul and Silas were in jail for telling people about Jesus, and sang anyway. Luther’s World looks at what it means to be sent, and what it can cost." },
  "pentecost": { u:"learn/pentecost", t:"Pentecost", line:"Wind, fire, and a room full of people who stopped hiding. Luther’s World looks at the Holy Spirit, and what Pentecost means for the church today." },
  "bartimaeus": { u:"learn/in-trust", t:"In Trust", line:"Jesus said Bartimaeus’ faith had healed him. Luther’s World looks at what faith is: trusting someone enough to shout, run, and follow." },
  "samuel": { u:"learn/kings-and-prophets", t:"Kings and Prophets", line:"Samuel grew up to be the prophet who chose Israel’s first kings. Luther’s World picks up there: the kings, and the prophets who told them the truth." },
  "abraham": { u:"learn/a-promise", t:"A Promise", line:"God promised Abraham a family as big as the stars. Luther’s World follows that promise through the whole Bible, all the way to Jesus." },
  "commandments": { u:"learn/ten-words", t:"Ten Words", line:"Ten rules, given by the God who rescued his people. Luther’s World goes through them one at a time, the way Martin Luther explained them to children." },
  "red-sea": { u:"learn/rescued-and-led", t:"Rescued and Led", line:"God opened a path through the sea and led his people out. Luther’s World follows what came next: the desert, the mountain, and a people learning to trust." },
  "builders": { u:"learn/the-neighbor", t:"The Neighbor", line:"Jesus said the wise builder hears his words and does them. Luther’s World looks at what doing them looks like with the people around you." },
  "feeding": { u:"learn/daily-bread", t:"Daily Bread", line:"Jesus fed a crowd with one boy’s lunch. Luther’s World looks at the line in the Lord’s Prayer about daily bread, and everything “bread” includes." },
  "lords-prayer": { u:"learn/teach-us-to-pray", t:"Teach Us to Pray", line:"Jesus gave his friends a short prayer to start with. Luther’s World walks through it one line at a time, the way Martin Luther taught it." },
  "children": { u:"learn/the-neighbor", t:"The Neighbor", line:"Jesus made room for the people others pushed aside. Luther’s World asks who our neighbor is, and what loving them looks like." },
  "creation":       { u:"learn/in-the-beginning", t:"In the Beginning", line:"The Bible’s first page says God made everything and called it good. Luther’s World looks at what that means for how we treat the world, and each other." },
  "jonah":          { u:"worlds/scripture", t:"Bible Stories", line:"Jonah tried to outrun God and found out God doesn’t give up on people. Luther’s World puts Jonah beside Noah, Joseph, David and Daniel, with more to dig into." },
  "noah":           { u:"worlds/scripture", t:"Bible Stories", line:"Noah trusted God before he could see how it would end. Luther’s World has Noah and five more big Bible stories, with a timeline to see where each one fits." },
  "joseph-1":       { u:"worlds/scripture", t:"Bible Stories", line:"Joseph’s story is long, and it gets better the more you know. Luther’s World looks at it beside other big Bible stories, with a timeline and games." },
  "joseph-2":       { u:"worlds/scripture", t:"Bible Stories", line:"Joseph forgave the brothers who hurt him. Luther’s World looks at his story beside other big Bible stories, with a timeline and games." },
  "david":          { u:"learn/kings-and-prophets", t:"Kings and Prophets", line:"David went from shepherd boy to king. Luther’s World picks up from there: the kings who came after him, and the prophets who told them the truth." },
  "daniel":         { u:"worlds/scripture", t:"Bible Stories", line:"Daniel kept praying when it was against the rules. Luther’s World has more people who stood firm, including Martin Luther himself." },
  "moses":          { u:"learn/rescued-and-led", t:"Rescued and Led", line:"Moses didn’t feel ready, and God sent him anyway. Luther’s World tells what happened next: how God led a whole people out of Egypt." },
  "ruth":           { u:"learn/the-big-story", t:"The Big Story", line:"Ruth’s great-grandson was King David. Luther’s World shows how stories like hers fit into the Bible’s one big story." },
  "esther":         { u:"learn/the-big-story", t:"The Big Story", line:"Esther spoke up when it was scary. Luther’s World shows where her story fits in the Bible’s one big story." },
  "elijah":         { u:"learn/kings-and-prophets", t:"Kings and Prophets", line:"Elijah was one of the prophets who told kings the truth. Luther’s World has the rest of the kings and prophets." },
  "christmas":      { u:"learn/the-messiah", t:"The Messiah", line:"God’s people waited a very long time for a promised king, and he came as a baby in a manger. Luther’s World looks at what they hoped for, and how Jesus surprised them." },
  "easter":         { u:"learn/christ-is-risen", t:"Christ Is Risen", line:"Easter morning changes everything. Luther’s World takes a closer look at the empty tomb, and why it matters." },
  "good-samaritan": { u:"learn/the-neighbor", t:"The Neighbor", line:"Jesus told this story to answer a trick question: who is my neighbor? Luther’s World asks what loving your neighbor looks like today." },
  "prodigal-son":   { u:"learn/forgive-us", t:"Forgive Us", line:"This story is about coming home and being forgiven. Luther’s World looks at the line in the Lord’s Prayer that asks God to forgive us, as we forgive others." },
  "lost-sheep":     { u:"learn/forgive-us", t:"Forgive Us", line:"The shepherd went looking for just one. Luther’s World looks at forgiveness in the Lord’s Prayer: being forgiven, and forgiving others." },
  "zacchaeus":      { u:"learn/forgive-us", t:"Forgive Us", line:"Zacchaeus changed after Jesus came to his house. Luther’s World looks at forgiveness in the Lord’s Prayer: being forgiven, and forgiving others." },
  "four-friends":   { u:"learn/forgive-us", t:"Forgive Us", line:"Before Jesus healed the man, he said, “Your sins are forgiven.” Luther’s World looks at what forgiveness means, starting with the Lord’s Prayer." },
  "storm":          { u:"learn/teach-us-to-pray", t:"Teach Us to Pray", line:"In the storm, the friends cried out to Jesus. Luther’s World has a whole set of lessons on prayer, one line of the Lord’s Prayer at a time." },
  "mustard-seed":   { u:"learn/kingdom-and-will", t:"Thy Kingdom Come", line:"Jesus said God’s kingdom starts small, like a seed. Luther’s World looks at what we mean when we pray “Thy kingdom come.”" }
};
/* ============================================================
   GROWN_UPS — "New to this story?" for parents who don't know the
   Bible well. Shown only inside the "For grown-ups" fold at the end
   of a story. Plain words, no sermon. Three doors, one home each:
     Free Scripture  = the whole story, the actual text (S.freescripture)
     Luther's World  = what it teaches (LW_NEXT, ages 10+)
     Digital Lutheran Church = for the grown-up: a question, a prayer, a season
   what: what the Bible actually says, in 2–4 sentences, with where it is.
   ask:  a question kids ask, and a short honest answer a parent can give.
   dlc:  the one Digital Lutheran Church page that fits this story.
   ============================================================ */
var DLC_HOME = "https://www.digitallutheranchurch.com/";
var DLC_TONIGHT = { t:"A bedtime prayer with kids", u:"pray/for/bedtime-with-kids" };
var GROWN_UPS = {
  "ten-lepers": {
    what:"Luke 17:11–19, only in Luke. On the border of Samaria and Galilee, ten men with leprosy call to Jesus from a distance, as the law required (Leviticus 13:45–46). He sends them to the priests, who could declare a person clean (Leviticus 14); they are healed on the way. One, a Samaritan, returns praising God and thanking Jesus. Jesus asks where the other nine are and tells the Samaritan, “Your faith has made you well” (sozo, “saved” or “made whole”), a stronger word than the “cleansed” used for all ten.",
    ask:{ q:"Were the other nine bad?", a:"No; they did exactly what Jesus told them. You can say: they were so happy to go home that they forgot the one who sent them. Jesus noticed, and it mattered to him. Thank you isn’t a rule you can break; it’s what turns a good thing into a gift." },
    dlc:{ t:"Giving thanks", u:"pray/for/before-meals" } },
  "palm-sunday": {
    what:"Mark 11:1–11, Luke 19:28–40, Matthew 21:1–17, John 12:12–19. Jesus sends two disciples for an unridden colt; the owners release it at “the Lord needs it.” He rides into Jerusalem on it, fulfilling Zechariah 9:9; the crowd spreads cloaks and branches (John names palms) and shouts Hosanna from Psalm 118. Luke adds the Pharisees’ complaint and “the stones would cry out”; Matthew adds children praising in the temple. The week continues through the cleansing of the temple, the Last Supper, the arrest, the crucifixion and the resurrection; our Easter Story picks it up.",
    ask:{ q:"Why did the same people turn against him by Friday?", a:"Crowds change, and the people shouting for a king who’d fight Rome got a king who wouldn’t. You can say: cheering Jesus was easy on Sunday; staying with him on Friday was hard, and almost nobody did. The Bible tells it honestly so we know he loves us anyway, even the Friday version of us." },
    dlc:{ t:"Lent at home", u:"lent/at-home" } },
  "jacob-esau": {
    what:"Genesis 25:19–34 (the twins; the birthright for stew), 27 (Rebekah and Jacob deceive blind Isaac; Esau vows to kill Jacob), 28:10–22 (Jacob’s dream at Bethel), 29–31 (twenty years with Laban), 32 (Jacob’s fear, gifts and prayer; wrestling with God at the Jabbok; renamed Israel), and 33:1–17 (Esau runs to him; they weep; Esau accepts the gifts; they part in peace). Our story follows the stew, the trick, the flight, the return and the hug, and leaves the wrestling and the name change to this note.",
    ask:{ q:"Why did God pick the cheater?", a:"The Bible doesn’t hide that Jacob was a schemer, and it doesn’t explain why God chose him before he was born. You can say: God chooses people before they’ve earned it, and then spends years changing them. Jacob at the end, bowing and praying “I am not worthy,” is a different man than Jacob with the goat skins. That’s the point of the twenty years." },
    dlc:{ t:"When there’s conflict in the family", u:"for/conflict" } },
  "talents": {
    what:"Matthew 25:14–30, in Jesus’ last week, between the parable of the ten bridesmaids and the sheep and goats; Luke 19 has a similar parable of the minas. A master entrusts five, two and one talents (a talent was roughly twenty years’ wages) to three servants “each according to his ability.” The first two double theirs and hear identical praise; the third buries his out of fear, calls the master hard, and is called wicked and lazy. His talent goes to the first servant, and 25:30 adds that he is thrown “into the outer darkness, where there will be weeping and gnashing of teeth,” a line we leave out of the kids’ telling.",
    ask:{ q:"Why was the master so mean to the last servant?", a:"It feels harsh, and Jesus meant it to land. You can say: the servant wasn’t punished for having one bag, or even for losing it; he was punished for refusing to trust the master at all. Jesus is warning us that being afraid to use what God gave us is not the safe choice it looks like. And the other two servants show what God is really like: “well done,” twice, with no counting. If your child worries they’re the scared servant, tell them: being scared isn’t the problem, hiding is. You can dig the bag back up any day and try." },
    dlc:{ t:"Does God have a plan for me?", u:"questions/does-god-have-a-plan-for-me" } },
  "peter-water": {
    what:"Matthew 14:22–33; Mark 6:45–52 and John 6:16–21 tell the same night without Peter’s walk. After feeding the five thousand, Jesus sends the disciples across the lake and prays alone. Before dawn he walks to them on the water; they take him for a ghost; he says, “Take courage, it is I, do not be afraid.” Peter asks to come, walks, sees the wind, sinks, cries “Lord, save me,” and is caught at once: “You of little faith, why did you doubt?” The wind stops when they board, and the disciples worship him as the Son of God.",
    ask:{ q:"Was Peter bad for sinking?", a:"Jesus called it “little faith,” not no faith, and he caught him first and asked second. You can say: Peter was the only one who got out of the boat. Sinking wasn’t failing; it was what happened when he looked at the scary thing instead of at Jesus. And the hand was there before he finished shouting." },
    dlc:{ t:"When you have doubts", u:"for/doubt" } },
  "hannah": {
    what:"1 Samuel 1:1–2:11. Hannah, childless and provoked by her husband’s other wife, prays silently at Shiloh and vows to give a son to God. Eli the priest mistakes her for drunk, then blesses her. She conceives and bears Samuel, and when he is weaned brings him to Eli as promised, visiting yearly with a robe she makes (2:19). Her song (2:1–10) is echoed by Mary’s Magnificat in Luke 1. Samuel becomes Israel’s prophet; his own story is in Samuel Hears His Name.",
    ask:{ q:"Why did Hannah give her baby away?", a:"She didn’t give him away; she gave him to God, to be raised at God’s house, and she visited every year. You can say: Hannah believed Samuel was God’s gift, and she had promised. Keeping a hard promise was how she said thank you. It’s okay to say that part makes you sad; it probably made Hannah sad too. If your child is adopted, in foster care, or lives apart from a parent, this story can stir big feelings. Hannah’s yearly visits and the little coat she sewed each time show that Samuel was never unloved, and that’s worth saying plainly." },
    dlc:{ t:"Praying for your children", u:"pray/for/my-children" } },
  "lazarus": {
    what:"John 11:1–44. Lazarus, brother of Martha and Mary of Bethany, falls ill; Jesus delays two days and arrives after the burial. Martha confronts him (“if you had been here”) and confesses faith; Jesus says, “I am the resurrection and the life.” Mary weeps, Jesus weeps (11:35), and at the tomb he has the stone removed, prays, and calls Lazarus out alive. Verses 45–57: the raising convinces many and leads the authorities to plan Jesus’ death. Our story stops at 11:44.",
    ask:{ q:"Why didn’t Jesus bring back the person we lost?", a:"Lazarus was raised once, as a sign of what Jesus can do, and he would still die someday, years later. You can say: Jesus doesn’t promise to undo every death now. He promises something bigger and later, that death isn’t the end for people who belong to him. And right now, he does what he did at Bethany: he cries with us. If your child is grieving, let them see you cry too. The story gives permission." },
    dlc:{ t:"When you’re grieving", u:"for/grief" } },
  "sower": {
    what:"Mark 4:1–20; also Matthew 13:1–23 and Luke 8:4–15. Jesus teaches from a boat: a sower scatters seed on a path (birds eat it), rocky ground (sprouts, withers), thorns (choked) and good soil (thirty, sixty, a hundredfold). He ends, “Whoever has ears to hear, let them hear.” Privately he explains: the seed is the word; the soils are hearers, from those who lose it at once to those who hold it and bear fruit. The “become the ground” choices are ours.",
    ask:{ q:"Am I bad soil?", a:"Jesus didn’t sort his listeners into soils and leave them there; he explained the story so they could change. You can say: everybody is every soil on different days. The question isn’t which one you are forever, it’s what you can do today so the seed has a chance: less rushing, fewer worries, more listening." },
    dlc:{ t:"Is the Bible reliable?", u:"questions/is-the-bible-reliable" } },
  "baptism": {
    what:"Matthew 3:13–17, Mark 1:9–11, Luke 3:21–22 (John 1:29–34 has John’s account). John the Baptist, Jesus’ cousin, preaches repentance and baptizes crowds in the Jordan. Jesus asks to be baptized; John objects; Jesus says it is right “to fulfill all righteousness.” As he comes up, the heavens open, the Spirit descends like a dove, and a voice says, “This is my beloved Son, in whom I am well pleased.” Matthew 3:7–12, John’s sharp words to the Pharisees and Sadducees, is left out of our story. The event is remembered on the first Sunday after Epiphany in many churches.",
    ask:{ q:"Why was Jesus baptized if he never did anything wrong?", a:"Jesus said it was the right thing to do, without explaining much. You can say: he went into the water to stand with everyone else, not above them. From the start, he chose to be with people where they were. And God answered by saying out loud what was true: this is my Son." },
    dlc:{ t:"About baptism", u:"about/baptism" } },
  "paul-silas": {
    what:"Acts 16:16–40. In Philippi, Paul casts a spirit out of a fortune-telling slave girl; her owners have Paul and Silas beaten and jailed without trial. At midnight they pray and sing; an earthquake opens the doors and loosens the chains, but no one escapes. The jailer, assuming the worst, draws his sword to kill himself; Paul calls out that all are present. The jailer asks how to be saved, hears “Believe in the Lord Jesus,” washes their wounds, and is baptized with his household the same night. In the morning Paul insists the magistrates apologize for beating Roman citizens. Our story ends at the meal.",
    ask:{ q:"Why was the jailer so frightened?", a:"He thought his prisoners had escaped, and he would be blamed. In that moment he wanted to harm himself, and Paul shouted, “Don’t harm yourself! We’re all here.” You can say: he felt like everything was over, and it wasn’t. The people he had locked up stayed with him, and by morning his whole family was celebrating. If your child asks more, or ever says they feel that way themselves, take it seriously, stay with them, and get help; in the U.S. you can call or text 988 any time." },
    dlc:{ t:"When you’re afraid", u:"for/fear" } },
  "pentecost": {
    what:"Acts 2 (with Jesus’ promise in Acts 1:8). Fifty days after Easter, on the Jewish festival of Pentecost, the Spirit comes on about 120 believers with a sound like wind and tongues like fire; they speak in other languages, and pilgrims from fifteen regions hear them. Some mock. Peter preaches (2:14–36): Jesus of Nazareth, crucified, raised by God, now Lord and Messiah. The crowd asks what to do; Peter says repent and be baptized; about three thousand are. Verses 42–47 describe the first church sharing everything. Many churches call this the church’s birthday.",
    ask:{ q:"What is the Holy Spirit?", a:"Christians say the Holy Spirit is God, present with us now, the way Jesus was present with his friends then. You can say: the Spirit is how God is close to you today, giving courage and kindness you didn’t have on your own. Peter is the proof: same man, no longer hiding." },
    dlc:{ t:"What is the Trinity?", u:"questions/what-is-the-trinity" } },
  "bartimaeus": {
    what:"Mark 10:46–52; Matthew 20 and Luke 18 tell it too (Matthew has two blind men). Leaving Jericho on the way to Jerusalem for the last time, Jesus passes a blind beggar, Bartimaeus, who shouts “Jesus, Son of David, have mercy on me.” The crowd rebukes him; he shouts louder. Jesus stops, has him called, and asks what he wants. “Rabboni, let me see again.” Jesus says, “Go, your faith has healed you.” He sees at once and follows Jesus on the road.",
    ask:{ q:"Why doesn’t Jesus heal me, or my friend?", a:"This is one of the hardest questions there is, and it deserves a real answer, not a quick one. You can say: the Bible doesn’t promise everyone gets healed in this life, and it never says people who aren’t healed have less faith. What Jesus praised in Bartimaeus was that he shouted, came, and followed. Everyone can do that. And Jesus stops for everyone who does. For a child with a disability: Jesus asked Bartimaeus what he wanted instead of deciding for him. Being treated as a whole person who gets to speak for yourself is in this story too, and it’s for everyone." },
    dlc:{ t:"When someone is ill", u:"for/illness" } },
  "samuel": {
    what:"1 Samuel 3. Samuel, dedicated to God as a child by his mother Hannah (chapter 1), serves at the sanctuary at Shiloh under the aged priest Eli. God calls him by name three times at night; each time he runs to Eli. Eli realizes it is the Lord and tells him to answer, “Speak, Lord, for your servant is listening.” God’s message (verses 11–18) is a judgment on Eli’s house because of his corrupt sons; Samuel is afraid to repeat it, Eli insists, and accepts it. Verses 19–21: Samuel grows up as a recognized prophet. Our story stops at verse 10 and skips to 19.",
    ask:{ q:"Does God still talk to kids?", a:"Yes, though rarely out loud. You can say: God speaks through the Bible, through people who love you, and through a quiet sense that something is right. Samuel needed Eli to help him recognize it. Most of us do. One rule worth saying out loud: God never asks a child to keep a secret from their parents or to do something unkind. If a voice or a person says that, it isn’t God, and they should tell you." },
    dlc:{ t:"A bedtime prayer with kids", u:"pray/for/bedtime-with-kids" } },
  "abraham": {
    what:"Genesis 12:1–9 (the call), 15:1–6 (the stars), 18:1–15 (Sarah laughs) and 21:1–7 (Isaac is born). God calls Abram at seventy-five to leave Haran for an unnamed land, promising to make him a great nation and bless all peoples through him. Childless years later, God tells him to count the stars; Abram believes, and “it was credited to him as righteousness,” a line the New Testament quotes often. God renames him Abraham and Sarai Sarah. Sarah laughs at the announcement of a son at ninety; Isaac (“he laughs”) is born a year later. We leave out Lot, Hagar and Ishmael (chapters 13, 16, 21) and the binding of Isaac (22).",
    ask:{ q:"Why did God make them wait so long?", a:"The Bible doesn’t explain it. You can say: by the time Isaac came, nobody could say Abraham and Sarah did it themselves. The wait made the promise obviously God’s. And it’s okay to say waiting is hard; Sarah thought so too, and God still kept his word." },
    dlc:{ t:"Does God have a plan for me?", u:"questions/does-god-have-a-plan-for-me" } },
  "commandments": {
    what:"Exodus 19:16–20:21, with the list in 20:1–17 (Deuteronomy 5 repeats it). At Mount Sinai, three months after the exodus, God descends in cloud, fire and a trumpet blast and speaks the ten commandments: no other gods, no idols, no misuse of his name, keep the Sabbath; honor parents, no murder, no adultery, no stealing, no false witness, no coveting. The people are terrified and ask Moses to speak for them. Churches number the ten slightly differently (Catholics and Lutherans combine the first two and split the last); the words are the same. The two “trying it at home” scenes are ours.",
    ask:{ q:"Does God get angry if I break a rule?", a:"Honestly, the Bible says God cares a lot when we do wrong, because wrong hurts people, and God loves them. But God gave the rules after rescuing the people, not as a test to pass first. You can say: when we break one, God isn’t waiting to punish us; God wants us to say sorry and come back, not hide. That’s what the whole rest of the Bible is about." },
    dlc:{ t:"Does God forgive everything?", u:"questions/does-god-forgive-everything" } },
  "red-sea": {
    what:"Exodus 14, with Miriam’s song from 15:20–21. After the plagues, Pharaoh releases the Israelites, then pursues them with chariots. Trapped at the sea, the people panic; Moses tells them to stand firm; God tells Moses to move them forward and stretch out his staff. An east wind divides the sea overnight, Israel crosses on dry ground, and when the Egyptians follow, the water returns and the army drowns (14:28). Our story stays on the far shore and says only that the army could not follow; the drowning is here, for you to raise if your child asks.",
    ask:{ q:"Did the soldiers all die?", a:"Yes, the Bible says so plainly. You can say: the army came to drag the people back into slavery, and God stopped them for good. It’s okay to feel sad about the soldiers too; the Bible later says God takes no pleasure in anyone’s death (Ezekiel 33:11). Being safe and being sad can happen at the same time." },
    dlc:{ t:"When you’re afraid", u:"for/fear" } },
  "builders": {
    what:"Matthew 7:24–27, the closing lines of the Sermon on the Mount; Luke 6:46–49 has it too. Jesus compares everyone who hears his words and does them to a wise man who built on rock, and everyone who hears and doesn’t to a foolish man who built on sand. The same rain, floods and wind hit both; only the sand house falls, “and great was its collapse.” Matthew ends: the crowds were amazed, because he taught with authority. The playground scene in our story is ours, using Matthew 7:12 (“treat others as you want to be treated”) from the same sermon.",
    ask:{ q:"Was the sand builder bad?", a:"Jesus doesn’t call him bad, just foolish: he skipped the slow part. You can say: both builders probably meant well. The difference was whether they did the hard, invisible work before the storm. That’s true for us too." },
    dlc:{ t:"How Jesus said to live", u:"way/" } },
  "feeding": {
    what:"John 6:1–14; the same event is in Matthew 14, Mark 6 and Luke 9, the only miracle in all four Gospels. A crowd of about five thousand men, plus women and children, follows Jesus; Philip says two hundred denarii (months of wages) wouldn’t buy enough; Andrew finds a boy with five barley loaves and two fish. Jesus seats everyone, gives thanks, and the food goes around with twelve baskets left. The crowd calls him the Prophet and (6:15) tries to make him king, so he withdraws. Only John mentions the boy.",
    ask:{ q:"Did the bread really multiply, or did everyone just share?", a:"The “everyone shared” idea is a modern guess; the Gospels tell it as a miracle, plainly. You can say: the Bible says Jesus did it, and doesn’t say how. Both the boy’s sharing and Jesus’ power are in the story, and you don’t have to pick one." },
    dlc:{ t:"Grace before meals", u:"pray/for/before-meals" } },
  "lords-prayer": {
    what:"Matthew 6:5–15, in the middle of the Sermon on the Mount; Luke 11:1–4 has a shorter version and adds that the disciples asked, “Lord, teach us to pray.” Jesus says not to pray to be seen or to babble on, then gives the prayer: Our Father in heaven, hallowed be your name; your kingdom come, your will be done; give us this day our daily bread; forgive us as we forgive; lead us not into temptation, deliver us from evil. The closing line many churches add (“For yours is the kingdom…”) isn’t in the oldest copies of Matthew. Our story stops at the forgiveness line and the “your Father knows” promise.",
    ask:{ q:"Why do we say the same words every time?", a:"Because Jesus gave them, and because they cover everything: who God is, what we need, what we’ve done, what we’re afraid of. You can say: the words are a path. Sometimes you walk it without thinking, and that’s okay; it still gets you there." },
    dlc:{ t:"Prayer, when it’s hard", u:"for/prayer" } },
  "children": {
    what:"Mark 10:13–16, also in Matthew 19 and Luke 18. People bring their children to Jesus to be touched and blessed; the disciples rebuke them. Jesus is indignant and says, “Let the little children come to me, and do not hinder them, for the kingdom of God belongs to such as these.” He adds that whoever doesn’t receive the kingdom like a little child will never enter it, then takes the children in his arms and blesses them.",
    ask:{ q:"Why did Jesus’ friends say no?", a:"The Bible doesn’t say. Most likely they thought they were protecting Jesus’ time. The point of the story is that Jesus didn’t want protecting from children. You can say: grown-ups get it wrong sometimes, and Jesus set them straight." },
    dlc:{ t:"Bringing children to church", u:"learn/what-to-expect#children" } },
  "creation": {
    what:"Genesis 1–2, the first two chapters of the Bible. Chapter 1 tells creation in six days: light; sky; land, sea and plants; sun, moon and stars; fish and birds; animals and people. After each day God sees that it is good, and after the sixth, “very good.” On the seventh day God rests. Chapter 2 tells the same beginning close up: a garden, a man who names the animals, a woman made so he won’t be alone. Our story stops there, before the snake in chapter 3.",
    ask:{ q:"Did it really take six days?", a:"Christians read this differently and have for a long time. You can say: the Bible is telling us who made the world and that it was made on purpose and made good. It isn’t a science book, and it doesn’t have to be one to be true about that." },
    dlc:{ t:"Does faith conflict with science?", u:"questions/does-faith-conflict-with-science" } },
  "jonah": {
    what:"Jonah is a short Old Testament book, four chapters. God sends Jonah to warn Nineveh, the capital of Israel’s enemies. Jonah sails the other way, is thrown overboard in a storm, swallowed by a great fish, and three days later goes to Nineveh after all. The city says sorry, and the book ends with Jonah sulking while God asks why he can’t be glad about mercy.",
    ask:{ q:"Did a fish really swallow a man?", a:"The Bible tells it as something God did, not something fish do. You can say: the story says God sent the fish, and the point is that Jonah couldn’t run far enough to get away from God’s love." },
    dlc:{ t:"Does God forgive everything?", u:"questions/does-god-forgive-everything" } },
  "good-samaritan": {
    what:"A story Jesus told in Luke 10, when a lawyer asked, “Who is my neighbor?” A man is robbed and left on the road. A priest and a Levite (a temple helper) walk past. A Samaritan, from a people Jesus’ listeners looked down on, stops, bandages him and pays for his care. Jesus ends by asking which one was a neighbor, and says, “Go and do likewise.”",
    ask:{ q:"Why didn’t the priest help?", a:"The story doesn’t say. Jesus leaves it open so we ask ourselves the same question: what stops us from stopping?" },
    dlc:{ t:"How Jesus said to live", u:"way/" } },
  "lost-sheep": {
    what:"Luke 15 has three stories about lost things: a sheep, a coin and a son. Jesus told them because religious leaders were grumbling that he ate with “sinners.” The shepherd leaves ninety-nine sheep to find one, carries it home and throws a party. Jesus says heaven is like that over one person who comes back.",
    ask:{ q:"Why would he leave the other ninety-nine?", a:"Because the one that’s lost needs him most right now; the others are safe. Jesus is saying nobody is too small to go looking for." },
    dlc:{ t:"Does God forgive everything?", u:"questions/does-god-forgive-everything" } },
  "prodigal-son": {
    what:"The third of the lost-and-found stories in Luke 15. A younger son demands his inheritance early, wastes it, and comes home hoping to be a servant. The father runs to meet him and throws a feast. The older brother refuses to come in, and the father goes out to him too. The story ends there, without saying whether the older brother went in.",
    ask:{ q:"Did the dad get mad?", a:"No, and that’s the surprise of the story. Jesus is describing what God is like when someone comes home." },
    dlc:{ t:"Does God forgive everything?", u:"questions/does-god-forgive-everything" } },
  "david": {
    what:"1 Samuel 16–17. Samuel anoints David, the youngest of eight brothers and a shepherd, as the future king. Soon after, the Philistine champion Goliath taunts Israel’s army for forty days. David, too small for armor, brings him down with a sling and one stone, saying the battle belongs to the Lord. He becomes Israel’s greatest king, and Jesus is born into his family line.",
    ask:{ q:"Is it okay that David killed him?", a:"It’s an honest question. The story is set in a war, and David is defending his people. What the Bible praises isn’t the fight but David’s trust: he went because he believed God was with him." },
    dlc:{ t:"When you’re afraid", u:"for/fear" } },
  "christmas": {
    what:"Luke 1–2 tell it from Mary’s side: an angel’s visit, the trip to Bethlehem, the manger, the shepherds. Matthew 1–2 add Joseph’s dream, the wise men who follow a star, and King Herod’s plan to kill the child, so the family flees to Egypt. The Bible tells the two parts separately; together they make the Christmas story most families know.",
    ask:{ q:"Was Jesus born on December 25?", a:"The Bible doesn’t give a date. Christians chose December 25 centuries later. What matters in the story is who was born, not which day." },
    dlc:{ t:"Advent at home", u:"advent/at-home" } },
  "esther": {
    what:"The book of Esther, ten chapters. A Jewish orphan raised by her cousin Mordecai becomes queen of Persia. When the king’s adviser Haman plots to kill all the Jews, Mordecai tells Esther she may have become queen “for such a time as this.” She risks death by going to the king uninvited, exposes Haman, and her people are saved. Jewish families still celebrate it at Purim. Esther is the one book of the Bible that never mentions God by name.",
    ask:{ q:"Why doesn’t God do anything in this story?", a:"God is never named, and that seems to be on purpose. The book lets us notice God working through brave people and good timing, which is often how it looks in real life." },
    dlc:{ t:"Does God have a plan for me?", u:"questions/does-god-have-a-plan-for-me" } },
  "ruth": {
    what:"The book of Ruth, four chapters, set in the time of the judges. Naomi loses her husband and both sons in Moab. One daughter-in-law, Ruth, a Moabite, refuses to leave her: “Where you go, I will go.” Back in Bethlehem, Ruth gathers leftover grain in the field of Boaz, who protects and later marries her. Their great-grandson is King David, and Ruth is named in Jesus’ family tree in Matthew 1.",
    ask:{ q:"Why did Ruth stay?", a:"She chose Naomi, and Naomi’s God, when leaving would have been easier. The Bible holds her up as what loyal love looks like." },
    dlc:{ t:"When you’re grieving", u:"for/grief" } },
  "easter": {
    what:"The last week of Jesus’ life is in all four Gospels; our story follows John 12–21 and Luke 22–24. Jesus rides into Jerusalem on a donkey, shares a last supper with his friends, is arrested, denied by Peter, and crucified. On the third day the tomb is empty. He appears to Mary Magdalene and the disciples, and later cooks breakfast on the beach and forgives Peter three times. Christians call this the center of the whole Bible.",
    ask:{ q:"Why did Jesus have to die?", a:"The simplest honest answer: to show how far God’s love goes, and to open the way back to God. Grown-ups have asked this for two thousand years; it’s fine to say so and keep talking." },
    dlc:{ t:"Why did Jesus have to die?", u:"questions/why-did-jesus-have-to-die" } },
  "storm": {
    what:"Mark 4:35–41, also in Matthew 8 and Luke 8. After a day of teaching, Jesus falls asleep in the boat while a storm nearly swamps it. The disciples wake him: “Don’t you care that we’re drowning?” He speaks to the wind, “Peace, be still,” and it stops. Then he asks why they were afraid, and they are more awed than before: “Who is this, that even the wind and sea obey him?”",
    ask:{ q:"Why was Jesus asleep?", a:"He was tired, like anyone. The story lets us see he was fully human and, in the next breath, that the sea listens to him." },
    dlc:{ t:"When you’re afraid", u:"for/fear" } },
  "noah": {
    what:"Genesis 6–9. The world has filled with violence, and God tells Noah to build an ark for his family and the animals. Rain falls for forty days, and the ark floats for months. Noah sends out a raven and a dove; the dove comes back with an olive leaf, and the family steps out onto dry ground. God promises never to flood the earth again and sets the rainbow as the sign. Our story stays inside the ark and never shows anyone in the water.",
    ask:{ q:"Did everyone else drown?", a:"The Bible says yes, and it’s the hard part of the story. You can say the story is about God starting over with a family who trusted him, and that the rainbow is God’s promise never to do it again. It’s okay to feel sad about the people outside the ark; the Bible says God was grieved too (Genesis 6:6)." },
    dlc:{ t:"Is the Bible reliable?", u:"questions/is-the-bible-reliable" } },
  "mustard-seed": {
    what:"Two tiny stories Jesus told, in Matthew 13 and Mark 4. God’s kingdom is like a mustard seed, the smallest seed a farmer plants, that grows into a plant big enough for birds to nest in. In Mark, Jesus adds that the seed grows while the farmer sleeps and he doesn’t know how. It’s one of the shortest things Jesus said and one of the most hopeful.",
    ask:{ q:"What is the kingdom of God?", a:"Wherever God’s way is happening: kindness, forgiveness, people being made whole. Jesus says it starts small and grows on its own." },
    dlc:{ t:"New to faith? Start here", u:"learn/new-to-faith" } },
  "daniel": {
    what:"Daniel 6. Daniel, a Jewish exile, has become a top official in Persia. Jealous rivals trick King Darius into a law that no one may pray to anyone but the king for thirty days. Daniel keeps praying at his open window, three times a day, as always. The king, trapped by his own law, has him thrown to the lions and then spends the night unable to eat. At dawn Daniel is unharmed: “My God sent his angel and shut the lions’ mouths.” Our story leaves out what happened to the accusers (Daniel 6:24).",
    ask:{ q:"Why didn’t Daniel just pray in secret?", a:"He could have. He chose to keep doing openly what he’d always done, because hiding it would have meant the law mattered more than God." },
    dlc:{ t:"Prayer, when it’s hard", u:"for/prayer" } },
  "zacchaeus": {
    what:"Luke 19:1–10. Zacchaeus is a chief tax collector in Jericho, rich from overcharging his neighbors, and short enough that he climbs a sycamore tree to see Jesus pass. Jesus stops, calls him by name and invites himself to dinner. The crowd grumbles. Zacchaeus stands up and gives half his wealth to the poor and pays back four times what he cheated. Jesus says, “Today salvation has come to this house.”",
    ask:{ q:"Why did Jesus pick the bad guy?", a:"Jesus says why: “The Son of Man came to seek and save the lost.” Being chosen first is what changed Zacchaeus." },
    dlc:{ t:"What do I do with shame?", u:"questions/what-do-i-do-with-shame" } },
  "four-friends": {
    what:"Mark 2:1–12, also in Matthew 9 and Luke 5. A house in Capernaum is so packed that four friends carrying a paralyzed man on a mat can’t get in, so they dig through the roof and lower him down. Jesus sees their faith and first says, “Your sins are forgiven,” which upsets the religious teachers, and then tells the man to get up and walk. He does, and everyone is amazed.",
    ask:{ q:"Why did Jesus forgive him before healing him?", a:"Jesus was showing that the deepest healing is being right with God, and that he had the authority to give it. The walking proved the words." },
    dlc:{ t:"When someone is ill", u:"for/illness" } },
  "moses": {
    what:"Exodus 3–4. Moses, who fled Egypt years earlier, is tending sheep in the desert when a bush burns without burning up. God speaks from it, gives his name, “I AM,” and sends Moses to free the Israelites from slavery. Moses objects five times, including that he is “slow of speech and tongue.” God answers each objection and sends his brother Aaron to speak with him. Exodus 7 onward tells what happened next.",
    ask:{ q:"Why didn’t Moses want to go?", a:"He was afraid, and he didn’t think he could speak well. God didn’t fix that; God promised to go with him. That’s the heart of the story." },
    dlc:{ t:"Does God have a plan for me?", u:"questions/does-god-have-a-plan-for-me" } },
  "elijah": {
    what:"1 Kings 19. After his great victory on Mount Carmel (chapter 18), Elijah runs from Queen Jezebel’s death threat, sits under a broom tree and tells God he has had enough. An angel brings bread and water and lets him sleep, twice. He walks forty days to Mount Horeb. There God is not in the wind, the earthquake or the fire, but in “a still, small voice,” and gives him work to do and a helper, Elisha. Our story handles 19:4 gently; the grown-ups notes say how.",
    ask:{ q:"Was Elijah sad?", a:"Yes, very. The Bible doesn’t hide it, and God’s first answer was food and rest, not a lecture. That’s a good thing for kids to hear." },
    dlc:{ t:"Evening prayer, for rest", u:"pray/vespers" } },
  "joseph-1": {
    what:"Genesis 37–41. Jacob favors Joseph and gives him a special robe; his ten older brothers sell him to traders and tell their father he’s dead. In Egypt Joseph is a slave, then a prisoner on a false charge, and then, by explaining Pharaoh’s dreams about seven good years and seven of famine, second-in-command of the whole country. Part 2 picks up when the famine brings his brothers to Egypt.",
    ask:{ q:"Why were his brothers so mean?", a:"Jealousy. Their father loved Joseph more, and Joseph told them about dreams where they bowed to him. The Bible doesn’t excuse it, and it doesn’t end there." },
    dlc:{ t:"When there’s conflict in the family", u:"for/conflict" } },
  "joseph-2": {
    what:"Genesis 42–50. The famine drives Joseph’s brothers to Egypt to buy grain, and they don’t recognize him. Joseph tests them, keeps Simeon, and demands they bring Benjamin. When Judah offers to take Benjamin’s place, Joseph breaks down and tells them who he is: “You meant it for evil, but God meant it for good.” The whole family moves to Egypt, which sets up the story of Moses four hundred years later.",
    ask:{ q:"Why did Joseph trick them first?", a:"He seems to have wanted to know whether they had changed. When Judah offered himself for Benjamin, Joseph had his answer." },
    dlc:{ t:"Does God forgive everything?", u:"questions/does-god-forgive-everything" } }
};

var FP_HANDOFF = {
  key: "fp_handoff",
  all: function () { try { return JSON.parse(localStorage.getItem(this.key) || "{}"); } catch (e) { return {}; } },
  mine: function () { return this.all()[FP.riderKey()] || {}; },
  hide: function (id) { try { var a = this.all(), rk = FP.riderKey(); a[rk] = a[rk] || {}; a[rk][id] = 1; localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {} },
  /* the story-end card: Older kids mode only, once per story per player */
  showFor: function (id) { return !!LW_NEXT[id] && !!FP.settings().older && !this.mine()[id]; },
  url: function (id) { return LW_HOME + (LW_NEXT[id] ? LW_NEXT[id].u : ""); }
};
