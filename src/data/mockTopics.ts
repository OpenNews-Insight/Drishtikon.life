
import { DiscoveryTopic } from '../types/discovery';

export const mockTopics: DiscoveryTopic[] = [
  {
    id: '1',
    question: 'How are companies leveraging AI to enhance customer service?',
    summary: 'Companies are increasingly using AI to transform customer service through chatbots, personalized recommendations, sentiment analysis, and predictive support. AI chatbots handle routine inquiries 24/7, while natural language processing enables more natural conversations. Personalization algorithms analyze past interactions to tailor experiences, and sentiment analysis helps understand customer emotions. Predictive analytics anticipate issues before they arise, while voice recognition streamlines phone support.',
    sources: [
      {
        title: 'The Future of AI in Customer Service',
        url: 'https://hbr.org/2023/04/ai-customer-service',
        source: 'Harvard Business Review',
        date: '2023-04-15'
      },
      {
        title: 'How AI is Transforming Customer Support',
        url: 'https://techcrunch.com/2023/05/10/ai-customer-support',
        source: 'TechCrunch',
        date: '2023-05-10'
      },
      {
        title: 'Customer Service AI Market to Reach $35B by 2030',
        url: 'https://www.businesswire.com/news/ai-market-growth',
        source: 'BusinessWire',
        date: '2023-03-22'
      }
    ],
    category: 'technology',
    dateAdded: '2023-06-01',
    popularity: 95
  },
  {
    id: '2',
    question: 'What new discoveries about black holes have scientists made in 2024?',
    summary: 'Recent black hole discoveries in 2024 have significantly advanced our understanding of these mysterious cosmic objects. Scientists captured the first detailed images of matter being ejected from a black hole\'s event horizon, confirming theoretical predictions about relativistic jets. Researchers also detected a unique gravitational wave pattern suggesting the merger of black holes with significantly misaligned spins, challenging existing formation theories.',
    sources: [
      {
        title: 'First Detailed Images of Black Hole Jets Released',
        url: 'https://www.nature.com/articles/s41586-024-06902-8',
        source: 'Nature',
        date: '2024-02-12'
      },
      {
        title: 'Gravitational Wave Discovery Challenges Black Hole Formation Theories',
        url: 'https://physics.aps.org/articles/v17/1',
        source: 'APS Physics',
        date: '2024-01-25'
      },
      {
        title: 'Missing Link? New Class of Black Holes Discovered',
        url: 'https://www.space.com/intermediate-mass-black-holes-discovery',
        source: 'Space.com',
        date: '2024-03-05'
      }
    ],
    category: 'science',
    dateAdded: '2024-03-15',
    popularity: 89
  },
  {
    id: '3',
    question: 'How is climate change affecting global food security?',
    summary: 'Climate change is severely impacting global food security through multiple interconnected pathways. Rising temperatures and changing precipitation patterns are reducing crop yields in many regions, with key staples like wheat, rice, and maize projected to decline by up to 25% by 2050. Extreme weather events—increasingly frequent and severe—cause immediate crop failures and damage agricultural infrastructure.',
    sources: [
      {
        title: 'Climate Change and Global Food Systems',
        url: 'https://www.science.org/doi/10.1126/science.abi6860',
        source: 'Science',
        date: '2023-11-18'
      },
      {
        title: 'IPCC Sixth Assessment Report: Food Security Chapter',
        url: 'https://www.ipcc.ch/report/ar6/wg2/chapter/food-security',
        source: 'IPCC',
        date: '2023-08-09'
      },
      {
        title: 'Climate Change Could Force 216 Million People to Migrate',
        url: 'https://www.worldbank.org/en/news/press-release/2021/09/13/climate-change-could-force-216-million-people-to-migrate-within-their-own-countries-by-2050',
        source: 'World Bank',
        date: '2023-09-13'
      }
    ],
    category: 'world',
    dateAdded: '2023-12-05',
    popularity: 82
  },
  {
    id: '4',
    question: 'What are the promising breakthroughs in cancer immunotherapy?',
    summary: 'Recent breakthroughs in cancer immunotherapy are revolutionizing treatment approaches. CAR-T cell therapies have expanded beyond blood cancers to show promising results against solid tumors through innovative targeting mechanisms and enhanced persistence. Bi-specific antibodies are emerging as versatile options that can simultaneously engage tumor cells and immune cells without requiring complex manufacturing.',
    sources: [
      {
        title: 'Next-Generation CAR-T Cells for Solid Tumors',
        url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2315287',
        source: 'New England Journal of Medicine',
        date: '2023-10-12'
      },
      {
        title: 'Personalized Cancer Vaccines Show Promise in Clinical Trials',
        url: 'https://www.cancer.gov/news-events/cancer-currents-blog/2023/mrna-cancer-vaccines-clinical-trials',
        source: 'National Cancer Institute',
        date: '2023-09-28'
      },
      {
        title: 'AI-Guided Immunotherapy Selection Improves Outcomes',
        url: 'https://ascopubs.org/doi/full/10.1200/JCO.23.00855',
        source: 'Journal of Clinical Oncology',
        date: '2024-01-15'
      }
    ],
    category: 'health',
    dateAdded: '2024-02-10',
    popularity: 91
  },
  {
    id: '5',
    question: 'How are decentralized finance (DeFi) platforms evolving?',
    summary: 'Decentralized finance platforms are evolving in several key directions. Enhanced security protocols now include formal verification, real-time monitoring, and gradual fund release mechanisms to protect against exploits. Interoperability improvements allow assets to flow seamlessly across multiple blockchains through cross-chain bridges and unified standards.',
    sources: [
      {
        title: 'The State of DeFi Security in 2024',
        url: 'https://www.coindesk.com/tech/2024/01/10/defi-security-report-2024',
        source: 'CoinDesk',
        date: '2024-01-10'
      },
      {
        title: 'Institutional DeFi: Bridging TradFi and Crypto',
        url: 'https://www.bloomberg.com/news/articles/2023-12-15/wall-street-defi-adoption',
        source: 'Bloomberg',
        date: '2023-12-15'
      },
      {
        title: 'Real World Assets in DeFi Reach $5 Billion',
        url: 'https://www.reuters.com/technology/blockchain/real-world-assets-defi-milestone-2024-03-01/',
        source: 'Reuters',
        date: '2024-03-01'
      }
    ],
    category: 'business',
    dateAdded: '2024-03-10',
    popularity: 78
  },
  {
    id: '6',
    question: 'How are generative AI tools changing creative industries?',
    summary: 'Generative AI tools are transforming creative industries by democratizing content creation, automating routine tasks, and establishing new collaborative workflows. Text-to-image models now produce commercially viable visuals for advertising, publishing, and concept art in minutes. AI music generators create royalty-free soundtracks with precise emotional qualities.',
    sources: [
      {
        title: 'The Impact of AI on Visual Creative Industries',
        url: 'https://www.wired.com/story/ai-transforming-creative-industries',
        source: 'Wired',
        date: '2023-11-30'
      },
      {
        title: 'How Hollywood Uses AI: 2024 Industry Report',
        url: 'https://variety.com/2024/film/news/ai-hollywood-industry-report-1235860231/',
        source: 'Variety',
        date: '2024-02-28'
      },
      {
        title: 'AI Music Generation: Creative Tool or Copyright Concern?',
        url: 'https://www.rollingstone.com/music/music-features/ai-music-industry-1234891547/',
        source: 'Rolling Stone',
        date: '2023-10-17'
      }
    ],
    category: 'entertainment',
    dateAdded: '2024-03-05',
    popularity: 88
  }
];
