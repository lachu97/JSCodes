//Object flats

function flat(obj,key = '',result = {}) {
    for(const [k,v] of Object.entries(obj)) {
        const newKey = key ? `${key}.${k}` : k
        if(v && typeof v === 'object' && !Array.isArray(v)) {
            flat(v,newKey,result)
        } else {
            result[newKey] = v
        }
    }
    return result
}
const obj = {
    a: 1,
    b: {
        c: 2,
        d: 3,
        e: {
            f:4
        }
    }
}
console.log(flat(obj))

function Arrayflat(arr,depth = 1) {
    let result = []
    for(let item of arr) {
        if(Array.isArray(item) && depth > 0) {
            result.push(...Arrayflat(item,depth - 1))
        } else {
            result.push(item)
        }
    }
    return result
}
let ar = [1,2,[3,4,[4,5,[10,8]]],5]
console.log(Arrayflat(ar,3))
