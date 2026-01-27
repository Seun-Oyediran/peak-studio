import { NextRequest, NextResponse } from "next/server";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";

// Map of account names to environment variable prefixes
const ACCOUNT_PREFIXES: Record<string, string> = {
  deji: "DEJI",
  seun: "SEUN",
  jason: "JASON",
};

function getSpotifyCredentials(account: string) {
  const prefix = ACCOUNT_PREFIXES[account.toLowerCase()];

  if (!prefix) {
    throw new Error(`Invalid account: ${account}`);
  }

  const client_id = process.env[`${prefix}_SPOTIFY_CLIENT_ID`];
  const client_secret = process.env[`${prefix}_SPOTIFY_CLIENT_SECRET`];
  const refresh_token = process.env[`${prefix}_SPOTIFY_REFRESH_TOKEN`];

  if (!client_id || !client_secret || !refresh_token) {
    throw new Error(`Missing Spotify credentials for account: ${account}`);
  }

  return { client_id, client_secret, refresh_token };
}

async function getAccessToken(account: string) {
  const { client_id, client_secret, refresh_token } = getSpotifyCredentials(account);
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

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const account = searchParams.get("account") || "deji"; // Default to "deji"

    const { access_token } = await getAccessToken(account);

    const response = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    if (response.status === 204 || response.status > 400) {
      return NextResponse.json({ isPlaying: false });
    }

    const data = await response.json();

    if (!data.item) {
      return NextResponse.json({ isPlaying: false });
    }

    return NextResponse.json({
      isPlaying: data.is_playing,
      title: data.item.name,
      artist: data.item.artists.map((artist: any) => artist.name).join(", "),
      album: data.item.album.name,
      albumImageUrl: data.item.album.images[0]?.url,
      songUrl: data.item.external_urls.spotify,
    });
  } catch (error) {
    console.error("Error fetching now playing:", error);
    return NextResponse.json(
      { error: "Failed to fetch now playing" },
      { status: 500 }
    );
  }
}
