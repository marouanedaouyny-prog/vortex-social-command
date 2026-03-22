import { OAUTH_CONFIG, Platform } from './oauth-config';

export class OAuthService {
  
  static getAuthUrl(platform: Platform): string {
    const config = OAUTH_CONFIG[platform];
    const state = this.generateState();
    
    switch (platform) {
      case 'tiktok':
        return `${config.authUrl}?client_key=${config.clientKey}&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${config.scope}&response_type=code&state=${state}`;
      
      case 'instagram':
        return `${config.authUrl}?client_id=${config.clientId}&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${config.scope}&response_type=code&state=${state}`;
      
      case 'youtube':
        return `${config.authUrl}?client_id=${config.clientId}&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${config.scope}&response_type=code&state=${state}&access_type=offline&prompt=consent`;
      
      case 'twitter':
        return `${config.authUrl}?client_id=${config.clientId}&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${config.scope}&response_type=code&state=${state}&code_challenge=challenge&code_challenge_method=plain`;
      
      case 'facebook':
        return `${config.authUrl}?client_id=${config.clientId}&redirect_uri=${encodeURIComponent(config.redirectUri)}&scope=${config.scope}&response_type=code&state=${state}`;
      
      default:
        throw new Error(`Unsupported platform: ${platform}`);
    }
  }

  static async exchangeCodeForToken(platform: Platform, code: string): Promise<{
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
  }> {
    const config = OAUTH_CONFIG[platform];
    
    const params = new URLSearchParams();
    params.append('client_key', config.clientKey || config.clientId || '');
    params.append('client_secret', config.clientSecret || '');
    params.append('code', code);
    params.append('redirect_uri', config.redirectUri);
    params.append('grant_type', 'authorization_code');

    try {
      const response = await fetch(config.tokenUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Token exchange failed: ${error}`);
      }

      const data = await response.json();
      
      return {
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        expiresIn: data.expires_in,
      };
    } catch (error) {
      console.error(`OAuth token exchange error for ${platform}:`, error);
      throw error;
    }
  }

  static async refreshAccessToken(platform: Platform, refreshToken: string): Promise<{
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
  }> {
    const config = OAUTH_CONFIG[platform];
    
    const params = new URLSearchParams();
    params.append('client_key', config.clientKey || config.clientId || '');
    params.append('client_secret', config.clientSecret || '');
    params.append('refresh_token', refreshToken);
    params.append('grant_type', 'refresh_token');

    try {
      const response = await fetch(config.tokenUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      
      return {
        accessToken: data.access_token,
        refreshToken: data.refresh_token || refreshToken,
        expiresIn: data.expires_in,
      };
    } catch (error) {
      console.error(`OAuth token refresh error for ${platform}:`, error);
      throw error;
    }
  }

  static async getUserProfile(platform: Platform, accessToken: string): Promise<{
    platformUserId: string;
    username: string;
    avatar?: string;
    followers?: number;
  }> {
    const config = OAUTH_CONFIG[platform];

    try {
      switch (platform) {
        case 'tiktok': {
          const response = await fetch(`${config.apiBaseUrl}user/info/?fields=display_name,avatar_url,follower_count`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const data = await response.json();
          return {
            platformUserId: data.data?.user?.open_id || '',
            username: data.data?.user?.display_name || '',
            avatar: data.data?.user?.avatar_url,
            followers: data.data?.user?.follower_count,
          };
        }

        case 'instagram': {
          const response = await fetch(`${config.apiBaseUrl}me?fields=id,username,account_type,media_count&access_token=${accessToken}`);
          const data = await response.json();
          return {
            platformUserId: data.id,
            username: data.username,
          };
        }

        case 'youtube': {
          const response = await fetch(`${config.apiBaseUrl}channels?part=snippet,statistics&mine=true`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const data = await response.json();
          const channel = data.items?.[0];
          return {
            platformUserId: channel?.id || '',
            username: channel?.snippet?.title || '',
            avatar: channel?.snippet?.thumbnails?.default?.url,
            followers: parseInt(channel?.statistics?.subscriberCount || '0'),
          };
        }

        case 'twitter': {
          const response = await fetch(`${config.apiBaseUrl}users/me?user.fields=profile_image_url,public_metrics`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const data = await response.json();
          return {
            platformUserId: data.data?.id || '',
            username: data.data?.username || '',
            avatar: data.data?.profile_image_url,
            followers: data.data?.public_metrics?.followers_count,
          };
        }

        case 'facebook': {
          const response = await fetch(`${config.apiBaseUrl}me?fields=id,name,picture&access_token=${accessToken}`);
          const data = await response.json();
          return {
            platformUserId: data.id,
            username: data.name,
            avatar: data.picture?.data?.url,
          };
        }

        default:
          throw new Error(`Unsupported platform: ${platform}`);
      }
    } catch (error) {
      console.error(`OAuth get user profile error for ${platform}:`, error);
      throw error;
    }
  }

  private static generateState(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
