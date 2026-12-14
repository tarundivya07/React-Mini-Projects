import './App.css'
import { useState, useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const PokemonCard = () => {
  const [pokemon, setPokemon] = useState([]);
  const [numOfCards, setNumOfCards] = useState(10);
  const [isloadMoreBtnDisabled, setIsloadMoreBtnDisabled] = useState(true);
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      offset: 60,
    })
  }, [])

  useEffect(() => {
    let controller = new AbortController();

    setIsloadMoreBtnDisabled(true);
    let pokemonFetch = async () => {
      // let pokemonsData = [];
      const fetchTimes = [];

      for (let id = numOfCards - 9; id <= numOfCards; id++) {
         fetchTimes.push(id);
      };

      try {
        let pokemonsData = await Promise.all(
          fetchTimes.map((id) => {
            console.log("fetch started", id);
            return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: controller.signal })
            .then((pokemonRes) => pokemonRes.json())
            .then((pokemonData) => {
              console.log(pokemonData);
              return {
      name: pokemonData.name,
      number: pokemonData.id,
      exp: pokemonData.base_experience,
      type: pokemonData.types[0].type.name,
      image: pokemonData.sprites.other['official-artwork'].front_default,
      description: '',
      stats: [
        { label: 'HP', value: pokemonData.stats[0].base_stat },
        { label: 'ATK', value: pokemonData.stats[1].base_stat },
        { label: 'DEF', value: pokemonData.stats[2].base_stat },
      ],
    };
            })
          })
        );
         console.log("Promises settelsed ", pokemonsData);
        //  setPokemon(pokemonsData);
        setIsloadMoreBtnDisabled(false);
        setPokemon((previous) => [...previous, ...pokemonsData]);

      } catch (error) {
        console.error("Pokémon fetch failed:", error)
      }
    };
    pokemonFetch();

    return () => {
      controller.abort();
    }

  }, [numOfCards]);


  const searchedInput = searchInput.trim().toLowerCase()
  const searchedPokemon = searchedInput
    ?
    pokemon.filter((pokemon) => {
      function searchIn(property) {
        return pokemon[property].includes(searchedInput)
      }
      return searchIn('name') || searchIn('type');
    })
    : pokemon;

  const isSearching = searchedInput.length > 0;

  useEffect(() => {
    if (pokemon !== null) {
      AOS.refreshHard()
    }
  }, [pokemon])

  console.log("pokemonlenght", pokemon.length);


  console.log(isSearching);


  return (
    <section className='card-sec'>
      <header className="pokemon-page-header">
        <span className="pokemon-page-header__eyebrow">THE POKÉDEX COLLECTION</span>
        <h1>Meet your next favorite</h1>
        <p>Explore Pokémon, their types, and the stats that make them unique.</p>
      </header>

      <div className="pokemon-search">
        <label className="pokemon-search__label" htmlFor="pokemon-search-input">
          Find a Pokémon
        </label>
        <div className="pokemon-search__field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
          </svg>
          <input
            id="pokemon-search-input"
            type="text"
            placeholder="Search by name..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
            }}
          />
          <span className="pokemon-search__hint">NAME</span>
        </div>
      </div>

      {searchedPokemon.map((pokemon) => {
        return (

          <article
            key={pokemon.number}
            data-key={pokemon.number}
            className="pokemon-card"
            aria-label={`${pokemon.name} Pokemon card`}
            data-aos="fade-up"
            data-aos-delay={100}
          >
            <div className="pokemon-card__glow" aria-hidden="true" />

            <header className="pokemon-card__header">
              <div className="pokemon-card__identity">
                <span className="pokemon-card__kicker">POKÉMON CARD</span>
                <h2 className="pokemon-card__name">{pokemon.name}</h2>
              </div>
              <div className="pokemon-card__header-info">
                <span className="pokemon-card__hp">
                  {pokemon.stats.find((stat) => stat.label === 'HP')?.value} HP
                </span>
                <span className="pokemon-card__type">{pokemon.type}</span>
              </div>
            </header>

            <div className="pokemon-card__art">
              <span className="pokemon-card__number">
                NO. {String(pokemon.number).padStart(3, '0')}
              </span>
              <img src={pokemon.image} alt={pokemon.name} />
            </div>

            <div className="pokemon-card__body">
              <div className="pokemon-card__section-heading">
                <span>BASE STATS</span>
                <span>BASE EXP {pokemon.exp}</span>
              </div>
              <div className="pokemon-card__stats">
                {pokemon.stats.map((stat) => (
                  <div className="pokemon-card__stat" key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
              {pokemon.description && (
                <p className="pokemon-card__description">{pokemon.description}</p>
              )}
            </div>
          </article>
        )
      })}

      {!isSearching && pokemon.length === 0 && (
        <div className="pokemon-loading" role="status">
          <div className="pokemon-loading__pokeball" aria-hidden="true" />
          <p className="pokemon-loading__title">Loading Pokémon...</p>
          <p className="pokemon-loading__message">Getting your Pokémon cards ready</p>
        </div>
      )}
      {isSearching && searchedPokemon.length === 0 && (
        <div className="pokemon-empty-state">
          <span className="pokemon-empty-state__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
          </span>
          <h2>No Pokémon found</h2>
          <p>We couldn't find a match for “{searchInput}”. Try another name.</p>
        </div>
      )}
      {searchedPokemon.length > 0 && !isSearching && (
        <button disabled={isloadMoreBtnDisabled} onClick={(e) => {
          setNumOfCards(numOfCards + 10)
          e.target.disabled = true;
        }} >Load More</button>
      )}
    </section>
  )
}

export default PokemonCard
