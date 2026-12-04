import React from "react";
import {addFruit, subtractFruit} from "../helpers/change-fruit-amount.js";

function FruitCounter(props) {
    return (
        <article className= {props.fruitKey}>
            <span>{props.fruitName}</span>
            <button type="button" onClick={ () => subtractFruit(props.fruitKey, props.fruit, props.setFruit)}>-</button>
            <input
                id={props.fruitKey}
                type="number"
                value={props.fruit[props.fruitKey]}
                onChange={(e) => props.setFruit({
                    ...props.fruit,
                    [props.fruitKey]: Number(e.target.value)
                })}
            />
            <button type="button" onClick={ () =>addFruit(props.fruitKey, props.fruit, props.setFruit)}>+</button>
        </article>
    )
}

export default FruitCounter;