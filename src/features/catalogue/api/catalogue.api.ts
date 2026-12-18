import { fetchPublicJson } from "@/lib/public-api";

export type PublicProgramme = {
  id: string;
  code: string;
  name: string;
  degreeType: string;
  durationYears: number;
  totalCredits: number | null;
};

export type PublicDepartment = {
  id: string;
  code: string;
  name: string;
  description: string;
  programmes: PublicProgramme[];
};

export type PublicFaculty = {
  id: string;
  code: string;
  name: string;
  description: string;
  departments: PublicDepartment[];
};

export type PublicCatalogue = { faculties: PublicFaculty[] };

export async function getPublicCatalogue(): Promise<PublicFaculty[]> {
  const response = await fetchPublicJson<{ data?: PublicCatalogue }>("/public/catalogue/");
  return response.data?.faculties ?? [];
}
