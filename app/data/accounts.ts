// ── Shared account data for AccountsList + AccountView ──────────────────────

export type Heat = 'SURGE' | 'HOT' | 'WARM' | 'COLD';

export interface AccountRecord {
  id: string;
  rank: number;
  name: string;
  ticker: string;
  industry: string;
  subIndustry: string;
  hq: string;
  employees: string;
  revenue: string;
  avatar: string;
  avatarGradient: [string, string];
  intentScore: number;
  engagementScore: number;
  heat: Heat;
  heatColor: string;
  stage: string;
  stageNum: number;
  pipeline: string;
  pipelineRaw: number;       // in $M
  contacts: number;
  owner: string;
  lastTouch: string;
  daysInPipeline: number;
  winProbability: number;
  competitors: string[];
  topIntentTopics: { topic: string; score: number }[];
  closeDate: string;
  notes: string;
}

const HEAT_COLORS: Record<Heat, string> = {
  SURGE: '#EF2146',
  HOT:   '#ED8905',
  WARM:  '#2ABAFF',
  COLD:  '#FFFFFF40',
};

export const accounts: AccountRecord[] = [
  {
    id: 'walmart', rank: 1,
    name: 'Walmart', ticker: 'WMT', industry: 'Retail', subIndustry: 'Big-Box Retail',
    hq: 'Bentonville, AR', employees: '2.1M', revenue: '$648B',
    avatar: 'WM', avatarGradient: ['#0071CE', '#004F9A'],
    intentScore: 88, engagementScore: 82, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Negotiation', stageNum: 6, pipeline: '$3.8M', pipelineRaw: 3.8,
    contacts: 9, owner: 'Sarah Chen', lastTouch: '2 days ago', daysInPipeline: 94,
    winProbability: 71,
    competitors: ['Claroty', 'Dragos'],
    topIntentTopics: [{ topic: 'OT/IoT Security', score: 88 }, { topic: 'Retail Cyber Risk', score: 74 }, { topic: 'Supply Chain Security', score: 61 }],
    closeDate: 'Apr 30, 2025',
    notes: 'Procurement review underway. CTO is champion. Legal redlines in progress.',
  },
  {
    id: 'amazon', rank: 2,
    name: 'Amazon', ticker: 'AMZN', industry: 'Technology', subIndustry: 'Cloud / E-Commerce',
    hq: 'Seattle, WA', employees: '1.5M', revenue: '$575B',
    avatar: 'AZ', avatarGradient: ['#FF9900', '#E47911'],
    intentScore: 71, engagementScore: 65, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$5.1M', pipelineRaw: 5.1,
    contacts: 6, owner: 'David Kim', lastTouch: '8 days ago', daysInPipeline: 47,
    winProbability: 38,
    competitors: ['Palo Alto Networks', 'Cisco'],
    topIntentTopics: [{ topic: 'Cloud Security Posture', score: 71 }, { topic: 'Data Center OT', score: 58 }, { topic: 'Zero Trust Network', score: 52 }],
    closeDate: 'Jun 30, 2025',
    notes: 'AWS security team evaluating IoT device visibility. Needs SIEM integration story.',
  },
  {
    id: 'apple', rank: 3,
    name: 'Apple', ticker: 'AAPL', industry: 'Technology', subIndustry: 'Consumer Electronics',
    hq: 'Cupertino, CA', employees: '160K', revenue: '$391B',
    avatar: 'AP', avatarGradient: ['#555555', '#333333'],
    intentScore: 64, engagementScore: 58, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Qualification', stageNum: 2, pipeline: '$4.4M', pipelineRaw: 4.4,
    contacts: 4, owner: 'Jennifer Wu', lastTouch: '14 days ago', daysInPipeline: 31,
    winProbability: 29,
    competitors: ['CrowdStrike', 'Palo Alto Networks'],
    topIntentTopics: [{ topic: 'Manufacturing OT', score: 64 }, { topic: 'Endpoint Visibility', score: 55 }, { topic: 'Supply Chain Risk', score: 48 }],
    closeDate: 'Jul 31, 2025',
    notes: 'Manufacturing security initiative in Cupertino. Security VP newly hired from Cisco.',
  },
  {
    id: 'unitedhealth', rank: 4,
    name: 'UnitedHealth Group', ticker: 'UNH', industry: 'Healthcare', subIndustry: 'Managed Care',
    hq: 'Minnetonka, MN', employees: '440K', revenue: '$371B',
    avatar: 'UH', avatarGradient: ['#006699', '#004C80'],
    intentScore: 82, engagementScore: 76, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Technical Evaluation', stageNum: 4, pipeline: '$2.9M', pipelineRaw: 2.9,
    contacts: 8, owner: 'Mike Torres', lastTouch: '4 days ago', daysInPipeline: 78,
    winProbability: 58,
    competitors: ['Claroty', 'Medigate'],
    topIntentTopics: [{ topic: 'Medical Device Security', score: 82 }, { topic: 'HIPAA Compliance', score: 79 }, { topic: 'Clinical IoT', score: 71 }],
    closeDate: 'May 31, 2025',
    notes: 'Post-Change Healthcare breach urgency. CISO fast-tracking medical IoT visibility RFP.',
  },
  {
    id: 'berkshire', rank: 5,
    name: 'Berkshire Hathaway', ticker: 'BRK', industry: 'Financial', subIndustry: 'Conglomerate',
    hq: 'Omaha, NE', employees: '396K', revenue: '$364B',
    avatar: 'BH', avatarGradient: ['#2E3B4E', '#1A2533'],
    intentScore: 24, engagementScore: 18, heat: 'COLD', heatColor: HEAT_COLORS.COLD,
    stage: 'Prospecting', stageNum: 1, pipeline: '$1.2M', pipelineRaw: 1.2,
    contacts: 1, owner: 'Lisa Park', lastTouch: '45 days ago', daysInPipeline: 12,
    winProbability: 8,
    competitors: [],
    topIntentTopics: [{ topic: 'OT Security', score: 24 }, { topic: 'Industrial Risk', score: 19 }],
    closeDate: 'Q4 2025',
    notes: 'Early stage. BNSF Railway subsidiary is the OT security entry point. No active engagement yet.',
  },
  {
    id: 'alphabet', rank: 6,
    name: 'Alphabet (Google)', ticker: 'GOOGL', industry: 'Technology', subIndustry: 'Internet / Cloud',
    hq: 'Mountain View, CA', employees: '182K', revenue: '$307B',
    avatar: 'AL', avatarGradient: ['#4285F4', '#1557B0'],
    intentScore: 67, engagementScore: 61, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$6.2M', pipelineRaw: 6.2,
    contacts: 5, owner: 'Sarah Chen', lastTouch: '9 days ago', daysInPipeline: 55,
    winProbability: 34,
    competitors: ['Palo Alto Networks', 'Cisco'],
    topIntentTopics: [{ topic: 'Data Center Security', score: 67 }, { topic: 'Network Visibility', score: 60 }, { topic: 'Zero Trust', score: 54 }],
    closeDate: 'Jul 31, 2025',
    notes: 'GCP team exploring OT/IoT security at physical data centers. Champion in Cloud Security team.',
  },
  {
    id: 'mckesson', rank: 7,
    name: 'McKesson', ticker: 'MCK', industry: 'Healthcare', subIndustry: 'Pharma Distribution',
    hq: 'Irving, TX', employees: '51K', revenue: '$299B',
    avatar: 'MC', avatarGradient: ['#E31837', '#B01229'],
    intentScore: 79, engagementScore: 72, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Proposal', stageNum: 5, pipeline: '$2.1M', pipelineRaw: 2.1,
    contacts: 7, owner: 'David Kim', lastTouch: '3 days ago', daysInPipeline: 102,
    winProbability: 64,
    competitors: ['Claroty'],
    topIntentTopics: [{ topic: 'Pharmaceutical OT', score: 79 }, { topic: 'DSCSA Compliance', score: 68 }, { topic: 'Supply Chain Visibility', score: 59 }],
    closeDate: 'Apr 15, 2025',
    notes: 'Proposal submitted last week. VP Operations is champion. Price negotiation expected.',
  },
  {
    id: 'cvs', rank: 8,
    name: 'CVS Health', ticker: 'CVS', industry: 'Healthcare', subIndustry: 'Pharmacy / Retail Health',
    hq: 'Woonsocket, RI', employees: '300K', revenue: '$357B',
    avatar: 'CV', avatarGradient: ['#CC0000', '#990000'],
    intentScore: 58, engagementScore: 51, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Technical Evaluation', stageNum: 4, pipeline: '$1.8M', pipelineRaw: 1.8,
    contacts: 5, owner: 'Jennifer Wu', lastTouch: '11 days ago', daysInPipeline: 66,
    winProbability: 44,
    competitors: ['Medigate', 'Claroty'],
    topIntentTopics: [{ topic: 'Clinical IoT', score: 58 }, { topic: 'POS Security', score: 47 }, { topic: 'HIPAA Compliance', score: 43 }],
    closeDate: 'May 30, 2025',
    notes: 'Pharmacy automation OT security is primary driver. IT Sec Director actively engaged.',
  },
  {
    id: 'cencora', rank: 9,
    name: 'Cencora', ticker: 'COR', industry: 'Healthcare', subIndustry: 'Pharma Distribution',
    hq: 'Chesterbrook, PA', employees: '46K', revenue: '$263B',
    avatar: 'CE', avatarGradient: ['#7C2D8E', '#5A1F6A'],
    intentScore: 31, engagementScore: 27, heat: 'COLD', heatColor: HEAT_COLORS.COLD,
    stage: 'Prospecting', stageNum: 1, pipeline: '$900K', pipelineRaw: 0.9,
    contacts: 2, owner: 'Mike Torres', lastTouch: '38 days ago', daysInPipeline: 18,
    winProbability: 12,
    competitors: [],
    topIntentTopics: [{ topic: 'Warehouse OT', score: 31 }, { topic: 'Supply Chain Risk', score: 26 }],
    closeDate: 'Q4 2025',
    notes: 'Initial outreach sent. No response from CIO office. Re-engage via industry event.',
  },
  {
    id: 'exxon', rank: 10,
    name: 'ExxonMobil', ticker: 'XOM', industry: 'Energy', subIndustry: 'Oil & Gas',
    hq: 'Spring, TX', employees: '62K', revenue: '$400B',
    avatar: 'XM', avatarGradient: ['#E30613', '#B00010'],
    intentScore: 85, engagementScore: 79, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Negotiation', stageNum: 6, pipeline: '$3.2M', pipelineRaw: 3.2,
    contacts: 10, owner: 'Lisa Park', lastTouch: '1 day ago', daysInPipeline: 118,
    winProbability: 74,
    competitors: ['Dragos', 'Claroty'],
    topIntentTopics: [{ topic: 'ICS/SCADA Security', score: 85 }, { topic: 'Pipeline Monitoring', score: 78 }, { topic: 'TSA Pipeline Compliance', score: 72 }],
    closeDate: 'Mar 31, 2025',
    notes: 'Contract redlines near final. Legal team aligned. Exec sponsor confirmed at SVP level.',
  },
  {
    id: 'costco', rank: 11,
    name: 'Costco', ticker: 'COST', industry: 'Retail', subIndustry: 'Warehouse Club',
    hq: 'Issaquah, WA', employees: '317K', revenue: '$238B',
    avatar: 'CO', avatarGradient: ['#005DAA', '#004080'],
    intentScore: 19, engagementScore: 15, heat: 'COLD', heatColor: HEAT_COLORS.COLD,
    stage: 'Awareness', stageNum: 0, pipeline: '$800K', pipelineRaw: 0.8,
    contacts: 1, owner: 'Sarah Chen', lastTouch: '62 days ago', daysInPipeline: 8,
    winProbability: 5,
    competitors: [],
    topIntentTopics: [{ topic: 'Retail OT', score: 19 }, { topic: 'POS Security', score: 14 }],
    closeDate: 'Q1 2026',
    notes: 'No active engagement. Contact identified via LinkedIn. Target CISO after RSA.',
  },
  {
    id: 'jpmorgan', rank: 12,
    name: 'JPMorgan Chase', ticker: 'JPM', industry: 'Financial', subIndustry: 'Investment Banking',
    hq: 'New York, NY', employees: '309K', revenue: '$162B',
    avatar: 'JP', avatarGradient: ['#003087', '#001F5C'],
    intentScore: 96, engagementScore: 94, heat: 'SURGE', heatColor: HEAT_COLORS.SURGE,
    stage: 'Closed Won', stageNum: 7, pipeline: '$2.4M', pipelineRaw: 2.4,
    contacts: 12, owner: 'Sarah Chen', lastTouch: '3 days ago', daysInPipeline: 147,
    winProbability: 100,
    competitors: [],
    topIntentTopics: [{ topic: 'Financial OT Security', score: 96 }, { topic: 'Trading Floor Risk', score: 88 }, { topic: 'Data Center Compliance', score: 82 }],
    closeDate: 'Mar 8, 2025',
    notes: '$2.4M ARR 3-year enterprise contract signed. Expansion into APAC offices planned for Q3.',
  },
  {
    id: 'cigna', rank: 13,
    name: 'Cigna', ticker: 'CI', industry: 'Healthcare', subIndustry: 'Health Insurance',
    hq: 'Bloomfield, CT', employees: '74K', revenue: '$195B',
    avatar: 'CG', avatarGradient: ['#006BA6', '#004D7A'],
    intentScore: 62, engagementScore: 55, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$1.5M', pipelineRaw: 1.5,
    contacts: 4, owner: 'David Kim', lastTouch: '13 days ago', daysInPipeline: 39,
    winProbability: 31,
    competitors: ['Claroty', 'Medigate'],
    topIntentTopics: [{ topic: 'Clinical OT', score: 62 }, { topic: 'HIPAA/HITECH', score: 55 }, { topic: 'Connected Medical Devices', score: 48 }],
    closeDate: 'Jun 30, 2025',
    notes: 'Express Scripts subsidiary is the OT entry point. Security architect is internal champion.',
  },
  {
    id: 'microsoft', rank: 14,
    name: 'Microsoft', ticker: 'MSFT', industry: 'Technology', subIndustry: 'Enterprise Software / Cloud',
    hq: 'Redmond, WA', employees: '221K', revenue: '$245B',
    avatar: 'MS', avatarGradient: ['#00A4EF', '#0078D4'],
    intentScore: 55, engagementScore: 49, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Qualification', stageNum: 2, pipeline: '$7.8M', pipelineRaw: 7.8,
    contacts: 5, owner: 'Jennifer Wu', lastTouch: '19 days ago', daysInPipeline: 28,
    winProbability: 24,
    competitors: ['Palo Alto Networks'],
    topIntentTopics: [{ topic: 'OT/IoT Visibility', score: 55 }, { topic: 'Azure IoT Security', score: 49 }, { topic: 'Defender for IoT Gaps', score: 41 }],
    closeDate: 'Aug 31, 2025',
    notes: 'Defender for IoT coverage gap identified. Looking for complementary OT visibility layer.',
  },
  {
    id: 'marathon', rank: 15,
    name: 'Marathon Petroleum', ticker: 'MPC', industry: 'Energy', subIndustry: 'Refining & Midstream',
    hq: 'Findlay, OH', employees: '18K', revenue: '$179B',
    avatar: 'MP', avatarGradient: ['#00539F', '#003C73'],
    intentScore: 76, engagementScore: 69, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Technical Evaluation', stageNum: 4, pipeline: '$2.8M', pipelineRaw: 2.8,
    contacts: 6, owner: 'Mike Torres', lastTouch: '6 days ago', daysInPipeline: 85,
    winProbability: 52,
    competitors: ['Dragos'],
    topIntentTopics: [{ topic: 'Refinery OT Security', score: 76 }, { topic: 'TSA Pipeline Directives', score: 70 }, { topic: 'SCADA Monitoring', score: 63 }],
    closeDate: 'May 15, 2025',
    notes: 'TSA pipeline security directive is the buying trigger. CISO has budget authority confirmed.',
  },
  {
    id: 'elevance', rank: 16,
    name: 'Elevance Health', ticker: 'ELV', industry: 'Healthcare', subIndustry: 'Health Insurance',
    hq: 'Indianapolis, IN', employees: '100K', revenue: '$171B',
    avatar: 'EH', avatarGradient: ['#00A4E4', '#007CB0'],
    intentScore: 61, engagementScore: 54, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$1.3M', pipelineRaw: 1.3,
    contacts: 4, owner: 'Lisa Park', lastTouch: '15 days ago', daysInPipeline: 43,
    winProbability: 28,
    competitors: ['Medigate'],
    topIntentTopics: [{ topic: 'Healthcare IoT', score: 61 }, { topic: 'HIPAA Security Rule', score: 57 }, { topic: 'Clinical Network Visibility', score: 49 }],
    closeDate: 'Jul 31, 2025',
    notes: 'Recently acquired Carelon. Merged IT environments creating OT security gaps.',
  },
  {
    id: 'ford', rank: 17,
    name: 'Ford Motor', ticker: 'F', industry: 'Automotive', subIndustry: 'Automotive OEM',
    hq: 'Dearborn, MI', employees: '177K', revenue: '$176B',
    avatar: 'FM', avatarGradient: ['#003399', '#001F6B'],
    intentScore: 83, engagementScore: 77, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Proposal', stageNum: 5, pipeline: '$3.1M', pipelineRaw: 3.1,
    contacts: 9, owner: 'Sarah Chen', lastTouch: '2 days ago', daysInPipeline: 109,
    winProbability: 66,
    competitors: ['Claroty', 'Dragos'],
    topIntentTopics: [{ topic: 'Manufacturing OT', score: 83 }, { topic: 'Connected Factory', score: 75 }, { topic: 'EV Production Security', score: 68 }],
    closeDate: 'Apr 30, 2025',
    notes: 'EV battery plant security initiative in Michigan. VP Manufacturing is champion with P&L authority.',
  },
  {
    id: 'chevron', rank: 18,
    name: 'Chevron', ticker: 'CVX', industry: 'Energy', subIndustry: 'Integrated Oil & Gas',
    hq: 'San Ramon, CA', employees: '47K', revenue: '$200B',
    avatar: 'CH', avatarGradient: ['#009BDE', '#007AB5'],
    intentScore: 73, engagementScore: 66, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Technical Evaluation', stageNum: 4, pipeline: '$2.6M', pipelineRaw: 2.6,
    contacts: 7, owner: 'David Kim', lastTouch: '7 days ago', daysInPipeline: 74,
    winProbability: 47,
    competitors: ['Dragos', 'Claroty'],
    topIntentTopics: [{ topic: 'Offshore OT Security', score: 73 }, { topic: 'ICS/SCADA', score: 66 }, { topic: 'NERC CIP Compliance', score: 58 }],
    closeDate: 'May 30, 2025',
    notes: 'Offshore rig SCADA security is the primary use case. Security architect is tech evaluator.',
  },
  {
    id: 'gm', rank: 19,
    name: 'General Motors', ticker: 'GM', industry: 'Automotive', subIndustry: 'Automotive OEM',
    hq: 'Detroit, MI', employees: '163K', revenue: '$187B',
    avatar: 'GM', avatarGradient: ['#0D6EFD', '#0A4FBD'],
    intentScore: 80, engagementScore: 74, heat: 'HOT', heatColor: HEAT_COLORS.HOT,
    stage: 'Negotiation', stageNum: 6, pipeline: '$2.9M', pipelineRaw: 2.9,
    contacts: 8, owner: 'Jennifer Wu', lastTouch: '3 days ago', daysInPipeline: 126,
    winProbability: 69,
    competitors: ['Claroty'],
    topIntentTopics: [{ topic: 'Factory Floor OT', score: 80 }, { topic: 'EV & Battery Security', score: 73 }, { topic: 'Supply Chain Visibility', score: 65 }],
    closeDate: 'Mar 28, 2025',
    notes: 'Near contract close. Procurement aligned. Last blocker: InfoSec review of Armis cloud data policy.',
  },
  {
    id: 'att', rank: 20,
    name: 'AT&T', ticker: 'T', industry: 'Telecom', subIndustry: 'Wireless / Wireline',
    hq: 'Dallas, TX', employees: '150K', revenue: '$123B',
    avatar: 'AT', avatarGradient: ['#00A8E0', '#0076A3'],
    intentScore: 66, engagementScore: 59, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$2.2M', pipelineRaw: 2.2,
    contacts: 5, owner: 'Mike Torres', lastTouch: '10 days ago', daysInPipeline: 52,
    winProbability: 35,
    competitors: ['Palo Alto Networks', 'Cisco'],
    topIntentTopics: [{ topic: 'Telecom OT Security', score: 66 }, { topic: 'Network Infrastructure', score: 59 }, { topic: '5G Security', score: 51 }],
    closeDate: 'Jun 30, 2025',
    notes: 'Network infrastructure OT security gap post-data breach. CTO office engaged via S4 conference.',
  },
  {
    id: 'phillips66', rank: 21,
    name: 'Phillips 66', ticker: 'PSX', industry: 'Energy', subIndustry: 'Refining & Midstream',
    hq: 'Houston, TX', employees: '14K', revenue: '$176B',
    avatar: 'P6', avatarGradient: ['#E31837', '#A81129'],
    intentScore: 57, engagementScore: 50, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Qualification', stageNum: 2, pipeline: '$1.7M', pipelineRaw: 1.7,
    contacts: 3, owner: 'Lisa Park', lastTouch: '21 days ago', daysInPipeline: 34,
    winProbability: 26,
    competitors: ['Dragos'],
    topIntentTopics: [{ topic: 'Refinery Control Systems', score: 57 }, { topic: 'TSA Pipeline Directives', score: 49 }, { topic: 'OT Asset Inventory', score: 43 }],
    closeDate: 'Jul 31, 2025',
    notes: 'TSA Security Directives driving urgency. Dir. of OT Security qualified but slow procurement cycle.',
  },
  {
    id: 'valero', rank: 22,
    name: 'Valero Energy', ticker: 'VLO', industry: 'Energy', subIndustry: 'Refining',
    hq: 'San Antonio, TX', employees: '10K', revenue: '$144B',
    avatar: 'VE', avatarGradient: ['#DA291C', '#A31F15'],
    intentScore: 42, engagementScore: 36, heat: 'COLD', heatColor: HEAT_COLORS.COLD,
    stage: 'Prospecting', stageNum: 1, pipeline: '$1.1M', pipelineRaw: 1.1,
    contacts: 2, owner: 'Sarah Chen', lastTouch: '33 days ago', daysInPipeline: 21,
    winProbability: 14,
    competitors: [],
    topIntentTopics: [{ topic: 'Refinery OT', score: 42 }, { topic: 'SCADA Security', score: 36 }],
    closeDate: 'Q3 2025',
    notes: 'Inbound lead from TSA directive webinar. Initial qualification call scheduled for next week.',
  },
  {
    id: 'homedepot', rank: 23,
    name: 'Home Depot', ticker: 'HD', industry: 'Retail', subIndustry: 'Home Improvement',
    hq: 'Atlanta, GA', employees: '465K', revenue: '$153B',
    avatar: 'HD', avatarGradient: ['#F96302', '#C94E02'],
    intentScore: 69, engagementScore: 63, heat: 'WARM', heatColor: HEAT_COLORS.WARM,
    stage: 'Discovery', stageNum: 3, pipeline: '$1.4M', pipelineRaw: 1.4,
    contacts: 5, owner: 'David Kim', lastTouch: '8 days ago', daysInPipeline: 49,
    winProbability: 33,
    competitors: ['Claroty'],
    topIntentTopics: [{ topic: 'Retail OT Security', score: 69 }, { topic: 'Store Control Systems', score: 60 }, { topic: 'Supply Chain Risk', score: 53 }],
    closeDate: 'Jun 30, 2025',
    notes: 'Post-breach security overhaul initiative. VP IT Security reached out after Gartner peer connection.',
  },
  {
    id: 'meta', rank: 24,
    name: 'Meta Platforms', ticker: 'META', industry: 'Technology', subIndustry: 'Social Media / AI',
    hq: 'Menlo Park, CA', employees: '87K', revenue: '$135B',
    avatar: 'MT', avatarGradient: ['#0081FB', '#0064C8'],
    intentScore: 28, engagementScore: 22, heat: 'COLD', heatColor: HEAT_COLORS.COLD,
    stage: 'Awareness', stageNum: 0, pipeline: '$4.1M', pipelineRaw: 4.1,
    contacts: 1, owner: 'Jennifer Wu', lastTouch: '55 days ago', daysInPipeline: 9,
    winProbability: 7,
    competitors: [],
    topIntentTopics: [{ topic: 'Data Center OT', score: 28 }, { topic: 'Physical Security', score: 22 }],
    closeDate: 'Q1 2026',
    notes: 'Hyperscale data center OT opportunity. No active security budget identified. Long-term target.',
  },
  {
    id: 'lockheed', rank: 25,
    name: 'Lockheed Martin', ticker: 'LMT', industry: 'Defense', subIndustry: 'Aerospace & Defense',
    hq: 'Bethesda, MD', employees: '115K', revenue: '$67B',
    avatar: 'LM', avatarGradient: ['#0B3D91', '#1565C0'],
    intentScore: 94, engagementScore: 87, heat: 'SURGE', heatColor: HEAT_COLORS.SURGE,
    stage: 'Technical Evaluation', stageNum: 4, pipeline: '$4.2M', pipelineRaw: 4.2,
    contacts: 12, owner: 'Mike Torres', lastTouch: '2h ago', daysInPipeline: 127,
    winProbability: 62,
    competitors: ['Claroty', 'Dragos'],
    topIntentTopics: [{ topic: 'OT Security', score: 94 }, { topic: 'ICS Protection', score: 87 }, { topic: 'Zero Trust', score: 76 }, { topic: 'CMMC Compliance', score: 63 }],
    closeDate: 'Jun 30, 2025',
    notes: '847% intent spike on OT Security. RSA Conference meetings with CISO & Dir. OT Security. POC next.',
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

// Deterministic seeded random for per-account chart data
function seedVal(str: string, offset = 0): number {
  let h = offset;
  for (const c of str) h = (Math.imul(31, h) + c.charCodeAt(0)) | 0;
  return Math.abs(h);
}
function seededFloat(seed: number, min: number, max: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return min + (x - Math.floor(x)) * (max - min);
}

export function generateImpressionData(account: AccountRecord) {
  const base = Math.floor(seededFloat(seedVal(account.id, 1), 80, 250));
  const growth = account.intentScore / 100;
  return ['Jan 13','Jan 20','Jan 27','Feb 3','Feb 10','Feb 17','Feb 24','Mar 3','Mar 10','Mar 17'].map((week, i) => {
    const multiplier = 1 + growth * i * 0.22;
    const v = Math.round(base * multiplier);
    return { week, visits: v, pageviews: Math.round(v * seededFloat(seedVal(account.id, i + 10), 2.5, 3.5)), uniqueVisitors: Math.round(v * 0.72) };
  });
}

export function generateTouchpoints(account: AccountRecord) {
  const tpPool = [
    { type: 'INTENT', icon: '⚡', channel: '6sense', color: '#EF2146' },
    { type: 'EVENT',  icon: '🎯', channel: 'Events', color: '#2ABAFF' },
    { type: 'EMAIL',  icon: '✉️', channel: 'Outreach', color: '#70DA25' },
    { type: 'PAID',   icon: '📢', channel: 'Paid Media', color: '#7B13E8' },
    { type: 'CALL',   icon: '📞', channel: 'Sales', color: '#2ABAFF' },
    { type: 'WEBINAR',icon: '🎥', channel: 'Content', color: '#ED8905' },
  ];
  const dates = ['Mar 17','Mar 14','Mar 10','Mar 5','Feb 28','Feb 20','Feb 14','Feb 6'];
  const count = Math.max(2, Math.min(8, Math.floor(account.daysInPipeline / 16)));
  return dates.slice(0, count).map((date, i) => {
    const tp = tpPool[(seedVal(account.id, i + 5)) % tpPool.length];
    return {
      date,
      type: tp.type,
      icon: tp.icon,
      channel: tp.channel,
      color: tp.color,
      label: `${tp.channel} — ${account.name}`,
      detail: `${account.contacts} contacts engaged · ${account.topIntentTopics[0]?.topic ?? 'OT Security'} focus`,
    };
  });
}

export const STAGE_CONFIG: Record<string, { color: string; bg: string }> = {
  'Awareness':           { color: '#FFFFFF40', bg: 'rgba(255,255,255,0.04)' },
  'Prospecting':         { color: '#FFFFFF60', bg: 'rgba(255,255,255,0.05)' },
  'Qualification':       { color: '#ED8905',   bg: 'rgba(237,137,5,0.10)'   },
  'Discovery':           { color: '#2ABAFF',   bg: 'rgba(42,186,255,0.10)'  },
  'Technical Evaluation':{ color: '#7B13E8',   bg: 'rgba(123,19,232,0.10)'  },
  'Proposal':            { color: '#ED8905',   bg: 'rgba(237,137,5,0.12)'   },
  'Negotiation':         { color: '#70DA25',   bg: 'rgba(112,218,37,0.10)'  },
  'Closed Won':          { color: '#70DA25',   bg: 'rgba(112,218,37,0.12)'  },
};
