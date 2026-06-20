import axios from "axios";

const api = axios.create({
  baseURL: "https://api.tvmaze.com",
});

export interface Show {
  id: number;
  name: string;
  image?: {
    medium?: string;
    original?: string;
  };
  rating?: {
    average?: number;
  };
  genres?: string[];
  summary?: string;
  release_date?: string; 
}

export const searchAllShows = async (): Promise<Show[]> => {
  const res = await api.get<Show[]>("/shows");
  return res.data;
};

export const searchShows = async (query: string): Promise<Show[]> => {
  const res = await api.get<{ show: Show }[]>(
    `/search/shows?q=${encodeURIComponent(query)}`
  );
  return res.data.map((item) => item.show);
};

export const getShowById = async (id: number): Promise<Show> => {
  const res = await api.get<Show>(`/shows/${id}`);
  return res.data;
};

export default api;