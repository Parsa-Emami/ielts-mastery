export const productive = {
  '01': {
    academic: {
      prompt: 'The table shows the percentage of workers in four departments of a company who worked remotely at least two days a week in 2015, 2020 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      table: [['Department','2015','2020','2025'],['Engineering','18','56','64'],['Design','24','62','67'],['Operations','8','35','33'],['Sales','12','45','48']],
      review: ['Give an overview that identifies growth across the period and the 2020–25 exception.', 'Compare the strongest and weakest groups, using selected figures rather than listing all cells.', 'Use percentage points when describing differences between percentages. Avoid inventing causes.'],
    },
    general: {
      prompt: 'You recently used a meeting room at a community centre. You left a folder there and need it back before an important meeting. Write a letter to the centre manager. You do not need to write any addresses.',
      bullets: ['Explain when and where you used the room.', 'Describe the folder and explain why you need it soon.', 'Ask what the manager can do to help you retrieve it.'],
      review: ['State the request early and address the manager politely.', 'Describe the folder and include useful identifying details.', 'Make the deadline and the proposed collection arrangement specific.'],
    },
    task2: {
      prompt: 'Some people think local governments should make public transport free for everyone. Others believe that the money would be better spent improving the reliability of existing services. Discuss both views and give your own opinion.',
      review: ['Develop the case for removing fares and the case for improving reliability.', 'Make your own position clear throughout the response.', 'Support each reason with a specific example or a clear cause-and-effect explanation.'],
    },
    speaking: [
      { title: 'Part 1 · Everyday routines', minutes: '4–5', prompts: ['Do you work or study at the moment?', 'Which part of your day is usually the busiest?', 'How have your daily routines changed in the last few years?', 'Do you prefer to plan a weekend in advance?', 'Tell me about a place you often go on foot.', 'Would you like to change anything about the area where you live?'] },
      { title: 'Part 2 · A useful skill', minutes: '3–4', lead: 'Describe a practical skill that you learned outside school or work.', prompts: ['What the skill is', 'How and when you learned it', 'Who helped you, if anyone', 'Why it turned out to be useful'], follow: 'When did you last use this skill?' },
      { title: 'Part 3 · Learning throughout life', minutes: '4–5', prompts: ['Which skills should people learn from others rather than on their own?', 'How should employers help staff learn new skills?', 'Do online platforms make learning more equal or less equal?', 'How could governments tell whether an adult education programme is working?', 'What changes might affect the kinds of skills adults need in the future?'] },
    ],
  },
  '02': {
    academic: {
      prompt: 'The table gives the numbers of trips, in thousands, made on a town’s cycle network for four purposes in 2014, 2019 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      table: [['Purpose','2014','2019','2024'],['Commuting','40','58','73'],['Shopping','26','32','29'],['Leisure','56','67','85'],['Education','18','25','37']],
      review: ['Summarise broad growth and the exception after 2019.', 'Use the thousand-trip unit consistently and select comparisons that support the overview.', 'Check whether rankings changed. Separate largest absolute growth from largest proportional growth.'],
    },
    general: {
      prompt: 'Your employer recently arranged a one-day training course. You think that the course should be offered to another team. Write a letter to the training coordinator. You do not need to write any addresses.',
      bullets: ['Say which course you attended and when.', 'Explain how the course helped you in your work.', 'Recommend how the course could be adapted for the other team.'],
      review: ['Use a courteous professional tone and explain the purpose early.', 'Describe the benefit through a specific work example.', 'Suggest a realistic change relevant to the second team.'],
    },
    task2: {
      prompt: 'In many towns, older buildings are replaced by modern ones. In what ways can this development benefit local people? What problems can it cause?',
      review: ['Address benefits and problems in depth.', 'Explain the link between replacing an old building and each consequence.', 'Qualify generalisations and conclude in a way that reflects both parts of the question.'],
    },
    speaking: [
      { title: 'Part 1 · Everyday objects', minutes: '4–5', prompts: ['What do you usually carry when you leave home?', 'Has anything you own lasted much longer than you expected?', 'Do you prefer to fix things on your own?', 'How do you decide whether to buy an item second-hand?', 'Are there any objects you lend to other people?', 'What do people in your area often do with old household items?'] },
      { title: 'Part 2 · A place that changed', minutes: '3–4', lead: 'Describe a public place you know that has changed over time.', prompts: ['Where it is', 'What it was like before', 'What has changed', 'How the changes affected the people who use it'], follow: 'Do you still go there regularly?' },
      { title: 'Part 3 · How neighbourhoods change', minutes: '4–5', prompts: ['Who should have a say when a public place is redesigned?', 'Why do people disagree about the value of older buildings?', 'When should a council spend money on improving a public place?', 'How might redesigned spaces benefit some groups more than others?', 'How could a city measure whether a public space serves its residents well?'] },
    ],
  },
};
