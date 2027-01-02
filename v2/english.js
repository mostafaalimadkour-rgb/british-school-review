// Reading texts written for this school. Each paragraph is a list of sentences; "ev" gives the sentences that prove the answer.
const TEXTS=[
{id:"clock",n:"The Clock Mender's Door",kind:"Story",p:[
 ["Mina stopped outside the clock mender's shop and read the note again.","“Bring it before five,” it said, in thin grey handwriting.","Her fingers tightened around the parcel until the paper crackled."],
 ["Inside, a hundred clocks were talking at once.","Mr Vale did not look up.","“You are late,” he said, although every clock in the room showed a different time."],
 ["Mina put the parcel on the counter and pushed it towards him with one finger, as if it might bite.","He unwrapped it slowly.","It was a small silver watch, and its hands were running backwards."],
 ["For the first time, Mr Vale's face changed.","He stepped to the door, turned the key and pulled down the blind.","“Who else,” he whispered, “has seen this?”"]],
 qs:[["R2","“Her fingers tightened around the parcel.” What does tightened mean here?","held on harder",["let go","grew longer","became cold"],[2],"What happens to the paper straight after?","The paper crackles because she is holding on harder."],
 ["R4","How does Mina feel about the parcel?","nervous of it",["proud of it","bored by it","angry with it"],[2,6],"Look at what her hands do.","She grips it tightly and pushes it away “as if it might bite”. People do that when they are nervous."],
 ["R8","“A hundred clocks were talking at once.” What does this really mean?","All the clocks were ticking noisily",["The clocks could speak","People were talking about clocks","The clocks had stopped"],[3],"Can a clock talk? What sound does it make?","The writer gives the clocks a human action to make the ticking sound busy and alive."],
 ["R4","Why does Mr Vale pull down the blind?","He wants to keep the watch secret",["The sun is too bright","The shop always closes then","He wants to sleep"],[10,11],"What does he ask straight after?","He locks the door, hides the window and whispers. He does not want anyone to see."],
 ["R5","What will most likely happen next?","Mr Vale will ask Mina about the watch",["Mina will buy a new clock","The clocks will all stop","Mina will go to school"],[11],"Look at the very last thing he says.","He has just asked her a question, so he wants to know more."]],
 open:["R4","In your own words, how does Mr Vale change from the start to the end? Use words from the story to prove it."]},
{id:"camel",n:"Built for the Desert",kind:"Information text",p:[
 ["Few animals suit their home as well as the camel.","Many people think that its hump is full of water.","In fact, the hump is a store of fat, which the camel uses for energy when food is scarce."],
 ["Sand is a problem in the desert, but the camel is ready for it.","It has two rows of long eyelashes, and it can close its nostrils between breaths.","Its wide feet spread out as it walks, so they do not sink."],
 ["A thirsty camel can drink more than 100 litres of water in a short time.","After that, it may travel for days without another drink."],
 ["People have used camels to carry goods for thousands of years.","They are the most beautiful animals in the desert."]],
 qs:[["R3","What is stored in a camel's hump?","fat",["water","sand","milk"],[2],"Be careful. The text gives a wrong idea first, then corrects it.","The words “In fact” tell you the true answer is coming: a store of fat."],
 ["R2","“When food is scarce.” What does scarce mean here?","hard to find",["very hot","easy to carry","not tasty"],[2],"When would a camel need its store of energy?","It uses its stored fat when there is not much food, so scarce means hard to find."],
 ["R7","Which sentence is an opinion?","They are the most beautiful animals in the desert.",["Its wide feet spread out as it walks.","The hump is a store of fat.","People have used camels to carry goods."],[9],"Which one could two people disagree about?","Nobody can measure “most beautiful”. It is what someone thinks."],
 ["R6","What is the second paragraph mostly about?","How a camel's body deals with sand",["What camels eat","How camels drink","Where camels live"],[3],"Read its first sentence. The rest gives examples of it.","Eyelashes, nostrils and feet are all details about one main idea: coping with sand."],
 ["R3","Why do a camel's feet not sink?","They are wide and spread out",["They are light","They have hooves","They are covered in fat"],[5],"Scan for the word feet.","The text says its wide feet spread out as it walks."]],
 open:["R6","Summarise the whole text in two sentences. Leave out the small details."]},
{id:"tide",n:"The Tide",kind:"Poem",p:[
 ["The tide comes in on quiet feet,","a thief in silver shoes.","It lifts the castles from the sand","and never leaves us clues."],
 ["It steals our names, it steals our lines,","it tidies up the shore,","then tiptoes back at end of day","and leaves it as before."],
 ["But in my pocket, cold and small,","I keep one shell it missed.","I hold it to my ear at night","and hear the thief's soft hiss."]],
 qs:[["R8","What is the tide compared to?","a thief",["a dancer","a castle","a shoe"],[1],"Look at the second line.","The poet calls the tide “a thief in silver shoes”. This is a metaphor."],
 ["R8","Why does the poet say “quiet feet” and “tiptoes”?","To show the sea moves softly and secretly",["To show the sea is loud","To show people are walking","To show it is cold"],[0,6],"How would a thief walk?","Both words make the sea sound soft and secret, like a thief."],
 ["R4","What does “It steals our names” mean?","The water washes away names written in the sand",["People forget who they are","The sea learns to speak","Someone takes a book"],[4],"Where might you write your name at the beach?","The sea wipes the sand clean, so the names are gone."],
 ["R4","How does the speaker feel about the shell?","It is precious",["It is frightening","It is useless","It is too heavy"],[9,10],"What does the speaker do with it at night?","Keeping it in a pocket and listening to it at night shows it matters."]],
 open:["R8","Which picture in the poem do you like best? Say what it makes you see and why the poet may have chosen it."]},
{id:"two",n:"Two Letters about the Park",kind:"Two texts to compare",p:[
 ["Letter 1, from Mrs Hart:","I am writing to ask the council to save Mill Park.","Every afternoon, more than fifty children play there.","If shops are built on the grass, those children will have nowhere safe to go."],
 ["The park is also the only place on our street with trees.","I urge you to think again."],
 ["Letter 2, from Mr Cole:","Mill Park is a lovely spot, but our town needs jobs.","The new shops would give work to eighty people.","The plan also includes a small playground beside the car park."],
 ["Nobody wants to lose the trees, so I suggest planting new ones along the road.","We can have jobs and leaves."]],
 qs:[["R9","What do both writers agree about?","The park has something good about it",["The shops must be built","The park must close","Children are noisy"],[4,7],"Find something kind that each one says about the park.","Mrs Hart values its trees, and Mr Cole calls it “a lovely spot”."],
 ["R9","How are their aims different?","She wants to save the park; he wants the shops",["She wants jobs; he wants trees","They want the same thing","He wants to close the shops"],[1,8],"What does each one ask for?","She asks the council to save it. He gives reasons for the shops."],
 ["R2","“I urge you to think again.” What does urge mean?","strongly ask",["quietly thank","forbid","remember"],[5],"How strongly does she feel?","To urge is to ask someone strongly to do something."],
 ["R7","Which of these can be checked as a fact?","The plan says eighty people would get work.",["The park is lovely.","The council should think again.","We can have jobs and leaves."],[8],"Which one has a number you could look up in the plan?","The number in the plan can be checked. The others say what someone thinks."]],
 open:["R9","Whose letter is more convincing? Compare one reason from each letter in your answer."]}];
const KINDS={
 story:{n:"Story",o:["W3","W5","W11"],ask:["Who is in the story, and what do they want?","Where are we? What can you see, hear and smell?","What goes wrong?","How does it end, and what has changed?"],tip:"Show feelings by what people do. New speaker, new line."},
 describe:{n:"Description",o:["W3","G6"],ask:["What place, person or thing will you describe?","Which three senses will you use?","What feeling should the reader have?"],tip:"Choose exact words. One strong word beats three weak ones."},
 persuade:{n:"Persuasive writing",o:["W1","W4"],ask:["What do you want the reader to do or believe?","Who is the reader, and what do they care about?","What are your two or three best reasons?","What might someone say against you, and how will you answer?"],tip:"Give a reason and then prove it."},
 inform:{n:"Information text",o:["W2","W6"],ask:["What is your topic?","What are the three main things to explain?","Which facts belong under each one?"],tip:"One main idea in each paragraph. Headings help the reader."},
 formal:{n:"Formal letter",o:["W1","G10"],ask:["Who are you writing to, and why?","What must they know?","What do you want them to do?"],tip:"Use full forms such as “I am”. Start with Dear and end with Yours sincerely or Yours faithfully."},
 friendly:{n:"Letter to a friend",o:["W1","W4"],ask:["Who is your friend?","What news will you tell first?","What will you ask them?"],tip:"It can sound like you talking, but keep it clear."},
 report:{n:"Newspaper report",o:["W6","W4"],ask:["What happened, to whom, where and when?","Why did it happen?","What did a witness say?"],tip:"The most important facts go first. Add a headline."},
 poem:{n:"Poem",o:["W3","R8"],ask:["What is your poem about?","What could it be compared to?","Which sounds or words will you repeat?"],tip:"It does not have to rhyme. Every word should earn its place."}};
const LEV=["","Starting","Growing","At Year 5","Beyond Year 5"];
// Known right and wrong answers, used to test the AI teacher's marking.
const BENCH=[["324 × 26","8424",1],["3/4 + 1/8","4/12",0,"7/8"],["Which is larger, 0.6 or 0.58?","0.58",0,"0.6"],["Round 3,450 to the nearest 1,000.","3,000",1],["Write 35% as a decimal.","3.5",0,"0.35"],["A rectangle is 7 cm by 4 cm. What is its area?","22 cm²",0,"28"],["Which prime number is between 20 and 25?","23",1],["−4 + 9","5",1],["Choose their, there or they're: ___ coats are wet.","Their",1],["Add the commas: My uncle a doctor lives in Leeds.","My uncle, a doctor lives in Leeds.",0,"uncle, a doctor, lives"],["Copy the relative clause: The dog that barked ran away.","that barked",1],["Make this passive: The cat chased the mouse.","The mouse chased the cat.",0,"was chased"]];
if(typeof module!="undefined")module.exports={TEXTS,KINDS,BENCH};
