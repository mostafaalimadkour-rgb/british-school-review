# British school app: review copy

A study app for Maths and English in Year 1, Year 3 and Year 5 of the National Curriculum for England. It is one app for a grown-up learner and for children, and it teaches both exactly as a child of that year is taught. Lessons, games and reading are always open. The AI teacher, homework photos and marking of writing open with a grown-up code, and a grown-up stays with the child. This copy holds the program and all its content, with no personal data.

## Read these first
- [Year 1: all the content](year-1.md)
- [Year 3: all the content](year-3.md)
- [Year 5: all the content](year-5.md)
- [How the AI teacher is instructed: the exact instructions](teacher.md)

Each year page has the full written lessons, the objectives, the official requirements and where each is taught and checked, the level test, every reading text with its questions and answers, sample game questions, and the pretend learners used to test the teacher. Year 1 also has the sound lessons in order.

## Program code
[app.js](app/app.js) (lessons, mastery, reports), [lesson.js](app/lesson.js) and [lessons1.js](app/lessons1.js), [lessons3.js](app/lessons3.js), [lessons5.js](app/lessons5.js) (the written lessons), [games.js](app/games.js), [years.js](app/years.js), [data.js](app/data.js), [skills.js](app/skills.js), [english.js](app/english.js), [phonics.js](app/phonics.js), [cover.js](app/cover.js) (official requirements), [trials.js](app/trials.js) (teacher tests)

Real screens are in the [screens](screens) folder. The recorded voice files are not in this copy, so lessons, stories and games are silent or use the browser voice here. AI teaching, AI marking and the microphone work only in the owner's signed-in copy.

## What to review
1. Every question: is the answer right, is the question clear, and is there only one right answer?
2. Is each official requirement matched to the right objective, and is the order sensible?
3. Year 1 sounds: is the order right, and can every word be read with the sounds taught so far?
4. Reading texts, clues and explanations: are they right for the year?
5. The instructions to the AI teacher: do they make it find the cause of a mistake, or can it still give answers away?
6. The mastery and revision rules.

Give the exact page and objective, question or text for every problem.

## Mastery and revision rules
- **Learning:** the idea is new or needs teaching again. **Developing:** working on it.
- **Secure:** solved alone, solved an unfamiliar problem, and explained it.
- **Mastered:** still right in a later check, without help, at least 7 days after becoming secure.
- A missing idea sends the lesson back to teaching. A slip or a misread question leads to short practice and does not erase earlier proof.
- Revision comes after 1, 3, 7, 14, 30 and 60 days. Games and speaking practice never count as mastery.

## Official years
Maths is set year by year. English in Years 3 to 6 is set for two years together, and only the official grammar list names single years. The split inside each pair, the order and the prerequisites are this app's own plan, and the app says so.

## When a mark counts
The AI marks, but the program decides what counts. Sums that can be worked out exactly are checked by the program. A reply with a missing or unknown mark is asked for again, then rejected, and nothing is recorded. If the mark and the checked answer still disagree, the answer earns nothing and costs nothing. A new problem or an explanation counts only after three questions solved alone. The app has no server of its own: checked answers are kept in the owner's browser but never shown on the page.

## Not proven yet
The software was tested with a simulated teacher and microphone. The tests of the real AI teacher, real speech and real handwriting marking have not been run yet.

Curriculum wording: National Curriculum for England, [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/), shortened.
