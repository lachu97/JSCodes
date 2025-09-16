const add = (n) => n + 5
const sub = (n) => n -1
const mul = (n) => n * 2
// n = 5,,
// 10 - 1  * 2 = 18

function pipe(...fns) {
    return function (initialValue) {
        return fns.reduce((acc,fn) => fn(acc),initialValue)
    }
}
function compose(...fns) {
    return function (initialValue) {
        return fns.reduceRight((acc, fn) => fn(acc),initialValue)
    }
}
const evaluate = pipe(add,sub,mul)(5)
const comp = compose(add,sub,mul)(5)
console.log(evaluate)
console.log(comp)
