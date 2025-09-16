// Memorize Questions
function Memorize(fn) {
    let map = {}
    return function (...args) {
        let argsKey = JSON.stringify(args)
        if(!map[argsKey]) map[argsKey] = fn.apply(this, args)
        console.log(map)
        return map[argsKey]
    }
}
const sum = (a, b) => a + b

const memSum = Memorize(sum)

console.time('First')
console.log(memSum(1,2))
console.time("End")

console.time('First2')
console.log(memSum(1,2))
console.time("End2")
