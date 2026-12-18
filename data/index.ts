export const site = {
  url: "https://andreaprotani.com",
  title: "Andrea Protani | Kosmico Co-founder & PhD Researcher",
  description:
    "Andrea Protani is co-founder of Kosmico, the native AI workspace for multiplayer and traceable research. PhD researcher on multimodal generative models and agentic AI for neuroscience at CERN and UPF. Builder of open-source tools.",
  keywords: [
    "Andrea Protani",
    "Kosmico",
    "CERN",
    "UPF",
    "neuroscience AI",
    "multimodal generative models",
    "agentic systems",
    "federated learning",
    "medical AI",
    "EEG",
    "brain signals",
    "research scientist",
    "PhD student",
    "open source",
  ],
  locale: "en_US",
  twitterHandle: "@Andrea__Protani",
};

export const profile = {
  name: "Andrea Protani",
  roles: ["Co-founder", "Research Scientist", "PhD Student"],
  location: "Geneva, Switzerland",
  email: "info@andreaprotani.com",
  tagline:
    "Co-founder of Kosmico. PhD student by day. Open source on the side.",
  bio: "Co-founder of Kosmico, the native AI workspace for multiplayer and traceable research. Research scientist and PhD student at UPF, based at CERN in Geneva. I work on multimodal generative models and agentic systems for neurological diagnostics: federated learning, brain signals, and privacy-preserving medical AI. MSc in Data Science and BSc in Statistics from Sapienza University of Rome.",
};

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Kosmico", link: "#kosmico" },
  { name: "Publications", link: "#publications" },
  { name: "Experience", link: "#experience" },
  { name: "Open Source", link: "#open-source" },
  { name: "Contact", link: "#contact" },
];

export const researchFocus = [
  {
    title: "Multimodal Generative Models",
    description:
      "Generative modelling of brain signals and neuroimaging. Flow-based latent learning from EEG, capturing uncertainty in cortical inference.",
  },
  {
    title: "Agentic Systems",
    description:
      "Tool-augmented agents for clinical neurology. Step-by-step investigation with diagnostic tools, hospital protocols, and evidence-based reasoning.",
  },
  {
    title: "Private & Explainable AI",
    description:
      "Federated learning and privacy-preserving training across hospitals. Explainable methods that stay interpretable when data cannot be shared.",
  },
];

export const kosmico = {
  name: "Kosmico",
  url: "https://kosmico.ai/en",
  tagline: "Multiplayer and traceable research",
  description:
    "We are building Kosmico around a simple idea: the project, not the paper, should be the shared object of research. One native AI workspace where labs write, cite, experiment, and plan together, with Kosmo, an agent that lives inside your project and actually does the work.",
  features: [
    {
      title: "Keep the work together",
      description:
        "LaTeX, notebooks, PDFs, and code in one workspace with visible, scoped access. No more re-explaining context across scattered tools.",
    },
    {
      title: "Make research multiplayer",
      description:
        "Share the chain behind the paper, not just the PDF. Coauthors and their agents see hypotheses, experiments, and decisions as they develop.",
    },
    {
      title: "Make progress legible",
      description:
        "Failed attempts, direction changes, and evidence stay connected. Everyone can pick up where the project left off.",
    },
  ],
};

export interface TimelineItem {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  desc: string;
  link?: string | null;
}

export type PublicationType = "conference" | "preprint" | "workshop";

export interface Publication {
  id: number;
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations: number;
  type: PublicationType;
  abstract: string;
  link: string;
  spotlight?: boolean;
}

export const publications: Publication[] = [
  {
    id: 9,
    title:
      "BOLDFlow: Network-Level Recovery of fMRI Connectivity from EEG via Conditional Flow Matching",
    authors:
      "A. Protani, R. Taiello, P. Cacace, M. Molina Van Den Bosch, M.A. Gonzalez Ballester, L. Serio",
    venue: "ICLR 2027",
    year: 2027,
    citations: 0,
    type: "conference",
    spotlight: true,
    abstract:
      "Recovers fMRI functional connectivity from scalp EEG with conditional flow matching. Sampled trajectories keep the cross-region covariance that mean-squared-error decoders discard, and the same draws give a calibrated ensemble spread.",
    link: "https://openreview.net/forum?id=JdSRS0BDoS",
  },
  {
    id: 10,
    title:
      "FedSwitch: From Standard to Balanced Aggregation via Private Histogram Estimation in Federated Medical Image Classification",
    authors:
      "P. Cacace, R. Taiello, A. Protani, M. Molina Van den Bosch, D. Reis Santos, P. Brutti, L. Serio",
    venue: "MICCAI 2026",
    year: 2026,
    citations: 0,
    type: "conference",
    abstract:
      "Estimates the global label histogram under client-level differential privacy, then switches from standard averaging to distribution-aware aggregation when labels are imbalanced across hospitals.",
    link: "https://doi.org/10.1007/978-3-032-38091-3_28",
  },
  {
    id: 1,
    title:
      "DP-KFC: Data-Free Preconditioning for Privacy-Preserving Deep Learning",
    authors:
      "M. Molina Van De Bosch, R. Taiello, A. Sund Aillet, A. Protani, M.A.G. Ballester, L. Serio",
    venue: "ICML 2026",
    year: 2026,
    citations: 0,
    type: "conference",
    abstract:
      "Introduces a data-free preconditioning method for privacy-preserving deep learning, enabling effective model training under differential privacy constraints without requiring access to raw training data.",
    link: "https://icml.cc/virtual/2026/poster/63209",
  },
  {
    id: 2,
    title:
      "Federated Transformer-GNN for Privacy-Preserving Brain Tumor Localization with Modality-Level Explainability",
    authors: "A. Protani, R. Taiello, M.M.V. De Bosch, L. Serio",
    venue: "BIOSTEC 2026 (TRUSTroke)",
    year: 2026,
    citations: 0,
    type: "conference",
    abstract:
      "Proposes a federated architecture combining Transformers and Graph Neural Networks for brain tumor localization across multimodal MRI, with modality-level explainability while preserving patient privacy.",
    link: "https://doi.org/10.5220/0014706700004070",
  },
  {
    id: 3,
    title:
      "Federation of Agents: A Semantics-Aware Communication Fabric for Large-Scale Agentic AI",
    authors:
      "L. Giusti, O.A. Werner, R. Taiello, M.C. Costa, E. Tosun, A. Protani, M. Molina, et al.",
    venue: "NeurIPS 2025 (ER Workshop)",
    year: 2025,
    citations: 10,
    type: "workshop",
    abstract:
      "Presents a semantics-aware communication fabric enabling large-scale coordination among AI agents, designed for scalable multi-agent systems with structured knowledge exchange.",
    link: "https://openreview.net/forum?id=N7NDfV2YMp",
  },
  {
    id: 4,
    title:
      "The Interplay Between Explainability and Differential Privacy in Federated Healthcare",
    authors:
      "M.M.V. De Bosch, A. Protani, R. Taiello, L. Giusti, M.C. Costa, I. Stathopoulos, et al.",
    venue: "MICCAI 2025 (DeCaF Workshop)",
    year: 2025,
    citations: 2,
    type: "workshop",
    abstract:
      "Characterizes the heterogeneity amplifier effect, where differential privacy noise disproportionately degrades explanation fidelity on heterogeneous clients, and proposes BID-CAM, a DP-aware hybrid explanation method for federated 3D medical image segmentation.",
    link: "https://doi.org/10.1007/978-3-032-05663-4_13",
  },
  {
    id: 5,
    title:
      "Decoder-Free Supervoxel GNN for Accurate Brain-Tumor Localization in Multi-modal MRI",
    authors:
      "A. Protani, M. Molina Van De Bosch, L. Giusti, H. Barbosa Da Silva, et al.",
    venue: "MICCAI 2025 (GRAIL Workshop)",
    year: 2025,
    citations: 1,
    type: "workshop",
    abstract:
      "Introduces a hierarchical encoder combining patch-level Transformers with supervoxel-level Graph Attention Networks for brain tumor localization, offering dual-scale explainability without a decoder module.",
    link: "https://link.springer.com/chapter/10.1007/978-3-032-06103-4_16",
  },
  {
    id: 6,
    title: "Federated GNNs for EEG-Based Stroke Assessment",
    authors:
      "A. Protani, L. Giusti, A.S. Aillet, C. Iacovelli, G. Reale, S. Sacco, P. Manganotti, et al.",
    venue: "NeurIPS 2024 (UniReps Workshop, PMLR)",
    year: 2024,
    citations: 6,
    type: "workshop",
    abstract:
      "Combines Federated Learning and Graph Neural Networks to predict stroke severity from EEG data across multiple hospitals, preserving patient privacy while achieving competitive diagnostic performance.",
    link: "https://proceedings.mlr.press/v285/protani24a.html",
  },
  {
    id: 7,
    title:
      "Feasibility Analysis of Federated Neural Networks for Explainable Detection of Atrial Fibrillation",
    authors:
      "D.R. Santos, A. Protani, L. Giusti, A.S. Aillet, P. Brutti, L. Serio",
    venue: "IEEE HealthCom 2024",
    year: 2024,
    citations: 5,
    type: "conference",
    abstract:
      "Evaluates the feasibility of federated neural networks for explainable atrial fibrillation detection, addressing the challenge of early detection in asymptomatic and paroxysmal cases.",
    link: "https://doi.org/10.1109/healthcom60970.2024.10880809",
  },
  {
    id: 8,
    title:
      "Towards Explainable Graph Neural Networks for Neurological Evaluation on EEG Signals",
    authors:
      "A. Protani, L. Giusti, C. Iacovelli, A.S. Aillet, D.R. Santos, G. Reale, A. Zauli, et al.",
    venue: "IEEE HealthCom 2024",
    year: 2024,
    citations: 1,
    type: "conference",
    abstract:
      "Proposes a Graph Neural Network approach to predict stroke severity (NIHSS) from EEG recordings of 71 patients, using graph attention to reveal frequency-dependent brain reconfiguration patterns for clinical decision-making.",
    link: "https://doi.org/10.1109/healthcom60970.2024.10880717",
  },
];

export const workExperience: TimelineItem[] = [
  {
    id: 1,
    title: "Co-founder",
    subtitle: "Kosmico",
    period: "Present",
    desc: "Building the native AI workspace for multiplayer and traceable research: one place where labs keep the work together, collaborate in context, and preserve the trajectory behind every result.",
    link: "https://kosmico.ai/en",
  },
  {
    id: 2,
    title: "PhD Student",
    subtitle: "CERN",
    period: "Apr 2025 – Present",
    desc: "Developing generative models and agentic systems for neurological diagnostics, with a focus on multimodal brain signals, federated learning, and privacy-preserving clinical AI.",
    link: null,
  },
  {
    id: 3,
    title: "Research Scientist Intern",
    subtitle: "CERN",
    period: "Mar 2024 – Nov 2024",
    desc: "Graph Neural Networks for medical diagnostics, predicting stroke severity through brain connectivity analysis from EEG signals.",
    link: null,
  },
  {
    id: 4,
    title: "External AI Consultant",
    subtitle: "Sorridi",
    period: "Sep 2022 – Mar 2024",
    desc: "Deep Learning for dental aligner automation from 3D meshes and patient images. Led a team of five fine-tuning HuggingFace models.",
    link: null,
  },
];

export const education: TimelineItem[] = [
  {
    id: 1,
    title: "PhD in AI for Neuroscience",
    subtitle: "Universitat Pompeu Fabra (UPF)",
    period: "2026 – Present",
    desc: "Doctoral research on multimodal generative models and agentic AI for neurological diagnostics, based at CERN in Geneva.",
    link: null,
  },
  {
    id: 2,
    title: "PhD in AI for Neuroscience",
    subtitle: "EPFL · EDNE Doctoral Program",
    period: "2025 – 2026",
    desc: "Initial doctoral enrollment in Lausanne. Research on multimodal Graph Neural Networks, federated learning, and privacy-preserving medical AI for neurological conditions.",
    link: null,
  },
  {
    id: 3,
    title: "MSc in Data Science",
    subtitle: "Sapienza · 110/110 cum laude",
    period: "2022 – 2025",
    desc: "Honors program graduate specializing in Deep Learning and Temporal Graph Neural Networks.",
    link: null,
  },
  {
    id: 4,
    title: "Erasmus MSc",
    subtitle: "Universitat Politècnica de Catalunya (UPC)",
    period: "2023 – 2024",
    desc: "Exchange in Barcelona, focused on machine learning, image processing, and information theory.",
    link: null,
  },
  {
    id: 5,
    title: "BSc in Statistics",
    subtitle: "Sapienza University of Rome",
    period: "2018 – 2022",
    desc: "Statistical analysis, data modeling, and quantitative research methods.",
    link: null,
  },
  {
    id: 6,
    title: "Summer School",
    subtitle: "ESSAI · University of Ljubljana",
    period: "2023",
    desc: "1st European Summer School on Artificial Intelligence & 20th Advanced Course on AI (ACAI).",
    link: null,
  },
];

export interface OpenSourceProject {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
}

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: 1,
    title: "MyDemoStudio",
    description: "Native macOS screen recorder for polished product demos",
    longDescription:
      "Press record, get the polished cut. Re-renders your capture with auto-zoom, gradient backdrop, and a smooth cursor, with no subscription. Drivable by an AI agent over MCP with 24 tools.",
    tags: ["Swift", "SwiftUI", "Metal", "MCP", "AGPL-3.0"],
    demoUrl: "https://prot10.github.io/MyDemoStudio/",
    githubUrl: "https://github.com/Prot10/MyDemoStudio",
  },
  {
    id: 2,
    title: "MyTripPlanner",
    description: "AI road trip planner with the Ulisse agent",
    longDescription:
      "Self-hosted planner where Ulisse interviews you and builds itineraries live: stops, map, timings, budget. Runs on your Claude or ChatGPT subscription. No API keys.",
    tags: ["TypeScript", "Node.js", "AI Agent", "AGPL"],
    demoUrl: "https://prot10.github.io/MyTripPlanner/",
    githubUrl: "https://github.com/Prot10/MyTripPlanner",
  },
  {
    id: 3,
    title: "MyMacCleaner",
    description: "macOS system utility with Liquid Glass UI",
    longDescription:
      "Open-source macOS app for smart scan, disk cleaning, space lens, duplicate finder, and performance monitoring. Code-signed and notarized.",
    tags: ["Swift", "SwiftUI", "macOS", "AGPL-3.0"],
    demoUrl: "https://prot10.github.io/MyMacCleaner/",
    githubUrl: "https://github.com/Prot10/MyMacCleaner",
  },
];

export const socialLinks = [
  { label: "GitHub", url: "https://github.com/Prot10" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/andrea-protani/" },
  { label: "X", url: "https://x.com/Andrea__Protani" },
  {
    label: "Scholar",
    url: "https://scholar.google.com/citations?user=uzjy878AAAAJ&hl=en",
  },
];
