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
  },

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
  },

  /* ------------------------------------------------------------ DAVID AND GOLIATH */
  "david": {
    page:"david-and-goliath.html",
    title:"David and Goliath", q:"What makes someone brave?",
    ref:"1 Samuel 16–17", theme:"brave", art:IMG("giant"),
    cover:"linear-gradient(135deg,#FFE3C2 0%,#E8935A 100%)", minutes:9,
    freescripture:"https://freescripture.org/stories/david-and-goliath/",
    verse:{ t:"“…For man sees the outward appearance, but the LORD sees the heart.”", r:"1 Samuel 16:7" },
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
        line:"You come at me with a sword and a spear. But I come in the name of the LORD.",
        ask:"The giant is coming closer. What do you do?",
        choices:[ {img:IMG("run"),label:"Run away"}, {img:IMG("rock"),label:"Run toward him"} ],
        taken:1, who:"David chose",
        same:"David ran toward him too!",
        diff:"David ran toward him.",
        why:"He put one stone in his sling and let it fly. It hit the giant right on the forehead, and down he fell. Thud!",
        trait:"courage", grownAsk:"What’s a “giant” you’ve faced? What helped you?" },

      { type:"lens", act:3, bg:BG.sky, speaker:PIP,
        props:[ {img:IMG("david"),x:36,y:58,s:170,name:"David"}, {img:IMG("rock"),x:56,y:70,s:80,name:"One small stone"}, {img:IMG("crown"),x:76,y:40,s:110,name:"One day, David would be king"} ],
        line:"Everyone thought this battle was about who was biggest. David knew better. He said, “The battle belongs to the LORD.”",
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
        line:"My husband and my sons have died, and I’m going home to Bethlehem. Go back to your mothers, my daughters. May the LORD be kind to you.",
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
        line:"I’ve heard all you did for Naomi. You left your own family to come to a land you didn’t know. May the LORD reward you.",
        ask:"Why was Boaz so kind to a stranger?",
        lenses:[
          { k:"memory",    shows:"Remember it: people told Boaz what Ruth had done for Naomi. Stories about kindness travel fast.", misses:"Boaz only heard part of Ruth’s story. You can’t know everything about someone from what people say." },
          { k:"intuition", shows:"Gut feeling: Boaz seemed to sense right away that Ruth was good and could be trusted.", misses:"Gut feelings about people can be wrong. Boaz also watched how Ruth acted, day after day." }
        ],
        grownAsk:"What would you want people to say about you when you’re not there?" },

      { type:"choice", act:2, bg:BG.home, speaker:{img:IMG("naomi"),name:"Naomi"},
        props:[ {img:IMG("naomi"),x:26,y:56,s:170,name:"Naomi, starting to smile"}, {img:IMG("rice"),x:50,y:66,s:130,name:"So much barley!"}, {img:IMG("bread"),x:66,y:66,s:90,name:"Ruth’s saved lunch"}, {img:IMG("ruth"),x:82,y:58,s:150,name:"Ruth"} ],
        line:"Look at all this grain! Whose field were you in? Boaz? He’s part of our family! May the LORD bless him!",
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
        line:"Noah’s family and the animals went inside. Then the LORD shut them in, and the rain fell for forty days and forty nights.",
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
    verse:{ t:"“…the LORD was with him and extended kindness to him…”", r:"Genesis 39:21" },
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
        why:"The Bible says the LORD was with Joseph, even in prison. Soon the warden put him in charge of all the other prisoners.",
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
        line:"Who gave people their mouths? Is it not I, the LORD? Now go! I will help you as you speak.",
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
        line:"I have had enough, LORD.",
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
var STORY_ORDER = ["jonah","good-samaritan","lost-sheep","prodigal-son","david","esther","ruth","storm","noah","mustard-seed","daniel","joseph-1","joseph-2","zacchaeus","four-friends","moses","elijah","christmas","easter"];

/* Seasonal stories: shown instead of "Story of the week" while in season.
   Fixed dates use from/to (month-day, can wrap the new year).
   Easter moves every year, so it uses days before/after Easter Sunday instead. */
var SEASONAL = [
  { id:"christmas", from:"11-15", to:"01-06", label:"Christmas story" },
  { id:"easter", easterBefore:21, easterAfter:14, label:"Easter story" }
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
    if (x.easterBefore != null) {
      var days = Math.round((today - easterSunday(d.getFullYear())) / 86400000);
      on = days >= -x.easterBefore && days <= x.easterAfter;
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

var NEWEST = ["elijah","moses","four-friends"];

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
    tryThis:"Breathe in slowly… and out… like big waves getting smaller.", stories:["storm","daniel","esther","david"] },
  { id:"sad",        name:"Sad or tired",      img:IMG("tears"),    color:"#ECE6F6",
    pip:"It’s okay to feel sad. In these stories, God is gentle with people whose hearts are heavy.",
    tryThis:"Ask yourself: am I hungry, thirsty or tired? Elijah needed a snack and a nap.", stories:["elijah","ruth","easter"] },
  { id:"angry",      name:"Angry or “not fair!”", img:IMG("steam"), color:"#F7E2E0",
    pip:"Angry feelings are real feelings. These stories have people who felt it wasn’t fair, and what they did next.",
    tryThis:"Squeeze your hands into fists, count to five, then let them go floppy.", stories:["jonah","joseph-1","prodigal-son"] },
  { id:"messed-up",  name:"I messed up",       img:IMG("shrug"),    color:"#FFF1C9",
    pip:"Everyone messes up. These stories are about second chances, and they’re some of the happiest in the Bible.",
    tryThis:"Saying sorry is brave. Who could you say it to today?", stories:["prodigal-son","zacchaeus","easter","joseph-2"] },
  { id:"alone",      name:"Left out or alone", img:IMG("ewe"),      color:"#E0F5D6",
    pip:"Feeling left out is hard. In these stories, nobody stays forgotten.",
    tryThis:"Think of one person who loves you. Say their name out loud.", stories:["lost-sheep","elijah","zacchaeus","four-friends","good-samaritan"] },
  { id:"not-enough", name:"Not good enough",   img:IMG("seedling"), color:"#FFE3C2",
    pip:"Lots of people in the Bible thought they were too small, too young or not good at things. God chose them anyway.",
    tryThis:"Name one thing you’re still learning. Learning counts!", stories:["moses","david","mustard-seed"] },
  { id:"thankful",   name:"Happy or thankful", img:IMG("party"),    color:"#FFE0F0",
    pip:"Hooray! These stories have big celebrations and thank-yous in them.",
    tryThis:"Think of three things you’re thankful for today.", stories:["noah","christmas","lost-sheep"] }
];

/* Paths: short guided sets of stories. Finish them all to earn the path’s stamp. */
var PATHS = [
  { id:"start-here",   title:"First steps",            img:IMG("seedling"), ages:"Ages 4–6",
    blurb:"Three short, gentle stories. A perfect first adventure.", color:"#E0F5D6",
    stories:["mustard-seed","lost-sheep","storm"] },
  { id:"christmas",    title:"Christmas",             img:IMG("star"),     ages:"Ages 4–11",
    blurb:"From Bethlehem’s first family to the first Christmas night.", color:"#ECE3FF",
    stories:["ruth","christmas"] },
  { id:"easter",       title:"Holy Week and Easter",  img:IMG("sun"),  ages:"Ages 5–12",
    blurb:"Meet the people Jesus welcomed, then walk through the first Easter.", color:"#FFE3C2",
    stories:["zacchaeus","four-friends","easter"] },
  { id:"brave-hearts", title:"Brave hearts",          img:IMG("lion"),     ages:"Ages 5–11",
    blurb:"A shepherd boy, a queen, a man who prayed and a man who wasn’t good at talking.", color:"#FFE3C2",
    stories:["david","esther","daniel","moses"] },
  { id:"second-chances", title:"Second chances",      img:IMG("hugface"),      ages:"Ages 5–12",
    blurb:"People who ran away, messed up or let others down, and found their way back.", color:"#FFE0E8",
    stories:["jonah","prodigal-son","zacchaeus","easter"] },
  { id:"family",       title:"Family stories",        img:IMG("home"),     ages:"Ages 6–12",
    blurb:"Brothers, sisters, moms and dads: what it means to stick together.", color:"#D6EBFF",
    stories:["joseph-1","joseph-2","ruth","prodigal-son"] },
  { id:"big-feelings", title:"Big feelings",          img:IMG("steam"),    ages:"Ages 4–11",
    blurb:"Storms outside and storms inside, and what helps.", color:"#D6EBFF",
    stories:["storm","elijah","jonah"] }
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
      { line:"I’ve chased off lions and bears to save my father’s sheep. The LORD who rescued me from them will rescue me from this giant." },
      { line:"Saul dressed David in his own armor, which is like being handed your dad’s suit for a job interview. It didn’t fit, and David couldn’t walk.",
        why:"David took it all off. He went to fight with five stones and a sling, the tools he actually knew how to use." },
      { line:"You come against me with sword and spear and javelin, but I come against you in the name of the LORD of Hosts.",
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
        why:"Ruth handed over her saved lunch too. Naomi, who had wanted to be called Bitter, said, “May the LORD bless him!” It was the first hopeful thing she’d said in a while." },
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
      { line:"Then the LORD shut them in. The rain lasted forty days, and the water stayed for months. Nobody wrote down what it smelled like in there, which was probably kind.",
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
        why:"Instead he kept working, and the Bible keeps repeating one line: the LORD was with Joseph. The warden ended up putting him in charge of the whole prison." },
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
      { line:"I have had enough, LORD.",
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
   Me and one section in the grown-ups corner. No other links to
   sister sites inside the app: they live on About.
   Each story points to the place on Luther's World that continues it.
   ============================================================ */
var LW_HOME = "https://luthersworld.com/";
var LW_NEXT = {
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
var FP_HANDOFF = {
  key: "fp_handoff",
  all: function () { try { return JSON.parse(localStorage.getItem(this.key) || "{}"); } catch (e) { return {}; } },
  mine: function () { return this.all()[FP.riderKey()] || {}; },
  hide: function (id) { try { var a = this.all(), rk = FP.riderKey(); a[rk] = a[rk] || {}; a[rk][id] = 1; localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {} },
  /* the story-end card: Older kids mode only, once per story per player */
  showFor: function (id) { return !!LW_NEXT[id] && !!FP.settings().older && !this.mine()[id]; },
  url: function (id) { return LW_HOME + (LW_NEXT[id] ? LW_NEXT[id].u : ""); }
};
