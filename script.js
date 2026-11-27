// Questions:
//1. addTwoNumbers
//Write a function that takes two numbers and returns their sum.
function sum(num1, num2){
    return(num1 + num2);
}
console.log(sum(10,20));

//2. subtractNumbers
//Create a function that takes two numbers and returns the result of the first number
//minus the second.
function subtract(num1, num2){
    return(num1 - num2);
}
console.log(subtract(20,10));

//3. multiplyNumbers
//Write a function that multiplies two numbers and returns the result.
function multiplies(num1, num2){
    return(num1 * num2);
}
console.log(multiplies(10,40));

//4. divideNumbers
//Create a function that takes two numbers and returns the result of dividing the first by
//the second.
function dividing(num1, num2){
    return(num1 / num2);
}
console.log(dividing(25,10));

//5. getRemainder
//Write a function that takes two numbers and returns the remainder when the first
//number is divided by the second.
function getRemainder(num1, num2){
    return(num1 % num2);
} 
console.log(getRemainder(10,3));

//6. isPositive
//Write a function that checks if a number is positive. If it is, return "Positive",
//otherwise return "Not Positive".
function isPositive(num){
    if(num > 0){
        return "Positive";
    }
    else {
        return "Postive";
    } 
}
 console.log(isPositive(10));

//7. isNegative
//Create a function that checks if a number is negative. If it is, return "Negative", else
//return "Not Negative".
function isNegative(num){
    if (num < 5){
        return "Negative";
    }
    else {
        return "Not Negative"
    }
}
console.log(isNegative(-5));

//8. checkEven
//Write a function that takes a number and returns "Even" if the number is even,
//otherwise "Odd".
function checkEven(num){
    if (num % 2 === 0){
        return "Even";
    }
    else {
         return "Odd";
      }
}
console.log(checkEven(2));

//9. isEqual
//Write a function that takes two numbers and returns "Equal" if they are the same,
//otherwise "Not Equal".
function isEqual(num1, num2){
    if (num1 === num2){
        return "Equal";
    } else {
        return "Not Equal"
    }
}
console.log(isEqual(6, 6));

//10. compareNumbers
//Create a function that returns "Greater" if the first number is greater than the second,
//else return "Smaller".
function compareNumbers(num1, num2){
    if (num1 > num2) {
        return "Greater"
    } else {
        return "Smaller"
    }
}
console.log(compareNumbers(10,5))

//11. getFullName
//Write a function that takes a first name and last name, and returns the full name.
function getFullName(firstname, lastname){
    return firstname + " " + lastname;
}
console.log(getFullName("Maheen", "Waheed"));

//12. getGrade
//Create a function that takes a number (0–100) and returns:
//● "Pass" if the score is 40 or more
//● "Fail" if it is less than 40
function getGrade(score){
    if (score >= 40){
        return "Pass";
    } else {
        return "Fail";
    }
}
console.log(getGrade(40));

//13. isTeenager
//Write a function that takes an age and returns "Teenager" if the age is between 13
//and 19, otherwise return "Not a Teenager".
function isTeenager(age){
    if (age >= 13 && age <=19){
        return "Teenager";
    } else {
        return "Not Teenager";
    }
}
console.log(isTeenager(18));

//14.greetUser
//Write a function that takes a name and returns a greeting like "Hello, Ahmed!".
function greetUser(name){
    return "Hello,  "+ name + "!";
}
console.log(greetUser("Ahmed"));

//15. isEligibleToVote
//Create a function that takes age and returns "Eligible" if age is 18 or above,
//otherwise "Not Eligible".
function isEligibleToVote(age){
    if (age >= 18){
        return "Eligible";
     } else {
    return "Not Eligible"
     }
}
console.log(isEligibleToVote(19));

//16. findAbsoluteValue
//Write a function that returns the absolute value of a number (no Math.abs, use if-else
//only).

function findAbsoluteValue(num){
    if (num < 0){
        return -num
    } else {
        return num
    }
}
console.log(findAbsoluteValue(-5));

//17. checkTemperature
//Write a function that takes a temperature and returns:
//● "Hot" if temperature is above 30
//● "Cold" if below 10
//● "Normal" otherwise
 function checkTemperature(temperature){
    if(temperature > 30){
        return "Hot";
    } else if (temperature < 10){
        return "Cold";
    } else {
        return "Normal";
    }
 }
 console.log(checkTemperature(45));

 //18. getTriangleType
//Create a function that takes 3 sides and returns:
//● "Equilateral" if all are equal
//● "Isosceles" if any two are equal
//● "Scalene" if all are different
function getTriangleType(side1, side2, side3) {
    if (side1 === side2 && side2 === side3) {
        return "Equilateral";
    } 
    else if (side1 === side2 || side2 === side3 || side1 === side3) {
        return "Isosceles";
    } 
    else {
        return "Scalene";
    }
}

console.log(getTriangleType(5, 5, 5));

//19. calculateDiscountedPrice
//Write a function that takes a price and discount percentage, and returns the discounted
//price.
function calculateDiscountedPrice(price, discount) {
    let discountAmount = price * discount / 100;
    return price - discountAmount;
}

console.log(calculateDiscountedPrice(1000, 20));

//20. isPasswordValid
//Write a function that takes a password and checks if its length is 8 characters or more.
//Return "Valid Password" or "Too Short".
function isPasswordValid(password){
    if(password.length >=8){
        return "Valid password";
    } else {
        return "Too Short"
    }
}
console.log(isPasswordValid("honeybunny"));


//JavaScript DOM Manipulation Assignment
//1. Select a paragraph with id "message" and change its text to "Welcome!".
const message = document.querySelector("#message")
message.innerHTML = "Welcome!"

//2. Get the value from an input with id "nameInput" and display it inside a div with id
//"result".
function showName() {
  const nameInput = document.querySelector("#nameInput");
  const result = document.querySelector("#result");

  result.innerHTML = nameInput.value;
}

//3. When a button is clicked, change the background color of a section with id
//"container" to light blue.
const button = document.querySelector("#btn");
const container = document.querySelector("#container");

button.addEventListener("click", function() {
    container.style.backgroundColor = "lightblue";
});

//4. Select a heading (h1) with id "mainTitle" and change its color to red.
const heading = document.querySelector("#mainTitle");

heading.style.color = "red";

//5. Get the number from an input with id "num1" and show it inside a paragraph with id
//"output.
const num1 = document.querySelector("#num1");
const output = document.querySelector("#output");

num1.addEventListener("input", function() {
  output.innerHTML = num1.value;
});

//6. Select a button with class "submit-btn" and log "Button Clicked" to the console
//when it's clicked.
const buttonn = document.querySelector(".submit-btn");

buttonn.addEventListener("click", function() {
  console.log("Button Clicked");
});

//7. Get values from two inputs with ids "first" and "second", add them (as numbers),
//and show the result in a span with id "sum".
const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const addBtn = document.querySelector("#addBtn");

addBtn.addEventListener("click", function() {
    const total = Number(first.value) + Number(second.value);

    result.textContent = total;
});

//8. Change the text of a paragraph with class "description" to "Updated
//successfully".
const description = document.querySelector(".description");
description.innerHTML = "Updated successfully.";

//9. Select a div with id "box" and set its width to 200px and background color to green.
const box = document.querySelector("#box");
box.style.width = "200px";
box.style.backgroundColor = "green";

//10. Get the email entered in an input with id "email" and print it in the console.
const email = document.querySelector("#email");

email.style.marginTop = "20px";

email.addEventListener("change", function() {
    console.log(email.value);
});

//11. Select a paragraph and update its font size to 24px.
const para = document.querySelector("#para");
para.style.fontSize = "24px";

//12. On button click, get a name from input "fullName" and set the text "Hello,
//[name]" inside a div "greeting".
const fullName = document.querySelector("#fullName");
const greeting = document.querySelector("#greeting");
const greetBtn = document.querySelector("#greetBtn");

greetBtn.addEventListener("click", function() {
    greeting.innerHTML = "Hello, " + fullName.value;
});

//13. Select an image with id "profilePic" and change its src to another image URL.
const profilePic = document.querySelector("#profilePic");
profilePic.style.marginTop = "20px";
profilePic.src = "new.jpg";

//14. Change the text color of all elements with class "highlight" to orange. (Hint: You’ll
//need querySelectorAll for multiple)
const highlights = document.querySelectorAll(".highlight");

highlights.forEach(function(element) {
  element.style.color = "orange";
});

// 15. Select a checkbox with id "agree" and check whether it is checked or not, then display
// "Agreed" or "Not Agreed" in a paragraph.
const agree = document.querySelector("#agree");
const agreementText = document.querySelector("#agreementText");

agree.addEventListener("change", function() {
    if (agree.checked) {
        agreementText.textContent = "Agreed";
    } else {
        agreementText.textContent = "Not Agreed";
    }
});

// 16. Get the selected value from a dropdown (select element) with id "options" and display
// it in "selectedValue" span.
const options = document.querySelector("#options");
const selectedValue = document.querySelector("#selectedValue");

options.addEventListener("change", function() {
    selectedValue.textContent = options.value;
});

// 17. When a button is clicked, show the current date and time inside a paragraph with id
// "dateTime".
const showBtn = document.querySelector("#showBtn");
const dateTime = document.querySelector("#dateTime");

showBtn.addEventListener("click", function() {
    dateTime.textContent = new Date();
});
//18.Select a paragraph with id "togglePara" and hide it (set display: none).
const togglePara = document.querySelector("#togglePara");

togglePara.style.display = "none";

// 19. Get a user’s age from an input with id "age" and display "Eligible" if age >= 18,
// else "Not Eligible" in a span.
const userAge = document.querySelector("#userAge");
const checkBtn = document.querySelector("#checkBtn");
const status = document.querySelector("#status");

checkBtn.addEventListener("click", function() {

    if (Number(userAge.value) >= 18) {
        status.textContent = "Eligible";
    } else {
        status.textContent = "Not Eligible";
    }

});
//20. When a button is clicked, clear the value of an input with id "searchBox".
const searchBox = document.querySelector("#searchBox");
const clearBtn = document.querySelector("#clearBtn");

clearBtn.addEventListener("click", function() {
    searchBox.value = "";
});
