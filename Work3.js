//Задание 1

let a = -8
let b = 25

if (a + b > 15 || b + a > 15) {

    console.log("Да")

} else if ( a + b <= 15 || 15  >= a + b) {

    console.log("Нет")

}
//Задание 2

let c = "Да"
let d = "Да"

if ( c===d ) {
    console.log(true)

} else if (c >= d || c <= d || c == d || c != d) {
    console.log(false)

}