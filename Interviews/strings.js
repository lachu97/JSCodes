//All strings based interview questions
//Strings in js are immutable
let str = "Lakshu Nara"
// for (let i = 0; i < name.length; i++) {
//     console.log(name.charAt(i));
// }
//Modifying Strings replace and replaceAll
str.replace('L','b')
console.log(str.indexOf('a'));
console.log(str.startsWith('L'));
//Extracting substring
console.log(str.substring(1));
//slice
console.log(str.slice(2),str);
//Charcode
console.log(str.charCodeAt(3));
//Localcompare
let str1 = 'apple'
let str2 = 'apple'
console.log(str1.localeCompare(str2));
//Split
console.log(str.split(' '));
console.log(str1.split(''));
//Truncate string with maxLength
function trun(str,max) {
    if(str.length > max) {
        return str.slice(0,max) + '...';
    } else return str;
}
console.log(trun(str,3));
//Palindrome string
let x = '12210'
function isPalindrome(value){
    let i = 0
    let j = value.length - 1
    while(i <= j){
        if(value[i] !== value[j]) {
            return false
        }
        i++
        j--
    }
    return true
}
console.log(isPalindrome(x));
//Palindrome numbers
let y = 1214
function isNumberPalindrome(value){
    let rev = 0
    let x = value
    while(x > 0) {
        let digit = x % 10
        rev = rev * 10 + digit
        x = Math.floor(x / 10);
    }
    console.log(rev)
    return value === rev
}
// console.log(isNumberPalindrome(y));
function reverseNthWord(str,n = 1) {
    let words = str.split(' ');
    for(let i=0;i<words.length;i++){
        if((i+1) % n === 0) {
            let reverse = ''
            for(let j = words[i].length - 1; j >= 0; j--) {
                reverse += words[i][j]
            }
            words[i] = reverse
        }
    }
    return words.join(' ')
}
console.log(reverseNthWord('word is not here',3));
