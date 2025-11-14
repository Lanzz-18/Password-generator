// Storying both passwords in one array
let passwordOutputs = document.querySelectorAll(".password");

// Storing the characters in arrays
let symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
let numbers = "0123456789";
let simpleLetters = "abcdefghijklmnopqrstuvwxyz";
let capitalLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let chars = symbolChars + numbers + simpleLetters + capitalLetters;
let passwordLengths = [8, 9, 10, 11, 12, 13, 14, 15];

// Accessing the generator button
let generatorBtn = document.getElementById("passwordBtn");

generatorBtn.addEventListener("click", function () {
    let passwordArray = [];

    for (let i = 0; i < 2; i++) {
        let password = "";
        // Picking the length of the password
        let passwordLength = passwordLengths[Math.floor(Math.random() * passwordLengths.length)];
        // Creating the password
        for (let x = 0; x < passwordLength; x++) {
            let index = Math.floor(Math.random() * chars.length);
            let character = chars[index];
            password += character;
        }
        // Storing password in array
        passwordArray.push(password);
        console.log(password.length);
    }

    // Displaying the passwords on the empty blocks
    for (let i = 0; i < 2; i++) {
        passwordOutputs[i].textContent = passwordArray[i];
    }
})

