export function addFruit(id, fruit, setFruit) {
    setFruit({
        ...fruit,
        [id]: fruit[id] + 1
    })
}

export function subtractFruit(id, fruit, setFruit) {
    if (fruit[id] > 0) {
        setFruit({...fruit,
            [id]: fruit[id] - 1})
    }
}

