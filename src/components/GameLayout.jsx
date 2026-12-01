
import { Hand } from "./Hand"

export function GameLayout(){
    const cards = [
        { id: 1, type: 1, name: "Pikachu", image: "Teste"},
        { id: 2, type: 2, name: "Bulbasaur", image: "Teste"},
        { id: 3, type: 3, name: "Charmander", image: "Teste" }
    ]; 
    return (
        <div className="game-layout">
            <main className="game-container">
                <section className="rival-hand">
                    <Hand cardList={cards} revealCard={false} />
                </section>
                <section className="game-board"></section>
                <section className="player-hand"></section>
                <section className="button-container"></section>
            </main>
            <aside className="history-container"></aside>
        </div>
    )
}