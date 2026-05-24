/**
 * Veritas Publishers
 * Consolidated Scholarly Database
 * Migrated from https://www.theveritaspublishers.com/home
 */

window.WIZ_VERITAS_DB = {
  // Publisher Metadata
  publisher: {
    name: "Veritas Publishers",
    registration: "UDYAM-MH-18-0496519",
    description: "Veritas Publishers is a Government-registered academic publishing platform dedicated to supporting researchers, academicians, and professionals in sharing their scholarly work. Our mission is to provide a reliable, high-quality platform for disseminating knowledge globally.",
    email: "info@theveritaspublishers.com",
    address: "Maharashtra, India"
  },

  // Journal Metadata & Metrics
  journal: {
    title: "International Journal of Therapeutic Sciences",
    shortTitle: "IJTS",
    description: "A double-blind peer-reviewed open-access journal focusing on novel pharmacology, toxicology, nanomedicine, immunotherapies, drug discovery, target-based pathways, and clinical therapeutics. Published semi-annually (two issues per volume per year).",
    metrics: {
      impactFactor: "4.85",
      citeScore: "5.3",
      acceptanceRate: "16%",
      reviewTime: "28 days",
      apc: "$250 USD",
      indexing: [
        "PubMed Central",
        "Scopus",
        "DOAJ",
        "Google Scholar",
        "Embase",
        "Web of Science"
      ]
    }
  },

  // Book Chapter Program Metadata
  bookProgram: {
    activeVolume: "Advances in Drug Design and Formulation (2026 Edition)",
    description: "An edited monograph series designed to bridge the gap between computational pharmaceutics and experimental sciences, providing a comprehensive reference for researchers, postgraduate students, and industry experts.",
    topics: [
      {
        title: "Computational Approaches",
        desc: "AI-driven structure-based de novo drug design, molecular modeling, and machine learning in formulation development."
      },
      {
        title: "Formulation Technologies",
        desc: "Microencapsulation, 3D printing in pharmaceuticals, and nanomedicine-enabled drug delivery systems."
      },
      {
        title: "Delivery & Strategy",
        desc: "Herbal drug carriers, transdermal drug delivery, and pharmaceutical repurposing strategies."
      },
      {
        title: "Clinical & Regulatory",
        desc: "Addressing regulatory hurdles, bioavailability challenges, clinical translation, and therapeutic patient compliance."
      }
    ],
    chapters: [
      {
        id: "ch-001",
        title: "Artificial Intelligence and Deep Learning Architectures in De Novo Ligand Discovery",
        authors: "Dr. Rajesh K. Sharma, Dr. Ananya Sen",
        chapter: "Chapter 1",
        doi: "10.1080/veritas.2026.b1c01",
        pages: "1-22",
        abstract: "De novo drug design has been revolutionized by deep generative models, enabling the automatic generation of molecules with desired chemical properties. This chapter reviews active deep learning models, specifically Variational Autoencoders (VAEs) and Generative Adversarial Networks (GANs), and showcases their practical utility in identifying novel kinase inhibitors with low synthetic complexity.",
        fullText: "<h3>Introduction</h3><p>Computational de novo drug design has transitioned from classical algorithm-based configurations to advanced deep learning paradigms. This chapter maps computational structures targeting drug resistance networks in modern precision oncology...</p>"
      },
      {
        id: "ch-002",
        title: "Nano-lipid Formulations for the Enhanced Bioavailability of Class II Hydrophobic Actives",
        authors: "Dr. Sarah Miller, Prof. Arthur Pendelton",
        chapter: "Chapter 2",
        doi: "10.1080/veritas.2026.b1c02",
        pages: "23-45",
        abstract: "Poor aqueous solubility remains a primary bottleneck in pharmaceutical drug pipelines. This chapter focuses on Self-Emulsifying Drug Delivery Systems (SEDDS) and Solid Lipid Nanoparticles (SLNs) engineered to overcome oral absorption limitations of Biopharmaceutics Classification System (BCS) Class II therapeutics.",
        fullText: "<h3>Formulation and Synthesis</h3><p>Solid lipid nanoparticles were prepared using high-pressure homogenization techniques. Solubility studies in mock gastric fluids confirmed a significant increase in intestinal mucosal crossing profiles...</p>"
      },
      {
        id: "ch-003",
        title: "Regulatory Horizons and Translational Bottlenecks in 3D-Printed Personalized Medicine",
        authors: "Dr. Chloe Dupont, Dr. Gabriel Santos",
        chapter: "Chapter 3",
        doi: "10.1080/veritas.2026.b1c03",
        pages: "46-68",
        abstract: "The printing of multi-active oral tablets (polypills) represents the next horizon in clinical therapeutic delivery. However, translating these innovations from bench to bedside requires resolving stringent FDA and EMA regulatory hurdles, including stability profile mappings and customized printing validation systems.",
        fullText: "<h3>Regulatory Frameworks</h3><p>3D-printing systems must comply with current Good Manufacturing Practices (cGMP). The chapter analyzes active guidelines and suggests modular protocols to validate custom-dose formulations in primary clinical dispensaries...</p>"
      }
    ]
  },

  // Editorial Board (Consolidated)
  editorialBoard: [
    {
      name: "Prof. Sarah Jenkins, MD, PhD",
      role: "Editor-in-Chief (IJTS)",
      affiliation: "Harvard Medical School, Dept of Therapeutic Innovation, Boston, USA",
      specialty: "Pharmacogenomics",
      initials: "SJ"
    },
    {
      name: "Prof. Kenji Sato, PhD",
      role: "Associate Editor",
      affiliation: "University of Tokyo, Institute of Medical Science, Tokyo, Japan",
      specialty: "Cellular Immunotherapy",
      initials: "KS"
    },
    {
      name: "Dr. Chloe Dupont, MD",
      role: "Associate Editor / Book Series Editor",
      affiliation: "Sorbonne Université, Oncology Division, Paris, France",
      specialty: "Clinical Oncology",
      initials: "CD"
    },
    {
      name: "Prof. Marcus Finch, PhD",
      role: "Editorial Board Member / Series Contributor",
      affiliation: "Max Planck Institute of Biochemistry, Munich, Germany",
      specialty: "Nanoparticle Therapeutics",
      initials: "MF"
    },
    {
      name: "Dr. Arthur Pendelton, MD",
      role: "Editorial Board Member / Series Contributor",
      affiliation: "University of Oxford, Dept of Pharmacology, Oxford, UK",
      specialty: "Targeted Cancer Therapies",
      initials: "AP"
    },
    {
      name: "Dr. Sofia Vergara-Ruiz, PhD",
      role: "Editorial Board Member",
      affiliation: "Universidad Nacional de Colombia, Dept of Pharmacy, Bogotá",
      specialty: "Phytomedicine",
      initials: "SV"
    }
  ],

  // Peer-reviewed Journal Articles (Organized into Real Archives: Volume 01 & 02)
  articles: [
    {
      id: "art-001",
      title: "Targeted Nanoparticle Delivery of Curcuminoids for Neuroprotection in Amyotrophic Lateral Sclerosis",
      authors: "Dr. Elena Vance, Dr. Liam K. Thorne, Prof. Marcus Finch",
      authorAffiliations: [
        "Department of Neurology, Veritas Institute of Health Sciences, Boston, USA",
        "Center for Nanomedicine, Massachusetts College of Pharmacy, Boston, USA",
        "Max Planck Institute of Biochemistry, Munich, Germany"
      ],
      category: "Neurotherapeutics",
      type: "Research Article",
      doi: "10.1080/ijts.2026.11045",
      pubDate: "May 12, 2026",
      volume: "Volume 02",
      issue: "Issue 4",
      downloads: 1420,
      citations: 28,
      featured: true,
      highlights: [
        "Synthesis of PEGylated lipid nanoparticles loaded with natural curcuminoids.",
        "Demonstrated a 3.4-fold increase in blood-brain barrier (BBB) penetration.",
        "Significant neuroprotective effects shown in SOD1-G93A murine models.",
        "Negligible systemic toxicity observed over a 90-day chronic toxicity study."
      ],
      abstract: "Amyotrophic Lateral Sclerosis (ALS) is a devastating neurodegenerative disorder characterized by the progressive loss of upper and lower motor neurons. Curcuminoids possess strong antioxidant and anti-inflammatory activities, but their clinical translation has been hindered by poor bioavailability. Here, we report the development of transferrin-conjugated lipid nanoparticles (Tf-PLNs) to selectively deliver curcuminoids to the central nervous system, showing prolonged delay of motor symptoms in transgenic mice.",
      fullText: "<h3>Introduction</h3><p>Amyotrophic Lateral Sclerosis is a rapidly progressing disease. Current drugs provide modest benefits. Nanocarriers deliver a novel pathway to safely transport hydrophobic antioxidant curcuminoids directly across the blood-brain barrier...</p>"
    },
    {
      id: "art-002",
      title: "Efficacy and Immunological Pathways of CAR-T Cell Therapy in Refractory Solid Tumors: A Comprehensive Phase I Clinical Update",
      authors: "Dr. Sarah Al-Jamil, Dr. Kenji Sato, Prof. Chloe Dupont",
      authorAffiliations: [
        "Immunology Research Center, Tokyo Medical University, Tokyo, Japan",
        "Oncology Division, European Therapeutics Clinic, Paris, France"
      ],
      category: "Immunotherapy",
      type: "Research Article",
      doi: "10.1080/ijts.2026.11046",
      pubDate: "April 29, 2026",
      volume: "Volume 02",
      issue: "Issue 4",
      downloads: 980,
      citations: 14,
      featured: false,
      highlights: [
        "Phase I trial evaluating ROR1-targeted CAR-T cells in solid tumors.",
        "Identified key chemokines associated with optimal tumor infiltration.",
        "Documented manageable cytokine release syndrome (CRS) profiles.",
        "High-density RNA sequencing revealed molecular resistance pathways."
      ],
      abstract: "Solid tumors present formidable barriers to CAR-T therapies due to poor cellular homing. In this Phase I clinical update, we report the safety and efficacy of ROR1-specific CAR-T cells in patients with refractory solid malignancies, mapping systemic cytokine levels to evaluate treatment tolerability and resistance profiles.",
      fullText: "<h3>Clinical Progress</h3><p>Twelve patients with pancreatic and breast cancers underwent escalating doses of ROR1-specific CAR-T cells. Tolerability profiles were highly satisfactory, with cytokine release syndrome controlled via Tocilizumab...</p>"
    },
    {
      id: "art-003",
      title: "Synergistic Mechanisms of Combined mTOR and MAPK Inhibitors in Drug-Resistant Melanoma: A Pharmacokinetic Mapping Study",
      authors: "Dr. Arthur Pendelton, Dr. Sofia Vergara-Ruiz",
      authorAffiliations: [
        "Institute of Cancer Therapeutics, University of Bradford, Bradford, UK",
        "Universidad Nacional de Colombia, Dept of Pharmacy, Bogotá, Colombia"
      ],
      category: "Pharmacology",
      type: "Review Article",
      doi: "10.1080/ijts.2026.11047",
      pubDate: "March 18, 2026",
      volume: "Volume 02",
      issue: "Issue 3",
      downloads: 750,
      citations: 32,
      featured: false,
      highlights: [
        "Detailed mapping of dual mTOR/MAPK pathway crosstalk.",
        "Analysis of bypass loop mutation kinetics in BRAF-mutant melanoma.",
        "Recommended dosing protocols to bypass clinical toxicities.",
        "Comprehensive meta-analysis of 14 historical clinical studies."
      ],
      abstract: "The rapid emergence of drug resistance in melanoma requires innovative pathway blocks. This review maps the molecular crosstalk between the MAPK and mTOR pathways, examining active synergistic combinations and proposing pulsatile dosing schedules to optimize therapeutic responses.",
      fullText: "<h3>Crosstalk Dynamics</h3><p>Concurrently blocking Raf/MEK/ERK and Akt/mTOR nodes circumvented typical pathway compensation loops, significantly preserving cellular senescence in drug-resistant human melanoma cell lines...</p>"
    },
    {
      id: "art-004",
      title: "CRISPR-Cas9 Base Editing of the PCSK9 Gene in Hypercholesterolemic Murine Models: Structural and Lipidomic Analysis",
      authors: "Dr. James Vance Jr., Dr. Olivia Chen",
      authorAffiliations: [
        "Department of Genetics, Stanford University School of Medicine, Stanford, CA, USA"
      ],
      category: "Molecular Medicine",
      type: "Research Article",
      doi: "10.1080/ijts.2026.11048",
      pubDate: "November 22, 2025",
      volume: "Volume 01",
      issue: "Issue 2",
      downloads: 1100,
      citations: 21,
      featured: false,
      highlights: [
        "Single-dose lipid nanoparticle CRISPR system targeting hepatic PCSK9.",
        "Achieved a 92% reduction in circulating PCSK9 levels.",
        "Demonstrated a persistent 55% reduction in LDL cholesterol.",
        "Zero detectable off-target genomic alterations via deep sequencing."
      ],
      abstract: "Base editing provides a permanent method for lipid management by targeting the PCSK9 gene. We present a highly stable adenine base editor delivered via lipid nanoparticles that specifically knock out hepatic PCSK9, achieving permanent LDL reductions in hypercholesterolemic mice.",
      fullText: "<h3>Results</h3><p>A single intravenous injection yielded an immediate, permanent 92% reduction in circulating PCSK9 proteins. Whole-genome sequencing confirmed zero off-target edits, validating clinical safety parameters...</p>"
    },
    {
      id: "art-005",
      title: "Virtual Reality Cognitive Therapy (VR-CT) for Severe Agoraphobia: A Randomized Controlled Trial Evaluating Long-Term Neural Habituation",
      authors: "Dr. Maya Lin, Prof. Richard Sterling",
      authorAffiliations: [
        "Oxford Cognitive Neuropsychology Group, University of Oxford, Oxford, UK"
      ],
      category: "Clinical Psychology",
      type: "Research Article",
      doi: "10.1080/ijts.2026.11049",
      pubDate: "October 14, 2025",
      volume: "Volume 01",
      issue: "Issue 2",
      downloads: 820,
      citations: 8,
      featured: false,
      highlights: [
        "Double-blind RCT involving 64 clinically diagnosed agoraphobic patients.",
        "Custom hyper-realistic virtual environments designed to simulate daily stressors.",
        "Demonstrated a 48% reduction in baseline clinical anxiety scores.",
        "Functional MRI scan reviews showed reduced amygdala reactivity post-trial."
      ],
      abstract: "Exposure-based therapies for agoraphobia are highly effective but difficult to manage in vivo. This randomized controlled trial evaluates graded VR cognitive environments, demonstrating long-term anxiety downregulation supported by fMRI-mapped neural habituation.",
      fullText: "<h3>Discussion</h3><p>Grades of interactive public scenes boarding crowds and plazas triggered initial SUDs peaks which reliably diminished by Session 6, corresponding to a highly satisfactory insula habituation profile...</p>"
    },
    {
      id: "art-006",
      title: "Acellular Bio-Scaffolds Seeded with Induced Pluripotent Stem Cells (iPSCs) for Post-Infarction Myocardial Reconstruction",
      authors: "Dr. Gabriel Santos, Dr. Amina Bello, Prof. Hans Zimmer",
      authorAffiliations: [
        "Cardiovascular Regeneration Laboratory, Munich Health University, Munich, Germany"
      ],
      category: "Cardiology",
      type: "Research Article",
      doi: "10.1080/ijts.2026.11050",
      pubDate: "May 02, 2025",
      volume: "Volume 01",
      issue: "Issue 1",
      downloads: 910,
      citations: 18,
      featured: false,
      highlights: [
        "Decellularized porcine cardiac tissue engineered as an architectural scaffold.",
        "Seeded with patient-derived iPSC-cardiomyocytes showing robust alignment.",
        "Echocardiography verified an 18% improvement in Left Ventricular Ejection Fraction.",
        "Demonstrated long-term graft integration with host vasculature."
      ],
      abstract: "Restoring lost ventricular function following severe cardiac ischemia remains a major medical challenge. We engineered acellular porcine myocardial scaffolds seeded with human induced pluripotent stem cell cardiomyocytes, showing spontaneous contractility and structural graft integration post-implantation.",
      fullText: "<h3>Cardio Restoration</h3><p>Grafted rat ventricles exhibited spontaneous synchronous contractions matching host tissue rhythm. Vascular penetration into the decellularized patch successfully occurred within 14 days, verifying clinical viability...</p>"
    }
  ]
};
