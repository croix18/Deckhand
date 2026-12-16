# Changelog

The full per-version story lives in `docs/HANDOFF.md`; this is the short form.

## 7.72.1 — 2026-12-15

**Breathe, slower at the top.** Croix: "The animation looks a tad fast at the top of the breath." The breath now slows
before it is full and starts down from a standstill, so the turn at the top takes 1.6 seconds where it took 0.9. The
counts are the same (4 in is still 4 seconds).

## 7.72.0 — 2026-12-15

**Breathe.** Croix: "Google has this really cool animated breath taker and it's like kinda dynamic like a lung. Can you
recreate that feature in deckhand".

- **+ Add → Room → Breathe.** Two soft shapes press against each other: the turquoise one swells on the in and sinks on
  the out, and the edge between them tips and rocks as it moves. Put it on the stage for the whole class.
- **Three breaths to pick from:** 4 in, 6 out (the default); Box, 4 each; and 4, 7, 8. For 3, 5 or 10 breaths, or no end.
- **Start, and the buttons step away.** Tap anywhere to pause. Dots at the bottom count the breaths, and a soft chime
  ends it. Space starts and pauses, R resets.

## 7.71.0 — 2026-12-13

**Resiliency times, and days on other times.** Croix: "There is early dismissal on Wednesday, Thursday and Friday this
week. It's Wednesday schedule. And on Tuesday is resliency training. ... Add an option to the home of deckhand that has
resiliency schedule as an option for future days."

- **This week is built in.** Tuesday, Dec 15 runs the Resiliency times (Resiliency 1:31 to 2:28, the day still ends at
  4:00). Wednesday to Friday, Dec 16 to 18 run the Wednesday times (out at 3:00). Nothing is set by hand: a board saved
  by an older release takes these dates the first time 7.71 opens.
- **Resiliency on the Home page.** The TODAY row has a **Resiliency times** chip beside Wednesday times. Tap it on any
  day to run the Resiliency times for that day only; Regular times puts the day back. On a day set to Resiliency it
  reads "Resiliency times (today)".
- **Resiliency times for each week type.** Settings → Schedules has a third set of times under each week type,
  Resiliency (optional), filled in for Teal Week and Black Week from the school's sheet.
- **Days on other times.** Settings → Bells → Days on other times lists dated days that run another set of times,
  for example `2026-12-15 resiliency, 2026-12-17 wednesday`. A pick on the TODAY row still wins for that day.

## 7.70.0 — 2026-12-11

Eight things from one evening of messages after a week on the panel.

**Slides after the bell: off until you turn it on.** Croix: "Can you turn off the pop up slides after bell by default."
When the settle-in's count ended, the board handed the stage to the Slides card, at every bell, unless it had been
turned off for that one day. **Now** it is a switch that stays how it is left, and it starts off, on a board saved
before this release too. The count ends on the clock and nothing is said. Slides that were up when the bell rang are
put away to their chip, and one tap on the chip puts them straight back on the stage, from their first slide (they
were the last class's). **To have the slides come up by themselves again:** ⋮ → **Slides after the bell**, or
Settings → Bells → **When it ends, bring up the slides**. **The calls made:** with it on, everything is as it was,
"Keep off today" and its message included (the ⋮ line then reads "off today"). The stage's ⋯ → After the bell (which
deck the bell brings) is offered only while the switch is on. Two labels in Settings → Bells lost "then the slides"
so they stay true with the switch off. When the wrap-up ends at the bell with the settle-in off, the deck is put
away the same way.

**The pen stays where it is put, and moves by a drag.** Croix: "the pen is kindve a mess. At some point it switched
to the bottom of the screen." and "can you make the pen icon movable so if I want to move it to the bottom, I just
drag the icon to the bottom." The only thing that ever moved the pen was ⇄ on its toolbar, and 7.69 had put ⇄ right
beside Hide tools: one stray touch sent the pen and its whole row of tools to the bottom right, and it stayed there.
**Now** ⇄ is gone. **How to move it:** drag the pen's round button. Two dashed rings show where it can land. Let go
along the bottom of the screen and the pen lives in the bottom-right row; let go by the left edge and it is back on
the left. Anywhere else, nothing changes. A message with Undo says where it went. Settings → General → Drawing →
**Pen tools** is the same choice. **The calls made:** a board whose pen ⇄ had moved opens with the pen back on the
left, once (the old setting is not read any more). A drag starts after 24 px of travel, so a finger that wobbles on a
tap still opens the pen, and a press that slides further but is let go close to where it went down is a tap too.
There are still two places, not anywhere: the pen's toolbar, the magnifier, comment cards, the picker and the stage
bar all travel with it.

**Hide tools stays hidden.** Croix: "I also got annoyed reopening to hide it every single slide I want to draw on."
The pen always came out with its toolbar up. **Now** Hide tools is remembered: the pen comes out with the tools put
away, on the next slide and the next day. The first tap says so ("The pen's tools stay hidden from now on") with
Undo. **With the tools hidden:** the pen's lit button brings them up for a pick, and they fold away again by
themselves once you are writing (after 12 px of a stroke, so a sleeve brushing the glass does not take them); Hide
tools puts them away without writing. **Done** sits right by the pen's button, so leaving the pen is still one tap.
**To have the toolbar stay up again:** Settings → General → Drawing → uncheck **Keep the pen tools hidden while I
write**. **The calls made:** a lasso selection is kept when the tools fold by themselves. Escape, D and the clicker
still put the pen away. While the slide is zoomed, Done moves clear of the zoom bar. (A first cut turned Hide tools
into "Keep tools up" while the tools were up for a pick; the review caught that a tap there, meant to hide them,
switched the hiding off.)

**A saved pen.** Croix: "Can I pick a favorite pen and save it?" **How to use it:** pick the color, the pen, marker
or highlighter, and the size; tap **★** on the toolbar (beside Solve). From then on that is the pen that comes out,
every time, after a reload too. ★ is lit while the pen in hand is the saved one; tap the lit ★ to forget it, or tap ★
with another pen in hand to save that one. Each tap has Undo. **The calls made:** with the eraser, the lasso or a
shape in hand, ★ saves the last pen color as a pen. The Pointer can be the saved pen. When the bell's Undo brings a
drawing back, the pen comes back as it was, not as the saved one.

**The Pointer.** Croix: "Also can I get a pointer button like I think Samsung notes has. I can write on the screen
with the pointer and it'll glow with like rainbow effect for a few seconds then fade away. It'll be good to draw
attention to something on the screen but not have it be there permanently." **How to use it:** the last button in
the pen's tools (under the eraser on the left). What it writes glows in a rainbow that runs along the line and
drifts, with a bright spot under the finger. Everything written with it stays lit until three seconds after the last
line is lifted, then fades out together. **The calls made:** a Pointer line is never part of the drawing: Undo,
Clear, the lasso, the solver and scribble-out do not see it, and Done with only Pointer lines has nothing to clear.
A second tap on the button goes back to the pen. Its line is never thinner than 8 px, whatever pen size is in hand,
so it can be seen from the back row. With reduced motion on, the colors hold still and the lines go out without the
fade.

**One pen on the Sketch Pad.** Croix: "Also I had two different pens in the canvas page on, one on the side and one
on the bottom. Fix that." A Sketch Pad on the stage has its own tools along the bottom, and the pen-over-the-slides
button stood beside it: two pens, writing on two layers. **Now** the pen over the slides is not offered while a
Sketch Pad is on the stage; the pad's own tools are the pen there. Draw or D asked for it anyway makes the pad's
tools flash. If the pen is out when a Sketch Pad takes the stage, it is put away and its drawing cleared. A Sketch
Pad as a card on the board is unchanged.

**Slides come back on the slide they were on.** Croix: "Oh also if I minimize the slides, I don't want to have to
start from the beginning again." A minimized Slides card used to unload, so it came back on its first slide.
**Now** it stays loaded while it is put away and comes back where it was, in the same class. **The calls made:**
the place belongs to the class that was looking at the slides. Put away between classes or after the last bell, they
start from the beginning for the next class; opened before a class (before school, in passing, over lunch) and put
away, they keep their place into that class. A YouTube link in a Slides card still goes quiet when minimized, and
anything playing inside one of the site's own decks is paused. **One limit:** a video left playing inside a Google
Slides deck keeps playing while the deck is minimized (the board cannot reach into another site's page), so pause
it first. Home still unloads.

## 7.69.1 — 2026-12-10

**A PhET link that works.** The Slides card says "YouTube, PhET, GeoGebra and Desmos links work too". PhET's
website no longer lets its pages be shown inside another page, so the link people copy from PhET, a simulation's
own page (`phet.colorado.edu/en/simulations/fractions-intro`), came up as a blank card. The simulation itself
can still be shown. **Now** a link to a simulation's page becomes the simulation: paste the page's address and
the card loads the sim. A link in another language keeps its language. A link straight to a sim was always fine
and is untouched. PhET's lists and its old Java sims have no version that can be shown and are left as they were.
Desmos and GeoGebra were checked the same day and still load as they are.

**The December lights no longer take taps from cards.** Each bulb on the string has a tap target a little bigger
than the bulb (so a finger can swing it), and the string hangs over every card. A card's button under a bulb lost
its tap to the bulb: the pencil or ✕ of a Slides card parked at the top of the board, for one. **Now** the bulbs
take no tap themselves. A tap on a bulb over the clock or the bare board still swings it; a tap that lands on a
button, a box to type in, or any card other than the clock goes to that, as if the string were not there. Found
because GitHub's own test run of 7.69.0 could not press a Slides card's pencil: on that machine a bulb sat 0.8 of
a pixel across the pencil's middle.

**Two tests that failed for reasons of their own, found while releasing 7.69.0.** "The countdown counts school
days" wrote its end dates as bare dates, which a browser reads as midnight in Greenwich: the evening before in
Florida, so every count came out one short on a machine set to Croix's time zone. The card on the board was never
wrong (it has always read its date on the board's own clock); the test now does the same and passes in both time
zones. "Per-period decks" used two made-up phet.colorado.edu addresses as stand-in decks; PhET's "not found" page
refuses to be framed, which the suite counts as an error. Its stand-ins are now pages of the suite's own server.
That failure is what led to the PhET fix above.

## 7.69.0 — 2026-12-09

**The next class gets a clean board.** Croix: "At the end of the period, my board switched yet all the ink stayed."
A drawing made with the pen stayed up until Done or Clear, so when the bell changed the board for the next class,
the last class's writing was still lying over it. **Now** a drawing belongs to the class it was made for. When the
bell brings another class in, the drawing is cleared and the pen is put away, and a message says so for twelve
seconds with **Undo**, which puts the drawing back (with its own Undo steps) and the pen as it was. **The calls
made:** it never happens in the middle of a line: the pen has to have rested three seconds, and a tap on the tools
counts as the pen in use. The class is the one the bell names, and in passing it is the class arriving, so what is
written in passing for the class coming in stays. Lunch is nobody's class: 3rd period's drawing goes when they leave,
and what is written over lunch is still there for 4th. HOWL Time is a class. A class is one meeting, so Friday's
last class and Monday's first can share a name and Friday's drawing still goes. After the last bell the board is
the next school day's first class's. A drawing brought back with Undo belongs to the class in the room and is not
cleared again. An empty board with the pen out is left alone. The last class's Undo steps do not carry into the
next class. A board with no bell schedule never clears by itself. On Home, and in a tab nobody is looking at,
nothing is announced: the tab waits until it is looked at.

**Hide tools.** Croix: "Another thing that I'd like to be able to do is minimize the pen stuff. Right now if I
click done to hide it, it takes all the ink away. I want to be able to utilize the space, collapse it out of my way
while leaving my ink up." **How to use it:** with the pen out, tap **Hide tools** (beside ⇄, above Done). The
toolbar goes away, the drawing stays and the pen keeps writing, in the room the toolbar took as well. The pen's
round button stays in its usual place, lit turquoise with a dot of the color in hand; tap it (or Draw, on the
board) and the tools come back. **The calls made:** Done is unchanged: it is still the one tap that clears the
drawing and goes back to the slides, and so are Escape, D and the clicker. The pen always comes out with its
tools showing. The toolbar is the size it was on both sides (on a tall screen ⇄ gave up 8px of its width for the
new button). The other corner tools stay put away while the pen is writing, as before.

**Two smaller things found on the way.** Undo on "Drawing cleared" used to replace whatever had been drawn since
the clear; it now puts the old drawing back under it. And the left-hand toolbar no longer scrolls on screens
between 941 and 997 pixels tall (it goes three wide there now).

## 7.68.0 — 2026-12-01

**The pen makes room for the website's Teacher button.** Croix: "I've moved the button a few times and I think this
is the best space for it. Can you adjust the pen." On mrshaffer.org the site puts a small Teacher button in the
bottom-right corner of its copy of the board, over everything. With the pen on the right it sat on top of the pen,
and a tap on the pen went to the Teacher page. **Now:** the board finds that button when it opens (and again on
every resize or turn of the screen) and, with the pen on the right, moves its whole bottom row left by the button's
width plus a gap: the pen, the magnifier (and its zoom bar), comment cards, the name picker, the stage bar, the
folded menu handle, and the pen's toolbar when it is open. The row keeps its spacing. **The calls made:** the
site's button is never moved, hidden or restyled. With the pen on the left nothing changes, and a copy with no
button (the Drive file, GitHub Pages) does not move by a pixel. Toasts, the class-lists notice, the lesson sheet,
Settings and the comment-card reminder were checked with the button present; none of them reaches that corner, so
they stay where they were.

**Class lists from Tally.** Croix: "Now that it's not running in html, my name picker is broken" (the website's
copy keeps its own storage, so it started with no class lists), and "can you have tally kick out both a roster with
both first names only as well as a first and last name if I need it. Let me toggle." Tally downloads its class lists
as a file (`Tally class lists (first names).json` or `Tally class lists (first and last).json`). **How to use it:**
Settings → Rosters → **Import a class list file…** (the button that used to read "Import a Seating Chart backup…"),
pick Tally's file, check the boxes, then Apply. Each class goes to the bell period with the same number, and the
message says how many students went into how many periods. With the first-and-last file it adds that the board will
show both names. The same button still takes a Seating Chart backup. **And from the picker:** when the board has no
class lists at all, "Add class rosters in Settings." now has an **Open Rosters in Settings** button under it, both
on the quick picker over the slides and on the Name Picker card. On a locked board, Settings stays shut, the lock
nods and the picker says to hold Lock first. **The calls made:** the file is treated as untrusted (every field is
checked and the lists are capped). Names stay exactly as Tally wrote them, apart from extra spaces, commas and line
breaks. The limits are the same as the boxes': 40 characters a name, 80 names a class, 12 classes. Two classes with
the same period number load neither and are named in the message. A period that is not on the bell schedule is
named and skipped. Names like "Ben M." and "Ava Martinez" were checked through the picker, the comment cards and
the boxes, and nothing needed fixing.

## 7.67.1 — 2026-11-30

**The lesson sheet opens where the course is, even on its review or test day.** Tried against the site's real
calendars before publishing: at HOWL Time on a day when Grade 7 Math has its review or its test, the Grade 7 Math
list opened at the top (Unit 4, in August), because another course's list had no line for today to open on. It now
opens on that course's most recent lesson, with that unit's number highlighted. Nothing else changed.

## 7.67.0 — 2026-11-30

**The lesson browser: pull up any unit's lessons, from any period.** Croix, at 11:25 in HOWL Time: "Can you fix
deckhand so that I can pull up the unit and lessons I am looking for". The lesson list from 7.66 only existed when a
class with a course was in the room, so in HOWL Time, at Lunch, in 6th and after school the Slides card was just the
empty paste box and the stage's ⋯ had no Lesson. It only showed the course of the class in the room, and finding a
unit meant scrolling one long list. **Now:** **Pick a lesson** (on an empty Slides card), **⋯ → Lesson** on the
stage and the ✎ row's lesson button work in every period, after school and on a weekend. The sheet has a **switch
between Grade 7 Math and Grade 7 Accelerated** at the top and a **row of unit numbers** under it. Tap a unit and the
list jumps to it. The highlighted number follows as you scroll, and when the sheet opens it is the unit of the lesson that is up. **Every lesson is listed**, so a lesson whose slides
are not built yet reads "No slides" (grayed out, cannot be tapped) instead of being missing.
**A lesson from another course, or with no class in the room, is up for now:** it goes on the slides and the toast
says "10.03 up for now". It ends at the next bell (one put up before school ends when the first class starts; one put
up after school lasts the evening). The stage's Lesson reads "10.03 · for now", and the sheet's top line **Done with
10.03** puts it away. If that course's classes are not already on that lesson today, the toast offers **Keep for
today**, which makes it that course's lesson for the rest of the day (the same as choosing it in one of its classes),
with Undo. Choosing from the class's own course works as in 7.66 (for today, Stay 1 day behind, today's line goes
back to the calendar), and tapping the class's own lesson ends a look.
**The calls made:** a lesson from the other course never changes that course's day by itself. It is "for now" and is
kept in memory only, never in the browser's storage, the board's settings, the card's link or an export, so a lesson
pulled up during HOWL Time cannot follow a class it was not meant for. Keeping it is one tap, offered and never
assumed. The sheet opens on the course of the lesson that is up, else the class's own course, else the one last
looked at. Over `file://` there is still no list.
**Also:** the sheet now opens with a whole line under the unit's name. Near the end of the list the scroll stopped
short of where it was aimed and half a line showed there (in 7.66 too).

## 7.66.0 — 2026-11-16

**The lesson list: pick which lesson's slides are up.** Croix: "Deckhand pulled up today's slide, good, but I'm a
little off. I need to be able to select which lesson if not the current one." Today's lesson still follows the
site's calendar, and now the class does not have to be on it. **On the slides: ⋯ → Lesson** opens a list of the
course's lessons that have slides, by unit, with the one that is up filled in and today's own day marked. Tap a
lesson and its slides are up for the rest of the day, for every class of that course (pick it in 2nd and it is
there in 4th and 5th; the accelerated classes keep their own). It works on a locked board. Tap today's line to go
back to the calendar. The same list opens from the Slides card's ✎ row (a button with the lesson's number) and from
**Pick a lesson**, which now sits on a card that has no slides for the day (a test day, a review day).
**Staying behind (or ahead):** the next morning the calendar is back, unless you kept the pace. The toast after a
pick offers it ("10.07 for today · Stay 1 day behind"), and the list's last line is the same switch. A pace is the
plan moved over by that many class days, on every class day after: a lesson where the plan had a lesson, nothing
where it had the review or the test (the card says "No slides today: Unit 10 review day (1 day behind the
calendar)"). Weekends, days off and break weeks are not counted. It ends when you tap today's line, turn the switch
off, pick something else, or when the calendar itself is re-dated so the lessons around it have moved.
The choice lives in the panel's browser, beside the calendars: never in the board's settings, the card's link or an
exported copy. Over `file://` there is no list, as there is no Today's lesson.
The lesson list sheet takes Escape and the clicker (the first press puts it away), a tap outside it closes it
without touching the slide, and it ignores the second half of a double tap. Also: when a bell changed the class but
not the slides' address, the card could keep the last class's "No slides today" line; it follows the class now.

## 7.65.1 — 2026-11-15

**Nib 1.8.0 inside.** Croix: "Push it deckhand." The engine behind the Sketch Pad and the pen over the slides, two
releases on (1.7.1 and 1.8.0); nothing in Deckhand's own code changes. **Writing that is moved is read where it is:**
with the pen over a slide, lasso one stroke of a symbol away from the rest (the bar of a plus off its stem), or put
it back with Undo, and the reading follows. It used to keep the old reading. **A full Sketch Pad joins every line**
that was written with a wide gap in it, not only the first eight. **A pad that comes back full** — a scene put
back, the board opened again — is read on worker threads, on every core but one, and reads what it read; the board
stays free meanwhile, and ordinary writing never starts one. The file is about 36 KB larger.

## 7.65.0 — 2026-11-15

**Winter, December: the frost, the flurries, the snowman, the manatee.** Croix: "Can you build the rest of December."
From Monday Nov 30 the board gets colder by the week. **The frost** grows in from the clock card's top-right edges
like real window frost (needle feathers branching at 60°, a white crust at the frame, a few sparkles, small icicles
along the top), drawn once a day as a still picture: a small corner the first week, bigger on Dec 7, bigger again
on Dec 14, and bigger once more the first week back. It always keeps clear of the clock's numbers and the period
lines, and it hides during a bell routine and on the stage. **Snow is weather:** most periods are clear; one or two
periods a week (one the first week, Nov 30's first period, with the year's first snowflake) get a 3–6 minute
flurry of small, perfect six-sided flakes in the board's outer edges, never more than three falling at once. A
flake that reaches the water melts with a ring. During a flurry the snowman's pail gets a cap of fresh snow that
stays until the bell. **The snowman** stands where the scarecrow stood, built from beach finds: a snowball with
its rolling track and the gull's footprints (Nov 30), stacked with pebble eyes, driftwood arms and one shell
(Dec 7), and finished on Dec 14 (a cone-shell nose, a pebble smile, scallop and sand-dollar buttons, a sargassum
scarf and an upside-down sand pail). Tap him and his head slips crooked; tap again to straighten it. The dune
gets snow, more each week. **The manatee** arrives Dec 7: it surfaces nostrils first beside the boat, looks at it
(the gull leans over to look back), cruises slowly right and dives with its round tail lifted. It greets every
class on Dec 7–8 and on the first two days back (Jan 6–7), and on Fri Jan 8 it does not dive: it swims on, out of
the frame on the right, upriver for the cold. **The gull visits the snowman** from Dec 14 (that day in the first class, then about one day in three):
it leaves the boat, sits on his pail for four minutes, and flies home. The lights, the lantern and the scarf are
as in 7.64. Reduced motion holds everything still (two flakes lie on the sand during a flurry), and Seasonal
touches Off takes all of it.
**After the December proofs** ("The look is good. Make the necessary fixes."): the manatee now swims head-first
the whole way (after looking at the boat it lowers its head and slips under with a soft ring, a faint shape turns
under the water, and its back and round tail come up facing right before its head). On Jan 8 it does all of that
and then, instead of diving, swims on a little faster, breathes twice on the way and leaves the frame on the right,
in sight the whole way. (The first build sent it off to the left that day: that took it straight through the boat
and then behind the dock for most of the act.) It sits IN the water: only its back, the top of its head and, in the dive, its tail show above the
waterline, the rest shows faintly through the water, a broken ripple line rides where it meets the surface, and the
front waves pass in front of it. It is drawn as a manatee (a heavy rounded body, a squarish whiskered snout, a small
eye, a flipper that sculls, a paddle tail that strokes, three pale scars, a pale rim on its back and a lighter belly),
it cruises at a steady speed, and its breath puffs. The frost no longer cuts a white circle round the clock card's
button: it runs up to it and thins softly. The first week's frost is clearly visible (about the autumn branch's size)
and still grows week by week. The dune's snow is one continuous blanket of varying depth from Dec 7, and the first
week's separate drifts taper away at both ends. The visiting gull now stands on the pail (it floated 2–3 px above it)
and folds its wings as it lands instead of switching pose in one frame.
Not in this version: the serpent's first-snow beat, the gull's ride on the manatee, a tap's warm breath and the
drips on the frost, snow along the boat's deck; January's frozen sea and the frost's peak (the frost already
paints at its full size; the schedule stops at the first week back), February's thaw and the March coda.

## 7.64.0 — 2026-11-15

**Winter, part one: the new serpent all year, and December's lights.** Croix, on the serpent prototype's clips:
"Yes that's great. Do it." The serpent is the approved prototype on the real board: one body that follows its own
head, slithering up out of the water and back down, with water that parts, rings and splashes where it crosses the
surface. Its everyday pass porpoises across the far lane and stops to look round. The rare attack is now a battle
of 39–50 seconds, put together fresh each time from an opener, two different exchanges and a finisher: the boat
wins about half of them (a tiny cannon, or the serpent tied in a knot) and the serpent the other half (a dunk, or a
belly-flop that rolls the boat right over). There is no truce. It fights Deckhand's own boat and gull at 1×: the
boat heels, bounces and throws spray big enough to see from the back of the room, and the words ("CHOMP", "BONK",
"KER-SPLASH") are about 30 px tall. The fight stays in open water, clear of the dock. The ice pass is built, but it
waits for the frozen sea (Jan 11–29), which comes in a later version.
**The lights:** from Monday Nov 30, November clears and a string of 14 colored bulbs hangs across the top of the
board, unlit, with a bare stretch behind the greeting pill so no bulb hides under it. One more lights each December
school day (all 14 on Dec 18), they stay lit over the break (through Jan 5), and from Wed Jan 6, the first day back,
one goes dark each school day: the last on Tue Jan 26, and the string comes down Wed Jan 27. The lantern and the
gull's scarf carry over.
**Days with no school:** Settings → Bells has a new field for single days off, seeded from the district's 2026-27
student calendar: Jan 4 (teacher work day), Jan 5 (teacher professional learning), Jan 18 (MLK Day) and Feb 15
(Presidents' Day). Whole weeks off (Thanksgiving, the two weeks of winter break, spring break) stay under "Weeks with
no school". On a day off there are no bells, and it doesn't count as a school day (the countdown card, the lights).
Not in this version: the frost, the flurries, the snowman and the manatee (see HANDOFF).

## 7.63.1 — 2026-11-14

**Nib 1.7.0 inside.** Croix, of Nib after its audit: "take on the speed head on. Throw your best at it." The engine's
symbol classifier now runs as a small WebAssembly kernel carried in the file, about 16 times as fast, and it reads
what it read before: 5,605 expressions and eight scripted sessions on a board were compared with the old engine,
symbol by symbol and answer by answer. A Sketch Pad that comes back with writing on it — a scene put back, the board
opened again — has its answers back in a fraction of the time. Where WebAssembly cannot run the engine reads the same,
in JavaScript, at the old speed. A read put off by a touch that wrote nothing starts again by itself (it used to wait
for the next stroke). It also brings Nib 1.6.7's hardening: a piece of writing that cannot be read no longer stops the
reading of the rest, and a very long stroke no longer holds the pad when the pen lifts. Nothing in Deckhand's own code
changes; the file is about 40 KB larger.

## 7.63.0 — 2026-11-14

**The warm-up in one tap.** Croix: "I didn't have a warm up ready and I tried to use deckhand and cadence to
generate one and it epically failed. Can you integrate the two better so that this is an easier process for
me?" — "Too many steps to set up", "Hard to use on the panel", "Hard to see when all the questions were out and
only one at a time is too slow".

- **+ Add → Warm-up** (Media row), the Cadence card's **Warm-up** button, or **W**: the Cadence card (added if
  there is none, brought back if minimized) opens Cadence's warm-up board — four questions at once, full-frame —
  on the stage, for the class in the room by the bell and today's date. Over staged slides too: the slides are
  put away with a tab in the stage bar that brings them back.
- A second warm-up later in the day changes only the address's hash: Cadence switches class without reloading.
- The card's saved link never changes; Refresh shows the warm-up again.
- **On the website** Deckhand finds Cadence by itself in the folder beside its own (`/teacher/deckhand/` →
  `/teacher/cadence/`); as a file it is still `cadence.html` beside Deckhand.
- **Pacing for Cadence**: on the website Deckhand reads the course calendars (`/m7/schedule.json`,
  `/a7/schedule.json`) and leaves what has been taught for Cadence (`cadence.pacing` in the browser), after
  start-up and again when it is over six hours old. Nothing on file://.
- **Today's lesson, locked and loaded.** Croix: "While at it, can you have deckhand have the relevant slides
  locked and loaded so I don't have to do the whole html process every time." On the website the Slides card
  shows the site's slides page for the class in the room — before school and between classes it already holds
  the next class's — by the course calendars' periods and each day's slides. On a test or review day (or a class
  with no course) the card shows its own deck, and its empty state says why ("No slides today: Unit 10 Test —
  day 1"). The ✎ row's **Today's lesson** box turns it on or off; new cards and cards holding the site's own
  slides pages start on, a card with a Google Slides deck starts off. Today's address is never saved.
- Warm-up's address names the course of the class too (`&c=on` / `&c=acc`).

## 7.62.0 — 2026-11-14

**Scribble out to erase.** Croix: "Scribble out to erase", then "I've experienced other apps that claim
scribble to erase works and it sucks. I want nib and by extension deckhand to work super well. Double check
and harden it to make sure it's up to my standards." Nib 1.6.6 inside; Nib decides, the same test as the
Nib Board's.

- **With the pen or the marker** — over the slides and on the Sketch Pad — scribble back and forth (or
  round and round) over what you drew and it goes, the scribble with it. A toast says **Scribbled out**
  with **Undo**; the bar's Undo (or the pad's) brings it back in one step.
- **Only what it lies over goes**: a number under it goes whole, what it only clips stays, and a scribble
  that falls a little short of a number's edges still takes it when nothing else is under it.
- **Never a rub-out**: a scribble over clear space is ink; the highlighter never rubs out (it shades);
  filling in a dot on a number line, or shading a bar or a space between lines, is shading; a ring around an
  answer, a strike-through, a cancel slash, a box, an underline, a check or a star is ink. A shown answer
  under a scribble goes back out of focus.
- **A scribble the panel hears in pieces** — the pen off the glass for a moment at a turn, the touch frame
  losing a fast finger — counts as one, timed by the pen's own events, so a busy moment on the Chromebox
  does not split it into ink.
- **Settings › Drawing**: "Scribble over writing to rub it out" turns it off.
- **Answers keep their look** (Croix: "I like that nib adapts as I go, but I don't like it to constantly
  update the previous answers"): an answer is drawn with your own digits as Nib has them when it appears,
  and keeps that look; what Nib learns after shows in the answers that come after.
- **The boat's hop**: a second tap soon after the first hops in full — the first tap's timer used to end
  it early (and the v7.5 boat test failed about one run in two on that race).

## 7.61.1 — 2026-11-13

**Nib 1.6.4 inside.** Croix, at the Promethean board with the Nib Board: "The default pen or marker
worked well. The highlighter broke. It made a dot and didn't track." The engine kept each stroke's
drawing from the first frame it drew it in and never checked that the stroke had grown since, so the
Board's highlighter (drawn whole on every frame) stayed a dot, and a stroke the Board redrew while it
was being written came out short once the pen lifted. The Sketch Pad has no highlighter, but it runs
the same engine, so it takes 1.6.4 as it is. Nothing else changes.

## 7.61.0 — 2026-11-08

**Nib comes aboard.** Croix: "Is it possible to integrate nib into the drawing tools of deckhand?", then "Yes
absolutely. That's an excellent idea. Do it!" and "Leave it all and bring the solver. Both done to absoluteness.
Can you also change the symbol from the yellow question mark circle to just a blurry version of the answer." Nib
1.6.3 (croix18/Nib, the Board's engine) is inside the file, put there by `tools/vendor_nib.py`.

- **The Sketch Pad is a Nib pad.** It reads the math written on it, and a line that ends with "=" gets its
  answer after the equals sign — blurred, so the class sees there is one, until you tap it. **Solve** turns that
  on and off. **Nib ▾** shows the writing as written, tidied, in your own Replicator handwriting or typeset,
  **Fix** (tap a symbol it misread and pick what it is; Nib remembers your shape), and **Copy LaTeX**. Every
  tool it had stays: the five colors, three widths, the eraser (it rubs out only where it passes), Undo, Clear
  with its Undo, R, every background and the number line's range, and the day's sketch across a scene switch,
  answers shown and all (its Undo history too), and touch works as it did on the panel: every touch writes, one
  finger at a time; a pen resting at the end of a line leaves a line. The paper still fills the card while the pad
  is empty; once there is writing, the writing and the paper under it scale together when the card is resized or
  put on the stage (they used to stretch apart), and writing in a wide card's margins stays in view.
- **The pen over the slides gets Solve** (on the bar, on by default, remembered). Everything else on the bar is
  as it was. What the pen and the marker write is read (the highlighter and the shapes are not); a line that
  ends with "=" gets its answer after it, blurred until you tap it — the tap leaves no dot. The answers go with
  the drawing: an eraser over the "=" takes the answer, an eraser over a shown answer blurs it again, Undo brings
  either back, a lasso move carries it along (still shown, and back again with Undo), and Done clears it with
  everything else — its Undo brings the drawing back with the answers as they were.
- An independent review of this release found seven things before it shipped, all fixed: the pad turned a held
  stroke into a shape, Undo of a lasso move left the answer behind, Undo went grey after Clear's Undo and after a
  scene switch, a Fix was not kept for the day, a thin eraser's quick cut was not seen, a shown answer could not be
  blurred again, and the views rewrote the writing mid-pause.
- Eight tests (`tests/v761.spec.js`): the Sketch Pad reading, solving, the tap, Solve, a scene switch and Clear;
  the views, Fix and Copy LaTeX; touch on the panel; the review's Sketch Pad and pen cases; the pen's Solve through
  a tap, a lasso move and its Undo, the eraser, Undo, Done and a reload; what is read and what is not; and Export a
  copy carrying the engine. The seven Sketch
  Pad tests from 7.8, 7.13 and 7.55 pass unchanged.
- `tools/push.sh` stages each path on its list that is there, one at a time: git refuses a whole `git add` over
  one missing path (`hosting/` lives outside the repo, `CNAME` may not exist), so it staged nothing at all.

## 7.60.1 — 2026-11-08

**A lasso you can grab.** Croix: "When I use the lasso tool, I have trouble grabbing a corner to
move, increase or decrease a selected item." The selection frame stands 18 px off the ink and is
never smaller than 96 px a side, so a short stroke still has room inside to drag; the corner handles
are 22 px with a 44 px grab, finger-sized for the panel; a press just outside the frame still moves it.

## 7.60.0 — 2026-11-07

**The library, comprehensive.** Croix: "The think like a coder link is a preview. While we're on
it, can you give me a complete, extensive library of YouTube links ready to go from everywhere. I
want comprehensive." The YouTube card's Library grows from 39 entries in 8 categories to 186 in 11
— Math Antics (every playlist plus 18 single lessons on 7th-grade topics), More math teachers, Study
music, Movie & game scores, Pop/jazz/beats, Classical, Ambience, Brain breaks, Watch & learn, Timers
(1–15 minutes, and The Final Countdown), Seasonal (fall and Thanksgiving timers, autumn coffee-shop
jazz, Veterans Day explainers, one winter timer). Every id was verified live against YouTube's
oEmbed endpoint; official channels and 24/7 streams preferred; three third-party re-lists (TED-Ed
riddles, Koo Koo, a coffee-shop radio) replaced with the official sources. The "preview" was the
Think Like a Coder playlist opening on its trailer: it now opens on Episode 1 with the playlist
attached. On the stage the library lists four across.

## 7.59.0 — 2026-11-07

**♪ Keep playing.** Croix: "Is there a way I can get the YouTube video to keep playing even when I
collapse it. For music, it's not really helpful to have the video taking up screen space." A
YouTube card has a ♪ Keep playing chip beside Library and Tab (off by default, remembered per card).
On, minimizing the card leaves its player loaded: the music goes on from the dock chip, the ♪ Now
Playing pill names it and a tap on the pill stops it, and the chip brings the card back without a
reload. Home still silences everything, and a card that was minimized at boot still loads nothing
until it is brought back. Off, minimize goes quiet as it has since 7.18. Two tests.

## 7.58.2 — 2026-11-07

**The sea in front.** Croix: "My serpent was also behind the scarecrow." The water, the boat and
every act now ride at z 2, above the pieces that stand on the dune; the pumpkins and the gourd bowl,
which sit at the water's edge, stay in front at z 3 (Wilson still slips behind the pumpkins), and the
fog lies over all of it.

## 7.58.1 — 2026-11-07

**Leaves in front.** Croix, from the panel: "The leaves are falling behind the scarecrow." The beach
pieces stand in the leaves' outer column, so the leaf layer now rides one step above them.

## 7.58.0 — 2026-11-07

**November 2.0.** Croix: "Now let's shore up the autumn/fall theming. The leaves are great, but
there's not much else." He took the whole slate. A short design spec first
(`docs/reviews/november-2.0-design.md`), then every piece built to it, on October's rules: edges
only, never on the stage, the landing page or a phone, still under reduced motion, and Settings →
Seasonal touches → Off takes all of it.

- **A bare branch in the clock's corner** (the web's slot). Five leaves hang on it and swing on
  the wind; a few times an hour (more on a windy day) one shakes loose and becomes one of the
  falling leaves, and the branch grows it back a few minutes later. Tap the branch: a gust.
- **On the sand.** A scarecrow among three cornstalks with a crow on his arm and a hay bale at his
  foot, at the right edge where October's pumpkins stood (in Thanksgiving week the gourd bowl sits
  in front of him). He sways on the wind; on a windy day his hat brim lifts. Tap him and the crow
  flaps off and comes back. To his left a squirrel scampers off every few minutes, digs, buries an acorn, sits up and flicks its tail (tap it to
  make it dig). From the 15th the gull wears a knitted scarf.
- **Five November acts for the sea.** A cream fog bank lying over the water at the day's first period (two
  mornings in five, burning off over a minute and a half, the lantern glowing through); a raft of
  ducks (the gull watches them go by); a loon that dives and comes up somewhere else, with one
  quiet call if the sound is on; now and then a trawler coming home low in the water with gulls
  behind it — ours goes to join them and comes back; and in an afternoon period's last stretch, a
  campfire on the sand that burns down to embers over three minutes, marshmallows toasting.
- **The calendar.** Veterans Day (the 11th, or the weekday it's observed): a small flag below the
  lantern — the one red in the file. Feast week (the last school week before the break): a turkey
  struts the sand left of the squirrel; tap him and he fans his tail and gobbles. The Friday before the break the lunch
  tray has a whole pie and a second mug of cider.
- **Windy days double the leaves** (half the gap, up to ten on the board).
- **"Harvest moon"** joins the tape for November: warm and slow, a Rhodes, brushes, a little
  crackle.

## 7.57.0 — 2026-11-07

**The pen grows up.** Croix: "more colors, markers, pen options for my drawing feature when I have
my embed slides out. Shapes: line, arrow, rays, rectangles, circles, triangles, a fill toggle. A
lasso tool to move or resize anything drawn."

- **Ten pen colors and three highlighters.** Navy, black, red, orange, green, blue, teal, purple,
  pink and white; yellow, green and pink highlighters (the rounded squares). Coral is gone from the
  pens — it is the alarms' color — and red takes its place.
- **Pen, marker, eraser, lasso** and four sizes. The marker is broad and flat, like a chisel tip.
- **Shapes.** Line, arrow, ray (a dot at the start, an arrowhead going on forever), rectangle,
  circle and triangle — drag from corner to corner. **Fill** gives the closed shapes a light wash of
  their color under the outline. Hold Shift for a square, a circle or a 45° line.
- **The lasso.** Loop round anything you drew; drag inside the dashed box to move it, drag a corner
  to resize it. Tap a color to recolor it, press Delete to remove it, Escape to let go.
- **Undo is a real history** — moves, resizes, recolors, deletes and Clear all come back, sixty
  steps deep. Done still clears the drawing with five seconds of Undo.
- The bar still fits: two rows on the bottom-right, a column on the left that goes three wide on a
  laptop-height screen, and still the see-through pop-up over staged slides.

## 7.56.1 — 2026-10-31

- The leaves are bigger (48–66 px, from 34–46). Croix, shown the board: "they are small."

## 7.56.0 — 2026-10-31

**November.** Croix: "Halloween is over so I need a fall theme. Not quite winter theming yet."
October's sibling, on October's rules: decoration at the edges only, off the stage and the landing
page, quiet under reduced motion, and Settings → Seasonal touches → Off takes it with October.

- **Falling leaves.** Now and then — a leaf or two every 10–25 seconds, never more than six — a
  maple, oak, aspen, willow or sweetgum leaf in rust, amber, gold or deep green drifts down the
  board's outer edges, tumbling as it goes, and settles on the water to rock on the swell and float
  off with the waves. They stay in the outer columns, so they never cross the clock or the bell
  strip. Tap one and it spins away. With reduced motion nothing falls: three leaves rest on the water.
- **A lantern on the boat.** The October streamer gives way to a small lantern hung on the mast,
  dim the first week of November and a little brighter each week, brightest Thanksgiving week.
- **Geese.** Once or twice a school day a V of geese crosses the sky far off, slowly, with one faint
  honk if the sound is on. Never in a period's opening ten minutes or its last three, and never
  with reduced motion.
- **Lunch goes fall.** A slice of pumpkin pie with a dollop where the cookie was (still three
  bites), a steaming mug of cider with a cinnamon stick where the milk was, and a rust tray.
- **Thanksgiving week.** From the Monday of Thanksgiving week through the break, a bowl of gourds
  sits on the sand where the pumpkins were (tap one and it wobbles), the lantern is at its
  brightest, and the geese still fly every day. The Friday before the break gets a second V.

## 7.55.0 — 2026-10-31

**The audit.** Croix: "run a full hardcore audit on the entire codebase… look for opportunities to
clean up the code, strengthen the code, fortify the code." Six reviewers read every module, the
offline worker, the repo guard and the test suite; about seventy findings, the real ones fixed here.
Nothing changes how the board looks; a lot changes in what can no longer go wrong.

- **Timers and tools.** A timer removed while running no longer rings at 0:00. The name picker's
  round reaches a student un-marked absent (or added) mid-round and never calls the same student
  twice in a row across rounds; a pick cancelled mid-shuffle goes back into the round. Team-count
  chips on the Scoreboard and Tally honor the lock. Mathle starts a new word after midnight on a
  board left on. Groups with fewer than two students clear properly. A spinner torn down mid-spin
  counts its result. The Event card stops recomputing school days twice a second.
- **Bells, saving, rosters.** "Regular times instead" on a Wednesday now actually runs the regular
  bells. "Use this file's settings" works when this computer's storage is full. Quarantined copies
  of an unreadable board (which can carry rosters) are kept to one and cleared on reset. A
  hand-edited bell time like 13:15 is read as 1:15 instead of silently dropping the block. A board
  file missing its schemaVersion keeps its scenes. Two students with the same name are told apart.
  A failed first save shows the dirty dot. The Now Playing pill never sits over the alarm.
- **The stage.** A bell that stages the clock mid-drag no longer clobbers the stage or deadens the
  clicker. Undo after "Remove from board" respects the lock, rides over the stage with a tab, and
  says so when the board is full; a timer carried from another scene is removed without an undo
  that would have shared one card between two scenes. The keyboard keeper leaves an open dropdown
  alone. New cards no longer avoid cards nobody can see. A minimized running timer the bell brings
  along comes back visible. A group's empty slot is never numbered.
- **Settle-in, wrap-up, media.** A manual Space count during the wrap-up no longer cancels the
  wrap-up for the period. With the settle-in off, the deck that was up comes back after the wrap-up
  instead of a bare board. The wrap-up song's volume slider no longer rewrites the whole song file
  on every nudge. Stations park under the class they belong to across a bell. The noise meter
  doesn't count time away from the scene as quiet, and never runs mic and by-hand at once. Passing
  music and the wrap-up song step aside for a playing YouTube card. A minimized deck or video
  doesn't load (or play) hidden. http links are upgraded on the https copy. The pen, number line
  and sketch pad can't wedge on a lost touch.
- **Settings, keys, sheets.** Clear mid-stroke no longer kills the pen for the session. A reset in
  one window isn't undone by another window's autosave. Held Tab stays inside Settings. Importing
  a board saved by a newer Deckhand is refused with a plain message. The comment-card reminder
  leaves Settings' buttons alone. A refusal that can't show the cards offers Undo.
- **Offline worker.** Only a real copy of Deckhand is cached (a filter's block page used to be cached
  as the board); a hung connection gets four seconds, then the cached board opens.
- **The repo guard and the tests.** check.sh scans every text file (not four extensions), refuses new
  screenshots unless allowed by hand, and knows every free-text field the sanitizer keeps. The test
  harness no longer wipes the board's storage from inside a deck's frame, boots on a fixed quiet
  moment instead of the wall clock, and several real-time waits became deterministic. 325 tests.

## 7.54.0 — 2026-10-31

**The board stays awake.** Croix: "Is there any way to stop the Promethean from falling asleep? If I
have a YouTube video up playing it won't fall asleep, but deckhand in full screen mode will."

- Deckhand now asks the browser to keep the screen on while the board is showing (the Screen Wake
  Lock), the way a playing video does. The browser lets go when the tab is hidden; the board asks
  again when it comes back, and on the first tap where a gesture is wanted. A school-managed
  device's power policy can still override it.

## 7.53.0 — 2026-10-31

**The name picker picks a group.** Croix: "Can I get an option to multi pick a number, like 4 or 5, and
it would do the dramatic roll with the wheel… for that number of names instead of me having to click
it that many times. Also, I need a way on the individual roll to say absent. Also, on the multi select,
I'd like a way to reroll an individual but not the whole group. Also, when I click the next slide button
on the clicker, I would like the names to clear like the drawings do."

- A count (1–6) in the card's head. Pick 4 rolls four names one after another, each landing before
  the next starts, every one off the round. "Problems #1–4" numbers them all for the board list; in a
  run, the next pick numbers on.
- Each line has its own **Absent** and **↻**. ↻ puts that student back into the round and rolls
  someone else into the spot — the other lines stay, and the spot keeps its problem number (the board
  list follows). Absent marks the student out for the rest of the day (the roster's mark, so their tile
  un-marks them), keeps their turn, and rolls someone else in.
- The single name has **Absent** too, beside Refused: out for the day, and the next name rolls in with
  the same problem number.
- The clicker's press puts the names away — the card and the board list both, like the ink. Escape
  and ✕ still leave the list up for the students at the board. (Once the slides have the keys, the
  board never sees the clicker, so the list clears on the press that closes the picker.)

## 7.52.0 — 2026-10-31

**The stage-only deck's way out.** Croix: an embed from a finished unit "triggers at the bell. If I
turn off that feature, it stays ready as slides 1. There's seemingly no way for me to delete it or
change it. I've had to add another embed and just open it manually."

- A "Stage only" deck is hidden on the board, and the stage hides every card's strip — so once it
  was shelved, its ✎ and ✕ were out of reach. The stage's "⋯" now holds **Change the link** (the
  card opens on the board with its link row, library, Stage only and its own ✕), **After the bell**
  (which deck the settle-in hands the room to — a check marks it; the first Slides card is the
  bell's until another is marked) and **Remove from board** (five seconds of Undo).
- Remove is offered for any staged card but the clock; Change the link and After the bell for a
  deck. None of the three while the board is locked.

## 7.51.0 — 2026-10-16

**A song for the wrap-up.** Croix: "If I upload a copy of semisocis closings time, can you
incorporate it into the end of class routine?" Asked when: "When the wrap-up appears."

- Settings → Bells → Wrap-up at the bell has a new row, "A song for the wrap-up": **Pick a song…**
  loads any audio file from the computer, with Play (to try it), Remove and a volume slider.
- The song plays from the beginning when the wrap-up comes up and fades out over three seconds at
  the bell (or when R stands the wrap-up down). Sound Off and the Now Playing pill stop it, and it
  stays quiet while the Music card is playing.
- The song is kept by the browser on that computer only. It is never written into Deckhand.html, a
  download of your board, or the public GitHub copy. A newer Deckhand.html opened on the same
  computer finds it again.

## 7.50.0 — 2026-10-16

**The top of the slides is clear.** Croix: "That's still a lot up top. Can you take a look at what
we can do about it?" (Shown three mockups, he chose one toolbar by the pen.)

- Nothing sits along the top of the slides any more. Timer, the card tabs and a single "⋯" join
  the pen's column, under the comment cards and the picker. With the pen on the right, they join
  its row instead.
- "⋯" holds Refresh, Minimize and Exit — the end-of-lesson buttons — so they're one tap further away
  and out of sight while you teach.
- The buttons are the pen's twins: small faint circles. A card's tab shows that card's icon and
  turns turquoise while the card is up. A second card of the same kind carries a small "2".
- The pen keeps its spot. Adding a tab, or zooming, no longer moves any of the tools, and the
  column always stays clear of the Slides player's page controls at the bottom.
- A tap beside an open Timer or "⋯" menu just closes it; it no longer turns the slide.
- While the bottom menu is open, the pen is out, or the magnifier is on, the toolbar steps aside.
  Their own bars have Done.

## 7.49.0 — 2026-10-15

**One way in, and a quieter stage bar.** Croix: "When I go into the slides, why is there a comment
card button on the top and the side? I only need it on the side. Also, the buttons up top need to be
faded like the buttons on the side are."

- A put-away Comment Cards card no longer gets a tab in the stage bar. The button by the pen is its
  way in. The same goes for a put-away Name Picker card. (On a screen too small for those side
  buttons, the tab stays. A card that's up keeps its tab, so the same tap still puts it away.)
- Timer, Refresh, Minimize, Exit and the card tabs are now as faint as the pen and its row. A tap,
  a mouse pointer or an open Timer menu brings a button up, and a tab whose card is up stays bright.

## 7.48.0 — 2026-10-10

**The corner tools, quieter.** Croix: "Name picker and comment cards don't need to pop up on full
screen like that. Also, can you make them fit in with the other buttons. They don't need to be so
dark."

- The "Comment cards" and "Pick a name" labels no longer spring out when a deck takes the stage.
  They still show under a mouse pointer, and the + Add menu still points at the tool it opened.
- The two buttons are now the pen's twins: the same size and the same soft grey. A card still
  owed, an open tool, or a touch brings one up to full strength.

## 7.47.0 — 2026-10-10

**The name picker, settled.** Croix: "Can you take another look at the name picker. I want it to be
easy to use and not break. And apple quality of design."

- **Nothing moves under your finger.** The three buttons — Refused, Pick another, Problem #1 — are
  there from the moment the card opens, in the same three spots in every state. While the names
  shuffle they dim; once a name lands they come on. The "Problem N" line above the name is always
  reserved, and a long name set smaller no longer shortens the card.
- **One action that matters.** Pick another is the only filled button. Refused and Problem #1 are
  quiet, so the eye lands on the right one.
- **Done numbering.** Once you've started a list, the third button becomes "Done numbering". One
  tap ends the numbering and leaves the list up. The next Problem #1 starts a new list.
- **The head is just the class and the count** — no title to read past. The count shows from the
  first moment.
- **Small things:** the name lands with a soft pop; a finger's double tap on Pick another is one
  pick; Refused after Done numbering still takes that student off the list; on a 1366-wide screen
  the primary gets its own row so nothing is clipped.

## 7.46.3 — 2026-10-10

**The board list, with restraint.** Croix: "I want you to take an Apple look. Then decide how to
fix it."

- One frosted white strip, centered under the stage bar, that hugs its names: translucent over
  the slide with a hairline edge and a soft shadow. No outlines on the letters, no dark band.
- The names are all one weight. The numbers are smaller and teal, set just before each name.
- About 56px on the panel for up to six names, 44px for twelve; never more than a fifth of the
  screen tall.
- Taps still pass through to the slide. The small ✕ at the strip's end clears it.

## 7.46.2 — 2026-10-10

**The board list, just the names.** Croix: "Woah no not like that. That's scary. Just text of their
name."

- No band and no box. The numbers and names are plain large text across the top of the slides:
  navy names, teal numbers, with a thin white edge so they read on any slide.
- The text is about 7.5% of the screen's height for a short list and shrinks as the list grows.
  It never takes more than a quarter of the screen.
- Taps go straight through the names to the slide. Only the small faint ✕ in the corner takes a
  tap.

## 7.46.1 — 2026-10-10

**The board list, big.** Croix: "That's not quite there. I want the names up and large with their
numbers. Not tiny and pill form."

- The list is now a navy band across the top of the screen, just under the stage bar. Each entry
  reads "1. Bob" with a turquoise number and a big white name.
- The names are as large as the band allows: about a tenth of the screen's height for a short
  list. They shrink only as the list grows, and the band never takes more than a third of the
  screen.
- With the pen out on the left, the band starts after the pen's colors. It also hides while a
  menu is open.

## 7.46.0 — 2026-10-10

**The board list.** Croix: "can I get an option after the first name is drawn to add it to a quick
list that hangs the name at the top of the screen for a set of problems to solve on the board…
I get an option to assign bob to question 1. From there, every consequetive roll gets an
assignment number. It goes up until I dismiss the picker to where it would restart. But the names
would be counted as picked. Id also want the refused button." (Asked: the list stays until you
clear it; the numbers come by themselves.)

- Once a name is up, the name picker offers **Problem #1**. Tapping it hangs "1 Bob" at the top
  of the screen.
- From then on, every pick gets the next number by itself ("Problem 2", "Problem 3"…). While
  you're numbering, the picker stays up instead of putting itself away.
- **Refused** still works: that student gets their comment-card step, comes off the list, goes back
  into the round, and their number goes to the next pick.
- Closing the picker (✕, a tap outside, the clicker, Escape) ends the numbering. The list stays up
  for the students at the board until you tap its ✕. The next Problem #1 starts a new list.
- Names on the list count as picked for the round.
- The list stays clear of the stage bar and its tabs. When the bar is crowded, it hangs just
  under it. It hides behind Settings and a ringing timer, and it clears itself when the next
  class starts.

## 7.45.0 — 2026-10-10

**Slides off for the day, and Refused on the name picker.**

Croix: "Can you make it so I have an option to turn off the auto slides. Today I pivoted and
decided to not do notes. But it was awkward for the slides to keep coming up." (Asked: just
today, one tap during class.)

- **⋮ → Slides after the bell** turns the bell's hand-off to the slides off **for today**. It
  turns itself back on tomorrow, and a reload keeps it off for the rest of the day. The settle-in
  count still runs, then the clock face comes back. A deck that was on the stage when the bell
  rang goes to its tab instead of onto the board. A deck that was only sitting on the board stays
  where it was.
- When the bell skips the slides, a toast says "Slides are off for today". Its **Slides on** button
  brings them back right away, along with any running timer.
- **Minimize on the stage** now offers **Keep off today**, so the switch is one tap at the moment
  you put the slides away.
- Slides you already have up stay up when you turn the switch off.

Croix: "Could I have a refused button that only shows up after the student is picked? … for
students who refuse to go up to the board to do the problem. Or refuse to try to give me an
answer. If clicked, it will trigger a comment card strike. The comment card tab should pull up
and fade away. And add the student back into the que."

- **Refused** appears beside "Pick another" once a name is up (not while the names shuffle).
- One tap gives that student one step on the comment cards: a warning first, then a card, the
  same as tapping their tile.
- The comment cards come up showing "Name — warning (refused)" with Undo, then fade away after
  four seconds. Touching the sheet keeps it up.
- The student goes back into the class's round at a random later spot, never as the very next
  pick. Undo takes back both the mark and the extra turn.
- A double tap on Refused can't mark a second student, and a tap while the sheet is fading
  doesn't mark anyone.

## 7.44.0 — 2026-10-09

**The update banner goes away by itself.** Croix: "That saved your board and rosters message, can
you have it go away after a few seconds."

- "Deckhand 7.44 — your saved board and rosters were kept." now fades out after six seconds.
  When it also offers **Use the new bell schedule**, it waits fifteen seconds so there is time to
  read the offer. Touching it keeps it up until you tap × or the button.
- A tap on the banner while it fades still counts. It keeps the banner up and never lands on the
  card underneath.
- The warnings that use the same banner still stay until you dismiss them: a newer file, a board
  this file can't read, or another window saving the board.

## 7.43.0 — 2026-10-08

**Done on a note, in one tap.** Croix: "The text box tool was super weird. The title wouldn't go
away when I clicked done. Then it worked. Then it didn't. Then I held down done and it worked. I
want to be able to just tap done."

- **One tap on Done closes the note, every time.** Done used to close the editor the moment a
  finger touched it, so the toolbar was gone before the finger lifted — and the tap then landed on
  the note that slid up under it, which opened the editor again. (A mouse never showed it; a
  finger did, every time. A long press makes no tap, which is why holding Done worked.) Now the
  note closes when the finger lifts on Done — a quick tap, a press held, or a tap whose finger
  slid a little.
- **On the stage, Done is clear of the Timer · Minimize · Exit bar.** With a note on the stage,
  that bar covered the top of Done, so a tap there could hit Timer or Exit instead.
- **A double tap on Done doesn't reopen it**: for half a second, a tap on the note where Done was
  is ignored. A tap anywhere else on the note opens it straight away.
- **A note being written over the slides stays open while you think.** The board used to hand the
  keyboard back to the slides after twenty seconds without a key, which closed the note. A note
  (or an agenda) now keeps it for a minute and a half without a key. The clicker's page key still
  closes the note at once and the next press turns the slide.

## 7.42.0 — 2026-10-08

**The clicker.** Croix: "Will it dismiss the stuff if I click my clicker? I also had a ton of
issues with it losing that. Sometimes when I'd draw it wouldn't work until I physically clicked
the slides. Sometimes when I used the tools it was the same thing."

- **It no longer goes dead.** The slides got the keys back only at particular moments, so a touch
  on any card over the slides (a tally's +1, the sketch pad, a drag) or on the fullscreen corner
  left the clicker dead until the slide was tapped. Now the slides get the keys back a moment
  after every touch on the board.
- **Refresh, and the slides coming back at the bell, no longer kill it.** Google Slides runs in a
  separate browser process; when its frame reloaded, the keys fell back to the board while the
  frame still looked focused, and nothing noticed. That is now detected and repaired. (This one
  was also there before 7.42.)
- **If a press ever does land on the board, that press sends the keys back** and the next one
  turns the slide. An unfinished timer or Mathle entry, a list that was opened and left, a ticked
  box, or a note left with the caret in it can no longer hold the clicker.
- **A click puts away what is up**: a name, the comment cards, the reminder, a ringing timer (and
  the pen, as before). The slide does not turn on that click; the next click turns it.
- **The menu handle is out of the Slides corner.** On the stage the folded handle sits under the
  other tools on the left edge (or first in the row with the right-hand pen), so the player's
  arrows and page-number list are clear. Unfolded, the bar still opens along the bottom.

Not changed: a tap inside another card's own frame (a video over the slides) keeps the keys there
until the board is next touched. With a keyboard at the board, shortcuts typed after touching a
card now go to the slides (+ Add → Timer → digits, and "Type a time…", still work for a few
seconds). Three new tests on a deck served from another origin, as Slides is; 291.

## 7.41.0 — 2026-10-07

**Tools over the slides in one tap.** Croix: "sometimes when I click on a minimized tab it just
deleted instead of popping up… the flow is expand the bottom menu, add, find it, then I can use
it, then I've got to minimize it to get back to the slides. There wasn't much flow."

- **The vanishing tab.** With slides on the stage, a minimized card came back underneath them:
  its tab was gone and nothing appeared. It now comes up over the slides. A "Stage only" deck's
  tab stages it in one tap (it used to turn into a second tab).
- **Tabs on the stage.** While a card is staged, the cards you have put away have a tab in the
  stage bar (top right). A tap brings one up over the slides, the same tap tucks it away — no
  bottom menu, locked or not. A card that came up from a tab goes back to it when the stage ends,
  so its tab is there for the next class's slides.
- **The name picker is a button by the pen.** One tap picks a name and shows it big over the
  slides; "Pick another" (or the button again) picks the next; it puts itself away after eight
  seconds or on a tap anywhere else. Nobody is called twice until everyone has been, absent
  students are skipped, and the round is shared with the Name Picker card. The clicker keeps
  turning slides while a name is up.
- **The buttons by the pen say what they are.** "Comment cards" and "Pick a name" show for a
  few seconds each time a card takes the stage. Over staged slides, + Add → Comment Cards or
  Name Picker opens the quick tool and points at its button, instead of adding a card.
- A minimized timer summoned from the stage bar comes out of its tab (it used to count down
  unseen). A ringing timer stands the quick tools and their buttons down.

Four new tests; 288. The bell block is unchanged.

## 7.40.0 — 2026-10-06

**The comment cards, rebuilt for the hand.** Croix: "It needs more development. It was awkward and
wonky to use." What was off: "Finding the student" and "The pop-up over slides".

- **One panel everywhere.** The whole class shows at once with no scrolling, A to Z by the name on
  the tile, as large as the box allows. The column count goes with the class size, so a student is
  in the same place in the card, on the stage and in the quick-draw. A long name is set smaller on
  its own tile; it does not shrink the class.
- **A tap steps up, a − steps down.** Warning, card, another card. A marked tile carries its own −;
  the timed hold is gone. Every tap says what it did ("Dante — warning") beside an Undo. A quick
  double tap is always two steps up, even where the − has just appeared under the finger.
- **The quick-draw over slides is a sheet.** The opener is larger and no longer faint. The class
  comes up big on the pen's side, and gets out of the way by itself: eight seconds after a tap
  (a bar runs down beside the Undo), half a minute if nothing is tapped, at once on a tap anywhere
  outside it. No tap reaches the slide underneath, including one that arrives just after the
  sheet has closed itself. Escape closes it too.
- **Handed in.** The reminder's names are buttons: tap one when the card is handed in. The log
  shows who is in and who still owes one, and "Still owed" lists the last two weeks to tap off
  later. The opener's badge and the wrap-up count the cards still owed. Reminder (card and sheet)
  brings the reminder back.
- **A late card gets its reminder.** A card given after the reminder has been up brings it back,
  a few seconds after the last tap. The reminder comes up a moment after the minutes-left number
  instead of under it.
- **Marks survive a reload.** Today's marks are kept on the device and cleared at midnight. The
  log holds each card the moment it is given, so nothing waits on the bell. The tiles keep the
  class's marks until the day ends.
- The reminder and the sheet take the keyboard while they are up, so the clicker turns no slide
  behind them. A ringing timer takes the screen from both.

Six new tests, two rewritten; 284. The bell block is unchanged. Log entries gain `in` (who handed
theirs in); entries from before 7.40 have none and are not chased. Not changed: a class picked by
hand in the card (not the bell's class) gets no automatic reminder and no badge.

## 7.39.0 — 2026-10-06

**Class lists found on their own.** Croix: "The class lists were in the browser because cadence
was able to pull them up. Deckhand was not." Cadence keeps its own copy of the roster and shows it
by itself; Deckhand only read the Seating Chart's store, and only from a button.

- Deckhand now reads both: the Seating Chart's data, then the roster Cadence keeps.
- A board that has never had rosters looks when it opens. The Seating Chart's own lists load, with
  a notice and Undo. Cadence's copy (roster first names, no "goes by" names) is offered for Review
  instead: the boxes fill and Apply keeps them.
- Boxes she empties stay empty; a board that already has rosters is never touched.
- A period's number is read more carefully ("Sem 2 - Period 4" is 4th), and two periods that read
  as the same number are named in the message, not merged into one class.
- A typed nickname is used exactly as typed; names that arrive in capitals are tidied.
- The button is "Import class lists from this browser".

The tools still have to be opened the same way (all as files, or all at one web address) to see
each other's data. The bell block is unchanged.

## 7.38.0 — 2026-10-03

**The reminder's timing is a setting.** Croix: "Yeah make it a setting." Settings → Bells →
"Comment-card reminder before the bell", on by default at 3 minutes (1–15). Off, the reminder
never shows and the cards are still recorded at the bell. One test; 275.

## 7.37.0 — 2026-10-03

**The reminder is automatic.** Croix: "Can it just automatic at 3 minutes left in class if there
have been students who got comment cards it triggers a reminder." The End of class button is
gone from the card and the quick draw. Three minutes before the bell, if anyone in the room has a
comment card, the cards are recorded and the reminder fills the screen on its own (a soft note
with it), over slides or anything else, until Done, Escape, Enter or Space, or the bell. Once per
class. A card given in those last three minutes is recorded at the bell. Lunch never reminds.

## 7.36.0 — 2026-10-03

**More than one card.** Croix: "what happens if the kid needs another tap. I want it to be able
to add additional comments within the same period." Tapping a name keeps adding: warning, a
card, a second card, a third ("Comment cards ×2"). Press and hold a tile for half a second to
take one back. The count follows everywhere: the strip ("3 cards"), the End of class reminder
("Ava ×2"), the wrap-up line, the log's totals and days, and Copy. This applies to the card on the
board and the quick draw alike.

## 7.35.0 — 2026-10-03

**Comment cards, quick draw.** Croix: "Can you make it a quick draw like the pen. So I can pull it
up quickly even if slides are on the screen." On a staged card (slides or anything else) a third
blob sits under the pen and the magnifier. One tap opens the tracker as a see-through popover
over the slides: the class in the room as tiles, the same warnings and cards the board's card
shows (there's one set per class per day, whichever way you put them in). A badge on the blob
counts the cards due. End of class in the popover records them and fills the whole screen with
the reminder until Done (Escape, Enter or Space close it too). Nothing needs to be on the board
for it; Exit isn't needed either. The pen closes it, and the slides get the keys back when it
closes. One test; 274.

## 7.34.1 — 2026-10-03

**Mathle, smoothed out.** Croix: "Mathle is kinda wonky. It works but it's not buttery smooth."
The board is built once per word and updated in place, so a keystroke changes one tile instead
of redrawing the grid. A typed letter pops in. A guess turns over tile by tile, each taking its
colour at the half-turn, and the keys colour once the last tile lands; a win bounces the row. The
message line keeps a fixed height, so nothing under it jumps when "Not a word" flashes or the
hint appears. The tiles are only re-measured when the card itself changes size. On a small card
the on-screen keyboard steps aside (type on the real one); on the stage it's there. Keys ignore
double-tap zoom and text selection on the panel.

## 7.34.0 — 2026-10-03

**Mathle checks the dictionary.** Croix: "Add a dictionary so it rejects non-words." A guess has
to be a real word now: about 35,000 common English words of four to thirteen letters are built
into the file (every vocabulary word included), and a guess that isn't one shakes with "Not a
word" instead of using up a try. Decoding a length's list takes a few milliseconds the first
time it's needed, so nothing is slower. The file grew by about 180 KB.

## 7.33.0 — 2026-10-03

**Cadence on the board, and Mathle.** Croix: "Add this as a tool. Also my kids go absolutely nuts
over wordle. Can you make your own version with all of the big math vocabulary words. Cadence
should have all of the words."

- **Cadence** (+ Add → Media): the bellwork generator opens in a card, stage-able like Slides,
  with Refresh on the stage bar. With nothing set it opens `cadence.html` from the same folder
  Deckhand is in (the Drive folder on the panel, or the same web address), so there's nothing to
  type. ✎ sets another link. The file itself stays out of this repo.
- **Mathle** (+ Add → Math): a Wordle for the vocabulary. The 111 words are Cadence's — the
  Florida B.E.S.T. glossary for grades 6–8 (single words from four to thirteen letters; the key
  word of a longer term stands in for it). The word of the day is the same in every period, so
  periods can compare; New word deals another. Six guesses, any length. Tiles and keys use the
  game's own colours, the green, mustard and grey the kids know (Croix, on a first cut in the
  board's palette: "its colors are not great"). Guesses aren't checked against a dictionary — any
  letters go, so the class can test a hunch. Type on a keyboard while the
  card is selected, or tap the keys on the card. Hint shows the definition with the word blanked;
  the end reveals the word with its definition. A grade band (7, 7–8, 6–8, 6, 8) picks the pool.
  The + Add menu is a column wider to hold it.

Two tests; 273.

## 7.32.0 — 2026-10-03

**Comment Cards.** Croix: "A comment card tracker. Let me pull students up and put them on
warning. Then I'll tag them as comment card. And I'll hit it at the end of class." And: "a two
fold thing. A tracker, a reminder at the end of class for whatever students to bring me their
comment cards." A new card in + Add → Room.

- **The tracker.** The class in the room (following the bells, or a period you pick) as a tidy
  grid of flat name tiles. Tap a name once for a **warning** (a yellow tile), again for the
  **comment card** (navy), again to clear it. The strip counts warnings and cards. It works while
  locked.
- **The reminder.** **End of class** records today's cards in the log and puts the reminder on the
  whole board: the names, big, and "Bring yours to Mr. Shaffer before you leave." Done (or Exit)
  brings the board back. Three minutes out, the wrap-up lists the same names on its own screen.
  If the bell changes the class before you tap End of class, the cards are recorded then.
- **The log.** Each student's total for the period, the cards by day, Copy to paste the list
  anywhere, and Clear today (a second tap confirms).

Only cards are recorded, never warnings. The log is saved with the board on this device, like the
rosters, and never goes in the public file (the privacy guard refuses a copy that carries one).
One test; 271.

## 7.31.0 — 2026-10-01

**Music between classes, and straight to the slides.** Croix: "Can I also get the option to have
music to play during passing time, but then fade out during the 30 second settle in. For the last
10 seconds, I want the ticking down. Also remove the still standing comment card action and jump
straight into the slides."

- **Music in passing time** (Settings → Bells → Settle-in at the bell). When a class lets out, a
  lofi side (one you pick, or the album shuffled), a nature sound, or both, fade in over three
  seconds. At the next bell they fade out during the settle-in and are silent by the time the
  last ten seconds start ticking. With no settle-in, they fade over ten seconds at the bell. A
  volume choice (soft, medium, loud). It never plays over the Music card if that's already
  playing. Sound Off or the Now Playing pill ("Passing · …") stops it until the next passing
  time, and alarms duck it. Off until you turn it on.
- **Zero goes straight to the slides.** The "Still standing? Comment card." message is gone from
  the routine: when the count hits zero, the soft note sounds and the slides take the stage. The
  message is still there as an option ("A message at zero, then the slides") for anyone who wants it.
- The countdown's ticking is unchanged: silent until ten seconds remain, then a tick each second
  that swells, with half-beats in the last five.

One test; 270.

## 7.30.0 — 2026-10-01

**Lunch, haunted.** Croix: "Well it is October tomorrow, so they need to be haunted or spooky for
this month." In October the lunch tray turns spooky. The sandwich is a Franken-sandwich (green
bread, stitches, bolts, sleepy eyes). The apple is a jack-o'-lantern whose candle flickers. The
cookie is a spider cookie with candy eyes and legs that twitch. The tray turns pumpkin orange. The
milk carton says BOO, and a ghost hiding behind it peeks over its shoulder every few seconds and
pops right up when you tap the milk. The taps all still work (three bites of the spider cookie,
then a fresh one). November 1 brings the everyday lunch back by itself. One test; 269.

## 7.29.0 — 2026-09-30

**Lunch on the board.** Croix: "Can I get a fun lunch graphic for during lunch time?" During the
Lunch block the clock card gets company. On the left is a tray: a sandwich with a face, a green
apple, and a chocolate-chip cookie. On the right is a milk carton with a bendy straw. They blink,
the sandwich chomps now and then, the apple bobs and the straw wiggles. Small taps: the sandwich
takes a big chomp, the apple hops and spins, the milk slurps, and the cookie loses a bite (after
three it's a fresh cookie). They're drawn in the board's own colours (coral stays the alarm's),
sized to the card, and left out when the card is too small or motion is turned off. When the bell
ends Lunch, they're gone. One test; 268.

## 7.28.0 — 2026-09-30

**Three fixes from the day's teaching.**

- **The Now Playing pill moves.** Croix: "Can I have the ability to move the now playing pill?
  It's front and center and blocks my slides." Drag it anywhere (a small grip shows it can be
  dragged). It stays where you left it, on every screen and after a reload. A tap still pauses; a
  drag never does.
- **Refresh the slides.** Croix: "Can I get a refresh button for the embed? I made some edits to my
  Google slides, and I couldn't get the embed to update." A ↻ on the Slides card's strip, and
  **Refresh** on the stage bar (Timer · Refresh · Minimize · Exit) when slides are staged. The deck
  reloads with your edits, and the clicker keeps working. It starts again from the first slide,
  and a "Publish to web" link can take Google a few minutes to update.
- **The pen tools on the left.** Croix: "Can I have a vertical pen menu on the left side of the
  screen. It's awkward to walk across the board every time to click it open." The pen tools now
  stand upright along the left edge, centred, and on staged slides the pen and magnifier sit
  mid-left too. ⇄ on the bar sends them to the bottom-right corner and back, and the side is
  remembered.

Three tests; 267.

## 7.27.0 — 2026-09-30

**Softer rain, a forest you can hear, a sea that breaks.** Croix: "The forest, there's like a white
noise and I can't hear many forest sounds besides the birds. It's almost there. Ocean sounded super
artificial. Not at all like a real ocean. The rain was too much, it was like sitting next to a
faucet instead of rain on the roof or rain on the window."

**Rain** is now two sounds, and neither has the bright hiss. **Rain on the roof** (it replaces Heavy
rain) is a muffled patter of drops landing dull, a low roof rumble, and two gutters dripping into a
puddle at their own pace. **Rain on the window** is drops tapping the glass and ringing for a moment,
the odd bigger splat, and now and then a drop running down, with the rain outside muffled behind
it. The **Thunderstorm** sits on the roof rain.

The **forest's** wind is mostly still now: a gust comes through now and then and dies away, with no
hiss underneath. The other animals come far more often and louder: crickets for 15–35 seconds at a
time, a woodpecker, frogs, a crow, a squirrel chattering, something walking through the leaves, and
an owl. The two birds are still there.

The **ocean** has no more filter sweeps. Each wave is one of four pre-made breakers: a rough swell
made of thousands of small splashes, a crash, then foam fizzing as it drains. Each plays at its own
size and speed along the beach, sometimes with a smaller one further down, over a low surf that
breathes. One test; 264.

## 7.26.0 — 2026-09-30

**A real forest, an ocean, and smoother changes.** Croix: "The forest one was super washed out with
static. It should be animal noises and wind sounds, crickets occasionally, birds, other animals.
Can you add in an ocean one. The rain and storm sounded obvious when it changed tracks. I need it
smoother."

The **forest** lost its hiss. The wind is now a low whoosh that rises and opens with each gust, and
the leaves only rustle at the top of a gust. There are two birds singing on their own schedules
(whistles, warblers, trills, chips, and now and then a dove), crickets in bouts of 10–25 seconds, a
woodpecker, a crow, frogs and, rarely, an owl.

**Ocean** is new: waves swell and brighten as they rise, crash, and fizz back, each one a different
size, with the next coming in as the last pulls back. There's a low surf underneath and a gull far
off now and then.

**Smoother:** switching sounds is now a long cross-fade (about five seconds), and the level eases
when the music comes or goes. When a nature sound is on, the lofi side's own rain is muted, so the
rain you hear never changes when the track changes. Between sides, a side's own rain and needle
glide over several seconds. The rain uses two drop layers of different lengths, so its pattern
never lines up the same way. One test; 263.

## 7.25.0 — 2026-09-30

**Midnight jazz.** Croix: "I really like the slow piano jazz with the storm going on. It's cozy.
Think you can replicate this?" A new side: a slow piano trio ballad at 60 bpm. Eight jazz chords
(ii–V–I, and a VI7 pulling back to ii). The left hand holds soft jazz voicings and answers them
quietly. A run falls down the chord where the tune rests. The melody swings and leans into its
strong notes with a grace note. Upright bass plays in two and brushes are barely there. It comes
with the storm: picking it when no nature sound is on turns on Thunderstorm underneath. Turning the
storm off afterwards sticks, and a sound that's already on is kept. One test; 262.

## 7.24.0 — 2026-09-30

**The quiet album, and nature sounds.** Croix: "The second track was really cool. Everything else
was terrible. They were too fast paced or scratchy. Mostly too fast paced. Not at all relaxing…
are you able to produce nature noises as well? I'd love a crackling fire, heavy rain, a
thunderstorm, a babbling brook, forest sounds, as well as a revamped lofi album."

The album is rebuilt around Rainy window, which is now side A and unchanged. Every side runs at
56–68 bpm. The keys hold or roll slowly, one note a beat, instead of stabbing. The drums are soft
(new quiet kits: a slow beat, brushes, a shaker) or absent. The crackle is barely there and the
tape hardly wobbles. The sides: Rainy window, Slow morning, Reading nook, Snowfall, Lanterns,
Sunday tea, Night study, Window seat, Harbor lights, Last light (and Graveyard shift in October,
slowed down too).

The Music card's picker now has a **Nature** row: Crackling fire, Heavy rain, Thunderstorm,
Babbling brook, Forest, and (asked for mid-build) **Brown noise** and **White noise**. A sound plays under the lofi (quieter) or alone with **No music**. With no
music, Next › walks the sounds. It's all made in the browser: the beds are long loops that never
line up the same way twice, and the crackles, thunder and birds are scheduled live so nothing
repeats on a pattern. The choice is saved with the board. One test; 261.

## 7.23.0 — 2026-09-30

**A new tape.** Croix: "Several of the tracks sound almost the same. I want some good study music
lofi." They did: the old sides shared one recipe, and four of them were the same e-piano over the
same beat. The Music card now plays a rebuilt engine where every side is its own band and its own
song. Rhodes, felt piano, nylon and clean guitar, kalimba, vibes, pads and synths. Melodies on
piano, flute, vibes, glockenspiel, guitar and a synth lead. Upright, sub or synth bass. Boom bap,
dusty half-time, jazz-hop ride, bossa, a waltz with brushes, and a steady four-on-the-floor. The
chords are 7ths, 9ths and 13ths, voice-led. Each side has a form: a filtered intro, the tune, a
B section, a breakdown with the drums out, the tune again, and a filtered outro, about two minutes
long. Each side has its own melody and plays the same tune every time. The tape adds a room, a
tempo-synced echo, wow and flutter, saturation, a compressor that pumps with the kick, vinyl
crackle, and rain on the rainy sides. The sides: Porch swing, Rainy window, Late bus, Library,
Kalimba, Night drive, Brushes, Bossa, Fog, Corner store (and Graveyard shift in October). It is
still pure Web Audio: no files, works offline. One test; 260.

## 7.22.0 — 2026-09-29

**Pick the side.** Croix: "the low fi music. Can I get a way to pick which track I'm listening to."
The side's name on the Music card is now a button: tap it and every side is listed with a one-line
feel ("easy · keys, a beat", "slow · pads, no drums"). Tap one and it plays straight away. **Repeat
this side** keeps it looping instead of moving on to the next shuffled side. The pick and the repeat
are saved with the board, so the card opens on the same side tomorrow. Next › still skips as
before. One test; 259.

## 7.21.0 — 2026-09-29

**Zoom for the back row.** Croix: "a couple of times I had students claiming they can't see from
the back row… what I'd really like is a way to zoom." On a staged card (slides, or anything on the
full board) a magnifier blob sits beside the pen in the bottom-right corner. One tap zooms to 150%;
drag to move around the slide, pinch (or the wheel) to zoom, double-tap a spot for 2× there (again
for 100%), or use − / + (125% up to 400%) on the bar that replaces the blob; Done goes back. The
clicker keeps turning slides at any zoom — the slides get the keys back after every touch — and
leaving the stage resets to 100%. It magnifies the whole slide (another site's page can't have its
text enlarged from outside), so it's sharp, not a blown-up picture. One test; 258.

## 7.20.0 — 2026-09-29

**The tape always has a pause.** Croix: "I played some of the lofi music, but closed the window
before hitting pause. The music kept playing and there wasn't a way for me to stop it." The lofi
tape kept playing when its card was minimized, on Home, or covered by a staged deck — with no
control in sight. Now a **Now Playing** pill (top centre: the side's name and **Pause**) appears
whenever the tape plays and no playing card is on screen, and one tap stops it. **Sound Off** (M,
or ⋮ → Sound) silences the tape too. Removing the card or switching scenes already stopped it.
One test; 257.

## 7.19.0 — 2026-09-29

**Ready for a web address.** Croix: "why don't we go ahead and run the whole thing in one of my
domains since I already own and pay for it." Served from an https address, Deckhand now installs
as an app (Chrome offers Install; its own icon and window) and opens even when the network drops
(an offline worker keeps the last copy; every online load still takes the newest file, so updates
just arrive). The Drive file is unchanged — it never asks for the web app's files. **Import a
board** (Settings → Device) brings a board in from an exported copy — layout, bells, rosters and
all — after one confirming tap: saved boards live per address, so this is how the board moves from
the Drive file to the web address (Export a copy there, Import it here). New files beside the app:
`deckhand.webmanifest`, `deckhand-sw.js`, `icons/`. One test; 256.

## 7.18.0 — 2026-09-29

**Minimize, and the three-minute flash.** Croix: "I have one period slides up and we finish class.
Well usually I collapse the screen, flip on the main clock, then hide the embed for next class…
One is a minimize and two is a faint over all the screens warning that there are 3 minutes left
in class no matter what screen I'm on. Just a 3 will do." **Minimize** is a — on every card's strip
and a Minimize button on the stage bar (Timer · Minimize · Exit): one tap takes the card off the
board — and off the stage, so the clock is back — to a chip in the dock ("— Slides"); the chip
brings it back. A minimized deck or video unloads (no sound, no stale slide); a minimized timer
keeps counting and still rings. It stays minimized through a reload, and **the next bell's
settle-in brings the slides back by itself** when it hands the room to them (the next period's
deck). **The flash**: when a class has three minutes left, a faint 3 fills the screen for about
two and a half seconds — over the board, the staged slides, Home or the pen — and is gone. Once a
class, only at the crossing (a board opened with 2:30 left stays quiet), never for Lunch.
Settings → Bells: on/off and the minute (1–10). Two tests; 255.

## 7.17.0 — 2026-09-29

**A bigger number line.** Croix: "Can I have the option to have a bigger number line. Like more
digits." Beside the range chip, **− and +** give fewer or more numbers without typing: a line
through zero grows both ways (±5 → ±10 → ±20 → ±50 → ±100 → ±200 …), a line from zero grows to
the right, and the step follows the span (±20 by 1, ±50 by 5, ±100 by 5; a fraction line keeps its
step). The presets add −20 to 20, −50 to 50 by 5, 0 to 100 by 10 and 0 to 1 by 0.1. Labels shrink
toward 22 px before they thin out, so ±100 shows every ten. A range change no longer moves your
dots: −13 stays −13 on a line counted by 5, between the ticks, until a finger moves it.

## 7.16.0 — 2026-09-29

**The Number Line by hand.** Croix: "make it so I don't have to type in the number. I want to be
able to drop a dot. Open dot or closed dot. But be able to manipulate it by hand." The tools are
now **Closed ●, Open ○, Ray and Jump**. A tap on the line drops the chosen dot at the nearest
tick; drag a dot to move it; tap a dot to flip it open ↔ closed; pull a dot well off the line and
let go to throw it away. With Ray, tap the line on one side of a dot to shade from the dot to that
end (x > 3, x ≤ −2) — tap the same side again to take it away. Two dots never share a tick. Undo
now walks back every change (a drop, a move, a flip, a ray, a jump, a range change). The range is a
chip that names it ("−10 to 10 ▾") and opens presets (−10 to 10, −5 to 5, 0 to 10, 0 to 20, −20
to 20 by 2, −100 to 100 by 10, 0 to 1 by 0.25, −2 to 2 by 0.5); typing is only the Custom row
behind it. Dots, rays and jumps work while locked. One test; 253.

## 7.15.0 — 2026-09-29

**After the first day with the pen.** Croix: the drawing "worked out really great, except when
I was done. It was awkward to walk over, clear the screen, click done, collapse the bar, click
back into the slides frame." Leaving the pen is now **one action**, however it is left — Done,
Escape, D, the pen button again, or **the clicker**: the drawing clears (five seconds of Undo),
the palette folds, the dock folds back to its handle on a staged deck, and the slides get the
keys back. From the back of the room the first click of the clicker ends the drawing and the
next one turns the slide (a key press can't be passed on into the deck's frame, so the first
one is spent). **On a staged deck the pen is a blob** in the bottom-right corner, mirroring the
folded dock's blob in the bottom-left; the palette pops up from it, see-through, and folds
back into it (Draw left the stage bar, which is Timer · Exit now). **The dock has one ⋮**: the
horizontal ⋯ (the scene manager) is gone — ⋮ → Scenes opens the same sheet over the scene
select, and ⋮ keeps Home and Sound. **Fullscreen is back in the top-right corner** as a quiet
blob (it shows which way it goes), and a card in that corner moves its ✕ clear of it. **The
Number Line** opens as a full-width strip along the bottom of the board, and it is drawn in the
card's own pixels: a resized card no longer letterboxes or blows up the labels — the line runs
the width, the labels keep a readable size, the tools and the range share one row. Three
tests; 252.

## 7.14.0 — 2026-09-27

**Routines and math** — the tools audit's third release (§4). **The wrap-up at the bell**, the
settle-in's twin: N minutes before the bell the clock takes the stage with the time to the
bell, the exit-ticket prompt (or link), a pack-up checklist the teacher taps off and the rule
("The teacher dismisses you, not the bell."); at the bell the face comes back; R stands it
down for that period; a bell's settle-in outranks it. Off until you turn it on: Settings →
Bells → Wrap-up at the bell. Three new tiles: **Talk Timer** (a question, "Partner A speaks"
for 30 s–2 min, a chime and a public switch to B, then Share; ✎ sets the question and who A
is), **Stations** (the Group Maker's groups for the class — or its own by count — across
named stations with a rotating timer; a chime and everyone moves one station on; the rotation
survives a scene switch), and **Number Line** (tap to place a point, drag to move it, tap to
take it away; Jump draws an arc with its signed length; any range and step, so 0 to 1 by ¼ or
−50 to 50 by 10; Undo, Clear with Undo; the marks survive a scene switch). The + Add menu
holds six tiles a row. `tools/check.sh` refuses the new free-text fields. Five tests; 249.

## 7.13.0 — 2026-09-27

**Touch and survival** — the tools audit's second release (items 9–15 of
`docs/reviews/tools-audit-2026-09-27.md`). The **timer** works by touch: a tap on the face
opens a keypad (digits, ⌫, ×, Start); presets take seconds ("0:30, 1:30" in Settings) and the
chips read m:ss; the chips hide while it runs; the ring's last ten seconds no longer paint a
coral band behind the digits. **Work survives a scene switch**: a per-day, session-only store
(`DayStore`) keeps the picker's round (one round per class today, shared by every picker on
the board), the groups just made, the tallies under the dice/coin/spinner/cards, the sketch and
the Noise Meter's round; a new day starts clean. **The Noise Meter plays by hand** when the mic
is refused (the Chromebox denies it to `file://`) or on request: the quiet streak runs on its
own, a big ✖ (or Space) adds a strike with Undo, the record board and the per-period tally
still count. **Probability**: ×10 and ×100 at once on Roll/Flip/Spin/Draw (with Undo), and each
outcome grows a relative-frequency bar with the theoretical share drawn across it — the
two-dice triangle is the picture (the bars arrive when the card is taller than its spawn size).
**The countdown counts school days** (weekends and no-school weeks skipped) with the calendar
days beside it; a card already counting calendar days keeps doing so; a chip in the editor
switches. **Work Mode drives the room**: a mode sets the meter's limit (35/50/65/80) and, when
told to, starts or stops the music (quiet modes play); modes can be reworded with ✎; Settings →
Timer → "Play the Music card while a timer runs". **Sketch Pad**: three pen widths, Undo (the
strokes are kept as paths), Clear with Undo, the number line takes a range and a step (0 to 1
by 0.1, 0 to 100 by 10). Seven tests; 244. Not done from the audit, on purpose: preset chips
still SET the timer rather than set-and-start (two suites and a habit rely on it).

## 7.12.0 — 2026-09-27

**Read from the back row** — the tools audit's first release (the S items). The spinner
fits its card with the result in the hub and no coral sector; every tally stacks the face over
the count ("8 1" used to read as 81); the Group Maker prints one name per line at a readable
size and the button becomes Shuffle; a type-scale pass on every secondary payoff (the dice
total, the countdown, the meter's streak, the Next Bell, the scoreboard's digits); Clear/Reset
buttons with a five-second Undo on the probability kit, the Scoreboard and the Tally; setup
controls hide with the lock and the room's messages survive it; one name per tool; 44/48 px
targets; no sticky hover on the panel; twenty dead strip rules gone; the + Add menu regrouped
in six rows below the clock's digits; new cards spawn in the corners, never on "10:30".

## 7.11.6 — 2026-09-27

**The +1 that threw the number away.** Since 7.2, tapping +1 on the Scoreboard or the Tally
made the number jump out of its card: the "+1 spring" animation used the class `pop`, which is
also the popover menus' class, so the number was positioned as a menu. Found while
photographing every tool for the tools audit (`docs/reviews/tools-audit-2026-09-27.md`),
renamed `scPop`, with a test that the number stays inside its card.

## 7.11.5 — 2026-09-27

**Hardening.** Croix: "run through all of the code and harden it." Three review passes
over the whole file (the core runtime, the widgets and canvas, the sea and the season) found
about forty defects; every one was traced in the code before it was fixed, and the fixes
were tested against the previous release. The ones a teacher would have met: a board that
booted on defaults because its own config block was broken would have autosaved those
defaults over the device copy on the first tap (it no longer saves at all in that state);
"Weeks with no school" now silences the bells in those weeks too, so the Friday before
Thanksgiving points at the Monday after; a period label with a trailing space lost its
roster after a reload; renaming the default week reset the default; turning the rotation on
in the same Apply that created the week types failed; M mutes for real now (Settings → Apply
used to un-mute); an impossible date (2026-11-31) in the skip-week list was silently taken as
December 1. In the widgets: a scene with no clock now ends a live settle-in; the Sketch Pad's
buttons, the music slider and the Slides checkboxes let go of keyboard focus (a later Space
used to wipe the drawing or toggle the box); Pause → Play on the tape no longer plays the old
bar over the new; the per-period Agenda refits its text; the cards' put-back shuffle is fair;
dice and coins ignore a count change mid-animation; the Noise Meter's quiet streak ignores
time in another tab; the timer's end is armed as one timeout so a hidden tab can't delay
the chime; a student un-marked mid-round goes back into the round; a stopwatch counts as a
working room for the sea; youtube-nocookie links with parameters load. In the sea: Seasonal
touches Off now also turns off the Halloween rules; motion Off ends a running act instead of
freezing it; deferred plays (a combo's second half, the gull's 3.2 s) are cleared with the
show; the spider's excursion check works past the first idle loop; the pumpkins' box no
longer takes taps meant for the board; a dolphin rule was moving the boat's spray; the sea's
memory holds five days as designed; the free-time pool respects the month; the tape handles
October ending mid-listen. Five animations that never had keyframes (the canvas fade, a new
card's spawn, the alarm's entrance, the score pop, the music bars) now do. The privacy guard
(`tools/check.sh`) also checks the settle-in message, scene names and widget labels against
what is already public, refuses roster-shaped .json/.md/.txt/.csv files, and checks every
commit about to be pushed, not only the working tree. Six new tests; 234 green.

## 7.11.4 — 2026-09-27

**A finer web, a real flock.** Croix took two of my own reservations and asked for them.
The web is now hairlines at a fifth strength with two broken strands in the outer rings,
nearly invisible — until, once a minute (every twenty seconds in wind), a glint runs out
along the spiral from the hub: the light catching the silk. The bats answer each other now:
the leader dips, the second follows it down half as far a beat late and pulls up hard, the
third barely dips and overtakes the leader in the last third, the low plodder jinks lower as
the others come down toward it, the fifth closes in on the group before it peels away — and
every bat slips a few pixels side to side on its own clock, so the spacing breathes.

## 7.11.3 — 2026-09-27

**The ghost's first vanish, where it can be seen.** The galleon enters behind the sand
pumpkins (they stand in front of the far lane), so its first cut-out at six seconds was
happening out of sight. It now cuts out at eleven seconds, in open water, and comes back at
fourteen — the same beat, now visible.

## 7.11.2 — 2026-09-26

**Wilson, to scale.** Croix: "he's massive next to the sailboat." He was more than twice
the hull. He is now the boat's size — a big pumpkin beside a small boat — and the navy rim on
his lit cuts is what keeps the face legible at that size. He still surfaces beside the boat,
still drifts away and still ends up behind the sand pumpkins.

## 7.11.1 — 2026-09-26

**Wilson.** Croix: "I really like the idea of wilson pumpkin. He was poorly implemented in
that clip." He was: he entered behind the dock, he was small and two-thirds under water, and
nothing on the board knew he was there. Now he is a character. He surfaces beside the boat
(bubbles, a ring, up with an overshoot, rolls upright, the candle catches), the gull leans
over the masthead to look down at him, and then the current takes him away while the boat's
bow dips after him once — the Cast Away beat. His own size in either lane, a navy rim on the
lit cuts so the face reads at eight metres, and the drift ends behind the sand pumpkins, where
he slips under unseen. In windy weather he still goes over in open water and the candle drowns.
He never shares the water with the ghost, the attack or the whale.

## 7.11.0 — 2026-09-26

**October 2.0.** Croix, on the first October: "I need better than that last effort. I
don't want this to be some half assed thing. I want well thought out and intelligent
designs." Two expert reviews first — an illustrator's (`docs/reviews/october-2.0-design.md`)
and a character animator's (`-animation.md`) — and then every piece redrawn to them.
The **pumpkins** are three individuals on a vine, two faces each, a squash-and-pop on a tap
that flips the face at the flattest frame, a candle that breathes when lit (unequal
breaths, one gutter), the third one nudging the vine's sprout; two load lit from the
26th, all three on Halloween. The **web** is a spun orb web with an orb weaver on its
dragline: an idle cycle with a twitch, a curl and one excursion; a tap drops it with
weight (three decreasing bounces, a turn, four tiring pulls home); a tap while it hangs
lets it go again from *there*; three re-drops a minute, then a leg twitch. The small webs
on the other cards are gone. The boat flies a **swallow-tail** on the sail's wind instead
of a black burgee. The **sea** gets five October acts under the month's own rules: a
flock of five **bats** with five rhythms (the gull leaves first), a slate-grey **ghost
galleon** that cuts in and out and hangs behind the boat with its lamp snuffed while the
boat's streamer lashes and the gull stares, a lit **castaway** pumpkin adrift that
capsizes in windy weather, a **bone fish** on the school's clock, and the **haunt**. The
director builds the month — a rumour in the first third, itself from the 12th, a lit
week from the 26th, and Halloween (the 31st or the last weekday before it: Friday the
30th this year) with the castaway greeting every period and a ghost promised to every
period's last third. Every act is fitted to the strip of sea under the full-board clock.
Eight October tests; 228 green.

## 7.10.0 — 2026-09-28

**October.** Croix: "Can you add some October theming? Like spiderwebs, pumpkins, stuff
like that" — and, given the choice, "go bigger," one real orange, small taps, all month.
A Season module sets one body class from the board's own clock for the month and clears
it on November 1 by itself; every piece hangs off that class and follows the sea's rules
(never on the stage, never over an alarm, never on a phone, still under reduced motion).
*Settings → General → Seasonal touches: Auto / Off.*

The pieces: a **spiderweb** in the clock card's top-right corner, thin navy at a third
strength, with a **spider** that lets itself down on its thread once in a long while and
drops on a tap; a **small web** in the corner of every other card; three
**jack-o'-lanterns** on the sand — the pumpkin orange is the one colour outside the
palette in the whole file — one lit and flickering, and a tap lights any of them and
changes its face (three faces, round and round); a **black pennant** on the boat for the
month; two October-only acts for the sea's director — a **flock of bats** across the
water (uncommon) and a **ghost ship** far out beyond the dune, half there, with a lamp
that won't stay lit (rare, last third of a period) — which the plan casts in October and
never otherwise; and an eleventh side on the lofi tape, **"Graveyard shift"** (a minor
turnaround, a pad, half-time brushes, a long echo, a dark tape), in the deck only while
it's October. Four tests; 224 green.

## 7.9.0 — 2026-09-28

**The rotation counts school weeks.** Croix: "it alternates by school week." A week with
no school days no longer flips Teal/Black: the Mondays of those weeks live in
*Settings → Bells → Week rotation → Weeks with no school*, any day of the week normalizes
to its Monday, and the seed carries Lake County's 2026-27 breaks (Thanksgiving Nov 23,
winter Dec 21 and Dec 28, spring Mar 22). A break week keeps the colour of the school
week before it; the next school week flips from there. A board saved before the list
existed takes the file's dates at boot (a saved empty list is respected), and the update
nudge's "Use the new bell schedule" carries them too. Under the old calendar count, every
week from Nov 30 to winter break would have been the wrong colour, and every week after
winter break the right one again by accident. Three tests; 220 green.

## 7.8.1 — 2026-09-28

**Batch C — the verify list, and the design lens's small words.** The school-hosting
mirror (`hosting/apps-script/`) left the public repo (it is with Croix; `.gitignore`
keeps it out) and the README and handoff no longer describe it. The lock pill says
"Hold to unlock" while locked; the widgets' keyboard hints ("Space rolls · R clears")
hide in the locked, room-facing view; "Bells at startup" is disabled with a note while
the week rotation is picking. One test added; 217 green. Still open, and only Croix can
answer it: whether Teal/Black alternate by calendar week or by school week across a break.

## 7.8.0 — 2026-09-28

**The math room's tools** (batch C of the audit plan — the two things Croix asked to
build out instead of cut).

**The clock owns the board.** "Yes it is empty… make my main clock a little bit bigger
now that I have more space." The default Daily Board is the clock at full width, and a
board upgraded from 7.6 gets the same: the clock grows into the retired settle card's row.
The clock's size caps grew about a third (the time to 250 px, the period line, the bell
countdown, the day chips, the date with them).

**Sketch Pad backgrounds.** A Background picker beside Clear: Blank, Grid (16 square
cells across), Dot paper, Number line (−10 to 10, every integer labelled, arrowheads),
Coordinate plane (−10 to 10 both ways, square units, light grid, navy axes, labels every
2). The background is its own layer under the ink, drawn at the card's real pixel size
so squares stay square whatever the card's shape, repainted on resize, untouched by
Clear and the eraser, and saved with the card.

**The probability kit** — a new + Add heading beside Dice, each with a session tally
because experimental-vs-theoretical is the lesson: **Coin** (1–3 coins, a flip animation,
Heads/Tails counts and the number of flips; Space flips, R clears); **Spinner** (2, 3, 4,
5, 6 or 8 equal sectors in the palette, a fixed pointer, a 3–6-turn spin with a random
offset, the result is the sector under the pointer, a per-sector tally; Space spins, R
clears; a new sector count starts the tally over); **Cards** (a shuffled 52, drawn without
replacement so the count drops — "Draw · 49 left" — or with "Put it back" on, a suit tally,
Shuffle/R resets; Space draws). **Dice** gained the same tally: per face for one die, per
total for two or three (why 7 wins), cleared by R or by changing the die count.

**Also.** The + Add menu (23 tiles under five headings) runs five columns at 1080p and six
on a 768-high screen so it never scrolls. Tests: `v78.spec.js` (6 new); 216 green.

## 7.7.0 — 2026-09-28

**The room-facing release** (batch B of the audit plan; the design-lens review's three
big asks, in the order Croix chose them).

**The settle-in is a moment of the clock.** The Settle-in card is gone. At a bell the
clock card takes the stage and *becomes* the count — "Find your seat · 30 · seconds" —
or, at the day's first bell, the flag alone; runs the routine exactly as before (the
swelling ticks, the soft note, the consequence spell, per-period seconds, the Pledge
minutes); hands off to a Slides card; and the face comes back. Between bells the clock is
just the clock — no "AT THE BELL 30s" stale instruction on 40% of the wall all period.
While it runs, Space restarts it and R stands it down. Its settings moved to **Settings →
Bells → Settle-in at the bell** (on/off, seconds, message, flag on/minutes, seconds by
period). A board opened from an older file keeps its card's settings (migrated into
`bell.settle`); a board whose owner had removed the card gets the routine off. A scene
needs a clock to run it. The default Daily Board is the clock (58%) with the right of the
board left to the teacher.

**One chrome bar.** The navy header is gone: the date is on the clock (with the SIM badge
on a simulated clock); Settings is a dock pill (its coral dot is still the store's health
light); Home, Sound and Fullscreen live under the dock's new ⋮ with the brand. The board
gained the header's height. On the landing page the dock keeps only Settings and ⋮.

**The landing page asks only when there is a question.** When the week rotation already
picked the week (or there is only one week type, or no bells), the board opens straight
away and says hello in one line — "Good morning, Mr. Shaffer · Black Week · tap anywhere
for sound" — which the first tap takes away. The sound nudge is real: the page has no
gesture until you tap, and the settle-in's ticks need one. Rotation off with two week
types still asks. Home (H, or ⋮ → Home) opens the page any time; the TODAY row lives
there as before.

**Also.** A long press on the drifting boat now captures the pointer (the hold survives
the drift); the version nudge is a box, not a circle, on a phone. Tests: `v77.spec.js`
(6 new) and the settle/Pledge/landing tests rewritten for the moment model; 210 green.

## 7.6.0 — 2026-09-28

**Robustness, no visible change.** Batch A of the audit round's plan (`docs/reviews/audit-2026-09-27-*`);
the settle-in-as-a-moment and the one chrome bar are 7.7, the sketch backgrounds and the
probability kit are 7.8.

**A scene switch keeps a running timer.** A timer or stopwatch that is counting rides along
to the next scene as a floated card, still counting, and is handed back to its own scene on
return (never duplicated, never written into the other scene's config). Idle cards are
dropped as before. Stopwatches gained `running()` for this.

**The timer face paints at 10 Hz.** The ring and tide faces used to repaint every animation
frame (60 style + layout passes a second on the Chromebox); they now paint at most ten
times a second, and the tide is a `transform: scaleY()` instead of a height, so it never
forces layout.

**Absent marks are for today.** The board runs for weeks without a reload; a mark made
Tuesday no longer skips that student on Wednesday — the marks are keyed to the (simulated)
calendar date and clear at midnight.

**☆ names a deck in a row of ours.** The deck library's `window.prompt` (a system dialog the
panel draws off-theme, off-keyboard and sometimes not at all) is replaced by an inline
"Name this deck" row: Save / Enter keeps it, ✕ / Escape drops it, the ✎ row folds it away.

**Ink draws incrementally.** Finished strokes live on an offscreen copy; a pen move draws
one new segment (the highlighter, translucent, repaints only its own stroke), so the pen
no longer lags more the longer the lesson (98 ms a move at 150 strokes, per the adversarial
audit). Undo, Clear and a resize rebuild once.

**Small things.** The scoreboard sanitizer filters junk entries *before* it takes the first
four (a junk entry used to cost a real team its place); the bathroom-closed pill is sand,
not coral (coral is for alarms); the alarm says "Tap anywhere to dismiss". The Pledge flag
was measured centred at three viewports (the review's "runs past its right edge" did not
reproduce) — left alone. 204 tests.

## 7.5.1 — 2026-09-27

**The audit round.** Four reviews of the whole project (`docs/reviews/audit-2026-09-27-*`):
an engineering audit, an adversarial rebuttal of it, a design review through the
"whole product" lens, and a technical review through the "read every line" lens. This
release is their evening one.

**Fixed: the blank timers.** 7.5's sea styling used an unscoped `.ring` class that matched
the timer's ring face, so every Ring timer, the Next Bell widget and the ghost timer over
a staged deck rendered invisible. Every sea effect class is scoped under `#sea` now, and a
test checks the faces are painted, not just present.

**The strips (Croix: "We all know it's a clock").** Locked (teaching): no title strip at
all — the card is its content, 30 px taller; a custom name shows as a small caption inside;
⛶ Stage stays as a faint round button at the top-right that brightens and says "Stage" for
four seconds when the card is tapped. Unlocked (editing): a slim neutral handle band with a
grabber mark, the label only for custom names, the icons on 44 px hit boxes. The per-type
strip colours are retired.

**Data safety.** An unreadable device copy is quarantined (`deckhand.config.bad-<time>`),
never seeded over; a board saved by a newer release makes an older file read-only with a
banner (an old Export can no longer overwrite the current board); a save from another
window suspends this one with a banner; the store is read even when the write probe fails
(a full quota no longer looks like data loss), and a blocked store shows the coral dot at
once. Settings is behind the lock (the lock pill nods). `#setResetBtn` — the timer's legacy
`resetBtn` id no longer shadows Settings' reset (the armed "Really replace…" state landed on
the timer's button). `check.sh` refuses free text (notes, agenda, teams, tally, titles, the
saved-deck library); `push.sh` stages an allowlist, never `-A`; `serve.js` binds loopback
and refuses dotfiles.

**In the room.** The alarm leaves a deck's fullscreen before it rings (it sat behind the
video). The settle-in skips Lunch, re-baselines when the TODAY row changes (switching to
Wednesday times mid-class started a count; undoing it fired the Pledge), and a bell behind
the landing page opens the board. Alarm text is navy on coral (8:1; white was 2.47:1).

**The sea and the tape.** The boat's mast, not its left edge, is the phase reference. The
back wave layer is three wavelengths wide (it had a seam). The director's memory excludes
today (a reload mid-period re-planned the show). The Rhodes tremolo is its own gain stage
(notes decayed to a plateau and clicked); the pluck answer is an octave down (a "third"
was three semitones); Brushes runs a diatonic progression (its motif clashed with the
borrowed iv); bass is a triangle (a panel's speakers can't play a 40 Hz sine); the chime
never ramps to 0 (it threw).


**Sea 2.0.** Built after a three-part review (`docs/reviews/sea-2.0-*.md`) and written up
in `docs/SEA.md`. The water is three travelling wave layers with periods by deep-water
dispersion; the boat rides them phase-locked by geometry (heave and pitch on the swell's
clock, so the hull's waterline never changes), with foam on the crests and calm / breezy /
windy weather drawn per class period. Every creature was redrawn as a proper silhouette
(the whale is a humpback now, with a fluke that opens on the dive), the boat grew a bow, a
forestay and a burgee, and every act was retimed against the twelve principles. New: a
gull that lands on the masthead and sits — and leaves first when something loud is coming;
a dolphin pair on one arc (a sine and a cosine), and the chase (the skipper, then the
dolphins). The attack has a story: bubbles, a periscope look, the slither, the rear, ONE hit
with spray off the sail and the boat shoved, a MISS into the water, a look at the room, a
head-first dive, a victory flick of the burgee. The whale has an act: footprint, surface,
spouts, the late fluke, gone, bubbles, the breach, the splash, the ripple reaching the boat,
a wave goodbye. The pennant hoists in hitches and pops back up once on the way down. The
paper boat sinks in windy weather.

**The director.** Each class period gets a setlist from a generator seeded by the date and
the period (deterministic, testable, different for every class): a greeting 45 s after the
bell, ten minutes of hush, rares only in the last third, nothing in the last three minutes,
commons only while a timer runs, the attack only after a serpent sighting, and a memory of
what each period has seen. A tap hops the boat at once and answers with a show (with a
one-minute cooldown); a 1.5 s long press queues the next rare. Settings → Sea weather:
varies / always calm. `tools/aquarium.html` plays any act on demand.


**The sea, with depth.** The front wave now heaves and sways, and the boat heaves on the
same clock, so its hull rides the swell instead of sinking under it. Visitors pass in
two lanes: far (small, behind the boat) or near (large, in front) — the buoy, the
turtle and the paper boat pick a lane per show. The boat grew a mast, a waterline
stripe and a little wake.

**The visitors.** The school of fish swims head-first and stays under the waterline
(it was crossing the sand dune tail-first). The message-in-a-bottle is gone; a paper
boat folded from a ruled worksheet drifts by instead. The serpent glides head-first.
The ATTACK slithers in from the right edge over eight seconds, head low and coils
rolling, then rears up behind the sails, strikes twice (the boat lurches on the first)
and goes under — sixteen seconds. The whale has an act: it surfaces heading left,
spouts twice, arches and dives fluke-up, then breaches nose-first and lands in a splash.


**Nine more sides on the tape.** The lofi tape had four sides that shared one e-piano
and one beat; it has ten now, each with its own key, tempo, progression, motif, voice
(e-piano, glass rhodes, kalimba pluck, pad), drum feel (boom-bap, halftime, brushes,
bossa, none) and echo. Side A is the original, untouched. The first listen walks the
sides in order; after that they shuffle. A **Next ›** chip skips to another side
without a gap, live while locked.


**The Pledge, take two.** At the day's first bell the flag now has the screen to
itself — no count, no words — with a fabric ripple and a slow sway; when its minutes
are up, the slides. It keys off the day's *first block*, so on a reversed (Black) week
it flies for 6th at 9:20 and never for 1st at 3:07.

**Seconds by period.** The settle-in's ✎ row has a box per bell period; a number there
overrides the default for that class only (blank = default). The armed readout shows
the figure for whichever class is in the room.

**The pennant.** Now and then the boat runs up a "Mr. Shaffer Rules" pennant (it reads
the greeting name), lets it fly for twenty seconds, and hauls it down. A boat tap can
summon it.

**Ink.** *Draw* (dock pill, the stage bar, or **D**) puts a transparent drawing layer
over everything — the board or a staged deck — with a floating palette: six pens
including a highlighter, three widths, eraser, undo, clear. *Done* folds the palette
and keeps the ink so you can keep working underneath it; Escape does the same.
Session-only.

## 7.1.0 — 2026-09-26

The week-of-notes release (Croix's notebook, Sep 21–25).

**Bells.** A TODAY row on the home screen: *Regular times* / *Wednesday times* / *Custom
day…* — run the Wednesday schedule on any day, or build a one-off day in a touch editor
(rows of label + time pickers, start from a schedule, shift all ±5, no text syntax).
Dated, so it expires by itself; a custom day runs even with No bells picked. The same
row editor replaces the schedule textareas in Settings ("Edit as text" keeps them).

**Note widget → rich text.** Bold, italic, underline, six colors, four fonts, bullets,
alignment, per-selection A+/A−, and whole-note sizes S/M/L/XL/Fit. Base type is much
bigger (students couldn't read it) and notes spawn at 40×60%. Stored as sanitized HTML
(allowlisted tags, validated inline styles — sanitized on every load and commit; hostile
markup is inert); old `# / - / 1)` notes convert once.

**Noise game.** *Strike after* ½/1/2/3 s (was a fixed 2 s), strikes repeat while the
room stays loud, and a per-period tally for the day shows under the strikes.

**Slides card.** Big paste box + Load in the empty state; ☆ saves the showing deck to a
library of up to 8 (chips in the ✎ row); *Stage only* hides the card on the board and
gives it a ▶ chip in the dock — the settle-in still hands off to it at the bell, and
Exit puts it away. Iframes carry `allow="fullscreen *; autoplay *; …"` so a YouTube
video inside an embedded deck can go fullscreen.

**The Pledge.** At the day's first bell the settle-in shows the flag with the count,
holds the stage after the count for N minutes (default 2, ✎ row), then hands off to
the slides.

**The sea.** The boat sways (3 s heel on the rig; the 45 s drift stays). Four new
visitors — turtle, a darting school, a message in a bottle, and the ATTACK: the
serpent surfaces behind the hull, strikes the sails twice, the boat lurches. A tap on
the boat favors it.

**Design pass.** Settings is a tabbed preferences panel (General · Bells · Timer ·
Rosters · Schedules · Device) with one field grid, 48 px controls, and a fixed footer;
the + Add menu is icon tiles with descriptions; the scene manager and ⏱ preset menu are
sheets in the same language.

## 7.0.0 — 2026-09-25

**Persistence.** The board autosaves to the device (localStorage `deckhand.config`) —
layout, bells, rosters — and the device copy wins at boot over the file's baked block.
"Download configured copy" became **Export a copy** (backup / move to another machine);
new **Use this file's settings** (two-tap reset to the baked config); a one-time update
nudge when a newer release opens over an older device copy, with "Use the new bell
schedule". The coral dot on Settings now means only "saving failed — export".

**Rosters from the Seating Chart.** Settings → Class Rosters → *Import from Seating Chart*
(same-machine device store) or *Import a Seating Chart backup…* (its JSON export).
Names land by period number; Apply keeps them.

**Fixes.** Unknown `schemaVersion` now shows the corrupt-config banner and disables
export instead of silently booting defaults with export live. A malformed `#t=` hash
no longer takes the whole board down. The YouTube card goes quiet under the landing
page like the Slides card. A manual week-chip override expires at the date change
("overrides for the day" is now true). One throwing widget no longer aborts the whole
scene. Bell-schedule lists refuse a 21st block at Apply (matching what reload keeps);
the noise game never writes a 13th record. A finger sliding off after a completed
hold-to-unlock no longer eats the next Lock tap. YouTube channel/user URLs are rejected
cleanly instead of framing a blank page; `youtube-nocookie` URLs must be the embed player.

**Design.** Settings' action row is sticky (it sat below the fold at 1080p). Contrast
pass: end-of-class warning, settle-in states, settings errors and the selected-widget
outline are all navy-on-coral or teal now (turquoise-on-white was 1.64:1, coral-on-white
2.47:1). Header, dock and menu pills grew to ≥40px. Dynamic widgets carry accessible
names, iframes have titles, the dock is a `nav`, popovers are groups, the bell line is a
live region. Last off-palette colors tokenized; four dead v5 rules removed.

**Name.** The release file is `Deckhand.html` (version-free); `Deckhand_v6.html` and `index.html` forward to it, and Export writes `Deckhand.html`. The header badge reads the real version.

**Repo.** Test suite ported to `@playwright/test` (feature files, fresh context per test,
parallel, traces on failure, `touch` and `http` projects). GitHub Actions runs the
privacy guard and the suite. `tools/check.sh` refuses to push a configured copy.
`tools/push.sh` keeps the token out of argv. Old versions → `archive/`, screenshots →
`screenshots/`, handoff → `docs/`. LICENSE (MIT), `.nojekyll`, playwright declared.

## 6.33.0 — 2026-09-20
YouTube library 8 categories / 39 entries; roster privacy rail; GitHub Pages hosting.

## 6.x — Aug 31 – Sep 20, 2026
Widget canvas with scenes (6.0) → rosters/picker/groups (6.2) → text, dice, scoreboard,
work mode (6.3) → QR, noise meter, sketch (6.4) → Slides embed (6.5) → scene manager,
per-period decks (6.6) → focus mode (6.7) → noise game (6.8) → pin (6.9) → countdown,
tally, agenda (6.10) → hardening, teaching-day, design passes from the triple review
(6.11–6.13) → stage mode, ghost timers, ⏱ menu (6.14–6.17) → the sea (6.18–6.21) →
classroom-failure fixes (6.22) → settle-in routine (6.23–6.24) → music + YouTube
(6.25–6.28) → settle-in default, ticks, soft chime (6.29–6.32).

## 5.x — Aug 30–31, 2026
Real 2026-27 bell schedule, week rotation, day strip, visual timers, next-class
countdown, bathroom window, warnings.

## 1–4 — Aug 2026
Clock + preset timer → module architecture → config core, settings, download-copy,
bell engine → landing page.
