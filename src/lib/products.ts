export interface Product {
  id: string;
  nameKey: string;
  descKey: string;
  minContribution: number;
  expectedReturn: string;
  tags: string[]; // tagKeys
  eligibility: (data: FormData) => boolean;
  score: (data: FormData) => number;
}

interface FormData {
  employmentStatus?: string;
  grossIncome?: number;
  riskTolerance?: string;
  priority?: string;
  esgPreference?: boolean;
  hasRiester?: boolean;
  hasRuerup?: boolean;
  hasCompanyPension?: boolean;
  hasPrivate?: boolean;
  children?: number;
  maritalStatus?: string;
}

export const products: Product[] = [
  {
    id: "riester",
    nameKey: "ripiesterName",
    descKey: "ripiesterDesc",
    minContribution: 5,
    expectedReturn: "2–4%",
    tags: ["taxBenefit", "guaranteed"],
    eligibility: (d) => d.employmentStatus === "employed" || d.employmentStatus === "civil_servant",
    score: (d) => {
      let s = 50;
      if (d.employmentStatus === "employed") s += 20;
      if ((d.children || 0) > 0) s += 20; // Kinderzulage
      if (d.maritalStatus === "married") s += 10;
      if (d.priority === "tax") s += 15;
      if (d.priority === "guarantee") s += 10;
      if (d.riskTolerance === "conservative") s += 10;
      if (d.hasRiester) s -= 40;
      return s;
    },
  },
  {
    id: "ruerup",
    nameKey: "ruerupName",
    descKey: "ruerupDesc",
    minContribution: 50,
    expectedReturn: "3–5%",
    tags: ["taxBenefit"],
    eligibility: () => true,
    score: (d) => {
      let s = 40;
      if (d.employmentStatus === "self_employed") s += 30;
      if ((d.grossIncome || 0) > 60000) s += 20;
      if (d.priority === "tax") s += 20;
      if (d.riskTolerance === "conservative") s += 5;
      if (d.hasRuerup) s -= 40;
      return s;
    },
  },
  {
    id: "bav",
    nameKey: "bavName",
    descKey: "bavDesc",
    minContribution: 25,
    expectedReturn: "2–4%",
    tags: ["taxBenefit", "guaranteed"],
    eligibility: (d) => d.employmentStatus === "employed",
    score: (d) => {
      let s = 55;
      if (d.employmentStatus === "employed") s += 25;
      if (d.priority === "tax") s += 15;
      if (d.priority === "guarantee") s += 10;
      if (d.riskTolerance === "conservative") s += 10;
      if (d.hasCompanyPension) s -= 30;
      return s;
    },
  },
  {
    id: "private",
    nameKey: "privateName",
    descKey: "privateDesc",
    minContribution: 50,
    expectedReturn: "2–3%",
    tags: ["guaranteed", "flexible"],
    eligibility: () => true,
    score: (d) => {
      let s = 45;
      if (d.priority === "guarantee") s += 20;
      if (d.priority === "flexibility") s += 15;
      if (d.riskTolerance === "conservative") s += 15;
      if (d.riskTolerance === "balanced") s += 5;
      if (d.hasPrivate) s -= 30;
      return s;
    },
  },
  {
    id: "fonds",
    nameKey: "fondsName",
    descKey: "fondsDesc",
    minContribution: 25,
    expectedReturn: "5–8%",
    tags: ["flexible"],
    eligibility: () => true,
    score: (d) => {
      let s = 45;
      if (d.riskTolerance === "growth") s += 30;
      if (d.riskTolerance === "balanced") s += 15;
      if (d.priority === "returns") s += 20;
      if (d.priority === "flexibility") s += 10;
      if (d.esgPreference) s += 10;
      if (d.riskTolerance === "conservative") s -= 15;
      return s;
    },
  },
];

export function getRecommendations(data: FormData): (Product & { matchScore: number })[] {
  return products
    .filter((p) => p.eligibility(data))
    .map((p) => ({ ...p, matchScore: Math.min(100, Math.max(0, p.score(data))) }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}
