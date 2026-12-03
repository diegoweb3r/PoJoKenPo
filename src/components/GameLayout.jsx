import { useState } from "react"
import { Hand } from "./Hand"
import { CardFront } from "./CardFront" 

export function GameLayout(){
    const [selectedCard, setSelectedCard] = useState(null);     
    const [rivalSelectedCard, setRivalSelectedCard] = useState(null);
    console.log("Selected Rival Card:", rivalSelectedCard);

    const rivalCards = [
        { id: 1, pokedex: 1, type: "electric", name: "Pikachu", image: "Teste"},
        { id: 2, pokedex: 2, type: "grass", name: "Bulbasaur", image: "Teste"},
        { id: 3, pokedex: 3, type: "fire", name: "Charmander", image: "Teste" }
    ]; 

    const playerCards = [
        { id: 1, pokedex: 1, type: "electric", name: "Pikachu", image: "Teste"},
        { id: 2, pokedex: 1, type: "normal", name: "Pidgey", image: "Teste"},
        { id: 5, pokedex: 5, type: "ghost", name: "Gengar", image: "Teste" }
    ]

    function handleCardClick(card){
        setSelectedCard(card);
        setRivalSelectedCard(drawRivalCard(rivalCards));

    }

    function drawRivalCard(rivalCards){
        if (!Array.isArray(rivalCards)) return null;
        if (rivalCards.length === 0) return null;
        const randomIndex = Math.floor(Math.random() * rivalCards.length);
        return rivalCards[randomIndex];
    }

    return (
        <div className="game-layout">
            <main className="game-container">
                <section className="rival-hand">
                    <Hand cardList={rivalCards} revealCard={false} />
                </section>
                <section className="game-board">
                    <CardFront pokedex={selectedCard?.pokedex} name={selectedCard?.name} image={selectedCard?.image} type={selectedCard?.type} />
                    <CardFront pokedex={rivalSelectedCard?.pokedex} name={rivalSelectedCard?.name} image={rivalSelectedCard?.image} type={rivalSelectedCard?.type} />
                </section>
                <section className="player-hand">
                    <Hand cardList={playerCards} revealCard={true} onCardClick={handleCardClick} />
                </section>
                <section className="button-container"></section>
            </main>
            <aside className="history-container"></aside>
        </div>
    )
}