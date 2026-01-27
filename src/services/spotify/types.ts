export interface SpotifyNowPlayingResponse {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export interface SpotifyAccountData extends SpotifyNowPlayingResponse {
  account: string;
}

export interface AllNowPlayingResponse {
  accounts: SpotifyAccountData[];
}

export type SpotifyAccount = "deji" | "seun" | "jason";
