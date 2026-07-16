export type FrameworkKind = "sdk" | "coding-agent" | "runtime" | "pattern";
export type Language = "typescript" | "python" | "dotnet" | "rust" | "language-agnostic";

export interface Framework {
  id: string;
  name: string;
  kind: FrameworkKind;
  languages: Language[];
  repo: string;
  homepage: string;
  license: string;
  install?: string;
  executable?: string;
  template?: string;
  strengths: string[];
  tradeoffs: string[];
  capabilities: string[];
  signals: string[];
  maturity: "stable" | "active" | "emerging" | "pattern";
}

export interface RequirementProfile {
  raw: string;
  tokens: Set<string>;
  desiredLanguage?: Language;
  wantsCoding: boolean;
  wantsMultiAgent: boolean;
  wantsStateful: boolean;
  wantsRealtime: boolean;
  wantsLocal: boolean;
  wantsEnterprise: boolean;
  wantsFastPrototype: boolean;
  wantsLearningMemory: boolean;
  wantsA2A: boolean;
  wantsMcp: boolean;
}

export interface Recommendation {
  framework: Framework;
  score: number;
  reasons: string[];
  cautions: string[];
}

export interface GithubRepository {
  fullName: string;
  url: string;
  description: string;
  stars: number;
  forks: number;
  openIssues: number;
  language: string | null;
  license: string | null;
  topics: string[];
  updatedAt: string;
  pushedAt: string;
  archived: boolean;
  score: number;
  riskFlags: string[];
}
