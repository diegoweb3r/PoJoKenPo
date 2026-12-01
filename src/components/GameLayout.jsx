
import { Hand } from "./Hand"

export function GameLayout(){
    const cards = [
        { id: 1, name: "Pikachu" },
        { id: 2, name: "Bulbasaur" },
        { id: 3, name: "Charmander" }
    ]; 
    return (
        <div className="game-layout">
            <main className="game-container">
                <section className="rival-hand">
                    <Hand cardList={cards} />
                </section>
                <section className="game-board"></section>
                <section className="player-hand"></section>
                <section className="button-container"></section>
            </main>
            <aside className="history-container"></aside>
        </div>
    )
}