export interface DownloadLink {
  name: string;
  url: string;
}

export interface Anime {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  trailerId: string;
  genres: string[];
  rating: string;
  mood: string[];
  audience: string;
  episodes: number;
  status: string;
  studio: string;
  aired: string;
  downloadLinks: DownloadLink[];
}

export const ANIME_DATA: Anime[] = [
  {
    id: "1",
    title: "Cyberpunk: Edgerunners",
    description: "A street kid tries to survive in a technology and body modification-obsessed city of the future. Having everything to lose, he chooses to stay alive by becoming an edgerunner — a mercenary outlaw also known as a cyberpunk.",
    coverImage: "https://animeheaven.me/image.php?4fu7j",
    trailerId: "JtqIas3bYhg",
    genres: ["Action", "Cyberpunk", "Sci-Fi"],
    rating: "8.8",
    mood: ["Action", "Cyberpunk", "Sci-Fi"],
    audience: "Hardcore Fans",
    episodes: 10,
    status: "Finished Airing",
    studio: "Studio Trigger",
    aired: "2022",
    downloadLinks: [
      { name: "AnimeHeaven", url: "https://animeheaven.me/anime.php?pcmpj" },
      { name: "AnimePahe", url: "https://animepahe.si/anime/0305aa42-d10e-ef76-e52b-0ff0316462da" },
      { name: "Thenkiri", url: "https://thenkiri.com/cyberpunk-edgetunners-s01-complete-tv-series/" }
    ]
  },
  {
    id: "2",
    title: "Jujutsu Kaisen, jjk",
    description: "Although Yuji Itadori looks like your average teenager, his immense physical strength is something to behold! Every sports club wants him to join, but Itadori would rather hang out with the school outcasts in the Occult Research Club. One day, the club manages to get their hands on a sealed cursed object. Little do they know the terror they’ll unleash when they break the seal…",
    coverImage: "https://animeheaven.me/image.php?f5q9b",
    trailerId: "pkKu9hLT-t8",
    genres: ["Action", "Horror", "Supernatural", "Shounen"],
    rating: "9.0",
    mood: ["Action", "Horror", "Supernatural"],
    audience: "Beginners & Fans",
    episodes: 24,
    status: "Finished Airing",
    studio: "MAPPA",
    aired: "2020-2021",
    downloadLinks: [
      { name: "AnimeHeaven", url: "https://animeheaven.me/anime.php?62reo" },
      { name: "AnimePahe", url: "https://animepahe.si/anime/f17542f8-906c-d63f-8f67-1ff083867bc6" },
      { name: "Thenkiri", url: "https://thenkiri.com/jujutsu-kaisen-s01-complete-tv-series/" }
    ]
  }
,
  {
    id: "3",
    title: "Chainsaw Man",
    description: "Denji is a teenage boy living with a Chainsaw Devil named Pochita. Due to the debt his father left behind, he has been living a rock-bottom life while repaying his debt by harvesting devil corpses with Pochita. One day, Denji is betrayed and killed. As his consciousness fades, he makes a contract with Pochita and gets revived as \"Chainsaw Man\"—a man with a devil's heart.",
    coverImage: "https://animeheaven.me/image.php?b5xgh",
    trailerId: "l96zmDlWCBk",
    genres: ["Action", "Dark Fantasy", "Horror", "Shounen"],
    rating: "9.0",
    mood: ["Action", "Dark", "Gory"],
    audience: "Hardcore Fans",
    episodes: 12,
    status: "Finished Airing",
    studio: "MAPPA",
    aired: "2022",
    downloadLinks: [
      { name: "AnimeHeaven", url: "https://animeheaven.me/anime.php?s62rg" },
      { name: "AnimePahe", url: "https://animepahe.si/anime/12578991-6fd4-0e6c-6a2b-0f19ce73901e" },
      { name: "Thenkiri", url: "https://thenkiri.com/chainsaw-man-s01-complete-anime-tv-series/" }
    ]
  },
  {
    id: "4",
    title: "Attack on Titan",
    description: "Over a century ago, mankind was devoured by giant beings of unknown intelligence and origin known as Titans – creatures that eat humans alive indiscriminately and for no apparent reason. The remaining population has managed to survive the last hundred years only by building a multi-walled city capable of keeping the Titans at bay, training military recruits to patrol the perimeter and gather intelligence about their mysterious foe. Eren and Mikasa have lived a relatively peaceful life behind the city's walls, but when a massive Titan appears, smashing the outer barrier and unleashing a wave of terror, their lives are brutally changed forever...",
    coverImage: "https://animeheaven.me/image.php?snab5",
    trailerId: "LV-nazLVmgo",
    genres: ["Action", "Dark Fantasy", "Horror", "Military", "Post-apocalyptic", "Shounen"],
    rating: "8.8",
    mood: ["Dark", "Action", "Horror"],
    audience: "Hardcore Fans",
    episodes: 25,
    status: "Finished Airing",
    studio: "Wit Studio",
    aired: "2013",
    downloadLinks: [
      { name: "AnimeHeaven", url: "https://animeheaven.me/anime.php?snab5" },
      { name: "AnimePahe", url: "https://animepahe.ru/anime/10" },
      { name: "Thenkiri", url: "https://thenkiri.com/anime/shingeki-no-kyojin/" }
    ]
  },
  {
    id: "5",
    title: "Demon Slayer: Kimetsu no Yaiba",
    description: "Bloodthirsty demons lurk in the woods, and nobody dares to venture out at night, save for the demon slayer of legend. Surviving in this harsh world, young Tanjirou takes it upon himself to protect his family–until the day that everything is taken from him in a vicious slaughter. Now, all he has left is his sister, and she’s not even human anymore.",
    coverImage: "https://animeheaven.me/image.php?bmyla",
    trailerId: "t6MXHczeEqc",
    genres: ["Action", "Fantasy", "Historical"],
    rating: "9.0",
    mood: ["Action", "Beautiful", "Emotional"],
    audience: "Beginners",
    episodes: 26,
    status: "Finished Airing",
    studio: "ufotable",
    aired: "Apr 6, 2019",
    downloadLinks: [
      { name: "AnimeHeaven", url: "https://animeheaven.me/anime.php?1smbn" },
      { name: "AnimePahe", url: "https://animepahe.si/anime/8d0c8929-47e2-a116-8c83-5b83afec7b1e" },
      { name: "Thenkiri", url: "https://thenkiri.com/demon-slayer-s01-complete-tv-series/" }
    ]
  }
];
