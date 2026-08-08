function greet(){
    let a = 10
    function inner() {
        console.log(a)
    }
    return inner;
}
const a = greet()
let str = "2ad56io9n0"
function extractNumber(str) {
    let curr = ""
    let result = []
    for(let i = 0; i < str.length; i++ ) {
        let ch = str[i]
        if(ch >= '0' && ch <= '9') {
            curr += ch
        } else {
            if(curr.length > 0) {
                result.push(Number(curr))
                curr = ""
            }
        }
    }
    if(curr.length > 0) {
        result.push(Number(curr))
    }
    return result
}
// console.log(extractNumber(str))
console.log(2+2+"3")

