//Curried function implementation

function curry(fn) {
    return function curried(...args) {
        if(args.length >= fn.length) {
            return fn.call(this,...args)
        } else {
            return function (...next) {
                return curried.call(this,...args,...next)
            }
        }
    }
}
const sum = (a,b,c) => a+b+c

const curriedSum = curry(sum)

console.log(curriedSum(1,2,3))
console.log(curriedSum(1,2)(3))
console.log(curriedSum(1)(2)(3))
