export const newspaperMetadata: any = [
  {
    _id: {
      $oid: "68559e350628d2f3b55941e4",
    },
    name: "প্রথম আলো (Prothom Alo)",
    url: "https://www.prothomalo.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.55,
          BNP: 0.05,
          Neutral: 0.4,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.8,
          Neutral: 0.15,
        },
      },
    },
    reasoning:
      "Prothom Alo maintains a critical stance on governance issues but aligns with liberal and secular values consistent with AL's platform. While it functions as a watchdog, its cultural progressivism and secular editorial line creates a mild AL lean. The outlet prioritizes national interest in geopolitical coverage.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55941f1",
    },
    name: "Anandabazar",
    url: "https://www.anandabazar.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.2,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.75,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "Kolkata-based newspaper follows liberal editorial policy supporting secularism and social justice. As Indian outlet, naturally India-oriented but maintains watchdog journalism.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55941f9",
    },
    name: "bd-pratidin.com",
    url: "https://www.bd-pratidin.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.35,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.3,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "bd-pratidin.com maintains centrist stance but often publishes content critical of ruling AL, suggesting non-aligned editorial policy with oppositional undertones.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594205",
    },
    name: "The Daily Ittefaq",
    url: "https://www.ittefaq.com.bd",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.15,
          Neutral: 0.6,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "With a long legacy in Bangladeshi journalism, Ittefaq maintains centrist editorial stance focusing on factual reporting and accountability. Its balanced approach across all dimensions reflects commitment to traditional journalistic standards.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559420f",
    },
    name: "কালের কণ্ঠ (Kaler Kantho)",
    url: "https://www.kalerkantho.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.75,
          BNP: 0.05,
          Neutral: 0.2,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.65,
          AntiIndia: 0.1,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Owned by the pro-government Bashundhara Group, its editorial line consistently favors government perspectives and avoids critical coverage of the AL. The outlet's pro-India stance aligns with government foreign policy positions.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594218",
    },
    name: "bdnews24.com",
    url: "https://www.bdnews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.6,
          BNP: 0.1,
          Neutral: 0.3,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.4,
          AntiIndia: 0.15,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "bdnews24.com presents news in a neutral tone but leans slightly towards pro-AL narratives, often highlighting government development efforts positively. Its secular-liberal orientation and support for modernization aligns with AL values.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594221",
    },
    name: "Daily Janakantha",
    url: "https://www.dailyjanakantha.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.15,
          Neutral: 0.7,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.25,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.75,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "Janakantha's editorial policy emphasizes secularism and progressive values, often challenging both government and opposition from a leftist lens. Its anti-establishment stance creates balanced criticism across party lines.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559422a",
    },
    name: "দৈনিক ইনকিলাব (Daily Inqilab)",
    url: "https://www.dailyinqilab.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-BNP",
        scores: {
          AL: 0,
          BNP: 0.8,
          Neutral: 0.2,
        },
      },
      geopolitical: {
        label: "Anti-India",
        scores: {
          India: 0.1,
          AntiIndia: 0.8,
          Neutral: 0.1,
        },
      },
      socio_cultural: {
        label: "Islamist/Conservative",
        scores: {
          Islamic: 0.8,
          Secular: 0.1,
          Neutral: 0.1,
        },
      },
    },
    reasoning:
      "Represents the Islamist and right-wing political viewpoint. Consistently critical of the Awami League and supportive of the BNP/Jamaat narrative. Strong anti-India and pro-Islamist scores reflect its core editorial mission.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594232",
    },
    name: "The Daily Star",
    url: "https://www.thedailystar.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.35,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.2,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.8,
          Neutral: 0.15,
        },
      },
    },
    reasoning:
      "Despite liberal, secular tone, The Daily Star is often critical of the ruling party, creating a perception of default alignment with opposition. Its watchdog journalism and liberal values place it in centrist-critical position.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559423b",
    },
    name: "Jugantor",
    url: "https://www.jugantor.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.65,
          BNP: 0.1,
          Neutral: 0.25,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.45,
          AntiIndia: 0.15,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Jugantor, while not overtly partisan, tends to support narratives favoring the AL, especially in its editorial and national coverage. Maintains moderate stance on cultural issues.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594245",
    },
    name: "SAMAKAL",
    url: "https://samakal.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans BNP",
        scores: {
          AL: 0.1,
          BNP: 0.65,
          Neutral: 0.25,
        },
      },
      geopolitical: {
        label: "Anti-India",
        scores: {
          India: 0.15,
          AntiIndia: 0.65,
          Neutral: 0.2,
        },
      },
      socio_cultural: {
        label: "Islamist/Conservative",
        scores: {
          Islamic: 0.7,
          Secular: 0.1,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "Samakal frequently publishes conservative views, often aligning with BNP and Jamaat positions in political discourse. Its Islamic conservative stance and anti-India positioning reflect opposition politics.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559424e",
    },
    name: "Bangla Tribune",
    url: "https://www.banglatribune.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.55,
          BNP: 0.15,
          Neutral: 0.3,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.4,
          AntiIndia: 0.15,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.5,
          Neutral: 0.3,
        },
      },
    },
    reasoning:
      "Bangla Tribune supports economic liberalism and private sector growth, aligning mildly with AL's pro-development policies. Centre-right economic focus with moderate cultural stance.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594259",
    },
    name: "thevision24.com",
    url: "https://thevision24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Digital news platform covering politics, lifestyle, and entertainment. Due to limited data, assigned neutral scores reflecting lack of clear partisan positioning.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594261",
    },
    name: "Hindustan Times",
    url: "https://www.hindustantimes.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.15,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.6,
          AntiIndia: 0.05,
          Neutral: 0.35,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Traditionally center-left with broad coverage. Recent editorial controversies led to perception of selective reporting but maintains secular-liberal stance.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559426b",
    },
    name: "Dhakapost.com",
    url: "https://www.dhakapost.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Dhaka Post explicitly states commitment to neutrality. Owned by US-Bangla Group, it maintains balanced coverage across political spectrum with watchdog journalism focus.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594276",
    },
    name: "News18",
    url: "https://bengali.news18.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.7,
          AntiIndia: 0.05,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Owned by Network18 aligned with India's ruling BJP. Promotes pro-establishment center-right viewpoint with strong India orientation.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594280",
    },
    name: "কালবেলা (Kalbela)",
    url: "https://kalbela.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.25,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.25,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Kalbela publishes articles critical of political establishment, indicating centre-left orientation with critical stance towards establishment. Secular editorial line with watchdog focus.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594289",
    },
    name: "The Business Standard",
    url: "https://www.tbsnews.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "BSS focuses on business, economy, and policy analysis with fact-based, neutral stance. Often critiques policy without overt partisanship, maintaining professional business journalism standards.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594290",
    },
    name: "Jagonews24",
    url: "https://jagonews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Online news portal launched in 2014, maintains centrist and watchdog approach covering various political developments without clear partisan alignment.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559429b",
    },
    name: "Independent Television",
    url: "https://www.independent24.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.8,
          BNP: 0.05,
          Neutral: 0.15,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.7,
          AntiIndia: 0.05,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Linked to ruling party through ownership and tone, Independent TV often highlights government achievements and avoids controversial critiques. Strong pro-government stance across coverage.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942a6",
    },
    name: "RTV Bangladesh",
    url: "https://www.rtvonline.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Private television channel with limited public information about ownership or editorial stance. Assigned moderate scores pending more definitive data.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942b0",
    },
    name: "Ei Samay",
    url: "https://eisamay.indiatimes.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.2,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali daily from Times Group. Less critical of TMC compared to other parties. 2024 sale to TMC-linked individual may influence editorial direction.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942ba",
    },
    name: "Indian Express Bengali",
    url: "https://indianexpress.com/section/cities/kolkata/",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.2,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.75,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "Bengali edition of Indian Express known for investigative journalism and critical reporting on government policies. Maintains centre-left orientation.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942c4",
    },
    name: "Asianet News Bangla",
    url: "https://bangla.asianetnews.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.2,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.7,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Despite BJP-linked ownership, maintains critical reporting and liberal-secular editorial stance. Independent editorial policy evident from BJP criticism.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942ce",
    },
    name: "The Economic Times Bengali",
    url: "https://bengali.economictimes.indiatimes.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.6,
          AntiIndia: 0.05,
          Neutral: 0.35,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali edition of Economic Times focusing on business news. Centre-right orientation supporting pro-establishment policies.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942d8",
    },
    name: "The Daily Campus",
    url: "https://thedailycampus.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Education-focused portal covering education policy and civic engagement, maintaining centrist stance with emphasis on institutional reform.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942df",
    },
    name: "সময় নিউজ (Somoy TV)",
    url: "https://www.somoynews.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.65,
          BNP: 0.1,
          Neutral: 0.25,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.45,
          AntiIndia: 0.15,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Prominent 24-hour news channel with AL leaning. BNP boycotted Somoy's talk shows in 2023 alleging bias, confirming pro-government editorial stance.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942e9",
    },
    name: "ABP News",
    url: "https://www.abpananda.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.2,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.7,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Part of ABP Group with centre-left orientation focusing on social justice and secularism. Critical reporting on government policies.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942f4",
    },
    name: "BBC",
    url: "https://www.bbc.com/bengali",
    geo: "international",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.2,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.65,
          Neutral: 0.3,
        },
      },
    },
    reasoning:
      "Publicly funded UK broadcaster mandated to provide impartial coverage. Slight lean towards liberal perspectives in story selection but maintains central position.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b55942fc",
    },
    name: "TheWall",
    url: "https://thewall.com.bd",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bengali news outlet with limited publicly available information. Assigned neutral positioning due to insufficient data to determine clear political affiliation.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594308",
    },
    name: "Aajkaal",
    url: "https://www.aajkaal.in",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.2,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali newspaper known for commitment to journalistic integrity and balanced reporting. Maintains neutrality avoiding overt political biases.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594310",
    },
    name: "Sangbad Pratidin",
    url: "https://www.sangbadpratidin.in",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali daily with editorial content often aligning with TMC policies. Centre-left orientation with mild pro-TMC stance.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559431a",
    },
    name: "Kolkata24x7",
    url: "https://kolkata24x7.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.2,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Digital platform covering broad spectrum without clear partisan bias. Maintains centrist position with neutral reporting.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594322",
    },
    name: "TV9 Bangla",
    url: "https://tv9bangla.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.15,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Part of TV9 Network claiming watchdog journalism. Some analyses suggest slight inclination towards government perspectives.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b559432c",
    },
    name: "Ajker Patrika",
    url: "https://ajkerpatrika.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Daily newspaper owned by US-Bangla Group, established 2021. Identifies with liberal values focusing on diverse viewpoints and in-depth analysis.",
  },
  {
    _id: {
      $oid: "68559e350628d2f3b5594336",
    },
    name: "NTV BD",
    url: "https://www.ntvbd.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans BNP",
        scores: {
          AL: 0.1,
          BNP: 0.65,
          Neutral: 0.25,
        },
      },
      geopolitical: {
        label: "Anti-India",
        scores: {
          India: 0.15,
          AntiIndia: 0.65,
          Neutral: 0.2,
        },
      },
      socio_cultural: {
        label: "Islamist/Conservative",
        scores: {
          Islamic: 0.7,
          Secular: 0.1,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "NTV reflects conservative Islamic values and frequently aligns with BNP/Jamaat-friendly narratives. Owned by BNP-linked businessman, maintains anti-AL editorial stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594341",
    },
    name: "banglanews24.com",
    url: "https://www.banglanews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.75,
          BNP: 0.05,
          Neutral: 0.2,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.65,
          AntiIndia: 0.1,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Digital portal operated by Bashundhara Group subsidiary. Close ties to AL result in pro-government perspectives dominating coverage.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559434b",
    },
    name: "Dainik Shiksha",
    url: "https://dainikshiksha.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Education-focused portal covering education policy and civic engagement with centrist stance on political matters.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594356",
    },
    name: "Mzamin",
    url: "https://mzamin.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.25,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.25,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.75,
          Neutral: 0.2,
        },
      },
    },
    reasoning:
      "Manab Zamin known for liberal editorial stance, challenging established political narratives and highlighting human rights issues. Anti-establishment approach with secular values.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594360",
    },
    name: "MSN",
    url: "https://www.msn.com/en-in",
    geo: "international",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.6,
          Neutral: 0.3,
        },
      },
    },
    reasoning:
      "Microsoft-owned news aggregator. Left-center bias due to nature of aggregated sources reflecting slight to moderate liberal bias.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559436b",
    },
    name: "AmaderShomoy.com",
    url: "https://www.amadershomoy.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.3,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Established in 2003, maintains watchdog role with balanced coverage. Has faced criticism from various political entities suggesting independent stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594375",
    },
    name: "Ei Muhurte",
    url: "https://eimuhurte.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bengali news outlet with limited information about ownership or editorial policies. Default neutral scoring applied pending more data.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559437d",
    },
    name: "Techzoom.TV",
    url: "https://techzoom.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Digital platform focusing on technology, business, and innovation with centrist stance and pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594387",
    },
    name: "Dhaka Mail",
    url: "https://dhakamail.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bengali-language news portal covering broad range of topics, suggesting centrist position with commitment to neutral reporting.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594390",
    },
    name: "Netra News",
    url: "https://netranews.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.1,
          BNP: 0.15,
          Neutral: 0.75,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.2,
          Neutral: 0.6,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.7,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Funded by rights-focused groups, maintains investigative stance critical of incumbent governments without partisan bias. Strong commitment to human rights and democratic values.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559439d",
    },
    name: "Zoom Bangla News",
    url: "https://zoombanglanews.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.4,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Digital news platform with insufficient data to determine political affiliation. Being Indian outlet, slight India-friendly tilt assumed.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943af",
    },
    name: "Zee News",
    url: "https://zeenews.india.com/bengali",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.4,
          BNP: 0.1,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.75,
          AntiIndia: 0.05,
          Neutral: 0.2,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Hindi news channel owned by BJP-associated Subhash Chandra. Criticized for pro-government bias, labeled as 'Godi media'.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943b9",
    },
    name: "ETV Bharat",
    url: "https://etvbharat.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.15,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Part of ETV Network owned by Ramoji Group. Aims for balanced reporting with slight pro-establishment bias.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943c1",
    },
    name: "Khobor Sangjog",
    url: "https://khoborsangjog.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bangla-language digital platform with limited information about ownership or editorial policies. Neutral positioning assigned.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943cb",
    },
    name: "Digi Bangla",
    url: "https://digibanglatech.news",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Digital outlet focusing on technology and business news. Tech focus suggests slight secular lean but insufficient political data for strong positioning.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943d6",
    },
    name: "priyo.com",
    url: "https://www.priyo.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Digital platform covering news, entertainment, lifestyle with centrist perspective emphasizing civic engagement and institutional reform.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943e1",
    },
    name: "খবরের কাগজ (Khoborer Kagoj)",
    url: "https://khoborkagoj.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Covers wide spectrum of political and social topics with no overt bias; balanced reporting reflects neutral watchdog role.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943ec",
    },
    name: "Dhaka Tribune",
    url: "https://www.dhakatribune.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.35,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.2,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.8,
          Neutral: 0.15,
        },
      },
    },
    reasoning:
      "English-language daily known for critical coverage of government policies and secular-liberal values. Critical stance often contrasts with AL narratives, creating perception of opposition alignment.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943f7",
    },
    name: "Drishtibhongi",
    url: "https://drishtibhongi.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.25,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.25,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Focuses on socio-political commentary with liberal tilt, covering issues of equity, democracy, and accountability.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55943ff",
    },
    name: "Alokito Bangladesh",
    url: "https://alokitobangladesh.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.2,
          Neutral: 0.55,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.2,
          Neutral: 0.55,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.7,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Publishes opinion pieces and stories supporting civil rights and reform, reflecting liberal, reform-oriented editorial stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594408",
    },
    name: "Channel 24",
    url: "https://www.channel24bd.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "24-hour news channel known for broad coverage, including critical reporting on both ruling and opposition parties. Maintains watchdog journalism standards.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594410",
    },
    name: "MTnews24",
    url: "https://mtnews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Online portal covering news in straightforward tone without visible alignment to any political party, acting as watchdog.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594419",
    },
    name: "Fair News Service",
    url: "https://www.facebook.com/FNS24/",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Limited public data on ownership or editorial slant; operates primarily through social media. Neutral scoring applied due to insufficient information.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594422",
    },
    name: "Bangi News",
    url: "https://banginews.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Functions largely as aggregator with minimal original editorial content; political affiliation not apparent from available data.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559442e",
    },
    name: "Jamuna Television",
    url: "https://jamuna.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.35,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.3,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Jamuna TV maintains independence in tone but regularly investigates government shortcomings, suggesting centrist-critical posture. Watchdog journalism with slight opposition tilt.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594437",
    },
    name: "Jagaran Tripura",
    url: "https://jagarantripura.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.2,
          BNP: 0.2,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.5,
          AntiIndia: 0.05,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali outlet based in Tripura covering regional news. Centre-left orientation with regional focus.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594441",
    },
    name: "ShareBusiness24",
    url: "https://sharebusiness24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "News portal focusing on business, finance, and economic news indicating centre-right stance with pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559444c",
    },
    name: "newsg24",
    url: "https://newsg24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bangladeshi news outlet with limited publicly available information. Default neutral scoring applied.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594456",
    },
    name: "AajTak Bangla",
    url: "https://bangla.aajtak.in",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali edition of Aaj Tak, part of India Today Group. Coverage often aligns with TMC policies suggesting centre-left pro-TMC stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594461",
    },
    name: "Bangla TV",
    url: "https://banglatv.co.uk",
    geo: "international",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "UK-based Bengali channel serving Bangladeshi diaspora with balanced reporting. No clear political bias, maintains centrist neutral position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559446d",
    },
    name: "Sarabangla",
    url: "https://sarabangla.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.8,
          BNP: 0.05,
          Neutral: 0.15,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.7,
          AntiIndia: 0.05,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Owned by Gazi Group with AL minister ownership, demonstrates clear pro-government orientation across all coverage areas.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594478",
    },
    name: "দেশ রূপান্তর (Desh Rupantor)",
    url: "https://deshrupantor.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Daily newspaper covering wide range of topics with balanced reporting and commitment to journalistic integrity, suggesting centrist position with watchdog focus.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594481",
    },
    name: "বিডিক্রিকটাইম (BDCrickTime)",
    url: "https://bdcricktime.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Sports news portal focusing on cricket-related content. Does not engage in political reporting or commentary, indicating no political affiliation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559448d",
    },
    name: "Bangladesh Sangbad Sangstha (BSS)",
    url: "https://www.bss.gov.bd",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.9,
          BNP: 0,
          Neutral: 0.1,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.75,
          AntiIndia: 0.05,
          Neutral: 0.2,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "State-owned news agency operating under Ministry of Information. Reporting directly aligns with government perspectives as official state media outlet.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594498",
    },
    name: "uttarbangasambad.com",
    url: "https://www.uttarbangasambad.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Prominent Bengali daily based in Siliguri. Centre-left orientation often aligning with TMC perspectives.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944a0",
    },
    name: "amarbarta.com",
    url: "https://amarbarta.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bangladeshi news portal with limited information regarding ownership or editorial policies. Neutral positioning assigned.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944a8",
    },
    name: "চ্যানেল আই অনলাইন (Channel i Online)",
    url: "https://channelionline.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Private television channel known for balanced reporting and commitment to journalistic standards, positioning as centrist media with neutral watchdog role.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944b1",
    },
    name: "Desh Tv",
    url: "https://www.desh.tv",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Private television channel recognized for efforts to maintain editorial independence and balanced reporting, aligning with centrist neutral watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944be",
    },
    name: "sharenews24.com",
    url: "https://sharenews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Portal focusing on business and finance news with centre-right pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944c7",
    },
    name: "Shono Sangbad Pratidin",
    url: "https://shono.sangbadpratidin.in",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Podcast wing of Sangbad Pratidin. Centre-left orientation often aligning with TMC policies.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944d0",
    },
    name: "Dhaka Prokash",
    url: "https://www.facebook.com/dhakaprokash24/",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet operating primarily through social media with insufficient data to determine political affiliation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944dd",
    },
    name: "Protidiner Sangbad",
    url: "https://protidiner-sangbad.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Daily newspaper covering wide range of topics with balanced reporting and journalistic integrity, suggesting centrist watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944e6",
    },
    name: "সময়ের কণ্ঠস্বর (Somoyer Konthosor)",
    url: "https://somoyer-konthosor.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal with balanced reporting and commitment to journalistic integrity, suggesting centrist position with watchdog journalism focus.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944ef",
    },
    name: "Risingbd.com",
    url: "https://www.risingbd.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.4,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "News portal covering wide range of topics with balanced reporting and commitment to journalistic integrity, suggesting centrist watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55944f9",
    },
    name: "দৈনিক আমাদের সময় (Dainik Amader Shomoy)",
    url: "https://www.dainikamadershomoy.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.3,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali-language daily newspaper known for balanced reporting on national issues, suggesting centrist position with watchdog journalism focus.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594505",
    },
    name: "দৈনিক সংগ্রাম (Daily Sangram)",
    url: "https://dailysangram.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-BNP",
        scores: {
          AL: 0.05,
          BNP: 0.75,
          Neutral: 0.2,
        },
      },
      geopolitical: {
        label: "Anti-India",
        scores: {
          India: 0.1,
          AntiIndia: 0.75,
          Neutral: 0.15,
        },
      },
      socio_cultural: {
        label: "Islamist/Conservative",
        scores: {
          Islamic: 0.8,
          Secular: 0.05,
          Neutral: 0.15,
        },
      },
    },
    reasoning:
      "Known for Islamist and right-wing editorial stance, often aligning with Jamaat-e-Islami party perspectives. Strong Islamic conservative positioning.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559450e",
    },
    name: "Ajker Bangladesh",
    url: "https://ajkerbangladesh.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet with limited publicly available information regarding ownership or editorial policies. Neutral positioning assigned.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594518",
    },
    name: "Dhakatimes24",
    url: "https://dhakatimes24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal covering politics, economy, and social issues with balanced reporting and journalistic integrity.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594521",
    },
    name: "Gramerkagoj",
    url: "https://gramerkagoj.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali-language daily based in Jessore known for independent reporting and journalistic integrity, suggesting centrist watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559452b",
    },
    name: "অর্থসূচক (Arthosuchak)",
    url: "https://arthosuchak.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Portal focusing on business, finance, and economic news indicating centre-right stance with pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594538",
    },
    name: "Songbad Prokash",
    url: "https://songbadprokash.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal with balanced reporting and journalistic integrity, suggesting centrist watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594542",
    },
    name: "dailykaratoa.com",
    url: "https://dailykaratoa.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Newspaper covering wide range of topics with balanced reporting and journalistic integrity.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559454d",
    },
    name: "Biswabangla Sangbad",
    url: "https://biswabangla.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bengali outlet based in West Bengal. Centre-left orientation often aligning with TMC perspectives.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594557",
    },
    name: "Dhaka Today",
    url: "https://dhakatoday.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet with limited information about ownership or editorial policies. Neutral positioning assigned.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594565",
    },
    name: "Silkcity News",
    url: "https://silkcitynews.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet covering wide range of topics, suggesting centrist position with watchdog journalism focus.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594574",
    },
    name: "Sportzwiki Bengali",
    url: "https://sportzwiki.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Sports news portal primarily focusing on cricket-related content. Does not engage in political reporting or commentary.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594581",
    },
    name: "দৈনিক প্রবাহ (Dainik Probaho)",
    url: "https://dainikprobaho.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Daily newspaper with balanced reporting and journalistic integrity, suggesting centrist watchdog position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559458a",
    },
    name: "bvnews24",
    url: "https://bvnews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal with balanced reporting and journalistic integrity.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594593",
    },
    name: "শেয়ারবাজারনিউজ.কম (SharebazarNews)",
    url: "https://sharebazarnews.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Portal focusing on business and finance news indicating centre-right pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945a1",
    },
    name: "Bonik Barta",
    url: "https://bonikbarta.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Newspaper focusing on business and economic news with centre-right pro-business stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945ac",
    },
    name: "DesheBideshe",
    url: "https://deshebideshe.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet with limited information. Neutral positioning assigned.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945b3",
    },
    name: "24 Live Newspaper",
    url: "https://24livenewspaper.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal with balanced reporting and journalistic integrity.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945c4",
    },
    name: "Dailynews24",
    url: "https://dailynews24.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News outlet with limited information about ownership or editorial policies.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945ce",
    },
    name: "যায় যায় দিন (Jai Jai Din)",
    url: "https://jaijaidinbd.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans BNP",
        scores: {
          AL: 0.1,
          BNP: 0.65,
          Neutral: 0.25,
        },
      },
      geopolitical: {
        label: "Anti-India",
        scores: {
          India: 0.15,
          AntiIndia: 0.65,
          Neutral: 0.2,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.45,
          Secular: 0.2,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Historically critical of Awami League and frequently platforming BNP-aligned voices, editorial direction reflects pro-opposition stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945d8",
    },
    name: "পুবের কলম (Puber Kalom)",
    url: "https://puberkalom.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.35,
          Secular: 0.35,
          Neutral: 0.3,
        },
      },
    },
    reasoning:
      "Editorial leadership demonstrates soft alignment with TMC values and advocacy on Muslim community issues.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945e1",
    },
    name: "The Financial Express",
    url: "https://thefinancialexpress.com.bd",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.55,
          BNP: 0.15,
          Neutral: 0.3,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.4,
          AntiIndia: 0.15,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Bangladesh's premier financial daily supports business-friendly policies and stability, occasionally aligning with pro-government narratives for economic continuity.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945ec",
    },
    name: "Cricfrenzy",
    url: "https://cricfrenzy.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning: "Cricket and sports news portal without political affiliation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b55945f8",
    },
    name: "খুলনা গেজেট (Khulna Gazette)",
    url: "https://khulnagazette.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Regional newspaper focused on Khulna division news with centrist editorial stance.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594602",
    },
    name: "সকাল সন্ধ্যা (Sokal Sandhya)",
    url: "https://www.facebook.com/shokalshondha.digital/",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Bengali news outlet with centrist editorial approach, operates primarily through social media.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559460c",
    },
    name: "শিক্ষাবার্তা ডট কম (Shikshabarta)",
    url: "https://shikshabarta.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.25,
          Neutral: 0.45,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Educational news portal without strong political alignment, focusing on education sector coverage.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559461a",
    },
    name: "Barta Bazar",
    url: "https://bartabazar.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.35,
          BNP: 0.15,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.35,
          AntiIndia: 0.15,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.1,
          Secular: 0.55,
          Neutral: 0.35,
        },
      },
    },
    reasoning: "Business and market news portal with pro-business orientation.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594623",
    },
    name: "Protidiner Bangladesh",
    url: "https://protidinerbangladesh.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Pro-Awami League",
        scores: {
          AL: 0.75,
          BNP: 0.05,
          Neutral: 0.2,
        },
      },
      geopolitical: {
        label: "Pro-India",
        scores: {
          India: 0.65,
          AntiIndia: 0.1,
          Neutral: 0.25,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "As Bashundhara Group outlet, inherits pro-government editorial stance common across conglomerate's media platforms, emphasizing government achievements.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559462d",
    },
    name: "Orthosongbad",
    url: "https://orthosongbad.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.3,
          BNP: 0.2,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.3,
          AntiIndia: 0.2,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Focuses on financial journalism and regulatory affairs, maintaining neutrality while critically reporting on governance and market issues.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594636",
    },
    name: "DW",
    url: "https://www.dw.com/bn",
    geo: "international",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.15,
          BNP: 0.2,
          Neutral: 0.65,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.2,
          AntiIndia: 0.2,
          Neutral: 0.6,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.05,
          Secular: 0.7,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "State-owned German broadcaster following public broadcasting guidelines promoting democratic values, transparency, and balanced reporting.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594642",
    },
    name: "Bangladesh Journal",
    url: "https://bangladeshjournal.net",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "News portal with very limited public information regarding ownership or consistent political alignment.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559464b",
    },
    name: "Bangladesh Times",
    url: "https://bangladeshtimes.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Leans Awami League",
        scores: {
          AL: 0.55,
          BNP: 0.15,
          Neutral: 0.3,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.4,
          AntiIndia: 0.15,
          Neutral: 0.45,
        },
      },
      socio_cultural: {
        label: "Secular/Liberal",
        scores: {
          Islamic: 0.1,
          Secular: 0.65,
          Neutral: 0.25,
        },
      },
    },
    reasoning:
      "Focus on development journalism and secular values often mirrors narratives and tone of centre-left and pro-AL outlets.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559465a",
    },
    name: "Rumor Scanner",
    url: "https://rumorscanner.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.2,
          Secular: 0.45,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Fact-checking initiative debunking misinformation across political spectrum, emphasizing neutrality and public interest journalism.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594664",
    },
    name: "Chattogram Khobor",
    url: "https://ctgkhobor.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.3,
          Secular: 0.35,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Regional news outlet based in Chattogram with limited information about editorial policies.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b5594670",
    },
    name: "JoyNewsBD",
    url: "https://joynewsbd.com",
    geo: "bangladeshi",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Portal covering politics, economy, social issues reporting on various political events from different parties, indicating centrist position.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559467e",
    },
    name: "Bartaman Patrika",
    url: "https://www.bartamanpatrika.com",
    geo: "indian",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.15,
          Neutral: 0.6,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.55,
          AntiIndia: 0.05,
          Neutral: 0.4,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.15,
          Secular: 0.5,
          Neutral: 0.35,
        },
      },
    },
    reasoning:
      "Leading Bengali newspaper from West Bengal with centre-left editorial orientation, mildly pro-Trinamool Congress.",
  },
  {
    _id: {
      $oid: "68559e360628d2f3b559468c",
    },
    name: "প্রবাসীর দিগন্ত (Probashir Diganta)",
    url: "https://probashirdiganta.com",
    geo: "international",
    bias: {
      political: {
        label: "Centrist/Watchdog",
        scores: {
          AL: 0.25,
          BNP: 0.25,
          Neutral: 0.5,
        },
      },
      geopolitical: {
        label: "Neutral/National Interest",
        scores: {
          India: 0.25,
          AntiIndia: 0.25,
          Neutral: 0.5,
        },
      },
      socio_cultural: {
        label: "Moderate",
        scores: {
          Islamic: 0.25,
          Secular: 0.35,
          Neutral: 0.4,
        },
      },
    },
    reasoning:
      "Publication focused on Bangladeshi diaspora community issues. Maintains balanced coverage for diverse diaspora audience.",
  },
];
