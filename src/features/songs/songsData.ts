import { Song, Artist, Mood } from '../../types';

// Mood tags map: song id -> moods
export const songMoodTags: Record<string, Mood[]> = {
  "song-9":  ["sad"],                     // Thittam Poda Theriyala - melancholic
  "song-10": ["happy"],                   // Vari Vari - upbeat folk
  "song-11": ["happy"],                   // Arabic Kuthu - party banger
  "song-12": ["happy"],                   // Vaathi Coming - energetic
  "song-13": ["sad", "love"],             // Kannaana Kanney - emotional love
  "song-14": ["sad", "love"],             // Thalli Pogathey - heartbreak/love
  "song-15": ["love"],                    // Munbe Vaa - romantic
  "song-16": ["sad"],                     // Ninaithu Ninaithu Parthal - longing/sad
  "song-17": ["love", "happy"],           // Ovoru Pookalume - sweet romantic
  "song-18": ["love"],                    // Kannalanae Enadhu - beautiful love
  "song-19": ["love", "sad"],             // Mannil Indha - nostalgic love
};

export const songs: Song[] = [
  {
    id: "song-9",
    title: "Thittam Poda Theriyala",
    movie: "Kolamaavu Kokila",
    artist: ["Anirudh"],
    url: "/audio/Thittam Poda Theriyala.mp3",
    cover: "/song-img/Thittam Poda Theriyala.jpeg",
    duration: "4:32"
  },
  {
    id: "song-10",
    title: "Vari Vari",
    movie: "Independent",
    artist: ["Dhee"],
    url: "/audio/Vari Vari.mp3",
    cover: "/song-img/Vari Vari.jpeg",
    duration: "4:15"
  },
  {
    id: "song-11",
    title: "Arabic Kuthu - Halamithi Habibo",
    movie: "Beast",
    artist: ["Anirudh", "Jonita Gandhi"],
    url: "/audio/Arabic-Kuthu---Halamithi-Habibo-MassTamilan.so.mp3",
    cover: "/song-img/Halamithi Habibo.png",
    duration: "4:40"
  },
  {
    id: "song-12",
    title: "Vaathi Coming",
    movie: "Master",
    artist: ["Anirudh"],
    url: "/audio/Vaathi-Coming-MassTamilan.io.mp3",
    cover: "/song-img/master-tamil-2021.webp",
    duration: "3:50"
  },
  {
    id: "song-13",
    title: "Kannaana Kanney",
    movie: "Viswasam",
    artist: ["Sid Sriram"],
    url: "/audio/Kannaana-Kanney-MassTamilan.fm.mp3",
    cover: "/song-img/viswasam-tamil-2019.webp",
    duration: "4:30"
  },
  {
    id: "song-14",
    title: "Thalli Pogathey",
    movie: "Achcham Yenbadhu Madamaiyada",
    artist: ["Sid Sriram", "Aaryan Dinesh Kanagaratnam", "Aparna Narayanan"],
    url: "/audio/Thalli-Pogathey.mp3",
    cover: "/song-img/achcham-yenbadhu-madamaiyada-2016.webp",
    duration: "4:30"
  },
  {
    id: "song-15",
    title: "Munbe Vaa",
    movie: "Sillunu Oru Kadhal",
    artist: ["Naresh Iyer", "Shreya Ghoshal"],
    url: "/audio/Munbe Vaa.mp3",
    cover: "/song-img/sillunu-oru-kadhal-tamil-2006.webp",
    duration: "6:12"
  },
  {
    id: "song-16",
    title: "Ninaithu Ninaithu Parthal",
    movie: "7G Rainbow Colony",
    artist: ["Shreya Ghoshal"],
    url: "/audio/Ninaithu-Ninaithu-Parthal.mp3",
    cover: "/song-img/Ninaithu Ninaithu Parthal.png",
    duration: "4:30"
  },
  {
    id: "song-17",
    title: "Ovoru Pookalume",
    movie: "Autograph",
    artist: ["K. S. Chithra"],
    url: "/audio/Ovoru-Pookalume.mp3",
    cover: "/song-img/autograph-2004.webp",
    duration: "5:00"
  },
  {
    id: "song-18",
    title: "Kannalanae Enadhu",
    movie: "Bombay",
    artist: ["K. S. Chithra"],
    url: "/audio/Kannalanae Enadhu.mp3",
    cover: "/song-img/bombay-tamil-1995.webp",
    duration: "5:57"
  },
  {
    id: "song-19",
    title: "Mannil Indha",
    movie: "Keladi Kanmani",
    artist: ["S.P. Balasubrahmanyam"],
    url: "/audio/Mannil Indha.mp3",
    cover: "/song-img/keladi-kanmani-tamil-1990.webp",
    duration: "4:30"
  }
];

// Per-user likes key — each account gets its own liked songs list
export const LIKES_KEY = "rythmix_liked_songs"; // kept for backward compat reference

export function getLikesKey(username: string): string {
  return `rythmix_liked_songs_${username.toLowerCase().trim()}`;
}

export function getLikedSongIds(username: string): string[] {
  const stored = localStorage.getItem(getLikesKey(username));
  return stored ? JSON.parse(stored) : [];
}

export function getSongsByArtist(artistName: string): Song[] {
  if (!artistName) return songs;

  return songs.filter(song =>
    song.artist.some(
      artist =>
        artist.toLowerCase() === artistName.toLowerCase()
    )
  );
}

export function searchSongs(query: string): Song[] {
  if (!query) return songs;

  const cleanQuery = query.toLowerCase().trim();

  return songs.filter(song =>
    song.title.toLowerCase().includes(cleanQuery) ||
    song.movie.toLowerCase().includes(cleanQuery) ||
    song.artist.some(artist =>
      artist.toLowerCase().includes(cleanQuery)
    )
  );
}

export function getArtistsList(): Artist[] {
  const artistMap = new Map<string, Artist>();

  songs.forEach(song => {
    song.artist.forEach(name => {
      if (!artistMap.has(name)) {
        artistMap.set(name, {
          name,
          avatar: song.cover,
          songCount: 1
        });
      } else {
        const artist = artistMap.get(name)!;

        artist.songCount += 1;

        artistMap.set(name, artist);
      }
    });
  });

  return Array.from(artistMap.values());
}

export function getSongsByMood(mood: Mood): Song[] {
  return songs.filter(song => {
    const moods = songMoodTags[song.id] ?? [];
    return moods.includes(mood);
  });
}
