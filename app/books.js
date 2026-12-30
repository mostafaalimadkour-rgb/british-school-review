// The learner's own school books: the units of each book, and the lessons here that teach them. Titles only; every lesson was written for this school
// A line: number in the book, topic, lessons
const BOOKS={1:[{k:"maths",n:"Maths",t:"Cambridge Primary Mathematics 1",w:"Learner’s Book and Workbook",u:[
["1 Numbers to 10",[["1.1","Counting sets of objects","1N5"],["1.2","Say, read and write numbers to 10","1N1 1N2"],["1.3","Comparing numbers","1N5 1N4"],["1.4","Number words","1N6"],["1.5","Odd and even numbers","1Bk1"]]],
["2 Geometry",[["2.1","3D shapes","1S2"],["2.2","2D shapes","1S1"]]],
["3 Fractions",[["3.1","Fractions","1F1"]]],
["4 Measures",[["4.1","Length","1E1"]]],
["5 Working with numbers to 10",[["5.1","Addition as combining","1A1 1A2"],["5.2","Subtraction as take away","1A1 1A3"]]],
["6 Position",[["6.1","Position","1P1"]]],
["7 Statistics",[["7.1","Sets","1Bk2"],["7.2","Venn diagrams","1Bk3"]]],
["8 Time",[["8.1","Time","1E9 1E8 1E10"]]],
["9 Numbers to 20",[["9.1","Counting to 20","1N1 1N6"],["9.2","Counting, comparing, ordering and estimating","1N5 1N2 1Bk4"],["9.3","Number patterns","1N3 1N4"]]],
["10 Geometry (2)",[["10.1","3D shapes","1S2"],["10.2","2D shapes","1S1"]]],
["11 Fractions (2)",[["11.1","Halves","1F1"]]],
["12 Measures (2)",[["12.1","Mass and capacity","1E2 1E3"],["12.2","How do we measure?","1E5"]]],
["13 Working with numbers to 20",[["13.1","Addition by counting on","1Bk5 1A3"],["13.2","Subtraction by counting back","1Bk5 1A3"],["13.3","Using the number line","1Bk5"],["13.4","Money","1E7"]]],
["14 Statistics (2)",[["14.1","Venn diagrams, Carroll diagrams and pictograms","1Bk3 1Bk6 1Bk7"],["14.2","Lists, tables and block graphs","1Bk8"]]],
["15 Time (2)",[["15.1","Time","1E10 1E9"]]],
["16 Position, direction and patterns",[["16.1","Position, direction and patterns","1P1 1Bk9"]]]]},
{k:"english",n:"English",t:"Cambridge Primary English 1",w:"Learner’s Book and Workbook. The stories and poems are only in your book",u:[
["1 Places we know",[["1","Stories: what happens first, next and last","1C5 1W2"],["1","Sounding out words","1R2 1R5"],["1","Compound words","1Bk10"],["1","Capital letters","1G3"],["1","Joining words with and","1G2"],["1","Act a story","1L3"]]],
["2 Let me tell you!",[["2","Tell about a day out: a recount","1Bk11"],["2","Words for the past","1R4"],["2","Write a postcard","1Bk12"],["2","Question words","1Bk13"],["2","One and more than one: -s and -es","1H5"],["2","Pausing at full stops","1G3"],["2","The alphabet: an A to Z","1H4"]]],
["3 Rhythm and rhyme",[["3","Rhymes and action poems","1C3"],["3","Rhyme and spelling","1Bk14"]]],
["4 Joining-in stories",[["4","Old stories that people tell again and again","1C2"],["4","What comes next, and a new ending","1C7"],["4","The, a and an","1Bk15"],["4","Capital letters and full stops","1G3"],["4","Spelling with sounds","1H1"]]],
["5 Do it like this!",[["5","Instructions and recipes","1Bk16"],["5","Maps and signs","1Bk17"],["5","The alphabet","1H4"],["5","Ways to remember spellings","1H2"]]],
["6 Rhyme time",[["6","Rhyming poems","1Bk14 1C3"],["6","Words for feelings","1C6 1Rh3"],["6","Verb endings","1H7 1R4"],["6","Read your writing again","1W3"]]],
["7 You’ll never believe it!",[["7","Stories in a make-believe place","1Bk18"],["7","Capital I","1G4"],["7","A, an and the","1Bk15"],["7","What words mean","1C1"]]],
["8 Finding out",[["8","Covers, contents pages and captions","1Bk19"],["8","Use a dictionary","1Bk20"],["8","Fact files and reports","1Bk21"],["8","Joining with because","1Bk22"],["8","Common words","1R3"]]],
["9 All kinds of weather",[["9","Weather poems and shape poems","1Bk23"],["9","Say a poem aloud","1W4"],["9","Using and","1G2"]]]]},
{k:"science",n:"Science",t:"Cambridge Primary Science 1",w:"Learner’s Book and Workbook",u:[
["1 Living things",[["1.1","Animals and plants alive!","1Bk24"],["1.2","Parts of a plant","1Sc3"],["1.3","Plants and light","1Bk25"],["1.4","Plants need water","1Bk26"]]],
["2 Sound",[["2.1","Sound sources","1Bk27"],["2.2","Loud and quiet","1Bk28"],["2.3","Sound moves","1Bk29"]]],
["3 Materials in my world",[["3.1","Different materials","1Sc9 1Sc10"],["3.2","Properties of materials","1Sc11"],["3.3","Sorting materials","1Sc12"],["3.4","Changing materials","1Bk30"]]],
["4 The Earth",[["4.1","Planet Earth","1Bk31"],["4.2","Heat and light from the Sun","1Bk32"],["4.3","Rocks","1Bk33"],["4.4","Soil","1Bk34"]]],
["5 Humans",[["5.1","Our bodies","1Sc7"],["5.2","Our amazing senses","1Sc8"],["5.3","Similar and different","1Bk35"],["5.4","Staying alive","1Bk36"]]],
["6 Forces",[["6.1","Moving things","1Bk37"],["6.2","Push and pull forces","1Bk38"],["6.3","Making things move","1Bk39"],["6.4","Floating and sinking","1Bk40"],["6.5","Magnets can pull","1Bk41"]]],
["In every unit: thinking like a scientist",[["","Ask, look closely and test","1Sc15 1Sc16"]]]]}],3:[
{k:"maths",n:"Maths",t:"Cambridge Primary Mathematics 3",w:"Learner’s Book and Workbook",u:[
["1 Numbers to 1000",[["1.1","Hundreds, tens and ones","3N2 3N5"],["1.2","Comparing and ordering","3N3"],["1.3","Estimating and rounding","3Bk17 3N4"]]],
["2 Tally charts and frequency tables",[["2.1","Tally charts and frequency tables","3Bk18"]]],
["3 Addition, subtraction and money",[["3.1","Addition","3A1 3A2 3A3"],["3.2","Subtraction","3A1 3A2 3A3 3A6"],["3.3","Money","3E5"]]],
["4 3D shapes",[["4.1","3D shapes","3S1"]]],
["5 Multiplication and division",[["5.1","Exploring multiplication and division","3M5"],["5.2","Connecting 2 ×, 4 × and 8 ×","3M2"],["5.3","Connecting 3 ×, 6 × and 9 ×","3M1 3Bk19"]]],
["6 Measurement, area and perimeter",[["6.1","Measurement","3E1"],["6.2","2D shapes and perimeter","3E4 3S4"],["6.3","Introducing area","3Bk20"]]],
["7 Fractions of shapes",[["7.1","Fractions and equivalence of shapes","3F4"]]],
["8 Time",[["8.1","Time","3E6 3E7"]]],
["9 More addition and subtraction",[["9.1","Addition: regrouping tens","3A4"],["9.2","Subtraction: regrouping tens","3A5"],["9.3","Complements","3Bk21"]]],
["10 Graphs",[["10.1","Pictograms and bar charts","3D1 3D2"],["10.2","Venn and Carroll diagrams","3Bk22"]]],
["11 More multiplication and division",[["11.1","Revisiting multiplication and division","3M5 3N1"],["11.2","Playing with multiplication and division","3M6"],["11.3","Extending multiplication and division","3M3 3M4"]]],
["12 More fractions",[["12.1","Fractions of numbers","3F2"],["12.2","Ordering and comparing fractions","3F6 3F3"],["12.3","Calculating with fractions","3F5"]]],
["13 Measures",[["13.1","Mass","3E2"],["13.2","Capacity","3E3"],["13.3","Temperature","3Bk23"]]],
["14 Time (2)",[["14.1","Time","3E8 3E9"],["14.2","Timetables","3Bk24"]]],
["15 Angles and movement",[["15.1","Angles, direction, position and movement","3S2 3S3 3Bk25"]]],
["16 Chance",[["16.1","Chance","3Bk26"]]],
["17 Pattern and symmetry",[["17.1","Shape and symmetry","3Bk27"],["17.2","Pattern and symmetry","3Bk27"]]]]},
{k:"english",n:"English",t:"Cambridge Primary English 3",w:"Learner’s Book",u:[
["1 Story writing with Roald Dahl",[["1","Settings and characters","3W4"],["1","Nouns, adjectives and verbs","3Bk28"],["1","Speech marks and dialogue","3G4"],["1","New words and what happens next","3R3 3R5"]]],
["2 Let’s have a party",[["2","Instructions: command and order words","3Bk29"],["2","Adding -ing and -ed","3Bk30"],["2","Contents page, index and scanning","3Bk31"]]],
["3 Poems from around the world",[["3","Read and perform a poem","3R9 3W8"],["3","Sound words: onomatopoeia","3Bk32"],["3","Syllables and haiku","3Bk33"],["3","Noun phrases","3Bk28"]]],
["4 Myths and legends",[["4","Myths and legends","3Bk34 3R9"],["4","Pronouns","3Bk35"],["4","Contractions","3Bk36"],["4","Suffixes","3H1"],["4","Paragraphs","3W3"],["4","Longer sentences with connectives","3G1 3G7"]]],
["5 Writing to each other",[["5","Letters: formal and informal","3Bk37"],["5","Synonyms","3Bk38"],["5","Prepositions","3G2"],["5","Homophones","3H2"],["5","Punctuation","3W7"]]],
["6 Bringing stories alive",[["6","Parts of a playscript","3Bk39"],["6","Hard c and soft c","3Bk40"]]],
["7 Going on an adventure",[["7","Similes","3Bk41"],["7","Irregular past tense verbs","3Bk42"],["7","A book review","3Bk43"],["7","Sentence openings","3G2 3W2"],["7","Punctuating speech","3G4"],["7","New paragraphs","3W3"],["7","Prefixes","3H1 3G6"],["7","A character portrait","3W4"]]],
["8 Wonderful world",[["8","Information texts","3R7 3W5"],["8","If sentences","3Bk44"],["8","Facts and opinions","3Bk45"],["8","Contents and index pages","3Bk31"]]],
["9 Laughing allowed",[["9","Jokes, riddles and puns","3Bk46"],["9","Limericks and calligrams","3Bk47"],["9","Memory tricks for spelling","3H3"]]],
["Key words at the back of the book",[["","Singular and plural","3Bk48"],["","Compound words","3Bk49"],["","Proofread","3W6 3W7"]]]]},
{k:"science",n:"Science",t:"Cambridge Primary Science 3",w:"Learner’s Book and Workbook",u:[
["1 Plants are living things",[["1.1","Alive or not alive?","3Bk1"],["1.2","Plant parts","3Sc1"],["1.3","Plants and light","3Sc2"],["1.4","Plants need water and the right temperature","3Sc3 3Sc2"]]],
["2 Mixing materials",[["2.1","Solids, liquids and gases","3Bk2"],["2.2","Separating mixtures","3Bk3"],["2.3","Dissolving","3Bk4"],["2.4","Filtering","3Bk5"],["2.5","Separating materials from rocks","3Bk6"]]],
["3 Light and shadows",[["3.1","Shadows","3Sc16 3Sc13"],["3.2","Changing shadows","3Sc17"],["3.3","Transparent materials","3Bk7"],["3.4","Translucent materials","3Bk7"]]],
["4 Staying alive",[["4.1","Human organs","3Bk8"],["4.2","Animal groups and different life cycles","3Bk9 3Bk10"],["4.3","Food chains","3Bk11"],["4.4","Fossils","3Sc11"]]],
["5 Forces and magnets",[["5.1","Forces and forcemeters","3Bk12"],["5.2","Gravity","3Bk13"],["5.3","Friction","3Sc18"],["5.4","Amazing magnets","3Sc21 3Sc19"],["5.5","Magnetic materials","3Sc20"]]],
["6 The Earth and the Moon",[["6.1","The shape of the Earth, Sun and Moon","3Bk14"],["6.2","The Moon","3Bk15"],["6.3","The phases of the Moon","3Bk16"]]],
["In every unit: thinking like a scientist",[["","Plan, measure and conclude","3Sc22 3Sc23 3Sc24"]]]]},
{k:"german",n:"German",t:"Die Deutschprofis A1.1",w:"Kurs- und Übungsbuch",u:[
["1 So klingt Deutsch",[["1","The alphabet and spelling","3De8"]]],
["2 Hallo, das bin ich",[["2","Greetings and goodbyes","3De1"],["2","Names, and wie geht’s?","3De2"]]],
["3 Das mache ich gern",[["3","Hobbies: what I like doing","3De9"],["3","Wer? Was? and the verb sein","3De10"],["3","Numbers to 10","3De3"]]],
["4 Meine Familie",[["4","The family: mein, meine","3De6"],["4","der, die, das and ein, eine","3De5 3De11"],["4","Numbers to 20","3De3"]]],
["5 Daher komme ich",[["5","Countries and languages: woher?","3De12"],["5","Numbers to 100","3De13"],["5","mögen and nicht","3De4"],["5","Introduce yourself","3De7"]]],
["6 Meine Schulsachen",[["6","School things: ich habe, ich brauche","3De14"],["6","kein and keine","3De14"],["6","More than one: wie viele?","3De15"],["6","Colours","3De4"]]]]},
{k:"arabic",n:"Arabic",t:"اللُّغَةُ الْعَرَبِيَّةُ، الصَّفُّ الثَّالِثُ",w:"First term. The stories and songs are only in your book",u:[
["الْوِحْدَةُ الْأُولَى: الْعَمَلُ وَالْأَمَلُ",[["1","أَدَوَاتُ الِاسْتِفْهَامِ","3Ab7"],["1","الْمَقَاطِعُ الصَّوْتِيَّةُ","3Ab10"],["1","أَسْمَاءُ الْإِشَارَةِ: هَؤُلَاءِ، أُولَئِكَ","3Ab11"],["1","الْقِصَّةُ الْمُصَوَّرَةُ","3Ab15"],["1","الْقِرَاءَةُ وَالْفَهْمُ","3Ab9"]]],
["الْوِحْدَةُ الثَّانِيَةُ: صِفَاتِي الْجَمِيلَةُ",[["2","الْمُفْرَدُ وَالْمُثَنَّى وَالْجَمْعُ","3Ab6"],["2","التَّنْوِينُ","3Ab2"],["2","أُسْلُوبُ النَّفْيِ: لَمْ، لَنْ","3Ab12"],["2","نِهَايَةٌ جَدِيدَةٌ لِقِصَّةٍ","3Ab16"]]],
["الْوِحْدَةُ الثَّالِثَةُ: أُحِبُّ بَلَدِي",[["3","حُرُوفُ الْجَرِّ: عَنْ، عَلَى","3Ab13"],["3","التَّاءُ الْمَفْتُوحَةُ وَالتَّاءُ الْمَرْبُوطَةُ وَالْهَاءُ","3Ab3"],["3","حُرُوفُ الْعَطْفِ: ثُمَّ، الْفَاءُ","3Ab14"],["3","الْمَقَاطِعُ الصَّوْتِيَّةُ","3Ab10"]]]]}],5:[
{k:"maths",n:"Maths",t:"Cambridge Primary Mathematics 5",w:"Learner’s Book and Workbook",u:[
["1 The number system",[["1.1","Place value","N1 F7 M7"],["1.2","Rounding decimal numbers","F8 N4"]]],
["2 2D shape and pattern",[["2.1","Triangles","5Bk1"],["2.2","Symmetry","5Bk2"]]],
["3 Numbers and sequences",[["3.1","Counting and sequences","N2 5Bk3"],["3.2","Square and triangular numbers","M8 5Bk3"],["3.3","Prime and composite numbers","M2 M3 M1"]]],
["4 Averages",[["4.1","Mode and median","5Bk4"]]],
["5 Addition and subtraction",[["5.1","With decimal numbers too","A1 F10 A3"],["5.2","Positive and negative numbers","N3"]]],
["6 3D shapes",[["6.1","Nets of cubes, and drawing 3D shapes","5Bk5 S1"]]],
["7 Fractions, decimals and percentages",[["7.1","Understanding fractions","F5"],["7.2","Percentages, decimals and fractions","F11 F6 F12"],["7.3","Equivalence and comparison","F2 F1 F3 F9"]]],
["8 Probability",[["8.1","Likelihood","5Bk6"],["8.2","Experiments and simulations","5Bk7"]]],
["9 Addition and subtraction of fractions",[["9.1","Adding and subtracting fractions","F4"]]],
["10 Angles",[["10.1","Angles","S2 S3 S4"]]],
["11 Multiplication and division",[["11.1","Multiplication","M4 M5"],["11.2","Division","M6"],["11.3","Tests of divisibility","5Bk8"]]],
["12 Data",[["12.1","Representing and interpreting data","5Bk9 T2"],["12.2","Frequency diagrams and line graphs","5Bk9 T1"]]],
["13 Ratio and proportion",[["13.1","Ratio and proportion","5Bk10"]]],
["14 Area and perimeter",[["14.1","Area and perimeter","E3 E4"]]],
["15 Multiplying and dividing fractions and decimals",[["15.1","Fractions","F5 5Bk11"],["15.2","A decimal and a whole number","5Bk12"]]],
["16 Time",[["16.1","Time intervals and time zones","E6 5Ge2"]]],
["17 Number and the laws of arithmetic",[["17.1","The laws of arithmetic","5Bk13 M10"]]],
["18 Position and direction",[["18.1","Coordinates and translation","5Bk14 P1"]]]]},
{k:"english",n:"English",t:"Cambridge Primary English 5",w:"Learner’s Book and Workbook",u:[
["1 There’s a lesson in that",[["1","Fables and their lessons","5Bk36"],["1","Proverbs","5Bk37"],["1","Possessive words","5Bk38"],["1","Modal verbs","G2"],["1","Dialogue","W5"],["1","Give an opinion with reasons","L2"]]],
["2 Exploring space",[["2","Biography and autobiography","5Bk39"],["2","Simple, compound and complex sentences","5Bk40"],["2","Open and closed questions","5Bk41"],["2","Skim, scan and take notes","R3 W2"],["2","Adverbials","W4 W11"],["2","Point of view","R7"]]],
["3 Reflections",[["3","Similes, metaphors and personification","5Bk42 R8"],["3","Read poems aloud","H6"]]],
["4 Telling timeless tales",[["4","Direct and indirect speech","5Bk43"],["4","Nouns and quantifiers","5Bk44"],["4","Plurals","5Bk45"],["4","Characters","W3 R4"],["4","Formal and informal language","G10"]]],
["5 Tell me how",[["5","Instructions and explanations","5Bk46"],["5","Headings and layout","W6 G9"],["5","Join ideas in a paragraph","W4"]]],
["6 A different type of story",[["6","Narrative poems","5Bk47"],["6","Compare poems","R9"]]],
["7 Tell it another way",[["7","Clauses","5Bk40 G1"],["7","Two forms of the present","5Bk49 W9"],["7","Homophones and homonyms","5Bk50 H2"],["7","Clear meaning","G4"],["7","A short summary","R6 W7"]]],
["8 Share your views",[["8","Persuasive texts and reviews","5Bk51"],["8","Facts and opinions","R7"],["8","Compare with adjectives","5Bk52"],["8","Formal letters and informal emails","5Bk53"],["8","Debate","H5 L3"]]],
["9 Lights, camera, action",[["9","Scripts for the stage and for film","5Bk48"],["9","Act a scene","L3"]]],
["Spelling and tools at the back of the book",[["","Prefixes and suffixes","H1 R1"],["","Dictionary and thesaurus","H3"],["","Edit and proofread","W8 W10"]]]]},
{k:"science",n:"Science",t:"Cambridge Primary Science 5",w:"Learner’s Book",u:[
["1 Life cycles of flowering plants",[["1.1","Flowering and non-flowering plants","5Bk15"],["1.2","Pollination, fruits and seeds","5Sc3"],["1.3","How seeds are spread","5Bk16"],["1.4","Seed germination","5Bk17"]]],
["2 Sound",[["2.1","How are sounds made?","5Bk18"],["2.2","Volume and pitch","5Bk19"],["2.3","Changing the volume of sound","5Bk20"],["2.4","Changing the pitch of sound","5Bk21"]]],
["3 States and properties of matter",[["3.1","Gases","5Bk22"],["3.2","Properties of water","5Bk23"],["3.3","Evaporation and condensation","5Bk24"],["3.4","Solutions","5Sc9 5Sc10"]]],
["4 The digestive system",[["4.1","Parts and functions","5Bk25"],["4.2","Balanced diets","5Bk26"]]],
["5 Forces and magnetism",[["5.1","Gravity, normal force and applied forces","5Bk27 5Sc19"],["5.2","Gravity and satellites","5Bk28"],["5.3","Friction, air and water resistance, upthrust","5Sc20 5Sc21 5Bk29"],["5.4","Multiple forces","5Bk29"],["5.5","Magnets and magnetic materials","5Bk30"],["5.6","Magnetic force","5Bk31"]]],
["6 Seasons, and adaptations of plants and animals",[["6.1","The Earth moves around the Sun","5Bk32"],["6.2","Seasonal changes","5Bk33"],["6.3","Adapted to different environments","5Bk34"],["6.4","Predators and prey","5Bk35"]]],
["In every unit: thinking like a scientist",[["","Plan, measure and conclude","5Sc23 5Sc24 5Sc25 5Sc26"]]]]},
{k:"german",n:"German",t:"Magnet neu A1.1",w:"Kursbuch",u:[
["0 First steps",[["0","Hallo!","5De8"],["0","Eins, zwei, drei","5De9"],["0","Was ist das?","5De10"],["0","München, Frankfurt, Berlin","5De11"]]],
["1 Das bin ich!",[["1","A Wie heißt du?","5De1 5De12"],["1","B Wie ist deine Adresse?","5De13"],["1","C Woher kommst du?","5De14"]]],
["2 Meine Hobbys",[["2","A Free time","5De2"],["2","B What do you do in your free time?","5De2 5De3"],["2","C Languages","5De15"],["2","Countries where people speak German","5De16"]]],
["3 Papa, Mama & Co.",[["3","A Families today","5De17"],["3","B Brothers and sisters: haben","5De18"],["3","C Pets: mein, dein, kein","5De19 5De20"]]],
["4 Meine Freunde",[["4","A My best friend","5De21 5De5"],["4","B My group: the verb with every person","5De1"],["4","C Places to meet: wo and wohin","5De22"]]],
["5 Wir, die Klasse 7b",[["5","A Our class: unser, euer, nicht","5De23"],["5","B The head teacher: du and Sie","5De24"],["5","C School subjects and teachers","5De25"],["5","Compound words","5De26"]]]]},
{k:"social",n:"Social Studies",t:"Living Together 5",w:"Student Book and Workbook",u:[
["1 Geographic tools",[["1","Maps","5Bk54 5Ge1"],["1","Aerial and satellite images","5Bk55"],["1","GPS","5Bk56"]]],
["2 The Arab countries in Asia",[["2","Saudi Arabia","5Bk57"],["2","United Arab Emirates","5Bk58"],["2","Oman, Yemen","5Bk59"],["2","Bahrain, Kuwait, Qatar","5Bk60"],["2","Jordan","5Bk61"],["2","Palestine, Lebanon","5Bk62"],["2","Syria, Iraq","5Bk63"]]],
["3 Living together",[["3","The United Nations","5Bk64"],["3","Human rights","5Bk65"],["3","Children’s rights","5Bk66"]]],
["4 Common universal values",[["4","Cooperation","5Bk67"],["4","Giving","5Bk68"],["4","Solving disagreements","5Bk69"]]],
["5 Authority and power",[["5","Authority","5Bk70"],["5","State and authority","5Bk71"]]],
["6 Ancient civilizations in Mesopotamia",[["6","The Sumerians","5Bk72"],["6","The Akkadians and the Babylonians","5Bk73"],["6","The Assyrians and the Chaldeans","5Bk74"]]],
["7 Economic activities",[["7","Agriculture","5Bk75"],["7","Industry","5Bk76"],["7","Trade","5Ge9"],["7","Tourism","5Bk77"],["7","Services","5Bk78"]]],
["8 For a better world",[["8","The Earth’s resources","5Ge10"],["8","Depletion","5Bk79"],["8","Caring for the Earth","5Bk80"]]]]}]};
for(const y in BOOKS)for(const b of BOOKS[y])for(const u of b.u)for(const r of u[1])r[2]=r[2].split(" ");
// Where a lesson is in the books of that year: a list of places, or nothing
const inBook=(y,id)=>(BOOKS[y]||[]).flatMap(b=>b.u.flatMap(u=>u[1].filter(r=>r[2].includes(id)).map(r=>[b,u[0],r[0]])));
// The mark beside a lesson. A subject without a book here gets no mark, because nobody can say what is extra
const bookTag=(y,k,id)=>{const f=inBook(y,id);if(f.length){const n=[...new Set(f.map(z=>(z[0].k==k||k=="books"?"":z[0].n+" ")+z[2]).filter(z=>z.trim()&&!/^\D+ $/.test(z)))];return k=="arabic"?`<small class="tag inb">📘 فِي كِتَابِي: الْوِحْدَةُ ${n.join("، ")}</small>`:`<small class="tag inb">📘 In my book${n.length?": "+n.join(", "):""}</small>`}return(BOOKS[y]||[]).some(b=>b.k==k)?`<small class="tag xt">⭐ ${k=="arabic"?"زِيَادَةٌ عَلَى كِتَابِي":"Extra: not in my book"}</small>`:""};
// Lessons that were written for a book and live in “My school books”: they are shown with their own subject too
const bookMore=(y,k)=>[...new Set((BOOKS[y]||[]).filter(b=>b.k==k).flatMap(b=>b.u.flatMap(u=>u[1].flatMap(r=>r[2]))).filter(i=>/^\dBk/.test(i)))];
let BKO="";
const bookCard=(y,d)=>{const a=[...new Set(BOOKS[y].flatMap(b=>b.u.flatMap(u=>u[1].flatMap(r=>r[2]))))].filter(i=>LSN[y]?.[i]),n=a.filter(i=>d[i]).length;return`<button class="year" data-sub="books"><span class="yn">My school books</span><span>${BOOKS[y].map(b=>b.n).join(", ")}: every unit of your books, in order.</span><span class="track" aria-hidden="true"><i style="width:${n/a.length*100}%"></i></span><small>${n} of ${a.length} lessons finished</small><b class="yb">Open my books</b></button>`};
function bookView(y,x){const B=BOOKS[y],b=B.find(z=>z.k==BKO),ids=z=>[...new Set(z.u.flatMap(u=>u[1].flatMap(r=>r[2])))].filter(x.has),cnt=z=>{const a=ids(z);return[a.filter(x.done).length,a.length]};
 if(!b)return`<h2>My school books</h2><p>${y==1?"These are the first books of the Cambridge Primary series.":"These are the books from your school."} Open a book, find the ${y==1?"unit":"page"} your class is on, and learn that lesson here.</p>${y==1?`<p class="mut">For a grown-up: the units come from the publisher’s own contents pages. Please check that the school uses these books in Year 1.</p>`:""}<div class="years">${B.map(z=>{const[n,a]=cnt(z);return`<button class="year" data-bkb="${z.k}"><span class="yn">${z.n}</span><span dir="auto">${z.t}</span><span>${z.w}</span><span class="track" aria-hidden="true"><i style="width:${n/a*100}%"></i></span><small>${n} of ${a} lessons finished</small><b class="yb">Open the book</b></button>`}).join("")}</div><div class="fb"><p>📘 A lesson with this mark is in your school book.</p><p>⭐ A lesson with this mark is extra. It is not in your school book, but it is good to know.</p></div><p class="mut">The units and their order come from your books. The words, questions and pictures in the lessons were written for this school.</p>`;
 return`<div class="row" style="margin-top:0"><button class="o" data-bkb="">All my books</button></div><h2>${b.n}: my school book</h2><p dir="auto">${b.t}</p>${b.u.map(([u,R])=>`<h3 dir="auto">${u}</h3>${R.map(([n,t,l])=>`<div class="bkr"><p dir="auto"><b>${/\D/.test(n)?n+" ":""}${t}</b></p>${l.filter(x.has).map(i=>`<div class="slot les"><div class="ic" ${x.done(i)?'aria-label="Finished"':""}>${x.done(i)?"✓":""}</div><div dir="auto">${x.esc(x.name(i))}</div><button class="${x.done(i)?"o":""}" data-bk="${i}">${x.done(i)?"Again":"Learn"}</button></div>`).join("")}</div>`).join("")}`).join("")}`}
if(typeof module!="undefined")module.exports={BOOKS,inBook,bookTag,bookMore};
