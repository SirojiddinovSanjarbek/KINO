export interface Show {
  id: number;
  name: string;
  url?: string;
  type?: string;
  language?: string;
  genres?: string[];
  status?: string;
  runtime?: number;
  premiered?: string;
  officialSite?: string | null;
  rating?: { average: number | null };
  image?: { medium?: string; original?: string } | null;
  summary?: string | null;
}
