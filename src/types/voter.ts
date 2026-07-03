export interface VoterRecord {
  id: string;
  elector_name: string;
  relative_name: string | null;
  age: number | null;
  house_no: string | null;
  polling_part_no: number | null;
  assembly_constituency_2002: string;
  locality: string | null;
  similarity_score: number;
  match_type: "exact" | "phonetic" | "fuzzy" | "filter";
}

export interface NameSearchParams {
  name: string;
  relativeName: string;
  constituency: string;
  fuzzy: boolean;
}

export interface HouseholdSearchParams {
  houseNo: string;
  constituency: string;
}

export const CONSTITUENCIES_2002 = [
  "Karol Bagh",
  "Rohini",
  "Patel Nagar",
  "Chandni Chowk",
  "Lajpat Nagar",
  "Greater Kailash",
  "Model Town",
] as const;
