export function CardFront({name, image, type}){
    return(
        <div className="card-front">
            <h2 className="pokemon-name">{name}</h2>
            <img className="pokemon-image" src={image} alt={name} />
            <p className="pokemon-type">{type}</p>
        </div>
    )
}