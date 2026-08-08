let arr = [4,5,6,7,8,9];
let arr = [4,1,3,2,5,6]
let arr2 = [1,2,3,4,5,6]
function long(arr) {
    if(arr.length === 0) return 0
    let currLength = 1
    let maxLength = 1
    let map = new Map()
    let numSet = new Set(arr)
    for(let num of arr) {
        let curr = num
        if(!map.get(num)) {
            while(numSet.has(curr-1)) {
                currLength++
                maxLength = Math.max(maxLength,currLength)
                curr--
            }
        }

        map.set(num,currLength)

        currLength = 1
    }
    return maxLength
}
