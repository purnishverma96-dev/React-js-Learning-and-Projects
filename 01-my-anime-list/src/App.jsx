import "./App.css";
const animeList = [
  {
    id: 1,
    name: "Naruto",
    rating: 8.4,
    coverImg: "naruto.png",
    ticketPrice: 499,
    season: 1,
    totalSeasons: 5,
    soldOut: false,
  },
  {
    id: 2,
    name: "Black Clover",
    rating: 8.2,
    coverImg: "black-clover.png",
    ticketPrice: 399,
    season: 4,
    totalSeasons: 4,
    soldOut: false,
  },
  {
    id: 3,
    name: "Attack on Titan",
    rating: 9.1,
    coverImg: "attack-on-titan.png",
    ticketPrice: 899,
    season: 4,
    totalSeasons: 4,
    soldOut: true,
  },
  {
    id: 4,
    name: "Demon Slayer",
    rating: 8.6,
    coverImg: "demon-slayer.png",
    ticketPrice: 749,
    season: 3,
    totalSeasons: 4,
    soldOut: true,
  },
  {
    id: 5,
    name: "Solo Leveling",
    rating: 8.6,
    coverImg: "solo-leveling.png",
    ticketPrice: 699,
    season: 2,
    totalSeasons: 2,
    soldOut: false,
  },
  {
    id: 6,
    name: "Fullmetal Alchemist: Brotherhood",
    rating: 9.1,
    coverImg: "fullmetal-alchemist.png",
    ticketPrice: 649,
    season: 1,
    totalSeasons: 1,
    soldOut: false,
  },
  {
    id: 7,
    name: "Mob Psycho 100",
    rating: 8.6,
    coverImg: "mob-psycho-100.png",
    ticketPrice: 449,
    season: 2,
    totalSeasons: 3,
    soldOut: false,
  },
  {
    id: 8,
    name: "Blue Lock",
    rating: 8.2,
    coverImg: "blue-lock.png",
    ticketPrice: 599,
    season: 2,
    totalSeasons: 2,
    soldOut: true,
  },
  {
    id: 9,
    name: "Aoashi",
    rating: 8.1,
    coverImg: "aoashi.png",
    ticketPrice: 349,
    season: 1,
    totalSeasons: 1,
    soldOut: false,
  },
  {
    id: 10,
    name: "Hajime no Ippo",
    rating: 8.8,
    coverImg: "hajime-no-ippo.png",
    ticketPrice: 549,
    season: 1,
    totalSeasons: 3,
    soldOut: false,
  },
  {
    id: 11,
    name: "Haikyu!!",
    rating: 8.7,
    coverImg: "haikyu.png",
    ticketPrice: 699,
    season: 4,
    totalSeasons: 4,
    soldOut: true,
  },
  {
    id: 12,
    name: "Jujutsu Kaisen",
    rating: 8.5,
    coverImg: "jujutsu-kaisen.png",
    ticketPrice: 799,
    season: 2,
    totalSeasons: 2,
    soldOut: true,
  },
  {
    id: 13,
    name: "Hunter x Hunter",
    rating: 9.0,
    coverImg: "hunter-x-hunter.png",
    ticketPrice: 849,
    season: 1,
    totalSeasons: 1,
    soldOut: false,
  },
];
// export default animeList;
function App() {
  return (
    <div className="container">
      <Header />
      <Main />
      {/* <AnimeCard /> */}
    </div>
  );
}
function Header() {
  return (
    <header>
      <h1>My Favorite Anime List</h1>
    </header>
  );
}
function Main() {
  const myAnime = animeList;

  return (
    <main>
      <h2>
        Hey!! thie list is my one of the most favorite anime list so far based
        on everything i have watched
      </h2>
      <ul className="anime-card-container">
        {myAnime.map((anime) => {
          return <AnimeCard animeObj={anime} key={anime.name} />;
        })}
      </ul>
    </main>
  );
}
function AnimeCard({ animeObj }) {
  return (
    <li className="anime-container">
      {/* <img src={animeObj.coverImg} alt={animeObj.name} /> */}
      <img src={`/anime-images/${animeObj.coverImg}`} alt={animeObj.name} />
      <h2 className="anime-name">{animeObj.name}</h2>
      <ul className="anime-tags">
        <li>
          <p className="anime-rating">
            Rating⭐ <span>{animeObj.rating}</span>
          </p>
        </li>
        <li>
          <a href="youtube.com" className="anime-trailer">
            Trailer
          </a>
        </li>
        <li>
          <p>
            Total Season : <span>{animeObj.totalSeasons}</span>
          </p>
        </li>
      </ul>
    </li>
  );
}

export default App;
