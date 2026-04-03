

// // constructor function

// // function Users(a, b, c){
// //     this.name = a,
// //     this.amount = b,
// //     this.active = c
// // }

// // let user1 = new Users("ysir", 12 , true)

// // Users.prototype.Plan = function (){
// //     console.log("hello")
// // }

// // user1.Plan() mising statment

// // function Users(a,b,c){
// //     this.name = a,
// //     this.amount = b,
// //     this.active = c
// // }


// // let user1 = new Users("ubaid",12,true);
// // let user2 = new Users("aman", 2, false);
// // let user3 = new Users("owais",15,false);
// // let user4 = new Users("wahid", 25, false);

// // Users.prototype.plan = function(){
// //     if(this.active == true){
// //         console.log("You are already active");
// //     }else if(this.amount > 0 && this.amount < 10){
// //         console.log("Incifucient amount , minimum membership is start form to 10 dol");
// //     }else if(this.amount > 10 && this.amount <= 20){
// //         console.log("Basic member ship is active, your current balence is " ,this.amounnt -10)
// //     }else if(this.amount > 20 && this.amount <= 30){
// //         console.log("pro membership is active your current amonut is",this.amount -20);
// //     }else if(this.amount >= 30){
// //         console.log("pro+ membersh is active and your current amount is", this.amount -30)
// //     }
// // }

// // user1.plan()
// // user2.plan()
// // user3.plan()
// // user4.plan()


// // repeat code plane 1 active non active

// // function Users(a, b, c){
// //     this.name = a,
// //     this.amount = b,
// //     this.active = c
// // }

// // let user1 = new Users("wahid",12,true);
// // let user2 = new Users("azmat" , 6, false);
// // let user3 = new Users("wajid", 14, false);
// // let user4 = new Users("sakin", 19, false);
// // let user5 = new Users("sudais", 56, false);


// Users.prototype.plan = function (){
// //     if(this.active == true){
// //         console.log("whid you are already active");
// //     }else if(this.amount < 10){
// //         console.log("azmat your balance is Incifucien, minimum balance of membership is 10 dol");
// //     }else if(this.amount >10 && this.amount < 20){
// //         console.log("wajid Basic membership plan is active your current amount is ",this.amount -10);
// //     }else if(this.amount >20 && this.amount <30){
// //         console.log("sakin pro level membership is active your current amount is ",this.amount -20);
// //     }else if(this.amount > 30){
// //         console.log("sudais pro+ level membership is active your current balance is ", this.amount -30)
// //     }
// // }

// // user1.plan()
// // user2.plan()
// // user3.plan()
// // user4.plan()
// // user5.plan()

// // repeat code plane 1 active non active

// // ///// plan for users expiry date for membership

// let nameField = document.getElementById("name-field");
// let paymetFirstDate = document.getElementById("Payment-first-Date");
// let generateBtn = document.getElementById("generate-btn");
// let error = document.getElementById("error");


// // ///////// set areea

// let setPaymentFirstDate = paymetFirstDate.new.date() 
// console.log(setPaymentFirstDate);
// // ///////// set areea







// error.style.display = "none";

// generateBtn.addEventListener('click',checkBtn);


// function checkBtn(){
    
//     // if(nameField.value == "" || paymetFirstDate.value == ""){
//     //     error.style.display = "block";
//     //     return;
//     // }

    
// //     //////////////////////// date process

// let inputValue = new Date(paymetFirstDate.value);
// let convertInputValue =  inputValue;
// let parts = convertInputValue;
// // let days = parseInt(parts[0], 10);
// // let month = parseInt(parts[1], 10);
// // let year = parseInt(parts[2], 10);

// let day = parts.getDate()
// let month = parts.getMonth()
// let year = parts.getFullYear()

// let userDate = new Date(year , month, day)
// let expiryDays = 30;
// let expiryDate = new Date(userDate);
// expiryDate.setDate(expiryDate.getDate() + expiryDays);

// console.log(userDate)

// let today = new Date();
// let todayDate = today.getDate()

// let sabDate = expiryDate - userDate;
// let remainingDays = Math.floor(sabDate / 86400000)
// let calDate = Math.ceil(Math.abs(sabDate) / 86400000);
// // let convertToDays = Math.abs(calDate) / 86400000;

// if(sabDate > 0){
//     console.log(`your membership is active ${remainingDays} days remaining`);
// }else if(sabDate <= 0){
//     console.log(`your membership remaining ${calDate} days ago`);
// }else if(sabDate == 0){
//     console.log(`your membership expired today`)
// }


// // toISOString() method
// let ioSOString = inputValue.toISOString()
// let slicDate = ioSOString.slice(0,10)
// let convertSlicDate = parseInt(slicDate[0] , 10);

// console.log(convertSlicDate);
// // toISOString() method

// if(convertSlicDate >= 30){
//     console.log('your me,bership is expire');
// }

// for(let i =1; i < ioSOString.length ; i++){
//     console.log(ioSOString)
// }

// let today = new Date();
// today.getFullYear()
// console.log(today)
// let doomsday = new Date("jun 30 , 2035");
// doomsday.getFullYear
// console.log(doomsday)
    // let newDate = today.getTime();
    
    // let fDate = new Date(doomsday);
    // let userDate = fDate.getTime();
    
    // let msDate = userDate - newDate;
    // let dDate = msDate / (100 * 60 *60 * 24);
    // let calDate = Math.floor(dDate)
    // console.log(calDate);    
//     //////////////////////// date process


// chat gpt process


// User input from text field (DD/MM/YYYY)
// let inputValue = paymetFirstDate.value;  // e.g., "07/04/2026"

// // Step 1: Split input into day, month, year
// let parts = inputValue.split('/');  // ["07", "04", "2026"]
// let day = parseInt(parts[0], 10);
// let month = parseInt(parts[1], 10) - 1; // month 0-based
// let year = parseInt(parts[2], 10);

// // Step 2: Create safe Date object
// let userDate = new Date(year, month, day);

// // Step 3: Get day of month for condition (or compare full date)
// let today = new Date();
// let todayDay = today.getDate();

// // Step 4: Example condition - check if day >= 30
// if (day >= 30) {
//     console.log("Your membership is expired");
// } else {
//     console.log("Your membership is still valid");
// }

// Optional: log formatted date
// let ioSOString = userDate.toISOString();
// let slicDate = ioSOString.slice(0, 10);
// console.log("Selected date:", slicDate);
// chat gpt process



// }

// // ///// plan for users expiry date for membership



// from chapter

//  var today = new Date();

//  var doomsday = new Date("June 30, 2035");

// var msToday = today.getTime();
// var msDoomsday = doomsday.getTime();

// var msDiff = msDoomsday - msToday;
// console.log(msDiff)

// var dDiff = msDiff / (1000 * 60 * 60 * 24);

// dDiff = Math.floor(dDiff);
// console.log(dDiff)


// var msDiff = new Date("June 30, 2035").getTime() - new Date().getTime();
// var daysTillDoom = Math.floor(msDiff / (1000 * 60 * 60 * 24));

// console.log(daysTillDoom)

// var d = new Date("July 21, 1983 13:25:00");
// from chapter




// chat gpt two------
// let nameField = document.getElementById("name-field");
// let paymetFirstDate = document.getElementById("Payment-first-Date");
// let expiryDateField = document.getElementById("expiry-Date");
// let generateBtn = document.getElementById("generate-btn");
// let error = document.getElementById("error");

// error.style.display = "none";

// generateBtn.addEventListener('click', checkBtn);

// function checkBtn() {
//     // validation
//     if (nameField.value == "" || paymetFirstDate.value == "") {
//         error.style.display = "block";
//         return;
//     }

//     // 1️⃣ Get user input date
//     let inputValue = new Date(paymetFirstDate.value);
//     let day = inputValue.getDate();
//     let month = inputValue.getMonth();
//     let year = inputValue.getFullYear();

//     let userDate = new Date(year, month, day);

//     // 2️⃣ Set expiry date (30 days after membership start)
//     let expiryDays = 30;
//     let expiryDate = new Date(userDate);
//     expiryDate.setDate(expiryDate.getDate() + expiryDays);

//     // 3️⃣ Get today's date
//     let today = new Date();

//     // 4️⃣ Calculate difference
//     let diffMs = expiryDate - today; // milliseconds difference

//     // 5️⃣ Check membership status
//     if (diffMs > 0) {
//         // active
//         let remainingDays = Math.floor(diffMs / 86400000); // remaining days
//         console.log(`Your membership is active. ${remainingDays} days remaining ✅`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     } else if (diffMs < 0) {
//         // expired
//         let expiredDays = Math.ceil(Math.abs(diffMs) / 86400000); // days since expiry
//         console.log(`Your membership expired ${expiredDays} days ago ❌`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     } else {
//         // expires today
//         console.log(`Your membership expires today ⚠️`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     }
// }

// threeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee


// let nameField = document.getElementById("name-field");
// let paymetFirstDate = document.getElementById("Payment-first-Date");
// let expiryDateField = document.getElementById("expiry-Date");
// let generateBtn = document.getElementById("generate-btn");
// let error = document.getElementById("error");

// error.style.display = "none";

// generateBtn.addEventListener('click', checkBtn);

// function checkBtn() {

//     // 1️⃣ Validate input
//     if (nameField.value === "" || paymetFirstDate.value === "") {
//         error.style.display = "block";
//         return;
//     }
//     error.style.display = "none";

//     // 2️⃣ Get user date from input
//     let inputDate = new Date(paymetFirstDate.value);
//     inputDate.setHours(0,0,0,0); // reset time

//     // 3️⃣ Calculate expiry date (30 days after start)
//     let expiryDate = new Date(inputDate);
//     expiryDate.setDate(expiryDate.getDate() + 30);
//     expiryDate.setHours(0,0,0,0); // reset time

//     // 4️⃣ Today
//     let today = new Date();
//     today.setHours(0,0,0,0); // reset time

//     // 5️⃣ Calculate difference
//     let diffMs = expiryDate - today;
//     let diffDays = diffMs / 86400000; // milliseconds → days

//     // 6️⃣ Determine membership status
//     if (diffDays > 0) {
//         let remainingDays = Math.floor(diffDays);
//         console.log(`Your membership is active. ${remainingDays} days remaining ✅`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     } else if (diffDays < 0) {
//         let expiredDays = Math.ceil(Math.abs(diffDays));
//         console.log(`Your membership expired ${expiredDays} days ago ❌`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     } else {
//         console.log(`Your membership expires today ⚠️`);
//         if (expiryDateField) expiryDateField.value = expiryDate.toDateString();
//     }
// }


// threeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee
// chat gpt two------



// my side ---------------------------------------------------------------------------------------------

let nameField = document.getElementById("name-field");
let paymetFirstDate = document.getElementById("Payment-first-Date");
let generateBtn = document.getElementById("generate-btn");
let error = document.getElementById("error");
let card = document.getElementById("card")
let form = document.getElementById("form")

error.style.display = "none"
generateBtn.addEventListener('click', checkBtn)

function checkBtn(){
    // console.log('hello')
    // error.style.display = "none";
    error.style.display = "none"

    if(nameField.value == ""){
         error.style.display = "block"
    }else {
        error.style.display = "none"
    }


    let inputDAte = new Date(paymetFirstDate.value);
    let day = inputDAte.getDate()
    let month = inputDAte.getMonth()
    let year = inputDAte.getFullYear()
    // console.log(splitDate)

    let userDate = new Date(year , month , day);
    console.log(userDate);

    let today = new Date();
    let todayDate = today.getDate()

    let subDate = userDate - today ;
    let calDate = Math.floor((subDate) / 86400000);
    // let convertDays = ;
    // console.log(calDate)

    
    
    if(calDate > 1 && calDate < 30 ){
        console.log(`${nameField.value} your membership is active for ${calDate} days`)
    }else{
        console.log(`${nameField.value} your membership is expired ${calDate} days ago`)
    }

// cards adding process
}

// my side ---------------------------------------------------------------------------------------------