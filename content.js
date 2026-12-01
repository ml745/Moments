/* Extra teaching content for each moment, written in our own words.
   hook: thumbnail text (*word* is highlighted). icon: Lucide icon name (ISC licence).
   story: narration for the animated story, one line per scene.
   why: the reason it works. ex: real-life situations [where, what to do].
   quiz: a situation to answer before you're told (retrieval practice). tryit: today's mini challenge. */
const EXTRA = {
  "ve-highlight": {
    hook: "Stop asking *How are you?*", icon: "sparkles",
    story: [
      "Five hundred strangers. One job: find the opening question that actually makes people light up.",
      "Researchers tested opener after opener at speed-networking events. “How are you?” lost every time. It’s autopilot. You get “fine”, and the conversation dies.",
      "The winner was simple: “What was the highlight of your day?”",
      "It’s not too deep and not too shallow, and it makes the other person’s brain go looking for something good. They feel good, and they link that feeling to you.",
      "So next time, skip “How are you?” and ask about the highlight."
    ],
    why: "Scripted questions get scripted answers. A question people haven’t heard a thousand times breaks the script, and asking for something positive puts them in a good mood while they’re talking to you.",
    ex: [["At work on Monday", "Instead of “Good weekend?”, try “What was the best bit of your weekend?”"],
         ["On a date", "“What’s been the highlight of your week so far?” gets a story, not a status update."],
         ["Meeting a friend’s friend", "Follow up their answer with “Oh, how did that happen?” and let them tell the story."]],
    quiz: { s: "You meet someone new at a party. Which opener is most likely to start a real conversation?",
      o: ["“So, where are you from?”", "“What was the highlight of your day?”", "“How are you doing?”"], a: 1,
      x: "Fact questions and “How are you?” get autopilot answers. A highlight question makes them search for something good to tell you." },
    tryit: "Use the highlight question on one person today, even someone you already know."
  },
  "oz-names": {
    hook: "Never forget a *name*", icon: "id-card",
    story: [
      "Someone tells you their name. Three seconds later, it’s gone. Sound familiar?",
      "Mentalist Oz Pearlman says that’s not a memory problem. While they were saying it, you were busy planning what you’d say next. You never heard it in the first place.",
      "His fix is “listen, repeat, reply”. Really listen. Say the name straight back: “Nice to meet you, Priya.”",
      "Then hang a hook on it: how it’s spelled, something they’re wearing, or someone you already know with the same name.",
      "You didn’t forget their name. You never heard it."
    ],
    why: "Memory needs attention first. Saying the name aloud is a quick retrieval, and the hook links the new name to something you already know, which is how memory champions remember long lists.",
    ex: [["First day at a new job", "“Hi, I’m Sam.” “Sam, great to meet you. Sam like my cousin.” Now Sam is linked to your cousin."],
         ["A group introduction", "Pick one person at a time. Say each name back and picture something about them."],
         ["You already forgot", "Say it straight away: “Sorry, I was so busy saying hi that I missed your name.” It’s honest and it works."]],
    quiz: { s: "Why do most people forget a name seconds after hearing it?",
      o: ["Their memory is bad", "They were thinking about what to say next, so they never took it in", "Names are hard to remember"], a: 1,
      x: "It’s an attention problem. If you never really listened, there’s nothing to remember." },
    tryit: "Next time you meet someone, say their name back in your first sentence and pick one hook."
  },
  "oz-spielberg": {
    hook: "What *Spielberg* did", icon: "star",
    story: [
      "Oz Pearlman finally gets to meet Steven Spielberg. He has a hundred questions ready.",
      "He doesn’t get to ask one of them. Spielberg spends the whole conversation asking about Oz: his life, his tricks, how he got started.",
      "Oz walks away feeling like the most interesting person in the room, and he remembers Spielberg for it.",
      "The lesson: the most interesting person in the room is usually the most interested one.",
      "Give people your full attention, and ask something better than “So what do you do?”"
    ],
    why: "People enjoy talking about themselves; brain scans show it activates reward areas. Whoever makes someone feel interesting gets remembered warmly.",
    ex: [["Networking event", "Ask three follow-up questions before you talk about yourself at all."],
         ["Meeting your partner’s family", "Ask Dad about something he’s proud of, then really listen."],
         ["Job interview", "Ask the interviewer what they enjoy most about working there. People remember how you made them feel."]],
    quiz: { s: "You want someone to leave a conversation with a great impression of you. What works best?",
      o: ["Tell your best stories", "Ask about them and keep following up", "Show what you know about their field"], a: 1,
      x: "Being interested beats being interesting. Spielberg did exactly this, and Oz never forgot it." },
    tryit: "In your next conversation, ask at least three follow-up questions before you share anything about yourself."
  },
  "oz-notes": {
    hook: "The *2-year* compliment", icon: "notebook-pen",
    story: [
      "Oz meets you at a party. Two years later he asks how your daughter Mia’s football is going. You feel like he’s magic.",
      "It isn’t magic. Straight after meeting people, he types the details into his phone: names, kids, favourite things, funny moments.",
      "Here’s the twist: the longer the gap, the bigger the effect.",
      "Remembering someone’s favourite colour the next day is nothing. Remembering it two years later is unforgettable.",
      "A remembered detail is a coupon that gets more valuable the longer you hold it."
    ],
    why: "Being remembered feels like being valued. Because most people forget, a detail recalled after a long gap feels like proof that they mattered to you.",
    ex: [["After meeting a client", "Note their kids’ names and their next holiday. Ask about it next time."],
         ["A friend mentions an interview", "Put a reminder for the date and text “How did it go?”"],
         ["Birthdays", "Note what they said they wanted months ago, not what you think of the week before."]],
    quiz: { s: "When does remembering a small personal detail have the biggest effect?",
      o: ["The next day", "Right away, in the same conversation", "Months or years later"], a: 2,
      x: "The longer the gap, the more it surprises people, so it feels more meaningful." },
    tryit: "Make a note in your phone tonight with one detail about someone you talked to today."
  },
  "ve-talk": {
    hook: "Do *you* talk too much?", icon: "timer",
    story: [
      "Almost everyone has worked with someone who talks too much. In one survey, 95% said they had.",
      "So how do you know it isn’t you?",
      "Vanessa Van Edwards says a natural turn is about 15 to 45 seconds. Record yourself on a call and time it.",
      "Then watch for “the open fish”. When the other person’s mouth opens like they’re about to speak, they want a turn. Stop and hand it over.",
      "If their mouth opens, it’s their turn."
    ],
    why: "Conversation works like a game of catch. Long monologues stop the other person playing, so they switch off, even if what you’re saying is interesting.",
    ex: [["Telling a story at dinner", "Pause after the setup and let someone react before you finish."],
         ["Team meeting", "Make your point in under 45 seconds, then ask “What do you think?”"],
         ["On a phone call", "If they keep saying “yeah… yeah…”, they’re waiting to talk. Wrap up."]],
    quiz: { s: "Your friend’s mouth opens slightly while you’re mid-story. What does it most likely mean?",
      o: ["They’re surprised", "They want to speak", "They’re bored"], a: 1,
      x: "That’s the open fish: a sign they want a turn. Let them in." },
    tryit: "In one conversation today, keep each of your turns under 45 seconds."
  },
  "ve-voice": {
    hook: "Voice notes *ruin* this", icon: "audio-lines",
    story: [
      "You send a three-minute voice note. It feels like a chat. It isn’t.",
      "Nobody can jump in. You talk as long as you like, and the person listening is probably doing something else.",
      "Vanessa Van Edwards calls it a monologue, not a conversation.",
      "Her worry: the more we swap live chat for voice notes, the weaker our back-and-forth muscle gets, and the harder real conversation feels.",
      "A voice note isn’t a conversation. It’s a monologue."
    ],
    why: "Conversation is a skill made of tiny turns: reacting, interrupting and building on each other. Like any skill, it fades when you stop practising it.",
    ex: [["A friend sends a long voice note", "Call them back instead: “Easier to just chat, got 5 minutes?”"],
         ["Planning something with a group", "A quick call often solves in two minutes what voice notes drag out for a day."],
         ["Feeling awkward on calls", "Practise with short calls to people you’re comfortable with first."]],
    quiz: { s: "Why might lots of voice notes make real conversations feel harder?",
      o: ["They take too long", "You never practise the back-and-forth", "People don’t listen to them"], a: 1,
      x: "Voice notes are one-way, so the turn-taking muscle doesn’t get used." },
    tryit: "Swap one voice note or text thread for a short live call today."
  },
  "oz-lucky": {
    hook: "Make *no* impossible", icon: "clover",
    story: [
      "A 14-year-old magician walks up to a restaurant table. Most kids would ask “Do you want to see a trick?” and most tables would say no.",
      "Oz never asked that. He opened with: “Did you hear why it’s your lucky night?”",
      "You can’t answer that with yes or no. You just want to know.",
      "Then he added that the owner brought him in as a treat. That’s social proof, and it tells them it’s free. There was nowhere left to say no.",
      "Ask an open, positive question, and leave no place to say no."
    ],
    why: "Yes-or-no questions make it easy to refuse. An intriguing open question sparks curiosity, and social proof (“the owner arranged this”) lowers suspicion.",
    ex: [["Asking friends out", "Not “Want to do something Saturday?” but “Guess what I booked for Saturday?”"],
         ["Pitching an idea at work", "Not “Can I show you something?” but “What would you do with an extra hour a week?”"],
         ["Getting your kids to help", "Not “Can you help?” but “Which job do you want, plates or cups?”"]],
    quiz: { s: "You want a friend to try a new climbing gym. Which opener follows Oz’s rule?",
      o: ["“Do you want to come climbing?”", "“Guess what my friend got us free passes for?”", "“Would you maybe be up for trying climbing?”"], a: 1,
      x: "It’s open, it’s positive and it uses social proof. There’s no easy place to say no." },
    tryit: "Turn one yes-or-no request today into an open, curious question."
  },
  "oz-lies": {
    hook: "Spot the *lie*", icon: "eye",
    story: [
      "Everyone wants a lie-detecting trick: a look to the left, a touch of the nose. Oz says forget it. There’s no universal tell.",
      "A real lie detector starts by recording how you look when you tell the truth. That’s your baseline.",
      "Do the same with people you know: how much detail they usually give, how fast they talk, their rhythm.",
      "Then watch for a change from their own normal. That’s the signal.",
      "Learn what their truth looks like first. A lie shows up as a change."
    ],
    why: "Lying takes extra mental effort, and that effort shows up differently for each person. Comparing someone to themselves, not to a rule, is what makes the change visible.",
    ex: [["Your teenager’s weekend story", "They usually give loads of detail. Today it’s three words. That’s worth a gentle question."],
         ["A colleague’s update", "They normally talk fast and confidently. Today they’re slow and vague."],
         ["A stranger", "You don’t have a baseline, so don’t trust any “tell” you’ve read about."]],
    quiz: { s: "What’s the most reliable way to notice someone might be lying?",
      o: ["They look away", "They change from how they normally act", "They touch their face"], a: 1,
      x: "There’s no universal tell. Look for a change from that person’s own baseline." },
    tryit: "Pick one person you see daily and notice their normal pace and detail level."
  },
  "jf-repair": {
    hook: "Love dies *quietly*", icon: "heart-crack",
    story: [
      "Most people think relationships end with one big blow-up. Trial lawyer Jefferson Fisher sees something different.",
      "They end with a hundred small moments where repair could have happened and didn’t.",
      "A sorry you held back. A feeling you called stupid. A “whatever” instead of a hug.",
      "Validating someone isn’t weakness. It’s repair. Try “I can see why you’d feel that way.”",
      "It’s the hundred small repairs you skip, not one big failure."
    ],
    why: "Small hurts add up. Relationship researchers find that couples who repair quickly, even clumsily, stay together far more often than couples who never fight.",
    ex: [["You snapped at your partner", "Ten minutes later: “Sorry, that came out harsh. Long day, not your fault.”"],
         ["A friend is upset about something small", "Don’t say “It’s not a big deal.” Say “I get why that annoyed you.”"],
         ["Parent and teen", "“I can see why you’d feel that way” before any “but”."]],
    quiz: { s: "According to Fisher, what usually ends relationships?",
      o: ["One big betrayal", "Lots of small moments where nobody repaired things", "Money problems"], a: 1,
      x: "It’s the build-up of skipped repairs: unsaid sorries and dismissed feelings." },
    tryit: "Repair one small thing today with a quick sorry or “I get why you felt that.”"
  },
  "jp-cards": {
    hook: "Stop *fixing* it", icon: "ear",
    story: [
      "Your partner says they’re upset. Your instinct is to fix it, fast.",
      "Jordan Peterson says don’t, not yet. Being upset often starts as a vague sense that something’s wrong.",
      "Let them lay out everything that might be wrong, even the parts about you.",
      "Once it’s all on the table, most worries fall away on their own, and you both see the real problem.",
      "Listen until the real problem shows up. Fix too early and you fix the wrong thing."
    ],
    why: "People often don’t know what’s really bothering them until they’ve said it aloud. Talking it through sorts it out, and jumping in with solutions cuts that off.",
    ex: [["Friend venting about work", "Ask “What else?” twice before giving any advice."],
         ["Partner says “I’m just stressed”", "“Tell me everything that’s on your mind, I’m not going to fix anything yet.”"],
         ["Customer complaint", "Let them finish fully. The first complaint is often not the real one."]],
    quiz: { s: "Someone you love is upset but can’t say exactly why. What should you do first?",
      o: ["Suggest solutions straight away", "Let them list everything that might be wrong", "Change the subject to cheer them up"], a: 1,
      x: "Get it all out first. The real problem often only shows up at the end." },
    tryit: "Next time someone vents, ask “What else?” before offering any advice."
  },
  "jf-right": {
    hook: "You don’t *owe* a reply", icon: "hand",
    story: [
      "Someone comes at you fast and heated. You feel the pull to fire back.",
      "Jefferson Fisher says being right is overrated.",
      "You don’t have to agree with someone to understand them, and you don’t owe them an opinion back.",
      "If they talk fast, you talk slow. You decide whether to respond and how.",
      "“I don’t need to agree with you to understand you.”"
    ],
    why: "Arguments speed up because each person mirrors the other. Slowing your pace and choosing not to answer every point breaks that loop.",
    ex: [["A heated family dinner", "“I hear you. I see it differently, but I understand why you think that.” Then move on."],
         ["An angry message", "Wait an hour. You don’t owe a reply at the speed they wrote it."],
         ["A colleague pushing back", "Slow down, lower your voice, ask “What’s most important to you here?”"]],
    quiz: { s: "Someone is arguing with you fast and loudly. What does Fisher suggest?",
      o: ["Match their energy so you’re taken seriously", "Slow down and remember you don’t have to reply to everything", "Prove them wrong with facts"], a: 1,
      x: "You control whether and how you respond. Slowing down takes the heat out." },
    tryit: "In your next disagreement, say “I understand” before anything else."
  },
  "jp-conflict": {
    hook: "Silence makes it *worse*", icon: "bomb",
    story: [
      "Jordan Peterson calls himself a very agreeable person, the type who hates conflict.",
      "But he still raises problems early. Why? Because conflict delayed is conflict multiplied.",
      "Every week you sit on it, it grows, and it brings friends.",
      "Put it on the table, work it through to the bottom, fix it, and move on, so you don’t have the same fight again. You can pick a good time to do it.",
      "Conflict delayed is conflict multiplied."
    ],
    why: "Unresolved issues don’t fade. They collect resentment and get tangled up with new issues, so a small fight later becomes about everything.",
    ex: [["Housemate never cleans", "Say it in week one, calmly, not in month six, furious."],
         ["Partner’s habit bugs you", "“Can we talk about something small tonight, before it becomes big?”"],
         ["At work", "Raise a worry about a deadline on day one, not the day before."]],
    quiz: { s: "Something small your partner does annoys you. What does Peterson recommend?",
      o: ["Let it go to keep the peace", "Raise it early and fix it properly", "Wait until it happens a lot"], a: 1,
      x: "Delayed conflict grows. Deal with it early, at a good time, and finish it." },
    tryit: "Name one small thing you’ve been avoiding, and set a time to raise it this week."
  },
  "jp-script": {
    hook: "Ask *this* after a fight", icon: "message-square-quote",
    story: [
      "After a fight, most of us replay what we should have said. Jordan Peterson suggests asking them instead.",
      "The question: “If I’d said what you wanted in that moment, what would I have said?”",
      "Then say it. Even if it feels fake the first time.",
      "Now you both have a script for next time, and it gets better with practice.",
      "Ask what they wish you’d said, then say it."
    ],
    why: "It turns a vague hurt into a clear, doable request. Saying the words, even awkwardly, shows you’re willing, and that matters more than getting it perfect.",
    ex: [["After an argument with your partner", "“What did you need to hear from me then?” Then say it."],
         ["A friend felt let down", "“What would’ve been the right thing for me to say?”"],
         ["At work with your boss", "Same rule: bring a solution, not just a problem."]],
    quiz: { s: "After an argument, what question does Peterson suggest?",
      o: ["“Why did you get so upset?”", "“What would you have wanted me to say?”", "“Can we just forget it?”"], a: 1,
      x: "It gives you a script you can use, and saying it shows you’re trying." },
    tryit: "Think of a recent tense moment. Ask the person what they wish you’d said."
  },
  "jf-grief": {
    hook: "Never say *let me know*", icon: "soup",
    story: [
      "Someone you care about is grieving. You say “Let me know if you need anything.” It feels kind.",
      "Jefferson Fisher says it actually hands them a chore.",
      "Now they have to work out what they need, reach out and ask. Almost nobody ever does.",
      "It’s easier for you and harder for them. Instead, offer something specific, like dropping food round on Thursday.",
      "Don’t make a hurting person do the asking."
    ],
    why: "People in pain have little energy to make decisions or ask for help. A specific offer removes the effort, so they can just say yes.",
    ex: [["A friend lost a parent", "“I’m dropping dinner round Thursday at 6. Any food you can’t eat?”"],
         ["A colleague is going through a breakup", "“I’ll cover your Friday report, just send me the file.”"],
         ["A new parent", "“I’m coming Saturday to walk the dog. What time suits?”"]],
    quiz: { s: "A friend just lost someone. What’s the most helpful thing to say?",
      o: ["“Let me know if you need anything.”", "“I’m bringing dinner Thursday, any allergies?”", "“I know exactly how you feel.”"], a: 1,
      x: "A specific offer removes the chore of asking. They only have to say yes." },
    tryit: "Turn one vague offer of help into a specific one this week."
  },
  "jc-two": {
    hook: "Just *2 minutes*", icon: "hourglass",
    story: [
      "A man joins a gym. For six weeks, he goes every single day and never stays longer than five minutes.",
      "Sounds pointless? James Clear says he was mastering the most important part: showing up.",
      "The two-minute rule: shrink any habit to something that takes two minutes. “Read 30 books a year” becomes “read one page”.",
      "Once showing up is automatic, then you make it bigger.",
      "A habit has to exist before it can be improved."
    ],
    why: "Starting is the hardest part. Making the first step tiny removes resistance and builds identity (“I’m someone who goes to the gym”), and you can grow from there.",
    ex: [["You want to run", "Just put on your trainers and step outside. That’s it."],
         ["You want to journal", "Write one sentence before bed."],
         ["You want to learn a language", "Open the app and do one exercise."]],
    quiz: { s: "You want to start meditating. What does the two-minute rule suggest?",
      o: ["Commit to 20 minutes a day", "Sit for one minute after breakfast", "Wait until you have a free weekend"], a: 1,
      x: "Make it tiny so you actually start. Getting the habit going comes before getting good at it." },
    tryit: "Pick one habit you keep putting off and do the two-minute version today."
  },
  "jc-hats": {
    hook: "Hat or *tattoo*?", icon: "scale",
    story: [
      "Some decisions are like hats. You try one on and take it off. Easy to undo, so decide fast.",
      "Some are like haircuts. You live with it for a month or two. Still fine.",
      "And some are tattoos: permanent. Those deserve real thought.",
      "James Clear’s point: most of our decisions are hats and haircuts, but we agonise over them like tattoos.",
      "Most decisions are hats and haircuts. We treat them like tattoos."
    ],
    why: "Overthinking decisions you can undo costs time and energy and delays learning. Sorting decisions by how reversible they are tells you how much thought each one is worth.",
    ex: [["Choosing a restaurant", "Hat. Pick one in 30 seconds."],
         ["Trying a new job role internally", "Haircut. You can switch back in a few months."],
         ["Moving abroad or having kids", "Tattoo. Take your time."]],
    quiz: { s: "You can’t decide between two gym classes and they both let you cancel anytime. What kind of decision is it?",
      o: ["Hat: decide fast and learn", "Tattoo: research carefully", "Haircut: wait a month"], a: 0,
      x: "It’s easy to undo, so just pick one and learn from it." },
    tryit: "Make one decision you’ve been stuck on today, if it’s a hat."
  },
  "jc-stack": {
    hook: "*After* I… I will…", icon: "link",
    story: [
      "You already have dozens of habits you never think about: making coffee, brushing your teeth, getting into bed.",
      "James Clear, borrowing from Stanford’s BJ Fogg, says to use them as hooks.",
      "Habit stacking: “After I make my morning coffee, I will meditate for 60 seconds.”",
      "One reader checked his budget every time he made a protein shake. Once one sticks, chain the next one on.",
      "After I do what I already do, I will do the new habit."
    ],
    why: "Existing habits are reliable triggers. Linking a new behaviour to one gives you a clear when and where, which is the main reason new habits fail when it’s missing.",
    ex: [["Fitness", "After I brush my teeth at night, I’ll do 10 squats."],
         ["Relationships", "After I sit down for dinner, I’ll ask everyone their highlight of the day."],
         ["Learning", "After I get on the bus, I’ll open this app."]],
    quiz: { s: "Which is a proper habit stack?",
      o: ["“I’ll read more this year.”", "“After I pour my coffee, I’ll read one page.”", "“I’ll read when I have time.”"], a: 1,
      x: "A stack names an existing habit as the trigger and a specific new action." },
    tryit: "Write one sentence: “After I ___, I will ___.” Do it tomorrow."
  },
  "oz-tomorrow": {
    hook: "*Tomorrow* you won’t care", icon: "calendar-clock",
    story: [
      "There’s a task you’re dreading. Rate the dread from 1 to 10.",
      "Now do it. Then set an alarm for 24 hours later.",
      "When it goes off, rate how you feel about it now. Oz says it’s almost always close to nothing.",
      "Prove it to yourself a few times and you can skip ahead: “I’ll feel nothing about this tomorrow, so I’ll do it now.”",
      "Ask how you’ll feel about it tomorrow. Usually, nothing."
    ],
    why: "We overestimate how bad future feelings will be (psychologists call it affective forecasting). Collecting your own proof retrains that prediction.",
    ex: [["Making an awkward phone call", "Dread: 8. Tomorrow: 1. Make the call."],
         ["Asking for a raise", "The ask takes 5 minutes. The dread lasts weeks."],
         ["Going to the gym in the rain", "You’ll never remember the rain. You’ll remember going."]],
    quiz: { s: "What’s the main point of Oz’s 24-hour trick?",
      o: ["Tasks are easier tomorrow", "The dread is usually much bigger than the real feeling afterwards", "You should delay hard tasks a day"], a: 1,
      x: "The dread fades almost to nothing afterwards, so you might as well do it now." },
    tryit: "Rate one dreaded task, do it, and rate it again tomorrow."
  },
  "jp-vacuum": {
    hook: "Make it *smaller*", icon: "footprints",
    story: [
      "One of Jordan Peterson’s clients needed to vacuum his room. He got the vacuum as far as the bedroom door.",
      "Then he stepped over it for a whole week.",
      "Peterson still counted it as progress, because it was out of the closet.",
      "His rule: if you can’t do a step, make the step smaller until you will, however small that is.",
      "Make the task small enough that you’ll actually do it."
    ],
    why: "When you avoid something, it’s usually because the step feels too big. Shrinking it until it feels doable gets you moving, and moving is what builds momentum.",
    ex: [["A messy room", "Clear just the desk. Or just one drawer."],
         ["Job applications", "Today, just open the job site and save one listing."],
         ["A hard conversation", "Step one is just texting “Can we chat this week?”"]],
    quiz: { s: "You keep avoiding cleaning your kitchen. What would Peterson suggest?",
      o: ["Force yourself to do it all at once", "Make the task smaller, like washing three plates", "Wait until you feel motivated"], a: 1,
      x: "If you can’t do the step, shrink it until you will." },
    tryit: "Take something you’re avoiding and do the smallest possible first step."
  },
  "sy-gray": {
    hook: "Turn it *grey*", icon: "smartphone",
    story: [
      "What if one setting gave you back an hour a day?",
      "Neuroscientist Sahar Yousef had working professionals switch their phones to grayscale for three weeks.",
      "She says they spent about an hour less on their phones every day. That’s seven hours a week.",
      "Bright default colours are designed to keep you engaged, not to help you.",
      "You are better than the default settings."
    ],
    why: "Bright colours, especially red badges, grab attention automatically. Without colour, apps lose some of their pull, so you pick up your phone with intent, not on impulse.",
    ex: [["iPhone", "Settings → Accessibility → Display & Text Size → Colour Filters → Greyscale. Add it to the Accessibility Shortcut."],
         ["Android", "Turn on Bedtime mode or Digital Wellbeing’s greyscale."],
         ["Just evenings", "Schedule greyscale from 9pm to protect your wind-down."]],
    quiz: { s: "Why does grayscale reduce phone use?",
      o: ["It saves battery", "Colour is part of what makes apps grab your attention", "It makes text easier to read"], a: 1,
      x: "Default colours are designed to pull you in. Removing them weakens the pull." },
    tryit: "Turn on grayscale for one day and notice how often you pick your phone up."
  },
  "sy-scroll": {
    hook: "The feed has *no bottom*", icon: "infinity",
    story: [
      "Remember when Instagram had an end? You’d see “You’re all caught up” and put the phone down.",
      "Infinite scroll removed that stopping point.",
      "Sahar Yousef compares it to a buffet with a conveyor belt running straight into your mouth.",
      "If the feed never stops, you have to build your own stopping point: a timer, a number of posts, a place you stop.",
      "The feed has no bottom, so you have to make your own."
    ],
    why: "We rely on natural stopping cues, like the end of a chapter or an empty plate. Remove them and people keep going far longer than they meant to.",
    ex: [["Morning scroll", "Set a 10-minute timer before opening the app."],
         ["Bedtime", "Phone charges outside the bedroom. The door is the stopping point."],
         ["Waiting for a bus", "Open this app instead. It ends after three moments."]],
    quiz: { s: "What did infinite scroll take away?",
      o: ["Ads", "A natural point to stop", "Your privacy settings"], a: 1,
      x: "Without an end, there’s no cue to stop, so you need to make your own." },
    tryit: "Set a timer every time you open a feed today."
  },
  "ah-sigh": {
    hook: "Calm in *one breath*", icon: "wind",
    story: [
      "Stressed? There’s a breath your body already does on its own when you cry or fall asleep.",
      "It’s called the physiological sigh. Two breaths in through the nose, the second one short, stacked on top of the first.",
      "Then one long, slow breath out through the mouth.",
      "Andrew Huberman explains that the double inhale reopens tiny air sacs in the lungs, and the long exhale offloads carbon dioxide and slows your heart.",
      "Two breaths in, one long breath out."
    ],
    why: "Breathing out slowly activates the calming side of your nervous system. It’s one of the few stress controls you can use anywhere, in real time.",
    ex: [["Before a presentation", "One or two sighs while you wait to go on."],
         ["Mid-argument", "Take a sigh before you reply. It buys calm and a pause."],
         ["Can’t sleep", "A few slow sighs in bed."]],
    quiz: { s: "What is the physiological sigh?",
      o: ["One deep breath in, hold for 10 seconds", "Two breaths in through the nose, one long breath out", "Fast breathing to wake up"], a: 1,
      x: "Double inhale, long exhale. The exhale is what slows you down." },
    tryit: "Do three physiological sighs right now and notice how you feel."
  },
  "ck-best": {
    hook: "What the dying *remember*", icon: "users",
    story: [
      "Dr Christopher Kerr is a hospice doctor. He has interviewed about 1,500 people near the end of their lives.",
      "When they talk about their best selves, it is never the promotion, the money or the award.",
      "It’s being a son. A brother. A friend.",
      "We’re bad at predicting what will make us happy. Achievements fade. Relationships are what define us.",
      "Your best self was never an achievement. It was being someone’s friend."
    ],
    why: "Long-running happiness research, like Harvard’s 80-year study of adult life, finds the same thing: close relationships predict happiness and health better than money or fame.",
    ex: [["Busy week", "Text one old friend “Thinking of you” before you check work email."],
         ["Choosing between overtime and a family dinner", "Remember which one you’ll actually remember."],
         ["Conversation starter", "“What’s something someone did for you that you’ll never forget?”"]],
    quiz: { s: "What do people near the end of life describe as their best selves?",
      o: ["Their biggest achievements", "Being a good friend, partner or family member", "Places they travelled"], a: 1,
      x: "It’s relationships, not achievements." },
    tryit: "Reach out to one person you love but haven’t spoken to this month."
  },
  "ck-regret": {
    hook: "The regret *myth*", icon: "feather",
    story: [
      "You’ve probably seen the viral list: the top five regrets of the dying.",
      "Dr Christopher Kerr has been a hospice doctor for nearly 30 years. He questions it.",
      "That list came from conversations, not research. In his own studies, regret rarely comes up at the end.",
      "Regrets mostly fall away. People focus on others: the ones they love and the love they got.",
      "At the very end, regret mostly falls away."
    ],
    why: "It’s a reminder to check where a famous fact came from. It also takes some fear out of chasing a “regret-free life”.",
    ex: [["Someone shares the regrets list", "“Interesting. A hospice doctor who studied this says regret mostly falls away.”"],
         ["You’re paralysed by fear of regret", "Remember what people actually focus on at the end: love, not mistakes."],
         ["Thinking about what matters", "Ask “Who will I be thinking about?” not “What will I regret?”"]],
    quiz: { s: "What does Kerr say about regret at the end of life?",
      o: ["It’s the main thing people feel", "It mostly falls away, and people focus on others", "Everyone regrets working too much"], a: 1,
      x: "In his research, regret rarely dominates. Relationships do." },
    tryit: "Next time someone quotes a viral fact, ask “Where’s that from?”"
  },
  "ns-bridge": {
    hook: "*30%* or 90%?", icon: "construction",
    story: [
      "Two engineers are arguing about a bridge. One says it has a 30% chance of collapsing. The other says 90%.",
      "They’re furious with each other about the number.",
      "But AI safety researcher Nate Soares points out that both numbers mean the same thing: close the bridge.",
      "He says AI experts argue the same way about AI risk, and the headlines focus on the disagreement.",
      "When experts argue 30% versus 90%, the news is that both think it’s high."
    ],
    why: "Arguing over exact numbers can hide the fact that everyone agrees on the big picture. Ask what action each estimate points to.",
    ex: [["Reading AI headlines", "Look past “experts disagree” to how high both numbers are."],
         ["Health advice", "Two doctors disagree on the odds, but both say get it checked."],
         ["Work debates", "“We disagree on how bad it is, but do we agree on what to do?”"]],
    quiz: { s: "Two experts say 30% and 90% chance of disaster. What’s the key takeaway?",
      o: ["They disagree, so nobody knows", "Both think the risk is high enough to act on", "Average them to 60%"], a: 1,
      x: "Even the lower number calls for action. That’s the real news." },
    tryit: "In your next debate, ask “Do we actually agree on what to do?”"
  },
  "ns-maths": {
    hook: "50 years in *3 months*", icon: "rocket",
    story: [
      "Nate Soares claims AI recently produced about 50 years’ worth of maths results in three months.",
      "But his worry isn’t the maths.",
      "If AI can do 50 years of maths research in three months, what about 50 years of AI research?",
      "Much more capable AI could then arrive far sooner than anyone has planned for.",
      "What happens when AI does 50 years of AI research in 3 months?"
    ],
    why: "The deeper idea is a feedback loop: tools that speed up their own improvement. That’s why some researchers think timelines could shrink suddenly.",
    ex: [["Talking about AI with friends", "Ask “What happens when AI starts improving AI?”"],
         ["Planning your career", "Think about which skills grow more valuable if AI speeds up."],
         ["Reading news", "Check claims like this against the latest sources. Things move fast."]],
    quiz: { s: "Why does Soares care about AI doing maths fast?",
      o: ["Maths is the most important field", "If it speeds up AI research too, progress could jump suddenly", "It will replace maths teachers"], a: 1,
      x: "The worry is AI speeding up its own development." },
    tryit: "Ask someone today what they think happens when AI starts building better AI."
  },
  "ns-doubling": {
    hook: "Faster than *exponential*", icon: "trending-up",
    story: [
      "Exponential growth doubles at a steady pace: every year, say.",
      "Now imagine each AI helps build the next one. Then each doubling comes faster than the last.",
      "A year. Then six months. Then three. Then six weeks.",
      "That’s hyperbolic growth, the idea behind “the singularity”, limited only by physics and hardware.",
      "Not just doubling: the time between doublings keeps halving."
    ],
    why: "Our intuition is linear, so even exponential change surprises us. A loop where the speed itself speeds up is harder still to picture, which is why it’s worth understanding.",
    ex: [["Explaining it simply", "“Not just faster, but getting faster faster.”"],
         ["Compare to money", "Compound interest is exponential. Imagine if the interest rate itself kept doubling."],
         ["Debate", "Ask “What would slow it down: chips, energy or rules?”"]],
    quiz: { s: "What makes hyperbolic growth different from exponential?",
      o: ["It grows more slowly", "The time between doublings keeps getting shorter", "It eventually shrinks"], a: 1,
      x: "Exponential doubles steadily. Hyperbolic doubles faster and faster." },
    tryit: "Explain “faster faster” to someone in one sentence."
  },
  "ns-wiki": {
    hook: "Watch what they *do*", icon: "megaphone",
    story: [
      "AI company bosses do talk about the dangers, in long, niche podcast interviews.",
      "Nate Soares makes a cheeky comparison.",
      "Wikipedia puts more effort into its donation banners than AI companies put into warning the public.",
      "His point: if they really believed it, you’d see it in what they do, not just what they say.",
      "Judge companies by what they do, not by what they say on podcasts."
    ],
    why: "Actions cost something and words are cheap, so actions are the better signal of what people really believe.",
    ex: [["A company says it values staff", "Check what it actually pays and how it treats people who leave."],
         ["A friend says they’ll change", "Watch the next month, not the promise."],
         ["Yourself", "Does your calendar match what you say matters?"]],
    quiz: { s: "Soares’s Wikipedia comparison is about what?",
      o: ["Wikipedia needs more money", "Actions show what people believe more than words do", "AI will replace Wikipedia"], a: 1,
      x: "Judge by actions. Words are cheap." },
    tryit: "Compare one thing you say matters with how you spent your time this week."
  }
};
