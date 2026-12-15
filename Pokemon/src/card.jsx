export const Card = (pokemon) => {
  return(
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
}