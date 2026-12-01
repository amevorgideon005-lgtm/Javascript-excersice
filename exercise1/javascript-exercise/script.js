// let greeting = document.getElementById('title')

// greeting.textContent = "Welcome To Codetrain, Today's focus is DOM Manipulation"


// function greet(name) {
    //     alert(`Hello! ${name}!, Welcome to CODETRAIN Gen34 `)
    // }
    
    // button.addEventListener("click", () => 
        //     greet("Prosper"));
    
    // let button = document.getElementById('themeBtn')
//     let header = document.getElementById('mainTitle')

// themeBtn.addEventListener("click", function() {
//     document.body.style.backgroundColor = "#222"
//     header.textContent = "Dark Mode Engaged"
//     header.style.color = "#f4fc10"

//     icon.addEventListener("dblclick", function() {
//         document.body.style.backgroundColor = "#fff"
//         header.textContent = "Light Mode Engaged"
//         header.style.color = "#000"
//     })

// });


// const box = document.getElementById('slider');

// icon.addEventListener('click', () => {
//   icon.classList.toggle('slide-left');
// });

let header = document.getElementById('mainTitle');
let themeBtn = document.getElementById('themeBtn');
let icon = document.getElementById('icon');

themeBtn.addEventListener("click", function() {
    // 1. Toggle the sliding class on the icon
    icon.classList.toggle('slide-left');

    // 2. Check if the class is present to toggle themes
    if (icon.classList.contains('slide-left')) {
        // Dark Mode
        document.body.style.backgroundColor = "#222";
        header.textContent = "Dark Mode Engaged";
        header.style.color = "#f4fc10";
        icon.textContent = "🌙"; // Change icon to moon for dark mode
    } else {
        // Light Mode (Goes back to right)
        document.body.style.backgroundColor = "#fff";
        header.textContent = "Light Mode Engaged";
        header.style.color = "#000";
        icon.textContent = "☀️"; // Change icon to sun for light mode
    }
});
