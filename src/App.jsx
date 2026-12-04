import './App.css'
import {useState} from 'react'
import FruitCounter from "./components/FruitCounter.jsx";

function App() {
    const [fruit, setFruit] = useState(
        {
            aardbei: 0,
            banaan: 0,
            appel: 0,
            kiwi: 0
        }
    )
    function resetBtn () {
        setFruit ({
                aardbei: 0,
                banaan: 0,
                appel: 0,
                kiwi: 0
            }
        )
    }

    return (
        <>
            <header className="App-header">
                <h1>Fruitmand bezorgservice</h1>
                <p>Je mag toch niet naar buiten</p>
            </header>
            <main>
                <div className="fruit-order">
                    <FruitCounter
                        fruitName="🍓 Aardbeien"
                        fruitKey="aardbei"
                        fruit={fruit}
                        setFruit={setFruit}
                    />
                    <FruitCounter
                        fruitName="🍌 Bananen"
                        fruitKey="banaan"
                        fruit={fruit}
                        setFruit={setFruit}
                    />
                    <FruitCounter
                        fruitName="🍏 Appelen"
                        fruitKey="appel"
                        fruit={fruit}
                        setFruit={setFruit}
                    />
                    <FruitCounter
                        fruitName="🥝 Kiwi's"
                        fruitKey="kiwi"
                        fruit={fruit}
                        setFruit={setFruit}
                    />
                </div>
                <article className="reset-btn">
                    <button type="button" onClick= {resetBtn}>Reset</button>
                </article>
            </main>
        </>
    )
}

export default App
