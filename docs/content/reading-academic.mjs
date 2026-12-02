import { section, claims, blanks, multiple, matching } from './reading-helpers.mjs';

export const academic = {
  '01': [
    section('The life of a borrowed object', `
A. The first tool library in the fictional city of Pellwick was established not by the municipal library but by an association of tenants. It borrowed a basement from a school, where anyone who lived within walking distance could sign up. The collection now occupies a former post office with street-level access. Neither the association nor the municipality charges an annual membership fee. Users contribute a small refundable deposit for certain higher-value items, and volunteer shifts are open to users who want to help.

B. In deciding what to buy, the librarians distinguish between tools people rarely need and tools that go out constantly. The former include carpet cleaners and long ladders. The most frequent loans, however, are for drills. Rather than add many variants of the same tool, the librarians prefer a few robust models with replaceable batteries. The method makes it easier to teach maintenance and to use parts from one damaged machine to mend another. The staff do not count a donated tool as ready to lend until a volunteer has checked it.

C. Such a system can fail if tools are unavailable just when people ask for them. The catalogue accepts reservations at least one day in advance. Items returned after closing time are placed in a locked box and then checked the next morning. Tools judged unsafe are marked unavailable. The library deliberately reserves one commonly used set for walk-in borrowers, including people who have limited access to the internet.

D. The organisers initially reported the weight of items lent each year. A researcher pointed out that a heavy loan did not necessarily prevent a purchase, so the staff began surveying members about what they would have done otherwise. Answers included hiring a tool elsewhere, borrowing from a neighbour, and postponing the repair. The responses can reveal more than loans by weight, though what people say they would have done remains an estimate. Work is underway on a study that will observe actual household purchases over two years.

E. Pellwick's experience has attracted interest from other towns, but its model relies partly on a site that is easy to reach. If there are no buses at weekends or if the only available building has stairs, people may find borrowing impractical even when it is cheaper than buying. In one town, a partner shop is trialling an evening collection point. It remains to be seen whether it can handle returns as efficiently as it handles loans.
`, matching('Match each paragraph to its main heading. Use each selected heading once.',
['Founding and membership', 'Buying and maintaining stock', 'Keeping stock accessible', 'Measuring purchases avoided', 'Adapting to another location', 'Charging for repairs'], [
['Paragraph A', 0, 'A introduces the founders, premises and payment conditions.'],
['Paragraph B', 1, 'B covers procurement, batteries and maintenance.'],
['Paragraph C', 2, 'C covers reservations and the walk-in supply.'],
['Paragraph D', 3, 'D questions the original impact measure and describes alternatives.'],
['Paragraph E', 4, 'E considers mobility problems elsewhere and a possible response.'],
]), claims([
['The tenants’ association established the first library.',0,'The first sentence explicitly names the association.'],
['The former post office is owned by the association.',2,'The text explains the use of the building without stating ownership.'],
['Deposits for specific tools are non-refundable.',1,'Paragraph A states that deposits are refundable.'],
['All commonly used tools must be reserved on the internet.',1,'Paragraph C describes stock held for walk-in borrowers.'],
]), blanks([
['The loan location was first a school ___','basement','Paragraph A describes the initial school basement.'],
['The items lent most frequently are ___','drills','Paragraph B contrasts occasional large items with drills.'],
['After closing time customers put returns in a ___','locked box','Paragraph C gives the procedure.'],
['The next study will observe household ___','purchases','Paragraph D sets out the proposed outcome.'],
])),
    section('Why cities plant simpler forests', `
A. Many difficult urban sites are planted with species already used by nearby authorities. The choice eases procurement because nurseries can supply large batches. Maintenance teams already know how the species responds to pruning and how long it takes to grow. If the same tree occurs every few metres, however, a single pest can move through the available hosts with little interruption. This problem is not merely a matter of beauty: it affects how much shade is lost when infected trees have to be removed.

B. A neighbourhood trial in Medmarsh compared two approaches under similar soil conditions. On one street the contractor planted twelve trees from one species. Another street received four species, arranged so that adjacent trees were different. In the first three years the mixed street was more expensive to maintain, partly because crews had to learn different pruning schedules. After five years a specialist insect killed nine trees on the uniform street and caused little visible damage on the mixed street. The experiment cannot establish that all mixed plantings are more resilient, since many generalist pests feed on several hosts.

C. Researchers also studied shade. At first they used the surface temperature of the road at noon. Residents argued that afternoon conditions at the bus stop meant more to them. The study therefore included air temperature, humidity and timed observations of how much of the pavement was covered by shadow. The new measure found that apparently large trees did not always shade the place where people waited. A tall building could block the morning sun but expose the stop when the bus queue was longest.

D. If councils treat diversity as a count of species only, they may miss an important factor. New batches can all be of the same age. They will grow, require work and eventually die together. Some foresters recommend mixing species as well as plantings of different ages, and keeping a small nursery for replacements. They also recommend better public records, including the date each tree was planted and its health at inspection. Without such information, removal after a storm can look like abrupt mismanagement when it is partly a consequence of past purchasing decisions.

E. Another trade-off concerns water. In some streets additional trees reduce cooling demand in buildings; in places where drought is frequent, irrigation might consume scarce supplies. The authors of the trial recommend publishing a local account of expected water use along with the benefits. The report was initially planned for engineers but is now discussed with nursery staff and residents before the planting bid is issued.
`, matching('Which paragraph contains the information? A paragraph may be used more than once.', ['A','B','C','D','E'], [
['A failure of large trees to shade a desired location',2,'Paragraph C links shade to where people wait.'],
['A reason suppliers favour a restricted range',0,'Paragraph A mentions supply in large batches.'],
['Suggestions for planting cohorts of different ages',3,'Paragraph D discusses simultaneous growth and replacements.'],
['A resource trade-off report',4,'Paragraph E recommends publishing expected water use.'],
['Limits to what an observed pest outbreak proves',1,'Paragraph B notes the possibility of generalist pests.'],
]), claims([
['The mixed street cost less to maintain in its first three years.',1,'Paragraph B states it cost more to maintain.'],
['The study added humidity after residents raised concerns.',0,'Paragraph C gives this as one of the new variables.'],
['The trial had funding from a nursery.',2,'Funding is not stated.'],
['The final report is discussed only with engineers.',1,'Paragraph E includes nursery staff and residents.'],
]), blanks([
['On the uniform street, the insect killed ___ trees.',['9','nine'],'Paragraph B gives nine deaths.'],
['The afternoon observations tracked pavement covered by ___','shadow','Paragraph C describes direct observations.'],
['Foresters suggest a small ___ for replacements','nursery','Paragraph D makes this recommendation.'],
['Benefits should be reported with expected ___','water use','The recommendation is localised in paragraph E.'],
])),
    section('The measurement problem in quiet offices', `
A. An office can be quiet on a sound meter yet difficult to concentrate in. When the relevant problem is intelligible speech from a nearby desk, changing average sound levels alone can be a poor solution. Sound engineers have studied whether people make more errors when they can understand speech from another workstation. For a telephone team some intelligible speech nearby is part of the expected environment, whereas for someone drafting an unfamiliar report it can be a serious interruption. The distinction matters for choosing what to measure.

B. To compare conditions, a lab recruited volunteers to edit fictitious planning applications. In one condition, volunteers heard a recording of a conversation in a language each of them understood. In a second condition, they heard a recording in an unfamiliar language. In a third, they heard a steady hum. Average sound level was matched between the conditions. The volunteers identified fewer inconsistencies in the applications when the conversation was understood. The study did not establish whether the effect would persist over a full working day.

C. Many companies have experimented with sound masking. One way to do it is to add a carefully controlled signal through ceiling speakers. The aim is to reduce the distance over which a conversation can be understood. Occupational specialists caution that if the signal is set too high, it can become a distraction itself. Measurement should be taken after desks have been occupied and staff have had a chance to adapt. The open office that served as the company's model site installed extra panels before testing the masker, which makes each component's contribution hard to isolate.

D. The critics of open offices argue that concentration should not be measured entirely through individual tasks. For instance, a designer may discover an error by overhearing two colleagues discussing the same project. The author accepts that this argument applies in some settings. Nonetheless, office layout decisions should start with the tasks people actually do. A shared zone for discussing problems can prosper alongside smaller enclosed spaces for reviewing difficult documents. Occupants should be able to move between settings, and employers should avoid treating movement between spaces as evidence of idleness.

E. A recent field study provides a practical test of that view. Participants logged where they went and how often they could finish a block of work. Researchers measured completed tasks as well as worker satisfaction, since the two can diverge. Teams that could book a quiet room for short periods reported better concentration. They also complained that booking rooms only through a web portal was inconvenient, especially when an immediate interruption triggered the need. Replacing the portal with a local indicator is being tested next.
`, claims([
['The author considers background speech equally problematic for all jobs.',1,'A contrasts telephone work and drafting.'],
['The author supports access to different settings for different tasks.',0,'D advocates movement between shared and quiet zones.'],
['The author believes that companies will soon abandon open offices.',2,'No forecast about abandoning open offices is made.'],
['The author accepts that overhearing can help in some cases.',0,'D explicitly accepts the argument for some settings.'],
['The author suggests that focus is the only useful office outcome.',1,'E describes task completion and satisfaction, and D gives collaborative benefits.'],
], true), multiple([
['Why were the sound levels matched?', 'To limit overall intensity as an explanation|To lower the cost of the study|To train volunteers to listen carefully',0,'The level was controlled while the type of background sound changed.'],
['What made the model-site results difficult to interpret?', 'The ceiling speakers had failed|The company also installed panels|No staff were present for the test',1,'Panels and the masker changed together.'],
['What drawback did the field participants report?', 'Rooms stayed locked|They could only use rooms in pairs|The web booking system was inconvenient',2,'The system did not serve sudden needs well.'],
['What was strongest in the lab study?', 'A benefit from steady hum|An interference effect of intelligible speech|The long-term effect of office noise',1,'Fewer inconsistencies were spotted when speech was understood.'],
]), blanks([
['Volunteers edited imaginary planning ___','applications','Paragraph B names the task.'],
['In the third condition, volunteers heard a steady ___','hum','Paragraph B describes the comparison.'],
['Sound masking can use speakers in the ___','ceiling','Paragraph C refers to ceiling speakers.'],
['The field study also recorded worker ___','satisfaction','Paragraph E names both outcomes.'],
['Researchers will test a local ___','indicator','Paragraph E names the planned replacement.'],
])),
  ],
  '02': [
    section('Recovering abandoned observatories', `
A. Far above a coastal town, two stone rooms once served a small astronomical observatory. A nineteenth-century map marked them as separate buildings, but excavation found a tunnel linking them below ground. A metal track in the tunnel led a curator to suggest that fragile equipment could have been shuttled indoors between observations. Old maintenance ledgers later supported her suggestion: they record purchases of oil for the track and repairs to the wheels. Neither source specifies which instrument was moved.

B. In the early years, volunteers recorded what they could see through hand-held instruments. A set of numbers on a board was believed by the restoration team to represent observation times. A family letter subsequently showed that they were the initials and heights of children who visited the site. The more reliable observing record is a box of slips, filed by date rather than by observer. One researcher has found that weather entries continued even in periods without an obvious astronomical event.

C. After heavy repairs, the observatory opened to the public, although the presenters moved most classes to a classroom in town. Some visitors believed the decision reflected a fear of damaging the original equipment. The organisers instead cited the lack of toilets and the difficulty of moving a large group up the steep hill. Weekend bus service is limited. A small number of school groups still visit by appointment, and guides can take them into the tunnel provided a second trained member of staff is available.

D. A group of meteorologists has proposed a project using measurements recovered from both rooms. The team will start by checking which devices were replaced and when. A change in the instruments, or an alteration to a building's ventilation, can produce a shift even when surrounding conditions stay the same. The dates of routine maintenance can therefore be as important as exceptional entries. The meteorologists will publish the signals they can justify with both the raw and adjusted records, including their uncertainty.

E. One feature of the restoration was a debate about replica components. Donors sometimes wanted a replacement to look new; curators preferred to leave a small visible mark distinguishing a replacement from the original. At the end of the project, the observatory kept a diagram showing which sections were old, repaired or newly made. Future volunteers can use it when a component needs attention. Other historic sites have asked to adopt a similar record.
`, matching('Match each paragraph to its main heading.', [
'A hidden link between rooms','Correcting a mistaken interpretation','Obstacles to public access','Interpreting old measurements','Tracking authentic and replacement materials','Raising money for a second telescope',
], [
['Paragraph A',0,'The passage introduces the tunnel and support for the track hypothesis.'],
['Paragraph B',1,'A letter resolves a misunderstanding about the board.'],
['Paragraph C',2,'The paragraph explains the practical limitations on visits.'],
['Paragraph D',3,'The project must account for instrument and building changes.'],
['Paragraph E',4,'The diagram distinguishes original and replaced features.'],
]), claims([
['The old maintenance source names the instrument moved on the track.',1,'The two sources do not say which instrument moved.'],
['Observation slips are ordered using their date.',0,'They are filed by date.'],
['The restored rooms have a fully operating telescope.',2,'The restoration is mentioned without giving this detail.'],
['Every school group can enter the tunnel with one guide.',1,'A second trained person is required.'],
]), blanks([
['Which part of the track equipment underwent repairs?','wheels','A names oil for the track and repairs to the wheels.'],
['A family ___ corrected the interpretation of the board.','letter','Paragraph B names the family letter.'],
['The town classes partly addressed a lack of ___ at the site.','toilets','The organisers cited toilets and steep access.'],
['The project will keep a ___ showing replaced sections.','diagram','Paragraph E describes the record.'],
])),
    section('What makes a repaired phone last?', `
A. Phones frequently arrive at repair workshops with a cracked screen, but breakage alone rarely explains why a customer decides to stop using a device. A rejected repair quote can mean that a person has already arranged a replacement, needs a working phone by tomorrow, or considers the old model hard to sell. Researchers looking for safer and longer-lasting designs therefore need more than workshop figures. When people who rejected repairs were interviewed, the estimated waiting time mattered at least as much as price for several common failures.

B. One cooperative changed the way it ordered parts. It used to wait for an approved quote before ordering. It now tries to keep screens and some common batteries in stock. The change reduced its median turnaround time by almost half in the first two months. Stocking many parts can also waste money when phone models disappear. To balance the risk, the cooperative shares a stock list with two independent workshops rather than buying a large quantity on its own. Immediate access to parts is more important to customers than learning which organisation held the spare.

C. A team gave customers in several towns a short-term loan phone while theirs was being repaired. This attracted people who otherwise would have ordered a replacement. The team originally proposed asking for a cash deposit, but dropped the requirement because it would have excluded people with little spare money. The pilot operated in towns with reliable collection services. The next stage will include villages where a battery, a handset and the customer may be in three different places. The organisers do not yet know whether low-volume collections can be arranged affordably.

D. Manufacturers sometimes advertise the number of parts that can be replaced. A design researcher pointed out that this measure gives limited information if a replacement needs a rare tool or an authorised account to pair the part. In a workshop study, two volunteers with equal experience had to replace the same component. The phone that looked easier to open on paper took longer to put back together, as the screws could be fitted in several indistinguishable holes. The researcher called for recording the time and tools needed for common repairs as well as the number of replaceable components.

E. A related question is what happens after the repair. Your phone may be usable today but lose access to software updates soon. Some sellers now offer a list of the dates of planned security support. The researcher argues that making such dates visible before purchase could encourage customers to choose devices likely to remain useful for much longer. The cooperative will begin including this information alongside its phone sales in autumn.
`, matching('Which paragraph contains the following? A letter may be reused.', ['A','B','C','D','E'], [
['A way to spread the risk of holding inventory',1,'B explains the shared stock list.'],
['An abandoned measure that would have excluded some people',2,'C gives the dropped cash deposit.'],
['An example of reassembly being harder than opening',3,'D describes the screw-hole problem.'],
['Information that can help customers before buying',4,'E recommends showing security-support timing.'],
['A non-price reason for rejecting a repair',0,'A discusses urgency, resale and past replacement orders.'],
]), claims([
['The cooperative reduced its median turnaround time after holding some parts in stock.',0,'B reports a fall of nearly half.'],
['In the loan-phone trial, customers paid a deposit.',1,'C states the original proposal was dropped.'],
['The first pilot offered different loan-phone brands depending on the town.',2,'No brands or distribution are specified.'],
['The next lending stage will be in towns and villages with proven, cheap collections.',1,'C says affordable village collections remain uncertain.'],
]), blanks([
['Several towns offered a temporary loan ___','phone','C describes a short-term handset.'],
['The volunteers found that several holes looked alike when fitting the ___','screws','D names the parts causing confusion.'],
['A part may require an authorised ___ to pair it','account','D gives this as an obstacle.'],
['The cooperative plans to add information on support in ___','autumn','Paragraph E specifies the season.'],
])),
    section('Taking a station out of the city centre', `
A. Small railway stations are often moved when the town expands. Rebuilding on a new site can provide a longer platform and space for more services. But a longer journey to the station can cancel the travel gains for passengers from certain areas. A network planner using a single average can conceal very different experiences. A passenger arriving on foot and someone transferring from another town's bus could respond quite differently to the same move.

B. In a study of the fictional Aldwridge station, investigators compared expected and reported travel times. The estimated improvement for travellers with cars came mainly from shorter waits for parking. In the previous arrangement commuters sometimes spent longer finding a space than they had spent driving to the station. For walkers from two dense neighbourhoods, however, the move added roughly ten minutes even with a new pedestrian bridge. Local businesses were divided: one street benefited from the added traffic, but shops along the older walking route observed fewer customers.

C. A different problem concerned timetables. The bus company planned to send two existing routes to the new station. One service used a loop with several stops, including a college. When the timetable was tested, students would have arrived several minutes after the start of lessons. The first plan was therefore abandoned. The company introduced a direct station bus in the morning, while preserving the old route. Evening connections remained poor, partly because early passenger figures had counted morning commuters more carefully than other journeys.

D. The planners held workshops after the main construction contract had been signed. Some local people felt that they were being asked to choose details after strategic decisions had already been made. This criticism has force, although late workshops can still improve signs, pedestrian crossings and information about connections. The author argues that survey questions about access should be asked at the beginning, and results published for review before a preferred site is chosen. Vague consultations about whether a neighbourhood wants better rail service are unlikely to reveal how it will react to a particular location.

E. It would be a mistake to measure the gains once and assume they stay fixed. New homes are being built between the old and new stations, while drivers may change to a different parking facility as prices rise. One local administrator has proposed two further measurement rounds. The first targets people who stopped travelling by rail after the move. The second will record what young residents do when they first start going to work or college independently. Only then can the town tell how its choices affect later users.
`, claims([
['The author considers an overall average sufficient for deciding who benefits.',1,'A argues it can hide very different experiences.'],
['The author thinks a late workshop can improve details.',0,'D gives signs, crossings and connection information.'],
['The author predicts that rail use will rise within five years.',2,'No five-year prediction is made.'],
['The author wants access questions posed before site selection.',0,'D says questions should be asked at the beginning.'],
['The author thinks a single measurement captures permanent effects.',1,'E opens by rejecting that assumption.'],
], true), multiple([
['What explained most of the expected gain for people with cars?', 'Shorter drives|Less time finding a parking space|Cheaper tickets',1,'B attributes the savings mainly to parking.'],
['How did the station move affect shops?', 'All gained customers|Only the newest shops gained customers|The effect depended on the location',2,'B contrasts the two walking routes.'],
['Why was the loop-bus timing plan dropped?', 'It would make students late|It needed a new bridge|It was too slow at night',0,'C says it would arrive after lessons began.'],
['Why were evening services overlooked?', 'Evening passengers were counted less carefully|Evening services required a new operator|Passengers asked for fewer buses',0,'C identifies emphasis on morning counts.'],
]), blanks([
['The added walk took about ___ minutes.',['10','ten'],'B gives roughly ten minutes.'],
['A new pedestrian ___ did not remove the extra walking time.','bridge','B names the infrastructure.'],
['The bus operator introduced a direct morning ___','bus','C describes how the operator resolved the conflict.'],
['When workshops began the main construction ___ was already signed.','contract','D explains the timing of feedback.'],
['The first extra survey targets people who stopped using ___','rail','E identifies former railway passengers.'],
])),
  ],
};
