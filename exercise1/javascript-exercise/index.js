// //Variables -------- Can redeclare and reassign

// var name = "John"
// var name = "Jane"
// console.log(name) //

// //Let ----- can reassign but not redeclare
// let myName = "Gifty"
//     myName = "Ama" 
//     myName = "jane" 
//     myName = "favour" 
//     myName = "ella" 
// console.log(myName)

// //Const --------- cannot redeclare and reassign
// const his_name = "king"
//    // his_name = "issac" 
//    // his_name = "joe" 
//    // his_name = "philip" 
//    // his_name = "jimmy" 
//    // his_name = "jay" 
// console.log(his_name)

// // //Data Types
// // let className = "Gen34" //string
// // console.log(typeof className)

// // let classNumber = 12 //number
// // console.log(typeof classNumber)

// // let allStudent = true //boolean
// // console.log(typeof allStudent)

// // let address = ""  //undefined
// // console.log(typeof address)

// // let details = null //null
// // console.log(typeof details)

// // let bigNumber = 35363773686733333337n //bigint
// // console.log(typeof bigNumber)

// //Object

// let person = {
//     name: "Riley",
//     age: 15,
//     isStudent: true
// }

// console.log(person) // Gets all Values
// // console.log(person.name) // calling the variable name + Property to get Value only
// // console.log(person.age)
// // console.log(person.isStudent)

// //Arrays


// let food = ["rice", "beans", "yam", "eggs", "eba"]
// console.log(food) //Gets all values in the array
// // console.log(food[0])// Gets only the first value in the array
// // console.log(food[1])// Gets only the second value in the array
// // console.log(food[2])// Gets only the third value in the array...
// // console.log(food[3])
// // console.log(food[4])
// // food.pop()
// // console.log(food)

// // //Assignment Operators
// // let x = 10
// // let y = 5

// // let total = x + y
// // console.log(total)

// // total += 5
// // console.log(total)

// // total -= 5
// // console.log(total)

// // total *= 5
// // console.log(total)

// // total /= 5
// // console.log(total)

// // total %= 5
// // console.log(total)

// // total = x**y
// // console.log(total)




// //Conditionals



// let weather = "Sunny"

// //conditions
// if (weather === "rainy") {
//     console.log("Take an umbrella")
// }else if (weather === "cloudy") {
//     console.log("Stay Home")
// }else {
//     console.log("Go and Chill")
// }



// //CONDITION
// let prosperAge = 20 

// if (prosperAge === 10){
//     console.log(prosperAge)
// }else if (prosperAge == 20){
//     console.log(++prosperAge)
// }



// //FOR LOOP
// for (let i = 1; i <= 10; i++) {
//     console.log("number " + i)
    
// }

// //WHILE LOOP
// let count = 1
// while (count <= 3) {
//     console.log("Count is: " + count)
//     count++

// }


// console.log("this is a function that adds 2 numbers")
// //function that adds 2 numbers
// function add(x,b) {
//     let sum = x + b
//     console.log(sum);
// }

// add(5,5);

function greetusers(a,b,c) {
    let total = a+b-c
    console.log(total)
}

greetusers(5,5,5);
greetusers(5,5,7);

//Traditional Function
function functionname() {}

//Arrow Function
const printInvoice = (client,total) => {
    console.log(`client Name: ${client} | Total: ${total} Due: ${2026}`)
} 
printInvoice("Mark",2000)

//Objects
const person ={
    name: "Mr Jones",
    items:["bag", "phone", "laptop", "shoes", "money"],
    age: 30,
    address: "parsnip street",
    logics: function(x,y) {
        return x+y
    }
}
console.log(person)
console.log(person.logics(5,5))








//week 3 Class Exercise ----------- Arrow Function
const modernIntro = (name,stack) => {
    console.log(`Developer: ${name} | Specializes in: ${stack}`)
}
modernIntro("Prosper","Javascript")





