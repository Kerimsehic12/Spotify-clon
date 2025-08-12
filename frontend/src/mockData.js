// Mock data for Spotify clone
export const mockPlaylists = [
  {
    id: '1',
    name: 'Liked Songs',
    description: 'Your favorite tracks',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: 52,
    isLiked: true,
    owner: 'You'
  },
  {
    id: '2',
    name: 'Discover Weekly',
    description: 'Your weekly mixtape of fresh music',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop',
    tracks: 30,
    isLiked: false,
    owner: 'Spotify'
  },
  {
    id: '3',
    name: 'Today\'s Top Hits',
    description: 'The most played songs right now',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: 50,
    isLiked: false,
    owner: 'Spotify'
  },
  {
    id: '4',
    name: 'Chill Vibes',
    description: 'Relax and unwind with these chill tracks',
    image: 'https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=300&h=300&fit=crop',
    tracks: 85,
    isLiked: true,
    owner: 'You'
  },
  {
    id: '5',
    name: 'Workout Motivation',
    description: 'High energy tracks to power your workout',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    tracks: 67,
    isLiked: false,
    owner: 'You'
  }
];

export const mockArtists = [
  {
    id: '1',
    name: 'The Weeknd',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    followers: '89,547,312',
    isFollowing: true
  },
  {
    id: '2',
    name: 'Billie Eilish',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop',
    followers: '67,234,891',
    isFollowing: false
  },
  {
    id: '3',
    name: 'Drake',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    followers: '78,912,456',
    isFollowing: true
  },
  {
    id: '4',
    name: 'Taylor Swift',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop',
    followers: '95,678,123',
    isFollowing: false
  }
];

export const mockAlbums = [
  {
    id: '1',
    name: 'After Hours',
    artist: 'The Weeknd',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    year: '2020',
    tracks: 14
  },
  {
    id: '2',
    name: 'Happier Than Ever',
    artist: 'Billie Eilish',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop',
    year: '2021',
    tracks: 16
  },
  {
    id: '3',
    name: 'Certified Lover Boy',
    artist: 'Drake',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    year: '2021',
    tracks: 21
  }
];

export const mockTracks = [
  {
    id: '1',
    name: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    duration: '3:20',
    youtubeId: 'fHI8X4OXluQ',
    isLiked: true
  },
  {
    id: '2',
    name: 'bad guy',
    artist: 'Billie Eilish',
    album: 'WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop',
    duration: '3:14',
    youtubeId: 'DyDfgMOUjCI',
    isLiked: false
  },
  {
    id: '3',
    name: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    album: 'Stay',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    duration: '2:21',
    youtubeId: 'kTJczUoc26U',
    isLiked: true
  },
  {
    id: '4',
    name: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    image: 'https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=300&h=300&fit=crop',
    duration: '3:58',
    youtubeId: 'mRD0-GxqHVo',
    isLiked: false
  },
  {
    id: '5',
    name: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop',
    duration: '3:23',
    youtubeId: 'TUVcZfQe-Kw',
    isLiked: true
  },
  {
    id: '6',
    name: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    duration: '3:20',
    youtubeId: 'b1kbLWvqugk',
    isLiked: true
  }
];

export const mockRecentlyPlayed = [
  mockTracks[0],
  mockTracks[2],
  mockTracks[4],
  mockTracks[1],
  mockTracks[3]
];

export const mockMadeForYou = [
  {
    id: 'mfy1',
    name: 'Discover Weekly',
    description: 'Your weekly mixtape of fresh music',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop'
  },
  {
    id: 'mfy2',
    name: 'Release Radar',
    description: 'Catch all the latest music from artists you follow',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop'
  },
  {
    id: 'mfy3',
    name: 'Daily Mix 1',
    description: 'The Weeknd, Billie Eilish, Dua Lipa and more',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop'
  },
  {
    id: 'mfy4',
    name: 'Daily Mix 2',
    description: 'Drake, Travis Scott, Future and more',
    image: 'https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=300&h=300&fit=crop'
  }
];