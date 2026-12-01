import {PageIntro,Gallery} from '@/components/site';
export const metadata={title:'Canine Training Photography Gallery',description:'Explore an illustrative visual introduction to obedience, working dogs, puppy training and canine handlers.',alternates:{canonical:'/gallery'}};
export default function GalleryPage(){return <><PageIntro label="FOCUS / MOVEMENT / CONNECTION" title="A partnership, in pictures." description="An editorial look at the world of canine training. Explore the collection, or select a photograph for a closer view."/><Gallery/></>}
