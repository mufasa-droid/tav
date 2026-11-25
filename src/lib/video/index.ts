export type VideoProviderType = 'cloudflare_stream' | 'mux' | 'vimeo' | 'mock';

export interface VideoPlaybackInfo {
  provider: VideoProviderType;
  assetId: string;
  playbackUrl: string;
  thumbnailUrl?: string;
  durationSeconds?: number;
  isMock?: boolean;
}

export interface VideoAdapter {
  getPlaybackInfo(assetId: string, isPreview?: boolean): Promise<VideoPlaybackInfo>;
}

function getConfiguredProvider(): VideoProviderType {
  const provider = process.env.VIDEO_PROVIDER?.toLowerCase();
  if (provider === 'mux') return 'mux';
  if (provider === 'cloudflare_stream') return 'cloudflare_stream';
  return 'cloudflare_stream';
}

function isVideoProviderConfigured(): boolean {
  const apiKey = process.env.VIDEO_API_KEY;
  if (!apiKey || apiKey.includes('your-video-provider')) return false;
  return true;
}

export class CloudflareStreamAdapter implements VideoAdapter {
  async getPlaybackInfo(assetId: string, isPreview = false): Promise<VideoPlaybackInfo> {
    if (!assetId || assetId === 'demo-asset-id' || !isVideoProviderConfigured()) {
      return {
        provider: 'mock',
        assetId: assetId || 'demo-asset-id',
        playbackUrl: `https://videodelivery.net/${assetId || 'demo-asset-id'}/manifest/video.m3u8`,
        isMock: true,
      };
    }

    const provider = getConfiguredProvider();
    if (provider === 'mux') {
      return {
        provider: 'mux',
        assetId,
        playbackUrl: `https://stream.mux.com/${assetId}.m3u8`,
        thumbnailUrl: `https://image.mux.com/${assetId}/thumbnail.jpg`,
        isMock: false,
      };
    }

    const customerCode = process.env.CLOUDFLARE_STREAM_SUBDOMAIN;
    const baseHost = customerCode
      ? `https://${customerCode}.cloudflarestream.com`
      : 'https://videodelivery.net';

    // Preview lessons can use standard manifest; enrolled lessons use the asset endpoint
    const playbackUrl = isPreview
      ? `${baseHost}/${assetId}/manifest/video.m3u8`
      : `${baseHost}/${assetId}/manifest/video.m3u8`;

    return {
      provider: 'cloudflare_stream',
      assetId,
      playbackUrl,
      thumbnailUrl: `${baseHost}/${assetId}/thumbnails/thumbnail.jpg`,
      isMock: false,
    };
  }
}

export const videoAdapter = new CloudflareStreamAdapter();
