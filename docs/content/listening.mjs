export function gap(prompt, answer, evidence, maxWords = 1) {
  return { prompt, accepted: Array.isArray(answer) ? answer : [answer], evidence, maxWords };
}
export function pick(prompt, options, index, evidence) {
  return { prompt, options, accepted: [options[index]], evidence };
}
const choice = (prompt, options, index, evidence) => pick(prompt, options.split('|'), index, evidence);
const part = (title, instructions, speech, questions) => ({
  title, instructions, speech: speech.split('\n').map(line => {
    const [speaker, ...words] = line.split(': ');
    return { speaker, line: words.join(': ') };
  }), questions,
});

export const listening = {
  '01': [
    part('A booking at Northbank Repair Café', 'Questions 1–10. Write ONE WORD AND/OR A NUMBER for each answer.',
`Staff: Northbank Repair Café. How can I help?
Caller: I would like to book a place for Saturday's session. The online form did not accept my postcode, so I thought I should telephone.
Staff: Certainly. Let me take your name. Your email says Maya, but I do not have your surname.
Caller: It is Lennox, with two n's. L E N N O X. My old account was under my former surname, Lane.
Staff: Thanks. We moved recently. The main entrance is now on Willow Road. You may see units advertised on Park Road, but that entrance is for deliveries only.
Caller: Right. I saw a slot at ten on your page. Is it still available?
Staff: That was yesterday's schedule. The first slot this Saturday is at eleven. I can hold that for you.
Caller: Good. What should I bring? I could bring a lamp, but a toaster is the thing I actually need repaired this week.
Staff: Fine. Our electrical volunteer will need a photograph of the label underneath. A receipt is optional. Send the photograph in advance so we can identify any replacement parts.
Caller: I heard the suggested donation was five pounds.
Staff: It used to be five. For electrical items we now suggest eight pounds, only if you can afford it. It goes towards tools as well as room hire.
Caller: Is there parking close by? My neighbour may give me a lift.
Staff: There is a small public car park behind the library. The supermarket has spaces too, but there is a charge if you stay past an hour.
Caller: And do I receive a reminder?
Staff: We send a reminder on Friday. If you need to cancel, tell us as soon as you know so someone else can take the slot.
Caller: How long should I allow?
Staff: We schedule forty minutes for each consultation, including a short explanation. You can stay on if the room is quiet.
Caller: Is there a place to wait?
Staff: Yes. We use the garden while the weather is dry. The volunteers will call your name when they are ready.`,
[
  gap('Surname: ___', 'Lennox', 'The caller spells L E N N O X. Lane was the old surname.'),
  gap('Entrance on ___ Road', 'Willow', 'Willow Road is the visitor entrance.'),
  gap('First appointment starts at ___ o’clock', ['11', 'eleven'], 'Ten belonged to the previous schedule.'),
  gap('Item to repair: a ___', 'toaster', 'The lamp is only a possibility for another visit.'),
  gap('Send a ___ of the label', 'photograph', 'The receipt is optional. Accept the word used in the recording.'),
  gap('Suggested donation: £___', ['8', 'eight'], 'The electrical repair donation is now eight pounds.'),
  gap('Public parking behind the ___', 'library', 'This is the nearby public car park.'),
  gap('Reminder sent on ___', 'Friday', 'The staff member confirms the day of the reminder.'),
  gap('Consultation lasts ___ minutes', ['40', 'forty'], 'Forty includes the explanation.'),
  gap('Dry-weather waiting area: the ___', 'garden', 'Visitors wait in the garden when it is dry.'),
]),
    part('Orientation at a community orchard', 'Questions 11–15. Choose one answer. Questions 16–20. Write ONE WORD AND/OR A NUMBER.',
`Guide: Welcome to the Westmere Orchard. Before we walk around, a word about why the site exists. An earlier plan included a market, and the council thought it might make money. But the trust's objective from day one was to preserve local varieties of fruit tree. We now distribute cuttings to other groups. The harvest is a bonus.
Guide: Some visitors assume the wet patch near the road is where we plant our newest trees. In fact, it functions as a wildlife pond. The trees need good drainage, so we plant on the higher ground. People can use the boardwalk beside the pond to spot insects, but please do not lean over the railing.
Guide: What is the easiest work for a first visit? Some people want to prune, and planting sounds attractive. Both tasks are taught later. Today you will count fallen fruit in a defined area. These counts tell us whether unusually large numbers are dropping before they ripen. There are two baskets at each station, one for healthy-looking fruit and the other for damaged fruit.
Guide: You may hear that we stopped all public tours last winter. We really only changed when they take place. Tours moved from Sundays to Wednesdays because a sports group now uses the same narrow access road on Sundays. Extra staffing did not enter the decision.
Guide: The orchard does have a shop, but the trust has agreed to share today's usable fruit with the community kitchen. We have already had enough contributions to run this month's workshops. Please leave the designated boxes closed so the kitchen team can identify their batch.
Guide: Now a few practical things. Put your backpack in a locker before walking through the trees. Meet your team by the greenhouse after you collect your equipment. Use the numbered flags to identify each counting area. If you find a broken branch, tie a ribbon next to it so the grounds team can find it. We will come back here at three for a short discussion before you leave.`,
[
  choice('What was the trust’s original objective?', 'To preserve local varieties|To supply shops with fruit|To raise money for the council', 0, 'The market was an earlier plan, while the trust focused on local varieties.'),
  choice('What is the wet area used for?', 'For newly planted trees|As a wildlife pond|For storing tools', 1, 'New trees are planted higher up.'),
  choice('What will beginners do today?', 'Prune older trees|Plant young trees|Count fallen fruit', 2, 'Planting and pruning are taught later.'),
  choice('Why did the tour day change?', 'Another group needed the access road|More staff were available midweek|There were no visitors on Sundays', 0, 'The sports group uses the same road on Sundays.'),
  choice('Where will today’s usable fruit go?', 'The shop|A community kitchen|The workshop', 1, 'Today’s fruit has been allocated to the kitchen.'),
  gap('Store your backpack in a ___', 'locker', 'The locker is mentioned before equipment collection.'),
  gap('Meet the team by the ___', 'greenhouse', 'The greenhouse is the meeting point.'),
  gap('Counting areas are marked with numbered ___', 'flags', 'Flags identify the individual areas.'),
  gap('Mark a broken branch using a ___', 'ribbon', 'A ribbon lets the grounds team find the branch.'),
  gap('Final discussion at ___ o’clock', ['3', 'three'], 'The group returns at three.'),
]),
    part('A student project on bus-stop information', 'Questions 21–30. Choose the option supported by the final decision or conclusion.',
`Tutor: Let's discuss your bus-stop project. Are you still comparing the size of the notices?
Evan: We were, and we thought the new large signs would be useful. But a trial showed that size mattered less than where the information sat on the board. So our new question is whether the vertical position affects how quickly people locate departure times.
Mia: We did a pilot with friends. It went quickly, which made us think the wording was clear. In fact, the friends already knew their own route numbers. We should use volunteers who are unfamiliar with the routes.
Tutor: How will you recruit them?
Mia: I was going to ask at the bus station. Evan suggested the campus mailing list because we can send the same invitation to everyone. I agree. We can ask if a person has lived here for less than a month.
Tutor: Will you test with a real bus at the stop?
Evan: The manager offered that. But we need to control when each person starts searching. A photograph on a tablet would give us identical conditions. We can show the same photograph with the time box moved.
Mia: I wanted people to tell us if a sign felt easy. For our primary measure we will record how many seconds pass before they find the right line. A short interview at the end can supplement that.
Tutor: Remember that recording too much can make participants uncomfortable.
Evan: Yes, we dropped video. The app will capture the times without storing faces or voices. We can take written notes after the task.
Tutor: Do the two designs need different colours?
Mia: I liked changing the colour, but then we could not tell which change mattered. So we will keep the colour and layout constant except for the position we are testing.
Evan: And if the first image makes the second easier, some people should see version B first. We will assign the order at random.
Tutor: How will you present the results?
Mia: The supervisor asked for a single average. I think we should include the spread too, because different people may react very differently.
Evan: Finally, we won't recommend a city-wide change after this one trial. We will suggest a follow-up that includes older travellers. They aren't well represented in the campus group.`,
[
  choice('What does the project now test?', 'Sign size|Sign position|Font colour', 1, 'Vertical position replaces size as the focus.'),
  choice('What was wrong with the pilot participants?', 'They knew the routes|They had too little time|They found the wording confusing', 0, 'Their prior familiarity distorted the pilot.'),
  choice('How will they recruit participants?', 'At a bus station|By newspaper advertisement|Through a campus mailing list', 2, 'The final agreement is to send the same invitation.'),
  choice('What will the participants look at?', 'A printed map|A photo shown on a tablet|An actual bus stop', 1, 'A tablet makes the presentation consistent.'),
  choice('What is the primary measurement?', 'Time to find the correct line|Overall satisfaction|The number of comments', 0, 'The later interview is supplementary.'),
  choice('Which recording method did they remove?', 'App timings|Written notes|Video', 2, 'They dropped video to avoid capturing faces and voices.'),
  choice('What will happen to the sign colour?', 'It will vary at random|It will stay the same|It will identify the preferred design', 1, 'The experiment changes position only.'),
  choice('How will the initial image be chosen?', 'At random|By each participant|Always version B', 0, 'Random assignment reduces order effects.'),
  choice('What will Mia show alongside the average?', 'A transcription of each interview|The cost of each design|The spread of results', 2, 'The spread matters if responses differ substantially.'),
  choice('Who should be represented in the follow-up?', 'Bus drivers|Older travellers|Experienced designers', 1, 'The campus sample underrepresents older travellers.'),
]),
    part('Using rain gardens to manage runoff', 'Questions 31–40. Write ONE WORD AND/OR A NUMBER.',
`Lecturer: A rain garden is a shallow planted area designed to receive runoff. Unlike a storage tank it is open to the air. It intercepts water that would otherwise move straight from a hard surface into a drain. A frequent mistake is to build it too close to a building. Check the slope as well: water must flow away from the foundations, not towards them.
Lecturer: The first site test is about drainage. Pour water into a small hole and note how quickly the water level falls. Check the depth of the soil layer afterwards. The original ground at our demonstration site contained a great deal of clay. It held water much longer than expected, so we combined local soil with sand. Gravel was used at the inlet, but it was not the material mixed into the soil.
Lecturer: At the top we added a layer of mulch. It limits evaporation in dry weather and reduces the force with which water strikes the soil. Avoid very light mulch if it will wash out. The edge of the garden is made from stone at this site, while most of the rest of the plot has a low planting border.
Lecturer: When choosing plants, think in zones. The lowest plants must be able to survive temporary flooding after a storm. Plants around the edge can tolerate drier conditions. To protect paths or nearby houses during an exceptional storm, we added an overflow that directs excess water to a drain. This outlet also stops water cutting a new route through the soil.
Lecturer: Check the installation after the first heavy rain. Our team uses a ruler to measure maximum water depth and a notebook to record how long the water stays. We use the same point in the garden every time. Later visits should include removing litter from the inlet. At our site, leaves caused the first blockage, even though the planting appeared healthy.
Lecturer: Is all of that worthwhile? A small garden will not stop flooding across an entire neighbourhood, but a survey found fewer puddles on the footpath next to our site. Our next trial will compare results across different seasons, because an autumn trial alone cannot tell us how the garden will behave in summer.`,
[
  gap('Water should flow away from the ___', 'foundations', 'The lecturer warns against sending water towards the foundations.'),
  gap('The first site test checks ___', 'drainage', 'The rate of falling water is used to check drainage.'),
  gap('The original soil contained a lot of ___', 'clay', 'Clay held water longer than expected.'),
  gap('The team mixed local soil with ___', 'sand', 'Gravel was used at the inlet only.'),
  gap('A surface layer of ___ limits evaporation', 'mulch', 'The surface is covered with mulch.'),
  gap('At this site, the garden’s edge is made of ___', 'stone', 'The garden edge is expressly described as stone.'),
  gap('Plants in the lowest zone must survive temporary ___', 'flooding', 'The lowest zone can flood briefly after storms.'),
  gap('A ruler is used to measure maximum water ___', 'depth', 'The notebook is used to record time.'),
  gap('The first inlet blockage was caused by ___', 'leaves', 'The first blockage is attributed to leaves.'),
  gap('The next trial will compare different ___', 'seasons', 'The author contrasts autumn with summer.'),
]),
  ],
  '02': [
    part('Registering for a weekend cycling course', 'Questions 1–10. Write ONE WORD AND/OR A NUMBER.',
`Staff: Greystone Cycling Centre. How can I help?
Caller: I want to register for your Saturday course, the one about riding in traffic. I have a little experience on bike paths, but I have never cycled to work.
Staff: We have a beginners' group. First name please?
Caller: Nina. And my surname is Mercer. That's M E R C E R. The website may show my brother's name because he booked a separate course before.
Staff: That is fine. Last term this group started at ten, but your instructor has moved it to nine. This avoids the busiest period near the station.
Caller: Where exactly do we meet? The page mentioned a gate in the park.
Staff: That is the meeting point on Sundays. On Saturday, please wait outside the museum on Castle Street. There is a cycle rack with a green sign.
Caller: Do I need to borrow a bicycle? I have one but I no longer have a helmet. My old gloves are fine.
Staff: We can lend you a helmet. Let us know the size on arrival. We stopped charging to lend them, though you must return them before you leave.
Caller: And the course itself is thirty pounds?
Staff: It is twenty-six pounds if you book today. Thirty pounds is the price for bookings made on the day.
Caller: Can I take a bus there?
Staff: Yes. The number fourteen stops right by the museum. Bus forty also goes down Castle Street, but at the opposite end.
Caller: The forecast mentions showers. Do you cancel if it rains?
Staff: We usually continue. Please bring a jacket. In very heavy rain we use the covered market nearby for the first exercise.
Caller: How long is the course?
Staff: The beginner course lasts ninety minutes. The advanced one is slightly longer and includes a trip around the station.
Caller: Will I receive any confirmation?
Staff: I will send a confirmation code by email. Your instructor is called Daniel. If he is already with another group, wait in the marked area.
Caller: Good. I will book it now.`,
[
gap('Surname: ___', 'Mercer', 'Nina spells M E R C E R.'),
gap('Course begins at ___ o’clock', ['9','nine'], 'Nine is the new time.'),
gap('Saturday meeting point outside the ___', 'museum', 'The park gate is used on Sunday.'),
gap('Address: ___ Street', 'Castle', 'Castle Street is the address of the museum.'),
gap('Borrow a ___', 'helmet', 'Nina has a bike and gloves.'),
gap('Price if booked today: £___', ['26','twenty-six'], 'Thirty is the price on the day.'),
gap('Bus number ___ stops by the museum', ['14','fourteen'], 'Bus 40 stops further away.'),
gap('Bring a ___ if the weather is wet', 'jacket', 'The staff member advises bringing a jacket.'),
gap('Course length: ___ minutes', ['90','ninety'], 'Ninety minutes is the beginner course duration.'),
gap('Instructor’s first name: ___', 'Daniel', 'Daniel is named before the advice about waiting.'),
]),
    part('A tour of the East Dock archive', 'Questions 11–15. Choose one answer. Questions 16–20. Write ONE WORD AND/OR A NUMBER.',
`Host: Thank you for coming to the East Dock archive. Our opening hours used to include every weekday. We now open at weekends and on Wednesday because many school groups requested a midweek session. Funding and staff hours stayed the same. We changed the hours we offered rather than adding new ones.
Host: You can see drawings and photographs here, but our oldest item is a ship's log dated October 1796. The first company map in the display was produced almost twenty years later. Its detailed outline of the harbour is often advertised as a highlight, but it is not the oldest item.
Host: Our volunteers recently made copies of letters for a public exhibition. The original letters are fragile and visitors will normally see the copies. If you are conducting research, book an appointment to see the originals. The research room is upstairs and you will need to use the lift, which is next to the stairwell.
Host: What are we collecting at present? We used to be offered tools, and business accounts are already well represented. The collection has fewer first-hand accounts from women who worked on the dock. We are asking for recorded interviews to address that gap. If you know someone willing to take part, talk to the guide at the end.
Host: There is going to be a new display next spring. Before we decide what text goes on the walls, we want to hear what visitors find confusing. We will have a short feedback session this afternoon. Suggestions about furniture or the shop can still go in the regular survey, but the session will focus on the wall labels.
Host: A few reminders before we move on. Use a pencil if you take notes in the reading room. Bags go in the cupboard next to the entrance. You can ask the volunteer for a folder to protect any copies you purchase. Meet for a break in the courtyard at one. If you need a large-print guide, pick one up at reception.`,
[
choice('Why does the archive now open on Wednesdays?', 'An increase in funding|Requests from schools|New volunteers', 1, 'Schools requested a midweek session.'),
choice('What is its oldest exhibit?', 'A letter|A company map|A ship’s log', 2, 'The log predates the map.'),
choice('How can researchers view original letters?', 'By appointment|On every tour|By purchasing a copy', 0, 'The public display generally uses reproductions.'),
choice('What does the archive currently want to collect?', 'Engineering tools|Recorded interviews|Business accounts', 1, 'This fills a gap in first-person accounts.'),
choice('What will today’s feedback session discuss?', 'Furniture|Shop stock|Wall labels', 2, 'The separate survey is for other suggestions.'),
gap('Write reading-room notes in ___', 'pencil', 'Pencil is requested before the bag instructions.'),
gap('Leave bags in the ___', 'cupboard', 'The cupboard is near the entrance.'),
gap('Protect purchased copies with a ___', 'folder', 'Ask the volunteer for a folder.'),
gap('Break is in the ___', 'courtyard', 'Visitors meet there at one.'),
gap('Large-print guides are available at ___', 'reception', 'Reception holds the large-print version.'),
]),
    part('Planning a shared kitchen study', 'Questions 21–30. Choose one answer.',
`Tutor: Your project is about shared kitchens. Are you still studying whether signs get cleaned more often than verbal reminders get followed?
Leah: We realised that comparison was awkward. We are now asking whether keeping equipment in labelled locations changes how often it is returned. Cleaning frequency will be a separate issue.
Omar: The smallest kitchen looked convenient for the pilot, but all the people using it knew one another. The west wing has a shared kitchen with a more varied group, so we will begin there.
Tutor: How will you decide which equipment to follow?
Leah: One option was to select the most expensive items. But they rarely move. We picked basic items used most days, such as spoons and chopping boards, so there should be enough observations.
Omar: I would have taken a photograph every time something moved. The ethics guidance recommends recording only where equipment is at a set time. We will use a written checklist instead.
Tutor: Will you collect any information from users?
Leah: Yes, but no individual names. There will be a short survey about whether people can locate what they need. We will keep it optional.
Omar: Initially I suggested installing the labels immediately. Leah pointed out that we need a comparison, so we will run an unlabelled week before changing anything.
Tutor: You said you wanted to tell residents which effect you expected.
Leah: We will explain that we are studying equipment use, but the hypothesis can wait until the end. Otherwise people might deliberately change their behaviour to help us.
Omar: If several utensils are missing, we will record the count for that day. We will also report the amount of people using the kitchen because usage could vary between weeks.
Tutor: How will you explain your findings?
Leah: We have been offered room on the poster for a full table, but a simple chart will make the daily pattern easier to see. We can put the table in an appendix.
Omar: If the pilot is useful, our follow-up will test whether familiar symbols work better than written labels. We need to include participants who are learning English.`,
[
choice('What question will the students investigate?', 'How often a kitchen is cleaned|Whether labels lead to equipment being returned|Whether verbal instructions are understood', 1, 'The dependent outcome is returning equipment.'),
choice('Why use the west-wing kitchen?', 'It has a more varied group of users|It is the smallest kitchen|It already uses labels', 0, 'Users in the smaller kitchen know one another.'),
choice('Which objects are included?', 'Recently purchased ones|The most valuable ones|Frequently used ones', 2, 'Common objects generate more observations.'),
choice('How will the location of items be recorded?', 'Photographs|A written checklist|Interviews', 1, 'They abandoned taking photographs.'),
choice('What restriction applies to the user survey?', 'Participation is optional|Users must sign their names|Only staff can respond', 0, 'The survey is optional and does not collect names.'),
choice('What happens before new labels are added?', 'Old signs are removed|A second kitchen is opened|An unlabelled week is observed', 2, 'This gives a comparison baseline.'),
choice('When will participants hear the hypothesis?', 'When they sign up|At the end|Only during the pilot', 1, 'Early disclosure could influence behaviour.'),
choice('What contextual factor will they measure?', 'The number of people using the kitchen|The value of missing items|The cost of each label', 0, 'Usage may differ from week to week.'),
choice('How will they show the daily pattern on the poster?', 'A long written description|A complete table|A simple chart', 2, 'The table can be placed in an appendix.'),
choice('What will the follow-up examine?', 'Removing utensils|Symbols compared with written labels|Replacing a survey with a video', 1, 'The follow-up will compare symbols and written labels.'),
]),
    part('Mapping noise around a hospital', 'Questions 31–40. Write ONE WORD AND/OR A NUMBER.',
`Lecturer: A hospital asked us to understand which outside sounds reached its wards at night. We began with a desktop map of the surrounding streets. Then we checked where the walls had windows that could open. A room can appear close to a road on a map, but a sealed window makes a considerable difference.
Lecturer: We recorded individual sound events in addition to taking averages. A delivery vehicle with a reversing alarm can be very obvious although it runs for only a short time. The team also noted each event's duration. A long low rumble often matters more to a patient than a brief sound of similar strength.
Lecturer: Some observers were surprised that rain distorted the first set of readings. We skipped the wettest nights when comparing source levels. Wind was handled differently: we fitted a cover that reduces pressure variations around the microphone. Covering the entire instrument would have interfered with the readings.
Lecturer: Staff kept a diary listing what they could hear at different times. Important details emerged from the diaries: for example, there were complaints about the gates outside a ward. In response, the engineer tested a rubber pad to soften the closing sound. This worked with little need for maintenance.
Lecturer: It was harder to tackle the service yard. Relocating it was too expensive, and erecting a screen on the boundary would have obstructed vehicles. The hospital decided to change the schedule so most deliveries would take place earlier.
Lecturer: In the next study we will compare measurements from two floors. Identical equipment will be used on both. We will also ask patients whether noise interrupted their sleep. We should not assume that a smaller average has automatically produced the result we want. The final recommendation will include a checklist for checking whether the improvements continue to work as the hospital changes.`,
[
gap('Team first consulted a street ___', 'map', 'They began by mapping the surrounding streets.'),
gap('A sealed ___ can reduce how much sound enters', 'window', 'The opening or sealing of windows is important.'),
gap('Observers noted each event’s ___ as well as its level', 'duration', 'They recorded how long events lasted.'),
gap('The first readings were distorted by ___', 'rain', 'The wettest nights were skipped in the comparison.'),
gap('The cover was fitted around the ___', 'microphone', 'The cover was not placed around the whole instrument.'),
gap('Staff used a ___ to record sounds they heard', 'diary', 'Diaries captured times and sources.'),
gap('Material used to reduce the sound of closing gates: ___', 'rubber', 'The engineer tested a rubber pad.'),
gap('For the service yard, the hospital changed the delivery ___', 'schedule', 'It shifted most deliveries to an earlier time.'),
gap('The next study will compare two ___', 'floors', 'Both floors will use identical equipment.'),
gap('Patients will report whether noise interrupted their ___', 'sleep', 'The follow-up checks patient sleep.'),
]),
  ],
};
