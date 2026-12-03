export function CardFront({name, image, type, pokedex}){
    return(
        <div className={`card-front ${type}`}>
            <div className="card-front-top">
                <h2 className="pokemon-name">{name}</h2>
                <p className="pokemon-number">#{pokedex}</p>
            </div>
            <div className="card-front-img"> 
                <img className="pokemon-image" src={image} alt={name} />
            </div>
            <div className="card-front-bottom">
                <p className="pokemon-type">{type}</p>
            </div>
        </div>
    )
}