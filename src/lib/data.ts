export const personalInfo = {
  name: 'Manav Bhuta',
  email: 'bhutamanav@gmail.com',
  phone: '+91 98201 07893',
  linkedin: 'https://linkedin.com/in/manav-bhuta',
  github: 'https://github.com/bhutamanav11',
  university: 'NMIMS Mumbai',
  degree: 'B.Tech Computer Engineering',
  cgpa: '3.68 / 4.0',
  expectedGrad: 'May 2027',
  tagline: 'ML Engineer & AI Researcher',
  summary: '3rd-year Computer Engineering student with 3 published ML/AI papers. Researching LLM evaluation, RL-based decision systems, and predictive pipelines. Seeking ML/AI internship opportunities.',
}

export const stats = [
  { num: '3', label: 'Published Papers' },
  { num: '3.68', label: 'CGPA / 4.0' },
  { num: '100+', label: 'LeetCode Solved' },
]

export const papers = [
  {
    id: '1',
    title: 'Comparative Evaluation of LLMs in Multi-Document RAG Systems',
    venue: 'WCSC 2026',
    status: 'Published · 2026',
    abstract: 'Developed a rigorous evaluation framework comparing GPT-3.5, Claude-3-Haiku, and Gemini-Pro within a retrieval-augmented generation pipeline over a 172-page enterprise corpus. Achieved statistical significance (p < 0.05, Cohen\'s d > 0.96). Key finding: Claude exhibited highest faithfulness (0.904) with 40% honest refusals, while GPT and Gemini prioritized 100% coverage.',
    tags: ['LLM Evaluation', 'RAG Systems', 'LangChain', 'Statistical Analysis', 'GPT/Claude/Gemini'],
  },
  {
    id: '2',
    title: 'Box Office Revenue Prediction using Machine Learning',
    venue: 'DACS 2025',
    status: 'Published · 2025',
    abstract: 'End-to-end ML pipeline for pre-release box office revenue forecasting using real-world TMDB data. Benchmarked 3 regression and 3 ensemble models with feature engineering and hyperparameter tuning. XGBoost achieved best performance: R²=0.77, MAE=$43.9M.',
    tags: ['XGBoost', 'Ensemble Methods', 'Feature Engineering', 'TMDB Dataset', 'Revenue Forecasting'],
  },
  {
    id: '3',
    title: 'Eco-Scheduler: A Carbon-Aware Intelligent Workload Distribution Framework',
    venue: 'OTCON 5.0',
    status: 'Accepted · Upcoming',
    abstract: 'Reinforcement learning-based decision system for workload allocation across multi-cloud environments. Framed as a Markov Decision Process optimizing cost, latency, and resource utilization trade-offs. Enables carbon-aware compute orchestration for sustainable AI infrastructure.',
    tags: ['Reinforcement Learning', 'Markov Decision Process', 'Multi-Cloud', 'Green Computing', 'Optimization'],
  },
]

export const projects = [
  {
    id: '1',
    num: '01',
    title: 'Multi-Document RAG System',
    description: 'A retrieval-augmented generation system for multi-document QA with semantic chunking, dense retrieval, and a custom evaluation framework. Published at IEEE WCSC 2026.',
    techStack: ['Python', 'LangChain', 'Scikit-learn', 'OpenAI API', 'Claude API', 'Gemini API'],
    metric: 'Claude Faithfulness: 0.904 · GPT Coverage: 0.890',
    githubUrl: 'https://github.com/bhutamanav11',
    featured: true,
    detailDesc: 'Engineered novel evaluation metrics achieving statistical significance across three frontier LLMs. Key insight: measurable coverage-vs-faithfulness tradeoff in RAG — Claude prioritizes reliability, GPT/Gemini prioritize completeness.',
  },
  {
    id: '2',
    num: '02',
    title: 'EmoSound: Mood-Based Music Recommender',
    description: 'Real-time emotion detection from voice with music recommendation. 87% accuracy across 7 emotion classes using Librosa + Spotify API.',
    techStack: ['Python', 'Librosa', 'Streamlit', 'Spotify API', 'Collaborative Filtering'],
    metric: '87% accuracy · 7 emotion classes',
    githubUrl: 'https://github.com/bhutamanav11',
  },
  {
    id: '3',
    num: '03',
    title: 'EcoFinanceAI',
    description: 'NLP pipeline linking financial investment data with environmental impact reports via transformer-based entity linking. Built during Research Internship at Suvidha Foundation.',
    techStack: ['Python', 'Transformers', 'NLTK', 'Entity Linking', 'NLP'],
    metric: 'Research Internship @ Suvidha Foundation',
  },
  {
    id: '4',
    featured: true,
    num: '04',
    title: 'Box Office Revenue Predictor',
    description: 'End-to-end ML pipeline for pre-release revenue forecasting. XGBoost won with R²=0.77 and MAE=$43.9M. Published at DACS 2025.',
    techStack: ['Python', 'XGBoost', 'Scikit-learn', 'Pandas', 'TMDB API'],
    metric: 'R² = 0.77 · MAE = $43.9M',
    githubUrl: 'https://github.com/bhutamanav11',
  },
]

export const experience = [
  {
    date: 'Aug 2025 – Present',
    title: 'Sub-Head, Tech',
    org: 'DataMavericks · NMIMS Mumbai',
    desc: 'Led 2 ML/data science events. Mentored 5 peers. Built industry webinar partnerships driving +30% participation growth.',
  },
  {
    date: 'Aug 2025 – Oct 2025',
    title: 'ML Research Intern',
    org: 'Suvidha Foundation',
    desc: 'Applied NLP and transformer models to link financial data with environmental impact reports. Designed entity linking pipeline for sustainable investment analysis.',
  },
  {
    date: 'Expected May 2027',
    title: 'B.Tech — Computer Engineering',
    org: 'NMIMS University · CGPA: 3.68/4.0',
    desc: 'Relevant courses: Data Structures & Algorithms, Artificial Intelligence, Data Analytics.',
  },
]

export const achievements = [
  { icon: '🏆', title: 'Datathon Finalist — Analytika NMIMS', desc: 'Competed among top teams in real-world data problem solving · 2024' },
  { icon: '🔬', title: '3 Published ML/AI Research Papers', desc: 'IEEE WCSC 2026 · DACS 2025 · OTCON 5.0' },
  { icon: '⚡', title: 'SQL 50 — LeetCode', desc: 'Completed the SQL 50 challenge · 2025' },
  { icon: '💻', title: '100+ LeetCode Problems', desc: 'Consistent algorithmic problem solving across domains' },
  { icon: '🎓', title: '3.68 CGPA / 4.0', desc: 'Top-tier academic performance at NMIMS Mumbai' },
]

export const skills = [
  { title: 'Languages', items: ['Python', 'C++', 'SQL'] },
  { title: 'ML / AI', items: ['Scikit-learn', 'TensorFlow', 'LangChain', 'Transformers', 'NLTK'] },
  { title: 'Data & Viz', items: ['Pandas', 'NumPy', 'Matplotlib', 'Streamlit', 'Seaborn'] },
  { title: 'APIs & Infra', items: ['OpenAI', 'Anthropic', 'Gemini', 'Spotify', 'MySQL', 'Git'] },
]
