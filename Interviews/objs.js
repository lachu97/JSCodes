const obj  = {
    name: "Lakshu",
    callname: function(){
        console.log(this.name);
    },
    delayName: function() {
        setTimeout( function () {
            console.log("inside",this.name)
        }.bind(this),1000)
    }
}
obj.delayName() // Prints the name if arrow is used since it takes the context of object,
//Prints undefined if regular function is used since they stick to the current context
function sum(n) {
    if(n === 1) return 1;
    return n + sum(n-1)
}
function prod(n) {
    if(n === 1) return 1;
    return n * prod(n-1)
}
function product(n,cache = {}) {
    if(cache[n]) return cache[n];
    if(n === 1) return 1;
    cache[n] = n * product(n-1,cache)
    return cache[n]
}
// console.log(product(40))
let obj2 = {
    a:9,
    b:9,
    sum: function () {
        return this.a + this.b
    },
    sum2 : () => {
        return this.a + this.b
    }
}
let res = obj2.sum
console.log(res())
