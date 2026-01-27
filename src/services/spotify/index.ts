import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import type { SpotifyNowPlayingResponse, SpotifyAccount, AllNowPlayingResponse } from "./types";

export const useNowPlaying = (account: SpotifyAccount = "deji") => {
  const hash = ["spotify", "now-playing", account];
  const response = useQuery({
    queryKey: hash,
    queryFn: async () => {
      const res = await api.get({
        url: `/api/spotify/now-playing?account=${account}`,
      });
      return res.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    refetchOnWindowFocus: false,
  });
  return response.data as SpotifyNowPlayingResponse | undefined;
};

export const useAllNowPlaying = () => {
  const hash = ["spotify", "all-now-playing"];
  const response = useQuery({
    queryKey: hash,
    queryFn: async () => {
      const res = await api.get({
        url: `/api/spotify/all-now-playing`,
      });
      return res.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
    refetchOnWindowFocus: false,
  });
  return response.data as AllNowPlayingResponse | undefined;
};
