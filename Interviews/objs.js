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
// obj.callname()
// obj.delayName() // Prints the name if arrow is used since it takes the context of object,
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
console.log(product(40))
