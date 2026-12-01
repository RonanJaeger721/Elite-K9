import {PageIntro} from '@/components/site';
import {faqs} from '@/lib/content';
export const metadata={title:'Dog Training Questions & Answers',description:'Answers to common questions about puppy training, older dogs, aggression enquiries, handlers, grooming and contacting Elite K9 Zimbabwe.',alternates:{canonical:'/faqs'}};
export default function FAQ(){return <><PageIntro label="A LITTLE CLARITY BEFORE YOU BEGIN" title="Good questions. Thoughtful next steps." description="Practical answers to help you start a conversation about your dog, your goals and the support you’re looking for."/><section className="wrap faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><div><p>{a}</p></div></details>)}</section></>}
