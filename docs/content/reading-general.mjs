import { section, claims, blanks, multiple, matching } from './reading-helpers.mjs';

export const general = {
  '01': [
    section('Four community venue notices', `
A. OLD MILL STUDIO. Our upstairs room holds 14 and can be booked by the hour. Saturday mornings are reserved for free drawing sessions. The building has no lift. The downstairs gallery can be hired after 6 pm and is accessible from the street. We supply folding chairs for either space. Hot food is allowed in the gallery only. Booking requests must be received three working days before your event.

B. RIVERSIDE ROOM. The main room holds 40 and has its own small kitchen. Half-day bookings include 30 minutes to set up. The projector is included, but customers must bring their own adapter. We cannot accept amplified music after 9 pm. The room is currently closed on Mondays for building work.

C. THE GARDEN CABIN. This small, heated venue beside the nature trail holds 10 people. It is available seven days a week. Only Cabin users have access to an outdoor covered seating area. There is no drinking water on site. Bring a supply, take all rubbish home, and collect the key from the visitor centre.

D. HILL ROAD LIBRARY. Two meeting rooms are free for volunteer groups that provide a public activity. Businesses are welcome at the usual commercial rate. Both rooms have hearing loops and step-free entrances. You may change the booking once without a fee if you contact us at least 48 hours in advance. The small room closes at 5 pm.
`, matching('Which notice gives this information? A letter may be used more than once.', ['A','B','C','D'], [
['An adapter should be supplied by the people booking.',1,'B includes a projector but requires an adapter.'],
['Certain volunteer organisations can avoid hire charges.',3,'D offers free rooms for qualifying groups.'],
['Users need to bring drinking water.',2,'C has no drinking water.'],
['Stairs are the only way to reach an upstairs room.',0,'A states that there is no lift.'],
['A booking can be transferred once under specified conditions.',3,'D gives a 48-hour condition.'],
['There is a sheltered seating area outside.',2,'C describes the covered seating.'],
['One day of the week is currently unavailable.',1,'B is closed Mondays.'],
]), claims([
['Visitors may serve hot food in the Old Mill upstairs room.',1,'Hot food is allowed in the gallery only.'],
['The Garden Cabin is open every day.',0,'C states seven days a week.'],
['The Riverside Room has a window overlooking the river.',2,'The room name does not establish the view.'],
['Both Hill Road rooms have hearing loops.',0,'D expressly says both.'],
['All Hill Road rooms close at 5 pm.',2,'Only the smaller room’s closing time is stated.'],
['Riverside half-day bookings include time for setup.',0,'B includes 30 minutes.'],
])),
    section('How the warehouse handles deliveries and shifts', `
A. DELIVERIES. Drivers normally report to the office at Gate 2. Gate 1 is closed to vehicles after 10 am on weekdays. Show a delivery reference before you unload. Frozen goods go straight to the cold store after a temperature check. For all other goods, leave the pallet in the marked area until a warehouse team member has counted the boxes. If the delivery note and the count differ, ask the supervisor to sign an exception note. Packaging can be left in the recycling cage by the main office. Drivers are responsible for clearing their own loose straps from the vehicle area.

B. SHIFT CHANGES. Requests to exchange a weekend shift must be submitted through the staff portal by noon on Wednesday. Give the date and the name of an eligible colleague who has agreed to the swap. A request remains provisional until the team leader approves it. If you are ill, call the floor coordinator before your shift starts; the portal should not be used to report an absence. The company will provide replacement gloves for worn pairs. If your safety boots have split, report the damage to facilities before you work in the unloading area.

C. TRAINING. New joiners spend their first morning in the classroom next to the canteen. Bring a photo ID and wear suitable shoes. During the following three shifts a named mentor will check your work at the end of the shift. You can use the portal to review written instructions. Staff who are learning to operate powered equipment must also complete an in-person assessment. The trainer can arrange an interpreter if told before the week begins.
`, blanks([
['Drivers normally check in at Gate ___.',['2','two'],'A names Gate 2 as the standard check-in.'],
['Before unloading, show the delivery ___.','reference','A requires a delivery reference.'],
['Frozen goods are checked for ___ before storage.','temperature','A specifies a temperature check.'],
['A supervisor signs an ___ when the count differs.','exception note','A gives the escalation procedure.'],
['The recycling cage stands near the ___.','main office','A gives its location.'],
['A swap request needs the name of an eligible ___.','colleague','B requires a colleague who has agreed.'],
['To report an absence, phone the floor ___.','coordinator','B says to call the floor coordinator.'],
]), multiple([
['When is the normal deadline for weekend swaps?', 'Monday morning|Wednesday at noon|Friday afternoon',1,'B gives Wednesday at noon.'],
['Who confirms a shift exchange?', 'The driver|The colleague proposing it|The team leader',2,'The request is provisional until approved.'],
['Where do new staff start training?', 'The staff portal|The classroom by the canteen|The recycling cage',1,'C places the first morning in the classroom.'],
['When does the mentor check new staff during the next three shifts?', 'At the end of each shift|At lunchtime|Before work each day',0,'C says checks are at the end.'],
['Which training requires an in-person assessment?', 'Using the portal|Exchanging a shift|Operating powered equipment',2,'C calls for an additional in-person assessment.'],
['What needs to be arranged before the week begins?', 'Use of the portal|An interpreter if required|Delivery references',1,'Notify the trainer in advance.'],
])),
    section('The changing purpose of street markets', `
A. For decades, shoppers in the fictional borough of Darnford bought household items at an outdoor market beside the bus station. Many traders rented the same pitch for years. Then a supermarket opened beside the ring road. The markets office expected lower prices to make the main difference, but traders interviewed customers who had changed where they shopped. Respondents talked more often about one-stop shopping and carrying heavy groceries straight to a car. The market sold the same staple goods, but it could not easily match that convenience.

B. After several unsuccessful attempts to reduce weekly fees, the authority tried letting empty pitches to businesses by the day. Early applicants included people selling small batches of jam, prints, and clothing repairs. Few intended to staff a stall every day. A daily pitch gave them space to test whether enough customers wanted their product before committing to a regular lease. Demand was strongest on Saturdays. The office began reserving some pitches for first-time traders on that day.

C. For some existing traders, the change brought visitors who had never been to the market. For others, it introduced a new problem. Visitors attending the craft stalls sometimes blocked the aisles without buying ordinary groceries. One trader proposed placing all craft stalls together in a separate area. The organiser tried this for a month, but it reduced opportunities for people to notice the existing stalls. The current layout uses a mixture, with wider gaps around stalls that attract queues.

D. The market manager was asked to report whether the changes had worked. Counting all visitors was straightforward, but it was difficult to tell how visitors affected individual traders. The manager tested a short voluntary diary that allowed each trader to record the number of transactions without revealing revenue. Participation grew after the manager explained that results would be published only in groups. The manager still does not have data from every trader.

E. In the next stage the authority will test early-evening sessions. The market's opening hours currently overlap with many residents' working hours. Public transport after 7 pm is infrequent, so authorities have asked operators about a timed connection. They may add better lighting near the stalls even if the bus plan is delayed. A successful session would need to remain useful for ordinary trips as well as attract visitors from outside the borough.
`, matching('Choose the main heading for each paragraph.', [
'Changing reasons for choosing a venue','A smaller commitment for sellers','An experiment with the layout','A more informative way to measure success','Trying a different time of day','A cancelled bus service',
], [
['Paragraph A',0,'The paragraph explains why customers changed their habits.'],
['Paragraph B',1,'Daily stalls make it easier to experiment.'],
['Paragraph C',2,'The organiser changed and then reconsidered the stall arrangement.'],
['Paragraph D',3,'The diary gathers transaction information.'],
['Paragraph E',4,'The next trial involves evening sessions.'],
]), claims([
['Customers often mentioned convenience after changing shops.',0,'A reports one-stop shopping and access to a car.'],
['Lower weekly fees were consistently successful.',1,'B says attempts to reduce weekly fees were unsuccessful.'],
['Craft stalls will be given preference at Christmas.',2,'The text identifies no Christmas rule.'],
['Participation grew after traders heard how results would be published.',0,'D indicates that grouped publication helped.'],
['The manager collected information from all traders.',1,'D says this was not achieved.'],
]), blanks([
['The market was located beside the ___.','bus station','Paragraph A gives its original location.'],
['Day pitches attracted especially strong demand on ___.','Saturdays','Paragraph B gives the busiest date.'],
['Traders could report ___ without reporting revenue.','transactions','The diaries captured transaction counts.'],
['The borough may install better ___ near the stalls.','lighting','The improvement may proceed even if the bus plan is delayed.'],
])),
  ],
  '02': [
    section('Adult learning and community facilities', `
A. HARBOR LANGUAGES. Our Tuesday conversation group is open to adults at intermediate level. To join, email a short description of your experience. There are no exams and the fee covers printed material. We offer a separate pronunciation workshop one Saturday each month. There is no parking at the entrance.

B. MILL STREET MEDIA. Borrow a camera or use our audio editing desks. An introductory appointment is necessary before using the equipment without supervision. Cameras can only be taken home by residents of the borough. Headphones may be borrowed free while working in the building.

C. THE EAST END WORKSHOP. This volunteer-run space provides bicycles and tools for a weekly repair session. You may bring your own bike. Used parts are sold at cost; help is free. We lend out basic tool sets by the week. Members must leave a deposit that is returned when the tools come back on time and complete.

D. WILLOW COMMUNITY POOL. Public evening sessions operate from 6 to 9 pm except on Thursday, when the pool is reserved for lessons. Lifeguards are on duty throughout. The pool has a hoist, which should be booked before you arrive. Swimmers aged under 12 must come with an adult.
`, matching('Which notice gives the information? You may reuse a letter.', ['A','B','C','D'], [
['A staff member must introduce you to equipment first.',1,'Media users need an introductory appointment.'],
['People can buy parts at the price paid by the organiser.',2,'The workshop sells used parts at cost.'],
['Some young users must have an accompanying adult.',3,'The pool rule applies under age 12.'],
['A supplementary class deals with speech sounds.',0,'A advertises a monthly pronunciation workshop.'],
['One lending service is restricted by place of residence.',1,'Only borough residents can take cameras home.'],
['One evening is set aside for classes.',3,'Thursday is for lessons.'],
['You can get back the money left when you borrowed equipment.',2,'Returns must be on time and complete.'],
]), claims([
['The conversation group offers exams.',1,'A explicitly states there are no exams.'],
['Headphones can be borrowed free for use inside Mill Street Media.',0,'B gives free on-site use.'],
['The repair session is the busiest workshop event.',2,'No attendance comparison is given.'],
['The pool requests advance booking of a hoist.',0,'D says to book it in advance.'],
['The language group meets in a room above a shop.',2,'The notice gives no detail about the room.'],
['You must be a borough resident to use an audio editing desk.',2,'B restricts take-home cameras and does not give a residence rule for desks.'],
])),
    section('Guidance for university accommodation staff', `
A. KEY ISSUES. If a resident is locked out, verify their student ID and check the occupancy record before issuing a temporary card. Temporary cards expire at 10 am the next day and must be returned to the reception desk. Never write a room number on a temporary card. If a card is lost permanently, the resident must make a request to the accommodation office, which will issue a replacement. You may give a visitor a badge if their host meets them at reception. Visitors must return badges when leaving, even if they expect to return that day.

B. MAINTENANCE. For damage that is not urgent, send a request using the service form and include a description of the fault. Include a photo only if it can be taken without identifying residents. If a corridor has standing water, close access to the affected area and phone the duty engineer. Keep the entrance to the nearest fire escape clear. If a notice is needed, use the printed signs stored in the cabinet. Staff should record the time a repair is complete before closing the incident.

C. WORKING HOURS. Remember to sign in at the end of the hall before opening reception. Requests to leave early should be sent to the shift supervisor through the staff portal. If bad weather makes it impossible to travel, call the duty phone as soon as possible. Pay forms must reach payroll on the second Friday of the month. Staff may claim the cost of a taxi home after midnight if they retain a receipt. The evening training sessions are paid at the usual hourly rate.
`, blanks([
['Verify a student ID and the ___ before giving a temporary card.','occupancy record','A lists the two checks.'],
['Temporary cards expire at ___ am the following day.',['10','ten'],'A states the expiry time.'],
['A replacement for a permanently lost card is issued by the ___.','accommodation office','A identifies the responsible office.'],
['Send non-urgent faults through the ___.','service form','B explains the normal process.'],
['Call the ___ if standing water is found in a corridor.','duty engineer','The duty engineer is the urgent contact.'],
['Printed signs are stored in a ___.','cabinet','B identifies the cabinet.'],
['Staff log the ___ a repair is complete.','time','The log precedes closure.'],
]), multiple([
['When should a visitor give a badge back?', 'Whenever leaving|After a week|Only after the final visit that day',0,'Badges are returned on every departure.'],
['What condition applies to photos in maintenance requests?', 'They must be in colour|They must not identify residents|They must contain a room number',1,'B permits photos only under this condition.'],
['Where should a request to end a shift early go?', 'To payroll|To a host|To the shift supervisor via the portal',2,'C gives the channel and recipient.'],
['How should weather-related absence be reported?', 'Call the duty phone|Send a paper letter|Wait until the next shift',0,'C instructs staff to call promptly.'],
['When are pay forms due?', 'Every Sunday|On the second Friday of the month|On the last day of each month',1,'C gives the monthly deadline.'],
['When is a taxi home eligible for reimbursement?', 'Before 8 pm with manager approval|At any time|After midnight with a receipt',2,'C names the time and evidence needed.'],
])),
    section('A canal’s next chapter', `
A. A canal running through the fictional district of Long Beech was built for freight before local roads could carry heavy wagons. Coal went one way and timber returned the other. By the time roads were improved, the canal operator had spent a considerable sum expanding its locks. The expansion had been expected to support larger cargoes. In the end, competition from road vehicles reduced the number of freight journeys, and two of the newest locks fell out of use before the older ones.

B. Closure proposals made residents look more closely at the towpath. A walkers’ group began at the western end, where the bank was comparatively wide. When it invited wheelchair users to plan a route, it found the most important obstacles were gates rather than gradients. The original pedestrian barriers had been shaped to stop motorcycles but were hard to pass even with a narrow chair. The group sought replaceable barriers with openings that met new access guidelines. It also recorded sites where improvement would require work on a bridge or private property.

C. Restoration did not involve rebuilding the whole canal. One stretch had developed a variety of shallow-water habitats. Excavating it to the old freight depth would have damaged these habitats. The board instead agreed to clear sunken objects in one marked channel and maintain an ecologist’s survey of the shallower edges. Boats may use the cleared section at low speed. The decision balances access and an objective of keeping fewer sections under intensive maintenance.

D. Some former warehouses are now used by local businesses. The board restricted conversion of unloading bays to permanent storage when that would obstruct the public path. It offered extra signs and lighting in an alternative entrance as a condition of an agreement. Some shop owners had promised to pay for the signs, but a community grant eventually covered that part. Shopkeepers still take turns reporting broken lights and other faults.

E. Evaluating the route has been harder than opening it. An electronic counter can count trips but cannot easily distinguish a person who uses the canal every day from many one-time visitors. The board has asked an independent team to survey a sample at different times and assess their origin and purpose. The team will also distribute paper copies of a short questionnaire in nearby libraries so that households who rarely use the canal can explain what has kept them away.
`, matching('Which paragraph contains this information? A letter may be used more than once.', ['A','B','C','D','E'], [
['An unintended access problem caused by a measure aimed at other users',1,'The motorcycle barriers also restricted wheelchairs.'],
['Reasons to avoid restoring an original depth',2,'Shallow-water habitats would be damaged.'],
['An unexpected source of funding',3,'The grant replaced the shop owners’ planned contribution.'],
['A way of reaching people who rarely visit',4,'Paper surveys are sent through libraries.'],
['Infrastructure that went out of use sooner than older equivalents',0,'Two new locks fell out of use before older locks.'],
]), claims([
['Road improvements brought additional competition for freight.',0,'A links competition from road vehicles to declining trips.'],
['The wheelchair route was mostly blocked by steep slopes.',1,'B identifies gates as more important than gradients.'],
['Some canal-edge habitat is surveyed.',0,'C says the board maintains ecologist surveys.'],
['The board later put all of the old warehouses up for sale.',2,'Current businesses are mentioned but the sale is not.'],
['An electronic counter readily distinguishes frequent users from first-time users.',1,'E says it cannot distinguish those groups easily.'],
]), blanks([
['The original freight travelling in one direction included ___','coal','The coal travelled one way and timber returned.'],
['The group found that ___ were the main wheelchair obstacle.','gates','B identifies gates rather than slopes.'],
['Boats using the cleared channel must travel at low ___','speed','C specifies this condition.'],
['Residents can obtain paper survey copies at local ___','libraries','E describes this non-visitor outreach.'],
])),
  ],
};
