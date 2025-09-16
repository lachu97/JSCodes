//call,apply and bind Polyfills

let obj = {
    name: "Lakshu",
    age: 28
}

function personObject(school,salary) {
    return console.log(`The name is : ${this.name} and age is : ${this.age}`+ `
     with salary ${salary} and from school = ${school}`)

}

// personObject.call(obj,"IIT",30000)
//Custom Call
Function.prototype.myCall = function(context = {},...args) {
    context.fn = this
    context.fn(...args)
}
//Custom Apply
Function.prototype.myApply = function(context = {},args) {
    if(!Array.isArray(args)){
        throw new Error('Arguments must be an Array')
    }
    context.fn = this
    context.fn(...args)
}

Function.prototype.myBind = function(context = {},...args) {
    if(typeof(this) !== 'function'){
        throw new Error('Arguments must be a function')
    }
    context.fn = this
    return function (...newArgs) {
        return context.fn(...args,...newArgs)
    }
}

personObject.myApply(obj,['IIIT',3000000])
