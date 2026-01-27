import { NextResponse } from "next/server";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";

const ACCOUNTS = ["deji", "seun", "jason"] as const;

const ACCOUNT_PREFIXES: Record<string, string> = {
  deji: "DEJI",
  seun: "SEUN",
  jason: "JASON",
};

interface NowPlayingData {
  account: string;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

function getSpotifyCredentials(account: string) {
  const prefix = ACCOUNT_PREFIXES[account.toLowerCase()];

  if (!prefix) {
    return null;
  }

  const client_id = process.env[`${prefix}_SPOTIFY_CLIENT_ID`];
  const client_secret = process.env[`${prefix}_SPOTIFY_CLIENT_SECRET`];
  const refresh_token = process.env[`${prefix}_SPOTIFY_REFRESH_TOKEN`];

  if (!client_id || !client_secret || !refresh_token) {
    return null;
  }

  return { client_id, client_secret, refresh_token };
}

async function getAccessToken(account: string) {
  const credentials = getSpotifyCredentials(account);

  if (!credentials) {
    throw new Error(`Missing credentials for account: ${account}`);
  }

  const { client_id, client_secret, refresh_token } = credentials;
  const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");

  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get access token");
  }

  return response.json();
}

async function fetchNowPlaying(account: string): Promise<NowPlayingData> {
  try {
    const { access_token } = await getAccessToken(account);

    const response = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    if (response.status === 204 || response.status > 400) {
      return { account, isPlaying: false };
    }

    const data = await response.json();

    if (!data.item) {
      return { account, isPlaying: false };
    }

    return {
      account,
      isPlaying: data.is_playing,
      title: data.item.name,
      artist: data.item.artists.map((artist: any) => artist.name).join(", "),
      album: data.item.album.name,
      albumImageUrl: data.item.album.images[0]?.url,
      songUrl: data.item.external_urls.spotify,
    };
  } catch (error) {
    console.error(`Error fetching now playing for ${account}:`, error);
    return { account, isPlaying: false };
  }
}

export async function GET() {
  try {
    // Fetch all accounts in parallel
    const results = await Promise.all(
      ACCOUNTS.map((account) => fetchNowPlaying(account))
    );

    return NextResponse.json({ accounts: results });
  } catch (error) {
    console.error("Error fetching all now playing:", error);
    return NextResponse.json(
      { error: "Failed to fetch now playing data" },
      { status: 500 }
    );
  }
}
