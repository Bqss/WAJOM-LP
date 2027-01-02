import { metrics as metricsMs, shifts as shiftsMs, personas as personasMs, inclusions as inclusionsMs, faqs as faqsMs } from './landing.ms';

export const metrics = [
	{ ...metricsMs[0], label: 'More prospects' },
	{ ...metricsMs[1], label: 'Automated replies' },
	{ ...metricsMs[2], label: 'Active leaders' },
	{ ...metricsMs[3], label: 'Satisfaction rate' }
];

export const shifts = [
	{ ...shiftsMs[0], label: 'Time', was: '80% of time spent on admin work', now: '80% of time spent on leadership and strategy' },
	{ ...shiftsMs[1], was: 'Manual, inconsistent and easy to miss', now: 'Automated and consistent, 24 hours a day' },
	{ ...shiftsMs[2], label: 'Duplication', was: 'Every team member works their own way', now: 'One JSON file, the same system for the whole team' },
	{ ...shiftsMs[3], label: 'Response', was: 'Prospects are lost because replies are slow', now: 'Instant replies even when the laptop is closed' },
	{ ...shiftsMs[4], label: 'Scale', was: 'The system stalls as prospects increase', now: '10 to 10,000 prospects with the same workload' },
	{ ...shiftsMs[5], label: 'Energy', was: 'Burnout from repetitive work', now: 'Focus on growth, not admin work' }
];

export const personas = [
	{ ...personasMs[0], name: 'MLM Leader', body: 'New and experienced leaders who want automated follow-up across the entire team.', tags: ['Recruitment automation', 'Consistent training', 'Team duplication'], alt: 'An MLM leader presenting strategy to a team in a meeting room' },
	{ ...personasMs[1], name: 'Real Estate Agency Leader', body: 'Manage an agent team with a standardised client follow-up process.', tags: ['Lead nurturing', 'Client follow-up', 'Performance tracking'], alt: 'A real estate agency leader holding a phone in front of a property development model' },
	{ ...personasMs[2], name: 'Insurance Team Leader', body: 'Automate client follow-up and training systems for junior agents.', tags: ['Policy follow-up', 'Agent training', 'Client retention'], alt: 'An insurance team leader reviewing policy documents at a desk' },
	{ ...personasMs[3], name: 'Gold Investment Leader', body: 'Manage investors and automate education for every prospect.', tags: ['Investor education', 'Market updates', 'Knowledge sharing'], alt: 'A gold investment leader inspecting gold bars on a desk' }
];

export const inclusions = [
	{ ...inclusionsMs[0], title: 'Live Zoom class access', body: 'Direct guidance on setting up AI Chat and automated closing.' },
	{ ...inclusionsMs[1], title: '1.5M free AI tokens', body: 'Worth RM150, transferred directly to your Wajom account.' },
	{ ...inclusionsMs[2], title: 'Class WhatsApp group', body: 'Zoom notifications and ongoing coaching discussions.' },
	{ ...inclusionsMs[3], title: '1-on-1 assistance', body: 'Account setup support before class begins.' }
];

export const faqs = [
	{ ...faqsMs[0], q: 'How long does it take to set up Wajom?', a: 'You can start using our automation system in 15 minutes. The support team will guide you step by step until everything runs smoothly.' },
	{ ...faqsMs[1], q: 'Is Wajom safe to use with WhatsApp Business?', a: 'Yes. Wajom follows WhatsApp guidelines and uses the official WhatsApp Business API. Thousands of business owners use it without issues.' },
	{ ...faqsMs[2], q: 'Can I customise messages and campaigns for my business?', a: 'Completely. You control every message, campaign flow and brand detail: set the tone of voice, add your company logo and build industry-specific campaigns.' },
	{ ...faqsMs[3], q: 'What if I am not tech-savvy?', a: 'Wajom is designed for everyone. The interface is drag-and-drop, with complete training and 24/7 support throughout the journey.' },
	{ ...faqsMs[4], q: 'Is there a trial period or money-back guarantee?', a: 'Wajom is a subscription service. You may request a refund within 24 hours of payment. Full details are in our Refund Policy (wajom.co/refund-policy).' },
	{ ...faqsMs[5], q: 'How many prospects can I handle?', a: 'There is no limit. The system scales with your business, from 100 to 100,000 prospects with the same efficiency.' }
];

