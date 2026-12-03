
import { Hand } from "./Hand"

export function GameLayout(){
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
    return (
        <div className="game-layout">
            <main className="game-container">
                <section className="rival-hand">
                    <Hand cardList={rivalCards} revealCard={false} />
                </section>
                <section className="game-board"></section>
                <section className="player-hand">
                    <Hand cardList={playerCards} revealCard={true} />
                </section>
                <section className="button-container"></section>
            </main>
            <aside className="history-container"></aside>
        </div>
    )
}