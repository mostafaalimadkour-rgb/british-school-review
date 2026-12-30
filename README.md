# British school app: review copy

A study app for fourteen subjects in Year 1, Year 3 and Year 5, based on the National Curriculum for England. It is one app for a grown-up learner and for children, and it teaches both exactly as a child of that year is taught. Lessons, games and reading are always open. The AI teacher, homework photos and marking of writing open with a grown-up code, and a grown-up stays with the child. This copy holds the program and all its content, with no personal data.

## Read these first
- [Year 1: all the content](year-1.md)
- [Year 3: all the content](year-3.md)
- [Year 5: all the content](year-5.md)
- [How the AI teacher is instructed: the exact instructions](teacher.md)

Each year page has the full written lessons, the objectives, the official requirements and where each is taught and checked, the level test, every reading text with its questions and answers, sample game questions, and the pretend learners used to test the teacher. Year 1 also has the sound lessons in order.

## Program code
[app.js](app/app.js) (lessons, mastery, reports), [lesson.js](app/lesson.js) and [lessons1.js](app/lessons1.js), [lessons3.js](app/lessons3.js), [lessons5.js](app/lessons5.js) (the written lessons), [games.js](app/games.js), [years.js](app/years.js), [data.js](app/data.js), [skills.js](app/skills.js), [english.js](app/english.js), [phonics.js](app/phonics.js), [cover.js](app/cover.js) (official requirements), [trials.js](app/trials.js) (teacher tests)

Real screens are in the [screens](screens) folder. The recorded voice files are not in this copy, so lessons, stories and games are silent or use the browser voice here. AI teaching, AI marking and the microphone work only in the owner's signed-in copy.

## Science and pictures
- Science has 66 written lessons: 16 in Year 1, 24 in Year 3 and 26 in Year 5. Each has an explanation, a worked example, two questions, and a third question kept for a later check.
- After a Science lesson is finished, the third question comes back after 1, 3, 7, 14, 30 and 60 days.
- Every lesson in every subject has a picture, 766 in all: labelled drawings, picture rows, cycles, comparisons, charts or marked-up words.
- Investigate has tests on the screen, which are models worked out by a rule, and real experiments, which are done away from the screen. The app never says that a real experiment was done: it keeps the learner's notes, and a grown-up can confirm it with the code.

## The other eleven subjects
- Written lessons for Years 1, 3 and 5: Computing 31, History 33, Geography 34, Art and Design 20, Design and Technology 20, Music 20, PE 20, Religious Education 20, Relationships and Health 20, German 49 (8 of them an early start for Year 1), and Arabic 38.
- They have the same form as Science: explanation, worked example, questions, a later check, games, a story and real tasks. Real tasks are never counted as done by the app itself.
- Arabic is the only subject taught in Arabic, with full vowel marks and right to left. Year 1 teaches all 28 letters with their shapes at the start, in the middle and at the end of a word, each with a picture word. A Letters page shows and says every letter. The plan is this app's own, at about the level of an Egyptian school, and not an official list. The font is Noto Naskh Arabic (Open Font License).
- Computing has a page with blocks for a robot, History a time line and sources, Geography maps, and Music a page for rhythm, listening and tunes.
- Most of these subjects are set for a whole key stage; the split into years is this app's own plan. Religious Education has no national list. Relationships and Health follows the statutory guidance in force from 1 September 2026. The lesson on puberty (5Rh7) stays closed until a grown-up opens it with the code, and there is no sex education.

## My school books
- Years 1, 3 and 5 have a page that lists the school books unit by unit. Year 1 follows the publisher's free contents pages of Cambridge Primary Maths, English and Science 1, with 41 lessons written for topics that were missing. Years 3 and 5: Cambridge Primary Maths, English and Science, a German book, and an Arabic book (Year 3) or a Social Studies book (Year 5).
- A blue book marks a lesson that is in the school book. A star marks an extra lesson. Subjects without a known school book have no marks.
- 170 lessons were written for topics of these books that the app did not have (1Bk, 3Bk and 5Bk), and more German and Arabic lessons. No text or picture was copied from the books.
- Social Studies has maps of the Arab countries of Asia, and lessons about law, peace, work and old Mesopotamia. Please check that they are right, fair and neutral.

Code: [books.js](app/books.js) (the list of books and the marks), [draw5.js](app/draw5.js) and [draw6.js](app/draw6.js) (drawings), [science.js](app/science.js) (games, stories, tests and experiments), [smap.js](app/smap.js) (the Science map), [pics.js](app/pics.js) (the drawings), and one m- file for each of the other subjects. The small colour pictures are [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft, under the [MIT licence](app/pics/LICENSE.txt).

## What to review
1. Every question: is the answer right, is the question clear, and is there only one right answer?
2. Is each official requirement matched to the right objective, and is the order sensible?
3. Year 1 sounds: is the order right, and can every word be read with the sounds taught so far?
4. Reading texts, clues and explanations: are they right for the year?
5. The instructions to the AI teacher: do they make it find the cause of a mistake, or can it still give answers away?
6. The mastery and revision rules.
7. Science: is every fact right for the year, does each picture match its lesson, and are the experiments safe at home with a grown-up?

8. The other subjects: are the facts right and fair, is the German correct, and are the health and safety lessons calm, right and suitable for the age?

Give the exact page and objective, question or text for every problem.

## Mastery and revision rules
- **Learning:** the idea is new or needs teaching again. **Developing:** working on it.
- **Secure:** solved alone, solved an unfamiliar problem, and explained it.
- **Mastered:** still right in a later check, without help, at least 7 days after becoming secure.
- A missing idea sends the lesson back to teaching. A slip or a misread question leads to short practice and does not erase earlier proof.
- Revision comes after 1, 3, 7, 14, 30 and 60 days. Games and speaking practice never count as mastery.

## Official years
Maths and Science are set year by year, but the "Working scientifically" part of Science is set for two years together. English in Years 3 to 6 is set for two years together, and only the official grammar list names single years. The split inside each pair, the order and the prerequisites are this app's own plan, and the app says so.

## When a mark counts
The AI marks, but the program decides what counts. Sums that can be worked out exactly are checked by the program. A reply with a missing or unknown mark is asked for again, then rejected, and nothing is recorded. If the mark and the checked answer still disagree, the answer earns nothing and costs nothing. A new problem or an explanation counts only after three questions solved alone. The app has no server of its own: checked answers are kept in the owner's browser but never shown on the page.

## Not proven yet
The software was tested with a simulated teacher and microphone. The tests of the real AI teacher, real speech and real handwriting marking have not been run yet.

Curriculum wording: National Curriculum for England, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), shortened.
