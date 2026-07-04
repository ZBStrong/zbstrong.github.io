export const siteData = {
  profile: {
    name: "Ruixi Zou",
    role: "B.S. graduate in Data Science and Big Data Technology",
    affiliation:
      "Recent research assistant in power systems research at The Chinese University of Hong Kong, Shenzhen",
    email: "ruixizou@link.cuhk.edu.cn",
    github: "https://github.com/ZBStrong",
    location: "Shenzhen, China",
    tagline:
      "Electricity bidding strategy generation and automated optimization modeling with large language models",
    researchDirection:
      "Large language model methods for electricity market decision support, with current focus on electricity bidding strategy generation, power dispatch evaluation, and automated optimization modeling in power systems.",
    summary: [
      "I recently completed my B.S. in Data Science and Big Data Technology at The Chinese University of Hong Kong, Shenzhen. From 2024 to 2026, I worked on research related to large language model applications in power systems.",
      "My current public research record centers on electricity bidding strategy generation, power dispatch evaluation, and automated optimization modeling in power systems.",
      "This homepage lists only public-facing academic information such as official paper pages, venue records, and stable public links. Application documents and non-public drafts are intentionally omitted."
    ],
    quickFacts: [
      { value: "4", label: "Paper outputs" },
      { value: "3", label: "First or co-first-author works" },
      { value: "2024-2026", label: "Research span" },
      { value: "Power Systems", label: "Primary application area" }
    ],
    milestonesRange: "2025 - 2026",
    milestones: [
      {
        date: "Jul 2026",
        title: "Presented EngiAgent at ICML 2026",
        note: "Seoul, South Korea."
      },
      {
        date: "May 2026",
        title: "EngiAgent accepted to ICML 2026",
        note: "Co-first author."
      },
      {
        date: "Apr 2026",
        title: "EngiBench accepted to Findings of ACL 2026",
        note: "Coauthor."
      },
      {
        date: "Oct 2025",
        title: "Dual-Agent paper accepted to ECE Forum 2025",
        note: "First author."
      },
      {
        date: "Apr 2025",
        title: "Oral presentation at ICPIES 2025",
        note: "Haikou, China."
      },
      {
        date: "Mar 2025",
        title: "ICPIES paper accepted to ICPIES 2025",
        note: "Co-first author."
      }
    ],
    links: [
      { label: "Email", href: "mailto:ruixizou@link.cuhk.edu.cn" },
      { label: "Publications", href: "#publications" },
      { label: "GitHub", href: "https://github.com/ZBStrong" }
    ]
  },
  publications: {
    authored: [
      {
        title: "EngiAgent: Fully Connected Coordination of LLM Agents for Solving Open-Ended Engineering Problems with Feasible Solutions",
        citation:
          "Xiyuan Zhou, Ruixi Zou, Xinlei Wang, Yuheng Cheng, Yan Xu, Junhua Zhao, and Jinjin Gu. Accepted at the 43rd International Conference on Machine Learning (ICML 2026).",
        status: "Co-first author | Accepted in May 2026",
        summary:
          "Public links below point to the preprint, peer-review page, and code repository.",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2605.02289" },
          { label: "Review", href: "https://openreview.net/forum?id=1p67QsYnbv" },
          { label: "Code", href: "https://github.com/AI4Engi/EngiAgent" }
        ]
      },
      {
        title: "EngiBench: A Benchmark for Evaluating Large Language Models on Engineering Problem Solving",
        citation:
          "Xiyuan Zhou, Xinlei Wang, Yirui He, Ruixi Zou, Yang Wu, Yuheng Cheng, Yulu Xie, Wenxuan Liu, Huan Zhao, Yan Xu, Jinjin Gu, and Junhua Zhao. Findings of the Association for Computational Linguistics: ACL 2026.",
        status: "Coauthor | Accepted in April 2026",
        summary:
          "Public links below point to the anthology record, preprint, and review page.",
        links: [
          { label: "Paper", href: "https://aclanthology.org/2026.findings-acl.1810/" },
          { label: "Preprint", href: "https://arxiv.org/abs/2509.17677" },
          { label: "Review", href: "https://openreview.net/forum?id=StLsa5ZtOn" }
        ]
      },
      {
        title: "A Large Language Model-Based Agent for Automated Bidding Strategy Generation in Electricity Markets",
        citation:
          "Ruixi Zou, Xiyuan Zhou, Yuheng Cheng, Wenxuan Liu, Xinlei Wang, Junhua Zhao, and Xinlei Cai. In 2025 IEEE International Conference on Power and Integrated Energy Systems (ICPIES 2025), pp. 475-480.",
        status: "Co-first author | Accepted in March 2025 | Oral presentation in April 2025",
        summary: "Public link below points to the official IEEE Xplore record.",
        links: [{ label: "Paper", href: "https://ieeexplore.ieee.org/document/11070004/" }]
      }
    ],
    contributions: [
      {
        title: "ElecBench: A Power Grid Dispatch Evaluation Benchmark for Large Language Models",
        citation:
          "Xiyuan Zhou, Huan Zhao, Yuheng Cheng, Gaoqi Liang, Guolong Liu, Wenxuan Liu, Yan Xu, and Junhua Zhao. In 2025 IEEE Power and Energy Society General Meeting (PESGM 2025).",
        status: "Acknowledged contribution only",
        summary: "This paper acknowledges my contribution; I am not listed as an author.",
        links: [
          { label: "Paper", href: "https://ieeexplore.ieee.org/document/11225826/" },
          {
            label: "Data Repo",
            href: "https://github.com/xiyuan-zhou/ElecBench-a-Power-Dispatch-Evaluation-Benchmark-for-Large-Language-Models"
          }
        ]
      }
    ],
    ongoing: [
      {
        title: "Dual-Agent LLMs with Genetic Evolution for Automated Bidding Strategy Optimization in Electricity Markets",
        citation:
          "Ruixi Zou, Xiyuan Zhou, Ruyi Gong, Yuheng Cheng, Gaoqi Liang, and Junhua Zhao. Accepted at the 5th Energy Conversion and Economics Annual Forum (ECE Forum 2025).",
        status: "First author | Accepted in October 2025",
        summary:
          "Included for completeness. A stable public manuscript page is not added here yet.",
        links: []
      }
    ]
  },
  contact: {
    email: "ruixizou@link.cuhk.edu.cn",
    github: "https://github.com/ZBStrong",
    message:
      "For academic communication related to electricity markets, optimization, or LLM applications in power systems, please contact me by email.",
    footer: "This site presents a concise public academic profile with stable scholarly links only."
  }
};
