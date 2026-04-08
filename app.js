// EX 1
function buildstring(...template){
    return `I like ${template.join(', ')}`
}
console.log(buildstring('Chocolate', 'oranges', 'grapes'))

//  EX 2
// function checkAlive (health) {
//     if (health <= 0) {
//        return false
//      } else {
//        return true
//      }
// }
const checkAlive = a => a <= 0 ? false : true

console.log(checkAlive(5)) // true
console.log(checkAlive(0)) // false
console.log(checkAlive(-5)) // false

// EX 3
// function addFive(num){
//     var total = num + 5
//     return total
// }

const addFive = n => n + 5
 
// ex 4

function sumMix(x){
    let count = 0;
    for(key of x) {
        count += +key
    }

    return count
}
console.log(sumMix([1, 2, 3, '3', '4']));
