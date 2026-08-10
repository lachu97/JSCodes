// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
let str = "race"
function reverseStr(str) {
    let strArr = str.split('')
    // console.log(strArr)
    let i = 0
    let j = strArr.length - 1
    while(i <= j) {
        [strArr[i],strArr[j]] = [strArr[j],strArr[i]]
        i++
        j--
    }
    return strArr.join('')
}
function reverseNum(n) {
    if(n === 0) return n
    let rev = 0
    while(n > 0) {
        rev = rev * 10 + (n % 10)
        n = Math.floor(n / 10)
    }
    return rev

}
function isPal(str) {
    let strArr = str.split('')
    let i = 0
    let j = strArr.length - 1
    while(i <= j) {
        if(strArr[i] !== strArr[j]) return false
        i++
        j--
    }
    return true
}
function maxChar(str) {
    let map = new Map()
    for(let ch of str) {
        map.set(ch,(map.get(ch) || 0) +1)
    }
    let max = -Infinity
    let maxChar = ''
    for(let [key,value] of map.entries()) {
        if(value > max) {
            max = value
            maxChar = key
        }
    }
    return maxChar
}
function chunkArr(arr,size) {
    if(arr.length === 0) throw Error("Array is empty")
    if(size <= 0) throw Error("size cannot be 0")
    if(size > arr.length) return arr
    let res = []
    let chunk = []
    for(let i = 0; i < arr.length; i++) {
        chunk.push(arr[i])
        if(chunk.length === size) {
            res.push(chunk)
            chunk = []
        }
    }
    if(chunk.length > 0) {
        res.push(chunk)
    }
    return res
}
// console.log(chunkArr([1,2,3,4,5,6],2))

function printPattern(n) {
    for(let i = 1; i <= n; i++) {
        let row = ''
        for(let j = 1; j <= i; j++) {
            row += "*"
        }
        console.log(row)
    }
}
function printPatternReverse(n) {
    for(let i = n; i>=1; i--) {
        let row = ''
        for(let j = i; j>=1; j--) {
            row += "*"
        }
        console.log(row)
    }
}
function pyramid(n) {
    for(let i = 1; i <= n; i++) {
        let row = ""
        //spaces
        for(let j = 1; j <= n - i;j++) {
            row += " "
        }
        //starts
        for(let j = 1; j <= 2*i - 1; j++) {
            row += "*"
        }
        console.log(row)
    }
}
function inverted(n) {
    for(let i = 1; i <= n; i++) {
        let row = ""
        //spaces i - 1
        for(let j = 1; j<= i - 1; j++) {
            row += " "
        }
        //stars 2(n-i) +1
        for(let j = 1; j <= 2*(n-i) +1; j++) {
            row += "*"
        }
        console.log(row)
    }
}
pyramid(5)
inverted(5)



















