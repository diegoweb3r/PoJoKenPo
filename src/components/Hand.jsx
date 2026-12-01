import { CardBack } from "./CardBack";

export function Hand({cardList}){
    return(
            <ul className="hand">
                {cardList.map((card) => (
                    <li className="cardItem" key={card.id}> <CardBack/> </li>
                ))}
            </ul>
    )
}