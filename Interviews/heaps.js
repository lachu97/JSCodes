function topKlargest(arr,k) {
    let minHeap = []
    for(let i = 0; i < arr.length; i++) {
        minHeap.push(arr[i]);
        minHeap.sort((a,b) => a - b);
        if(minHeap.length > k) {
            minHeap.shift()
        }
    }
    return minHeap;
}
let array = [1,2,4,5,6,7,8,9,10];
console.log(topKlargest(array,2));
