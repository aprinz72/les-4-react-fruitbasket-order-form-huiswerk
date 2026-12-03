import './App.css'
import { useState } from 'react'
import {addFruit, subtractFruit} from "./helpers/change-fruit-amount.js";

    function App() {
        const [fruit, setFruit] = useState(
            {aardbei:0,
                        banaan: 0,
                    appel:0,
                    kiwi:0
            }
        )


        return (
            <>
                <header className="App-header">
                    <h1>Fruitmand bezorgservice</h1>
                    <p>Je mag toch niet naar buiten</p>
                </header>
                <main>
                    <div className="fruit-order"></div>

                    <article className="aardbei">
                        <span>🍓 Aardbeien </span>
                        <button onClick={ () => subtractFruit("aardbei", fruit, setFruit)}>-</button>
                        <input
                            id="aardbei"
                            type="number"
                            value={fruit.aardbei}
                            onChange={(e) => setFruit({
                                ...fruit,
                                aardbei: Number(e.target.value)
                            })}
                        />
                        <button onClick={ () =>addFruit("aardbei",fruit, setFruit)}>+</button>
                    </article>


                <article className="banaan">
                    <span>🍌 Bananen </span>
                    <button>-</button>
                    <input type="number"/>
                    <button>+</button>
                </article>
                <article className="appel">
                    <span>🍏 Appelen </span>
                    <button>-</button>
                    <input type="number"/>
                    <button>+</button>
                </article>
                <article className="kiwi">
                    <span>🥝 Kiwi's </span>
                    <button>-</button>
                    <input type="number"/>
                    <button>+</button>
                </article>
                <article className="reset-btn">
                    <button onClick={() => "{}"}>Reset</button>
                </article>


            </main>
        </>
    )
}

export default App
