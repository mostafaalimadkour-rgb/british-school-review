// Curriculum map. Objectives: National Curriculum for England (Open Government Licence v3.0), wording shortened.
// Order of units, prerequisites (need) and the English Year 5 / Year 6 split are our own proposal.
const MAPS = {
maths: [
 ["Place value","",[
  ["N1","Read, write, order and compare numbers to 1,000,000",["Y4: numbers to 10,000"]],
  ["N2","Count in steps of powers of 10 up to 1,000,000",["N1"]],
  ["N3","Use negative numbers in context and count through 0",["Y4: counting back through 0"]],
  ["N4","Round to the nearest 10, 100, 1,000, 10,000 and 100,000",["N1"]],
  ["N5","Solve number and practical problems with all of these",["N1","N3","N4"]],
  ["N6","Read Roman numerals to 1,000 (M) and years",["Y4: Roman numerals to 100"]]]],
 ["Addition and subtraction","",[
  ["A1","Add and subtract numbers with more than 4 digits in columns",["N1"]],
  ["A2","Add and subtract mentally with larger numbers",["N2"]],
  ["A3","Use rounding to check answers and choose accuracy",["N4","A1"]],
  ["A4","Solve multi-step problems, deciding which operation and why",["A1","A3"]]]],
 ["Multiplication and division","",[
  ["M1","Find multiples, factors, factor pairs and common factors",["Y4: times tables to 12 × 12"]],
  ["M2","Know prime numbers, prime factors and composite numbers",["M1"]],
  ["M3","Decide if a number up to 100 is prime; recall primes to 19",["M2"]],
  ["M4","Multiply up to 4 digits by 1 or 2 digits (long multiplication)",["Y4: 3 digits × 1 digit","A1"]],
  ["M5","Multiply and divide mentally using known facts",["Y4: times tables to 12 × 12"]],
  ["M6","Short division: up to 4 digits by 1 digit, with remainders",["M5"]],
  ["M7","Multiply and divide by 10, 100 and 1,000, including decimals",["N2","F9"]],
  ["M8","Use square and cube numbers, ² and ³",["M1"]],
  ["M9","Solve problems with factors, multiples, squares and cubes",["M1","M8"]],
  ["M10","Combine all four operations; understand the equals sign",["A4","M4","M6"]],
  ["M11","Solve scaling and simple rate problems",["M10","F5"]]]],
 ["Fractions, decimals and percentages","",[
  ["F1","Compare and order fractions with related denominators",["F2"]],
  ["F2","Find equivalent fractions, including tenths and hundredths",["Y4: families of equivalent fractions","M1"]],
  ["F3","Convert between mixed numbers and improper fractions",["F2"]],
  ["F4","Add and subtract fractions with the same or related denominators",["F2","M1"]],
  ["F5","Multiply proper fractions and mixed numbers by whole numbers",["F3"]],
  ["F6","Write decimals as fractions, such as 0.71 = 71/100",["Y4: tenths and hundredths"]],
  ["F7","Use thousandths and link them to tenths and hundredths",["F6"]],
  ["F8","Round decimals to a whole number and to 1 decimal place",["F9","N4"]],
  ["F9","Read, write, order and compare up to 3 decimal places",["F7"]],
  ["F10","Solve problems with up to 3 decimal places",["F9"]],
  ["F11","Understand per cent; write it as a fraction and a decimal",["F6"]],
  ["F12","Solve problems using percentage and decimal equivalents",["F11","F2"]]]],
 ["Measurement","",[
  ["E1","Convert between metric units",["M7"]],
  ["E2","Use rough metric and imperial equivalents (inches, pounds, pints)",["E1"]],
  ["E3","Find the perimeter of composite rectilinear shapes",["Y4: perimeter of rectangles"]],
  ["E4","Calculate the area of rectangles; estimate irregular areas",["M5"]],
  ["E5","Estimate volume and capacity",["M8"]],
  ["E6","Solve problems converting units of time",["M5"]],
  ["E7","Solve measure problems using decimals and all operations",["E1","M10","F10"]]]],
 ["Geometry","",[
  ["S1","Identify 3-D shapes from 2-D drawings",["Y4: 2-D shapes"]],
  ["S2","Estimate and compare acute, obtuse and reflex angles",["Y4: acute and obtuse angles"]],
  ["S3","Draw and measure angles in degrees",["S2"]],
  ["S4","Use angles at a point (360°), on a line (180°) and multiples of 90°",["S3"]],
  ["S5","Use facts about rectangles to find missing lengths and angles",["S4","E3"]],
  ["S6","Tell regular from irregular polygons by reasoning",["S3"]],
  ["P1","Describe a shape's position after reflection or translation",["Y4: coordinates, first quadrant"]]]],
 ["Statistics","",[
  ["T1","Solve problems using a line graph",["A4"]],
  ["T2","Complete, read and interpret tables and timetables",["E6"]]]]
],
english: [
 ["Reading","",[
  ["R1","Use root words, prefixes and suffixes to work out new words",[],5],
  ["R2","Work out word meaning from context and ask questions",["R1"],5],
  ["R3","Retrieve and record information from non-fiction",[],5],
  ["R4","Infer feelings, thoughts and motives, with evidence",["R3"],5],
  ["R5","Predict from details stated and implied",["R4"],5],
  ["R6","Summarise main ideas from more than one paragraph",["R3"],5],
  ["R7","Tell fact from opinion",["R3"],5],
  ["R8","Discuss how authors use language, including figurative language",["R4"],6],
  ["R9","Compare within and across books; discuss themes",["R6"],6]]],
 ["Grammar and punctuation","",[
  ["G1","Use relative clauses: who, which, where, when, whose, that",[],5],
  ["G2","Show possibility with modal verbs and adverbs",[],5],
  ["G3","Mark parenthesis with brackets, dashes or commas",["G1"],5],
  ["G4","Use commas to make meaning clear",[],5],
  ["G5","Use the perfect form of verbs for time and cause",[],5],
  ["G6","Use expanded noun phrases",[],5],
  ["G7","Use passive verbs",["G5"],6],
  ["G8","Join clauses with semicolons, colons or dashes",["G4"],6],
  ["G9","Use hyphens, colons in lists and consistent bullet points",["G4"],6],
  ["G10","Recognise formal language and the subjunctive",["G7"],6]]],
 ["Writing","",[
  ["W1","Plan for a clear audience and purpose",[],5],
  ["W2","Note and develop ideas from reading and research",["W1"],5],
  ["W3","Describe settings, characters and atmosphere",["G6"],5],
  ["W4","Link ideas within a paragraph",["W1"],5],
  ["W11","Link ideas across paragraphs",["W4"],6],
  ["W5","Use dialogue to show character and move the story on",["W3"],6],
  ["W6","Use headings and layout to guide the reader",["W4"],5],
  ["W7","Shorten a longer passage (précis)",["R6"],6],
  ["W8","Edit your own writing to improve effect and clarity",["W4"],5],
  ["W9","Keep tense and subject–verb agreement correct",[],5],
  ["W10","Proofread for spelling and punctuation",["W9"],5]]],
 ["Spelling, handwriting and speaking","",[
  ["H1","Add further prefixes and suffixes",["R1"],5],
  ["H2","Spell words with silent letters, and homophones",[],5],
  ["H3","Use a dictionary and a thesaurus",[],5],
  ["H4","Write legibly, fluently and with growing speed",[],5],
  ["H5","Present and debate, keeping to the topic",["R7"],6],
  ["H6","Read poems and your own writing aloud with intonation",[],5]]]
]};
// Question pools: one row per type, several versions each. [a,b,op,c,d]
const POOL = [
 [[1,4,"+",3,8],[1,3,"+",4,9],[1,2,"+",3,10],[2,3,"+",1,12]],
 [[3,10,"+",2,5],[1,6,"+",2,3],[5,12,"+",1,4],[1,8,"+",3,4]],
 [[5,6,"-",1,3],[7,8,"-",1,4],[9,10,"-",2,5],[11,12,"-",2,3]],
 [[3,4,"+",5,8],[2,3,"+",5,6],[4,5,"+",7,10],[1,2,"+",7,8]]
];
// Marking is done here, by rule, never by the AI.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function solve(q){const [a,b,o,c,d]=q,D=Math.max(b,d),x=a*D/b,y=c*D/d;return{D,x,y,n:o=="+"?x+y:x-y}}
function mark(q,w,n,d){
 const [a,b,o,c,e]=q,s=solve(q),N=w*d+n;
 if(!(d>0))return"empty";
 if(N*s.D==s.n*d)return"ok";
 const top=o=="+"?a+c:a-c,bot=o=="+"?b+e:b-e;
 if(N==top&&d==Math.abs(bot))return"both";
 if(d==s.D&&N==top)return"scale";
 if(N*s.D==(o=="+"?Math.abs(s.x-s.y):s.x+s.y)*d)return"op";
 if(d%s.D==0)return"arith";
 return"other"}

// Reads "7/10", "1 3/8" or "2" as [whole, top, bottom].
function parseFr(t){t=String(t).trim();let m;if(m=t.match(/^(\d+)\s*\/\s*(\d+)$/))return[0,+m[1],+m[2]];if(m=t.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/))return[+m[1],+m[2],+m[3]];if(m=t.match(/^\d+$/))return[+t,0,1];return null}
const norm=t=>String(t).toLowerCase().replace(/[,\s]/g,"").replace(/^0+(?=\d)/,"").replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");
// Level test. [objective, question, answer] or [objective, question, answer, options]
const TEST={maths:[
 ["N1","What is the value of the digit 7 in 472,365?","70000"],
 ["N4","Round 386,451 to the nearest 1,000.","386000"],
 ["N3","The temperature is −4 °C. It rises by 9 degrees. What is it now?","5"],
 ["A1","45,208 + 7,965","53173"],
 ["A4","A school has 1,250 pupils. 387 leave and 415 join. How many pupils are there now?","1278"],
 ["M1","What is the highest common factor of 24 and 36?","12"],
 ["M3","Which number is prime?","29",["21","27","29","33"]],
 ["M4","324 × 26","8424"],
 ["M6","965 eggs are packed in boxes of 4. How many full boxes are there?","241"],
 ["M7","3.7 × 100","370"],
 ["F2","2/3 = ?/12. What is the missing number?","8"],
 ["F4","1/2 + 1/4. Type a fraction, such as 3/5.","3/4"],
 ["F9","Which is the largest?","0.605",["0.6","0.58","0.605","0.065"]],
 ["F11","Write 35% as a decimal.","0.35"],
 ["E1","How many metres are in 2.4 km?","2400"],
 ["E4","A rectangle is 12 cm by 7 cm. What is its area in cm²?","84"],
 ["S4","Two angles make a straight line. One is 118°. How big is the other, in degrees?","62"],
 ["T2","A bus leaves at 14:35 and takes 50 minutes. When does it arrive?","15:25"]],
english:[
 ["R4","“Omar checked the clock for the fifth time. He smoothed his shirt and whispered the first line again.” How does Omar feel?","Nervous",["Bored","Angry","Nervous","Sleepy"]],
 ["R2","“The path was so narrow that they walked in single file.” What does “in single file” mean?","One behind another",["Very quietly","One behind another","Alone","Holding a file"]],
 ["R7","Which sentence is an opinion?","Winter is the best season.",["Water freezes at 0 °C.","Cairo is in Egypt.","Winter is the best season.","A week has seven days."]],
 ["G1","Which sentence has a relative clause?","The boy who won the race is my cousin.",["The boy who won the race is my cousin.","The boy won the race easily.","After the race, the boy slept.","Did the boy win?"]],
 ["G2","Which sentence shows the least certainty?","It might rain.",["It will rain.","It must rain.","It might rain.","It is raining."]],
 ["G3","Which sentence marks the extra information correctly?","My uncle, a doctor, lives in Leeds.",["My uncle a doctor, lives in Leeds.","My uncle, a doctor, lives in Leeds.","My, uncle a doctor lives in Leeds.","My uncle a, doctor lives in Leeds."]],
 ["W9","Which sentence is correct?","The box of pencils is on the desk.",["The box of pencils are on the desk.","The box of pencils is on the desk.","The box of pencils were on the desk.","The box of pencils be on the desk."]],
 ["G5","Choose the correct sentence.","She has lived here since 2019.",["She lives here since 2019.","She has lived here since 2019.","She is living here since 2019.","She living here since 2019."]],
 ["H1","Which prefix makes “understand” mean “understand wrongly”?","mis",["re","dis","mis","over"]],
 ["H2","Choose the correct sentence.","They left their coats over there.",["They left there coats over their.","They left their coats over there.","They left they're coats over there.","They left their coats over they're."]]]
};
const testOk=(q,a)=>{if(a==null||a==="")return false;if(q[3])return a===q[2];if(q[0]=="F4"){const f=parseFr(a);return!!f&&(f[0]*f[2]+f[1])*4==3*f[2]}return norm(a)===norm(q[2])};
if(typeof module!="undefined")module.exports={TEST,testOk,parseFr,norm,MAPS,POOL,solve,mark,gcd};
