export const company={name:'Elite K9 Solutions Zimbabwe',telephone:'07744478695',whatsapp:'0774478695',wa:'https://wa.me/263774478695',address:'108 Logan Park, Hertifield, Harare, Zimbabwe.',facebook:process.env.NEXT_PUBLIC_FACEBOOK_URL||'',origin:process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:'')};
export const groups=['Training & Behaviour','Specialist Canine Training','Professional Development','Canine Care & Sales'];
export const basicObedience={
name:'Basic Obedience Training',
price:'US$250',
description:'At Elite K9 Solutions Zimbabwe, our Basic Obedience Training programme is designed to develop disciplined, responsive and well-mannered dogs.',
coverage:'Training covers essential commands such as Sit, Stay, Come, Down, Heel, Leave It and No. It also includes leash control, socialisation, impulse control and proper handler-dog interaction.',
goal:'Our goal is to help you develop a dog that listens, responds to instructions and behaves appropriately at home and in public.',
tagline:'Excellence in Every Paw.',
skills:[
{name:'Sit Command',description:'Teaching the dog to sit when instructed.'},
{name:'Stay Command',description:'Teaching the dog to remain in one position until released.'},
{name:'Come Command (Recall)',description:'Teaching the dog to return to the handler when called.'},
{name:'Down Command',description:'Teaching the dog to lie down on command.'},
{name:'Heel Command',description:'Teaching the dog to walk beside the handler without pulling.'},
{name:'Leave It',description:'Teaching the dog to avoid unwanted objects, food or distractions.'},
{name:'No Command',description:'Teaching the dog to respond appropriately to correction.'},
{name:'Leash Training',description:'Developing proper walking habits and control while on a leash.'},
{name:'Socialisation',description:'Teaching the dog to behave appropriately around people, other dogs and different environments.'},
{name:'Impulse Control',description:'Teaching the dog patience, self-control and calm behaviour.'}
]};
export const services=[
{slug:'obedience-training',name:basicObedience.name,group:0,image:9313625,short:'A shared language. A more connected everyday.',description:basicObedience.description,focus:['Sit, Stay, Come, Down and Heel','Leave It, No and leash control','Socialisation, impulse control and handler-dog interaction']},
{slug:'puppy-potty-training',name:'Puppy & Potty Training',group:0,image:24409111,short:'Small steps. Strong foundations.',description:'Early training focused on household routines, appropriate behaviour and foundational obedience.',focus:['Household and toilet routines','Age-appropriate learning','Confidence and owner guidance']},
{slug:'scent-detection',name:'Scent Detection Training',group:1,image:4148998,short:'Channel instinct into purposeful work.',description:'Specialist enquiries for scent-work development and detection training. Discuss your intended application and the dog’s suitability with the team.',focus:['Scent-work foundations','Focused search behaviours','Dog and handler suitability']},
{slug:'behaviour-refinement',name:'Canine Behaviour Refinement',group:0,image:13918163,short:'Understanding comes before progress.',description:'Guidance around behavioural challenges, control and responsible handling, with an enquiry centred on your dog’s everyday environment.',focus:['Understanding routines and triggers','Communication and handling','Practical goals for daily life']},
{slug:'aggression-management',name:'Aggression & Behaviour Management',group:0,image:9313625,short:'A considered first step for complex behaviour.',description:'Individual assessment enquiries for dogs displaying aggression or concerning behaviours. Suitability and next steps are discussed individually; outcomes cannot be guaranteed.',focus:['Share a clear behaviour history','Discuss safe handling and assessment','Agree appropriate next steps before attending']},
{slug:'handler-training',name:'Dog Handler Training',group:1,image:13918163,short:'Confidence at both ends of the lead.',description:'Training enquiries for people responsible for handling and working with dogs, including communication, control and responsible working practices.',focus:['Clear cues and observation','Responsible canine handling','Working-dog communication']},
{slug:'trainer-training',name:'Professional Dog Trainer Training',group:2,image:9313625,short:'Develop your understanding of canine training.',description:'Development enquiries for individuals interested in canine training. Ask about current learning opportunities, entry requirements and course content.',focus:['Training principles and observation','Practical handling development','Discuss course content and entry requirements']},
{slug:'grooming',name:'Dog Grooming',group:3,image:6816841,short:'Care that belongs in every routine.',description:'Grooming and general canine care enquiries. Share your dog’s breed, coat type and care requirements so the team can discuss suitable options.',focus:['Coat and care requirements','Handling considerations','Confirm available grooming options']},
{slug:'kennel-management',name:'Kennel Management',group:2,image:4148998,short:'Thoughtful management. Responsible care.',description:'Enquiries relating to responsible kennel operations, canine management and kennel management training.',focus:['Daily care and routines','Responsible kennel operations','Management and training enquiries']},
{slug:'dog-sales',name:'Dog Sales & Enquiries',group:3,image:10013055,short:'The right match starts with a conversation.',description:'Contact us to enquire about current availability. No breeds, puppies, trained dogs or prices are advertised as available until confirmed by the team.',focus:['Discuss your household or working needs','Ask about current availability','Confirm suitability, records and terms directly']}
];
export const programmes=[
{name:'Puppy Foundations',service:1,audience:'New puppy owners',focus:'Household routines, toilet habits, early cues and gentle introductions to learning.',benefit:'Build a consistent starting point for life together.'},
{name:basicObedience.name,service:0,audience:'Owners seeking better everyday communication',focus:basicObedience.coverage,benefit:basicObedience.goal},
{name:'Behaviour Development',service:3,audience:'Owners navigating unwanted or concerning behaviour',focus:'Understanding behaviour history, routines and responsible handling.',benefit:'Identify suitable goals and assessment needs for your dog.'},
{name:'Specialist Working Dogs',service:2,audience:'People exploring scent work or working-dog development',focus:'Purposeful canine work, scent development and dog–handler suitability.',benefit:'Discuss an appropriate pathway for your intended application.'},
{name:'Handler Training',service:5,audience:'Owners and people responsible for working dogs',focus:'Clear communication, observation, control and handling practices.',benefit:'Develop a more considered working relationship.'},
{name:'Professional Development',service:6,audience:'Aspiring trainers and kennel managers',focus:'Training principles, handling development and responsible canine management.',benefit:'Explore current learning opportunities with the team.'}
];
export const faqs=[
['What does Basic Obedience Training cost and include?',`Basic Obedience Training costs ${basicObedience.price}. It covers Sit, Stay, Come, Down, Heel, Leave It and No, plus leash training, socialisation, impulse control and proper handler-dog interaction. Contact the team to discuss suitability and arrangements.`],
['At what age should I start training my puppy?','You can begin with gentle, age-appropriate routines early on. Share your puppy’s age and vaccination status with the team to discuss suitable sessions and environments.'],
['Can an older dog still learn obedience?','Adult dogs can learn new habits. The approach depends on the individual dog, previous learning and your goals. Ask about an appropriate starting point.'],
['Do you offer training for aggressive dogs?','You can enquire about an individual assessment for aggression or concerning behaviour. Describe the behaviour before bringing your dog in, so safe arrangements can be discussed. No guaranteed correction is promised.'],
['How do I enquire about a training programme?','Choose a programme and select “Ask About This Programme”. Complete your details to prepare a WhatsApp message. Your consultation is requested only after you send it and the team responds.'],
['Do you provide handler training?','Handler training enquiries are welcome. Explain your role, experience and the type of dog you work with so the team can discuss suitable options.'],
['Can I enquire about trained dogs for sale?','Yes. Contact the team to enquire about current availability and suitability. Availability, breeds, prices and terms must be confirmed directly.'],
['Do you provide grooming services?','Dog grooming enquiries are welcome. Share your dog’s breed, coat type and any handling considerations when you contact us.'],
['Where is Elite K9 Solutions located?','The supplied address is 108 Logan Park, Hertifield, Harare, Zimbabwe. Contact the team to confirm directions and arrange a visit.'],
['How can I contact your team?','Call 07744478695 or WhatsApp 0774478695. The enquiry form prepares a message for WhatsApp; it does not automatically send or confirm a booking.']
];
export function enquiry(service:string){return `/contact?service=${encodeURIComponent(service)}#enquiry`;}
