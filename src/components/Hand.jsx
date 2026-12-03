import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";

export function Hand({cardList, revealCard, onCardClick}){
    return(
            <ul className="hand">
                {cardList.map((card) => (
                    <li className="cardItem" onClick={() => onCardClick?.(card)} 
                    key={card.id}> {revealCard ? <CardFront pokedex={card.pokedex} name={card.name} image={card.image} type={card.type} /> : <CardBack />}</li>
                ))}
            </ul>
    )
}