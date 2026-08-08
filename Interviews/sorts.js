const arr = [9,4,5,1,7,2,8,3,]

// function quickSort(arr) {
//     if(arr.length <= 1) {
//         return arr;
//     }
//     let mid = Math.floor(arr.length / 2);
//     let pivot = arr[mid];
//     let left = arr.filter(x => x < pivot);
//     let right = arr.filter(x => x >= pivot);
//
//     return [...quickSort(left),pivot,...quickSort(right)];
// }
function quickSort2(arr) {
    if (arr.length <= 1) return arr; // base case

    let mid = Math.floor(arr.length / 2);
    let pivot = arr[mid];

    let left = [];
    let equal = []; // handle duplicates
    let right = []

    for (let num of arr) {
        if (num < pivot) left.push(num);
        else if (num > pivot) right.push(num);
        else equal.push(num);
    }

    return [...quickSort2(left), ...equal, ...quickSort2(right)];
}

// Example usage
// let arr = [3, 6, 8, 10, 1, 2, 1];
// console.log(quickSort(arr)); // [1, 1, 2, 3, 6, 8, 10]
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));
    function merge(left,right) {
        let i = 0
        let j = 0
        let result = []
        while(i < left.length && j < right.length) {
            if(left[i] < right[j]) {
                result.push(left[i]);
                i++
            } else {
                result.push(right[j]);
                j++
            }
        }
        while (i < left.length) {
            result.push(left[i]);
            i++;
        }
        while (j < right.length) {
            result.push(right[j]);
            j++;
        }
        return result
    }
    return merge(left, right)
}

function addTwoArrays(arr1,arr2) {
    let max = Math.max(arr1.length, arr2.length)
    for(let i = 0; i < max; i++) {
        let val1 = arr1[i] ?? 0;
        let val2 = arr2[i] ?? 0;
        arr1[i] = val1 + val2;
    }
    return arr1;
}


let arr1 = [3,2,4,5]
let arr2 = [9,6,2,1,2,4,5]

function merge2Array(arr1, arr2) {
    let m = arr1.length;
    let n = arr2.length;
    let i = 0
    let j = 0
    let result = [];
    arr1.sort((a, b) => a - b);
    arr2.sort((a, b) => a - b);
    while(i < m && j < n) {
        if(arr1[i] < arr2[j]) {
            result.push(arr1[i]);
            i++
        } else {
            result.push(arr2[j]);
            j++

        }
    }
    while(i < m) {
        result.push(arr1[i]);
        i++
    }
    while (j < n) {
        result.push(arr2[j]);
        j++
    }
    return result
}
console.log(addTwoArrays(arr1,arr2));
