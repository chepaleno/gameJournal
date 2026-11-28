import type { RawgResponse } from "../types";

export const getGames = async (searchQuery:string = ""): Promise<RawgResponse> => {
  const searchParam = searchQuery ? `&search=${searchQuery}` : "";
  const url = `/api/games?key=${import.meta.env.VITE_RAWG_API_KEY}&page_size=40&search=${searchParam}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Ошибка получения данных");
  }
  const data = await response.json();
  return data;
};
