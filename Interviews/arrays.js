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
// let arr2 = [1,2,0,4,0,5,0,7]
// console.log(moveZeros(arr2));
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
 // console.log(thirdmax(arr2));
function maxProductSubarray(arr) {
    let minProd = arr[0]
    let maxProd = arr[0]
    let maxResult = arr[0]
    for(let i = 1; i < arr.length; i++) {
        let tempMax = Math.max(
            arr[i] * minProd,
                    arr[i] * maxProd,
            arr[i]
        )
        let tempMin = Math.min(
            arr[i] * minProd,
                    arr[i] * maxProd,
            arr[i]
        )
        maxProd = tempMax
        minProd = tempMin
        maxResult = Math.max(maxResult,maxProd)
    }
    return maxResult
}
// console.log(maxProductSubarray([1,-2,3,4]))
function maxSubarray(arr) {
    let result = arr[0]
    let curr = arr[0]
    for(let i = 1; i < arr.length; i++) {
        curr = Math.max(arr[i] + curr, arr[i])
        result = Math.max(result, curr)
    }
    return result
}
function hcf(a,b) {
    if(b===0) return a
    return hcf(b,a % b)
}
console.log(lcm(2,1))
function lcm(a,b) {
    let hc = hcf(Math.abs(a),Math.abs(b))
    let prod = Math.abs(a) * Math.abs(b)
    return prod / hc
}
function alternate(arr1,arr2) {
    let i = 0
    let j = 0
    let res = []
    while(i < arr1.length && j < arr2.length) {
        res.push(arr1[i])
        res.push(arr2[j])
        i++
        j++
    }
    while(i < arr1.length) {
        res.push(arr1[i])
        i++
    }
    while(j < arr2.length) {
        res.push(arr2[j])
        j++
    }
    return res
}
let arr1 = [1,2,3,4,5];
let arr2 = [10,11]
console.log(alternate(arr1,arr2))
