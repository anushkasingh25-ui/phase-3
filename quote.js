let quotes = [
"Success is not final, failure is not fatal.",
"Dream big and dare to fail.",
"Do something today that your future self will thank you for.",
"Hard work beats talent when talent doesn’t work hard.",
"Believe you can and you're halfway there."
];

function newQuote(){

let randomNumber = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText = quotes[randomNumber];

}