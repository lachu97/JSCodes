// Arrays
const arr = [1, 2, 3, 4];
function product(arr) {
    let n = arr.length;
    let result = new Array(n).fill(1);

    let left = 1
    for(let i = 0; i < arr.length; i++) {
        result[i] = left * result[i];
        left = left * arr[i];
    }
    let right = 1
    for(let j = n - 1; j >= 0; j-- ) {
        result[j] = right * result[j];
        right = right * arr[j];
    }
    return result;
}
let arr2 = [1,2,0,4,0,5,0,7]
console.log(product(arr));
function moveZeros(arr) {
    let index = 0
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] !== 0) {
            [arr[i],arr[index]] = [arr[index],arr[i]];
            index++
        }
    }
    return arr
}
function secondmax(arr) {
    let first = 0
    let second = 0
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] > first) {
            second = first
            first = arr[i]
        } else if(arr[i] > second && second !== first) {
            second = arr[i]
        }
    }
    return {
        first: first,
        second: second,
    }
}
function thirdmax(arr) {
    let first = -Infinity
    let second = -Infinity
    let third = -Infinity
    for(let num of arr) {
        if(num === first || num === second || num === third) continue;
        if(num > first) {
            [first,second ,third] = [num,first,second];
        } else if( num > second) {
            [second,third] = [num,second];
        } else if(num > third) {
            third = num
        }
    }
    return {
        first: first,
        second: second,
        third: third,
    }
}
 console.log(thirdmax(arr2));
