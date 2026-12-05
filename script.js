


//
// const array = [1,2,2,3,4,4,5]
//
//
// function getUnique(arr) {
//     const set = new Set([...array])
//
//     return set
// }
//
// console.log(getUnique(array)) 1




// const words = ['js', 'html', 'js', 'css', 'js', 'html']
//
//
// function countWords(words) {
// const formattedWords = new Map()
//
//     for (let word of words) {
//         if (formattedWords.has(word)) {
//             formattedWords.set(word, formattedWords.get(word) + 1)
//         } else {
//             formattedWords.set(word, 1)
//         }
//     }
//
//
//     return formattedWords
// }
//
// console.log(countWords(words)) 2







// const array = [1,2,3,1]
//
// function  hasDuplicates(arr) {
//     const set = new Set(arr)
//
//     if (set.size === arr.length) {
//         return false
//     } else {
//         return true
//     }
// }
//
//
// console.log(hasDuplicates(array)) 3





// const arr1 = [1,1,2,3,4,4,5]
// const arr2 = [1,2,2,8,9,4,4]
//
// const arrFormatted1 = [...new Set(arr1)]
// const arrFormatted2 = [...new Set(arr2)]
//
//
// function getIntersection(arrFormatted1, arrFormatted2) {
//
//     const numList = arrFormatted1.filter((num) => arrFormatted2.includes(num))
//
//     return numList
// }
//
// console.log(getIntersection(arrFormatted1, arrFormatted2))  4




// const users = [
//     { name: 'Аня', role: 'admin' },
//     { name: 'Борис', role: 'user' },
//     { name: 'Вика', role: 'admin' }
// ];
//
//
// function groupByRole(users) {
//
//     const groups = new Map([])
//
//     users.reduce((arr, user) => {
//         if (!arr.has(user.role)) {
//             arr.set(user.role, [])
//         }
//
//         arr.get(user.role).push(user.name)
//
//         return arr
//     }, groups)
//
//     return groups;
// }
//
//
// console.log(groupByRole(users))  5






// const map = new Map([['a', 1], ['b', 2], ['c', 1]])
//
//
//
// function  invertMap(map) {
//
//     const formattedMap = new Map([])
//
//
//     map.forEach((val, key) => {
//        if (!formattedMap.has(val)){
//            formattedMap.set(val, [key])
//
//        } else {
//            formattedMap.get(val).push(key)
//        }
//     })
//
//
//     return formattedMap
// }
//
// console.log(invertMap(map)); last

