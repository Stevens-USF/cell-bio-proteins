export interface Question {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

// Lecture 5 & 6: Protein Structure and Function (Part 1 & 2)
export const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "Amino acids in a polypeptide chain (primary structure) are linked together by:",
    choices: ["Hydrogen bonds", "A covalent peptide bond", "Disulfide bonds", "Van der Waals forces"],
    correctIndex: 1,
    explanation: "Primary structure is the amino acid sequence, held together by covalent peptide bonds.",
  },
  {
    id: "q2",
    prompt: "Alpha helices and beta sheets (secondary structure) are held together by hydrogen bonds between:",
    choices: [
      "Side chains of adjacent amino acids",
      "The N-H and C=O groups of the peptide backbone",
      "Two cysteine side chains",
      "Charged R-groups only",
    ],
    correctIndex: 1,
    explanation: "Secondary structure H-bonds form between backbone N-H and C=O groups — side chains are not involved.",
  },
  {
    id: "q3",
    prompt: "Which amino acid's rigid, cyclic side chain makes it a classic \"helix breaker\"?",
    choices: ["Proline", "Leucine", "Alanine", "Valine"],
    correctIndex: 0,
    explanation: "Proline's cyclic structure and lack of an amide N-H prevent it from fitting into a regular alpha helix.",
  },
  {
    id: "q4",
    prompt: "An alpha helix makes one full turn approximately every how many amino acids?",
    choices: ["2", "3.6", "7", "12"],
    correctIndex: 1,
    explanation: "Alpha helices turn every 3.6 residues, a defining geometric feature of this secondary structure.",
  },
  {
    id: "q5",
    prompt: "What is the main driving force behind a protein folding into its tertiary structure?",
    choices: [
      "The hydrophobic effect burying nonpolar residues away from water",
      "Covalent peptide bond formation",
      "Random thermal motion with no energetic preference",
      "Phosphorylation of the backbone",
    ],
    correctIndex: 0,
    explanation: "Folding is entropically driven: burying hydrophobic residues releases ordered water molecules, increasing overall entropy.",
  },
  {
    id: "q6",
    prompt: "Tertiary structure refers to:",
    choices: [
      "The linear sequence of amino acids",
      "Local folds like helices and sheets",
      "The overall 3D conformation of a single folded polypeptide",
      "An assembly of multiple polypeptide subunits",
    ],
    correctIndex: 2,
    explanation: "Tertiary structure is the full 3D shape of one polypeptide, stabilized by electrostatic, H-bond, van der Waals, and hydrophobic interactions.",
  },
  {
    id: "q7",
    prompt: "Quaternary structure describes:",
    choices: [
      "A single alpha helix",
      "An assembly of more than one independent polypeptide chain",
      "The peptide bond itself",
      "A protein's binding site",
    ],
    correctIndex: 1,
    explanation: "Quaternary structure is formed when multiple polypeptide subunits (identical or different) assemble into one functional protein.",
  },
  {
    id: "q8",
    prompt: "Fibrous proteins like collagen are generally:",
    choices: [
      "Compact, water-soluble, and enzymatic",
      "Long, thread-like, insoluble, and structural",
      "Only found inside the nucleus",
      "Made without any secondary structure",
    ],
    correctIndex: 1,
    explanation: "Fibrous proteins (e.g. collagen) are long, insoluble structural proteins — contrast with compact, soluble globular proteins like enzymes.",
  },
  {
    id: "q9",
    prompt: "Collagen's unique triple-helical structure depends heavily on a high content of which amino acids?",
    choices: ["Glycine and proline/hydroxyproline", "Tryptophan and phenylalanine", "Lysine and arginine only", "Cysteine and methionine"],
    correctIndex: 0,
    explanation: "Collagen's stable triple helix relies on frequent glycine, proline, and 4-hydroxyproline residues.",
  },
  {
    id: "q10",
    prompt: "Which COVALENT bond, involving cysteine residues, can stabilize protein structure?",
    choices: ["Hydrogen bond", "Disulfide bond", "Ionic bond", "Peptide bond between side chains"],
    correctIndex: 1,
    explanation: "While most folding interactions are non-covalent, disulfide bonds between cysteine residues are a notable covalent exception.",
  },
  {
    id: "q11",
    prompt: "A protein's ligand-binding site is generally:",
    choices: [
      "Made of every amino acid in the protein",
      "A few amino acids that don't have to be continuous in sequence",
      "Always a single continuous stretch of residues",
      "Never involving charged residues",
    ],
    correctIndex: 1,
    explanation: "Binding sites are typically formed by just a handful of residues brought together by folding — not necessarily adjacent in sequence — and can involve charged residues.",
  },
  {
    id: "q12",
    prompt: "Ligand (substrate) binding to a protein's binding site is mediated by:",
    choices: ["Non-covalent bonds", "Peptide bonds", "Permanent covalent modification", "Disulfide cross-links"],
    correctIndex: 0,
    explanation: "Non-covalent binding allows the interaction to be reversible — essential for signaling, transport, and catalysis.",
  },
  {
    id: "q13",
    prompt: "Much of an enzyme's catalytic power comes from:",
    choices: [
      "Permanently destroying the substrate",
      "Bringing substrates together in a favorable orientation (the ES complex)",
      "Increasing the temperature of the reaction",
      "Adding a phosphate group to the substrate",
    ],
    correctIndex: 1,
    explanation: "Enzyme-substrate (ES) complex formation orients substrates favorably, a major source of catalytic power.",
  },
  {
    id: "q14",
    prompt: "The free energy from weak enzyme-substrate binding interactions is maximized when:",
    choices: [
      "The substrate first binds the active site",
      "The substrate reaches the transition state",
      "The product is released",
      "The enzyme denatures",
    ],
    correctIndex: 1,
    explanation: "Weak binding interactions release the most free energy right as the substrate reaches the high-energy transition state.",
  },
  {
    id: "q15",
    prompt: "The most common mechanism of enzyme regulation is:",
    choices: ["Feedback inhibition", "Random degradation", "Heat denaturation", "Disulfide shuffling"],
    correctIndex: 0,
    explanation: "Feedback inhibition — where a pathway's product reduces activity of an earlier enzyme — is the most common regulatory mechanism.",
  },
  {
    id: "q16",
    prompt: "An allosteric change in an enzyme is:",
    choices: [
      "A change in the amino acid sequence",
      "A conformational change caused by ligand binding",
      "Cleavage of the peptide backbone",
      "Loss of the enzyme's quaternary structure only",
    ],
    correctIndex: 1,
    explanation: "Allosteric regulation works by ligand binding (often away from the active site) triggering a conformational change that alters activity.",
  },
  {
    id: "q17",
    prompt: "In positive feedback regulation of an enzyme pathway:",
    choices: [
      "The product decreases its own production",
      "The product increases its own production",
      "Only phosphorylation can activate the enzyme",
      "The substrate is destroyed before binding",
    ],
    correctIndex: 1,
    explanation: "Positive regulation means the product feeds back to increase its own production — the opposite of feedback inhibition.",
  },
  {
    id: "q18",
    prompt: "The most common reversible modification used to regulate protein function is:",
    choices: [
      "Disulfide bond formation",
      "Addition or removal of a phosphoryl group",
      "Permanent proteolytic cleavage",
      "Glycosylation of the N-terminus",
    ],
    correctIndex: 1,
    explanation: "Phosphorylation/dephosphorylation is the most common way cells reversibly switch protein function on or off.",
  },
  {
    id: "q19",
    prompt: "Which enzyme adds a phosphate group to serine, threonine, or tyrosine residues?",
    choices: ["Phosphatase", "Kinase", "Protease", "Ligase"],
    correctIndex: 1,
    explanation: "Kinases add phosphoryl groups; phosphatases remove them — together they control phosphorylation-based regulation.",
  },
  {
    id: "q20",
    prompt: "Proteins that function in a \"linear pathway\" typically:",
    choices: [
      "Sequentially metabolize a substrate step by step",
      "Act completely independently of one another",
      "Only exist as monomers",
      "Never interact with other proteins",
    ],
    correctIndex: 0,
    explanation: "In a linear pathway, each enzyme acts in sequence, passing the product of one reaction as substrate to the next.",
  },
  {
    id: "q21",
    prompt: "SDS-PAGE primarily separates proteins based on:",
    choices: ["Isoelectric point (pI)", "Size (molecular weight)", "Antigenicity", "Metal-binding ability"],
    correctIndex: 1,
    explanation: "SDS-PAGE coats proteins uniformly in negative charge, so migration through the gel depends mainly on size.",
  },
  {
    id: "q22",
    prompt: "Isoelectric focusing separates proteins based on their:",
    choices: ["Molecular weight", "Isoelectric point (pI) / net charge", "Hydrophobicity only", "Binding to a specific antibody"],
    correctIndex: 1,
    explanation: "Isoelectric focusing separates proteins along a pH gradient until each reaches the pH where its net charge is zero (its pI).",
  },
  {
    id: "q23",
    prompt: "Affinity chromatography purifies proteins based on:",
    choices: [
      "Random precipitation",
      "Specific binding to a ligand/target attached to the stationary phase",
      "Boiling point",
      "Peptide bond cleavage",
    ],
    correctIndex: 1,
    explanation: "Affinity chromatography exploits a protein's specific binding interaction (e.g. with an antibody or substrate analog) for purification.",
  },
  {
    id: "q24",
    prompt: "Which pair of amino acids are notably enriched in silk fibroin, stabilizing its beta-sheet stacking?",
    choices: ["Alanine and glycine", "Tryptophan and cysteine", "Lysine and arginine", "Proline and hydroxyproline"],
    correctIndex: 0,
    explanation: "Silk fibroin is rich in small side-chain amino acids (Ala, Gly) that let beta sheets pack tightly together.",
  },
];
