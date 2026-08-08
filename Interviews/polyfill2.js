//Maps, filter

Array.prototype.myMap = function(cb) {
    if(!Array.isArray(this)) throw new TypeError('Must be a Array');
    let result = []
    for(let i=0; i<this.length; i++){
        result.push(cb(this[i],i,this));
    }
    return result
}

let arr = [1,2,3,4,5,6]
// console.log(arr.myMap((item) => item * 2))
Array.prototype.myFilter = function(cb) {
    if(!Array.isArray(this)) throw new TypeError('Must be a Array');
    let result = []
    for(let i=0; i<this.length; i++){
        if(cb(this[i],i,this)){
            result.push(this[i]);
        }
    }
    return result
}
console.log(arr.myFilter((item) => item > 4))

Array.prototype.myReduce = function(cb,initial) {
    let accumulator = initial !== undefined ? initial : this[0];
    let startIndex = initial !== undefined ? 0 : 1;

    for(let i= startIndex; i< this.length; i++){
        accumulator = cb(accumulator,this[i], i,this);
    }
    return accumulator;
}
// console.log(arr.myReduce((acc,curr) => acc + curr))
 String.prototype.mySplit = function(seperator = '') {
    let str = this.toString();
    let result = [];
    if(seperator === '') {
        for(let i=0; i<this.length; i++){
            result.push(str[i])
        }
        return result
    }
    let start = 0
    let index
    while((index = str.indexOf(seperator,start)) !== -1) {
        result.push(str.slice(start, index));
        start = index + seperator.length;
    }
    result.push(str.slice(start));
    return result;
 }
 let string1 = 'Lakshu-Narasimhan-vol'
console.log(string1.mySplit('-'))
