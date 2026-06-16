/* ============================================================
   FABLEPIXELS — SHARED WORLD DATA
   One source of truth for every game. Add a world here and it
   appears in word search, crossword, and the daily rotation.
   ============================================================ */
var WORLDS = {
  pooh:{name:"Winnie the Pooh",char:"Pooh",archetype:"The Loyal Friend",tag:"The Hundred Acre Wood",motif:"\uD83C\uDF6F",
    flavor:"Oh bother \u2014 where has everyone gone?",bankLabel:"Friends hiding in the Wood",
    accent:"#D4940E",acc:"#D4940E",accDeep:"#8A6200",accSoft:"#FFF3D6",
    paper:"#FFFCF3",paper2:"#FFF7E6",found:"#FFEDC4",foundInk:"#5A4000",
    pool:["POOH","PIGLET","EEYORE","ROO","KANGA","OWL","RABBIT","TIGGER","HUNNY","HONEY","FOREST","HEFFALUMP","WOOZLE","BALLOON","THISTLE","ACORN","BEES","FRIEND","BOUNCE"],
    clues:{POOH:"The bear of very little brain",PIGLET:"Pooh's small, timid friend",EEYORE:"The gloomy grey donkey",TIGGER:"The bouncy striped one",KANGA:"Roo's mother",RABBIT:"He keeps a tidy garden and worries a lot",OWL:"The supposedly wise bird of the Wood",HONEY:"What Pooh wants most",BALLOON:"Pooh used one to reach the bees",FOREST:"The hundred-acre kind",ACORN:"A small nut from an oak tree",FRIEND:"What everyone in the Wood is to Pooh"},
    lines:["Pooh found everyone. Now, perhaps, a small smackerel of something.","All the friends were home in the Wood. It had been a very good day.","Nobody was lost, which is the best kind of afternoon."]},
  alice:{name:"Alice in Wonderland",char:"Alice",archetype:"The Curious",tag:"Down the Rabbit Hole",motif:"\uD83D\uDDDD\uFE0F",
    flavor:"We\u2019re all mad here. Can you find us?",bankLabel:"Curious folk in Wonderland",
    accent:"#7C5AC8",acc:"#7C5AC8",accDeep:"#5B35A6",accSoft:"#EDE6FE",
    paper:"#FAF8FF",paper2:"#F3EFFE",found:"#E2D8F8",foundInk:"#3A2070",
    pool:["ALICE","RABBIT","CHESHIRE","HATTER","DORMOUSE","DUCHESS","QUEEN","KNAVE","GRYPHON","FLAMINGO","TEAPOT","CROQUET","TARTS","GARDEN","RIDDLE","CLOCK","ROSES","WONDER","DREAM","TEA","CATERPILLAR"],
    clues:{ALICE:"The curious girl who fell down the hole",RABBIT:"The white one who's always late",HATTER:"Mad host of the tea party",QUEEN:"She shouts 'Off with their heads!'",GARDEN:"Where the roses were painted red",CLOCK:"The rabbit checks his pocket one",TEAPOT:"Found on the mad tea table",DREAM:"What the whole adventure may have been",WONDER:"Half of the land's name",ROSES:"The gardeners painted these red",RIDDLE:"Why is a raven like a writing desk, for one",TEA:"The party was endless with this drink"},
    lines:["Alice found everyone, even the ones who were hiding. Time for a cup of tea.","The whole curious crowd was here. A very odd, very lovely day.","Everyone turned up in the end, the way they do in dreams."]},
  oz:{name:"The Wizard of Oz",char:"Dorothy",archetype:"The Brave Heart",tag:"Over the Rainbow",motif:"\uD83D\uDC60",
    flavor:"Somewhere over the rainbow, friends are hiding.",bankLabel:"Travelers on the Yellow Brick Road",
    accent:"#2BA868",acc:"#2BA868",accDeep:"#1A7048",accSoft:"#DCFAED",
    paper:"#F6FDF8",paper2:"#ECFAF2",found:"#C8F0D8",foundInk:"#14503A",
    pool:["DOROTHY","TOTO","SCARECROW","TINMAN","LION","WIZARD","EMERALD","KANSAS","CYCLONE","WITCH","GLINDA","MUNCHKIN","SLIPPERS","POPPY","COURAGE","BRAINS","HEART","RAINBOW","BALLOON","YELLOW","BRICK"],
    clues:{DOROTHY:"The girl from Kansas",TOTO:"Dorothy's little dog",LION:"He sought courage",WIZARD:"The man behind the curtain",EMERALD:"The green city's gem",KANSAS:"There's no place like this home",WITCH:"Wicked one of the West",HEART:"What the Tin Man wanted",BRAINS:"What the Scarecrow wanted",RAINBOW:"Somewhere over it",POPPY:"The field that made them sleep",YELLOW:"The color of the brick road"},
    lines:["Dorothy found all her friends. The road home felt a little shorter now.","The whole company was together again, brave and clever and kind.","Oz glittered green, and Dorothy thought of home."]},
  sherlock:{name:"Sherlock Holmes",char:"Holmes",archetype:"The Keen Mind",tag:"221B Baker Street",motif:"\uD83D\uDD0D",
    flavor:"The game is afoot. Can you find every clue?",bankLabel:"Clues across Baker Street",
    accent:"#4E6FB5",acc:"#4E6FB5",accDeep:"#33508E",accSoft:"#E2E9F6",
    paper:"#F7F9FD",paper2:"#EEF2FA",found:"#D8E2F4",foundInk:"#243B68",
    pool:["HOLMES","WATSON","MORIARTY","LESTRADE","HUDSON","MYCROFT","ADLER","BAKER","STREET","LONDON","VIOLIN","PIPE","DEDUCTION","MYSTERY","DETECTIVE","CLUE","SUSPECT","HOUND","CIPHER","DISGUISE","LOGIC"],
    clues:{HOLMES:"The great detective",WATSON:"The doctor who tells the tales",BAKER:"Holmes lives on this street",VIOLIN:"Holmes plays it while thinking",PIPE:"He smokes it while pondering",MYSTERY:"A puzzle to be solved",CLUE:"A small hint to the solution",HOUND:"The spectral dog of the Baskervilles",LONDON:"The foggy city of the stories",LOGIC:"Holmes's favorite tool",CIPHER:"A secret code to crack",DETECTIVE:"One who solves crimes"},
    lines:["Every clue accounted for. Elementary, really.","The case is solved. Holmes allows himself a small smile.","Watson, you've found them all. The mystery unravels."]},
  aesop:{name:"Aesop's Fables",char:"The Tortoise",archetype:"The Steadfast",tag:"Timeless little stories",motif:"\uD83E\uDD8A",
    flavor:"Every animal has a lesson. Can you gather them?",bankLabel:"Creatures from the fables",
    accent:"#6E9F5B",acc:"#6E9F5B",accDeep:"#4C7A3B",accSoft:"#E6F1DD",
    paper:"#F8FBF4",paper2:"#EFF6E8",found:"#DCEBCF",foundInk:"#345226",
    pool:["TORTOISE","HARE","LION","MOUSE","FOX","CROW","GRASSHOPPER","ANT","WOLF","LAMB","GRAPES","PITCHER","RACE","PATIENCE","CUNNING","PRIDE","WIND","SUN","OAK","REED","SHEPHERD","PEBBLES","STEADY"],
    clues:{TORTOISE:"Slow racer who won",HARE:"Fast but overconfident",LION:"King of beasts, spared by a mouse",MOUSE:"Tiny one who freed the lion",FOX:"He called the grapes sour",CROW:"Bird who raised the water with pebbles",ANT:"Hardworking insect who saved for winter",WOLF:"The boy cried this falsely",GRAPES:"The fox decided these were sour",RACE:"The tortoise won this",PRIDE:"The hare's downfall",STEADY:"Slow and ___ wins the race"},
    lines:["Every creature gathered, every lesson learned.","The fables are complete. Slow and steady did it.","All the animals are home. Each one leaves a small truth behind."]},
  bible:{name:"Bible Stories",char:"David",archetype:"The Faithful",tag:"Stories told for generations",motif:"\uD83D\uDD4A\uFE0F",
    flavor:"Old stories, gently told. Can you find them all?",bankLabel:"People and places from the stories",
    accent:"#C79A3A",acc:"#C79A3A",accDeep:"#8A6A1E",accSoft:"#F6ECD2",
    paper:"#FFFCF4",paper2:"#FBF4E4",found:"#F0E4C6",foundInk:"#5C461A",
    pool:["DANIEL","JONAH","NOAH","MOSES","DAVID","JOSEPH","RUTH","ESTHER","WHALE","LIONS","ARK","FLOOD","GARDEN","SHEPHERD","DOVE","RAINBOW","MANNA","GOLIATH","BASKET","COAT","LAMP","WELL"],
    clues:{DANIEL:"Kept safe in the lions' den",JONAH:"Swallowed by a great fish",NOAH:"He built the ark",MOSES:"He led his people from the desert",DAVID:"Shepherd boy who faced Goliath",JOSEPH:"His coat had many colors",WHALE:"The great fish that swallowed Jonah",ARK:"The great boat before the flood",DOVE:"It returned with an olive leaf",RAINBOW:"The sign of the promise",GARDEN:"The first home, full of trees",LAMP:"A light not to be hidden"},
    lines:["Every story gathered. The old words feel warm again.","All found. These stories have been told for a very long time.","Complete. Each one was kept and passed gently along."]}
};
var WKEYS = Object.keys(WORLDS);
if(typeof module!=="undefined"&&module.exports)module.exports={WORLDS:WORLDS,WKEYS:WKEYS};
