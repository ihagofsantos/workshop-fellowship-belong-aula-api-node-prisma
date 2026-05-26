const assert = require('assert');

// EXEMPLO 1
;(() => {
    function sum(a, b) {
        return a + b
    }
    
    const result = sum(2, 2)
    const expected = 4

    assert.equal(result, expected)
})()


// EXEMPLO 2
;(() => {
    function isEven(a) {
        return a % 2 === 0
    }
    
    const result = isEven(3)
    const expected = false
    
    assert.equal(result, expected)
})()

// EXEMPLO 3
;(async () => {

    async function getHero(id) {
        return new Promise((resolve, reject) => {
                setTimeout(() => {
                    const heroes = [
                        {id: 1, name: 'Flash', power: 'velocity'},
                        {id: 1, name: 'Batman', power: 'money'},
                    ]
                    
                    if(!id) reject("id is required")
    
                    const hero = heroes.find(h => h.id === id) 
    
                    if(!hero) reject("hero not found")
    
                    resolve(hero) 
                    
                }, Math.random() * 100)
        })
    }

    const result = await getHero(1)
    const expected = { id: 1, name: 'Batman', power: 'money' }
    
    assert.deepStrictEqual(result, expected)
})