// Variables
var canteenName = "Campus Canteen";
let cart = [];
const gstRate = 5;

console.log(canteenName);


// MODULE 1: VARIABLES AND SCOPE

function showScope() {

    // Global scope
    console.log(canteenName);

    // Function scope
    var food = "Biryani";
    console.log(food);

    // Block scope
    if (true) {
        let quantity = 2;
        const price = 150;
        console.log(quantity);
        console.log(price);
    }

    // Lexical scope
    function outerFunction() {
        let total = 500;

        function innerFunction() {
            console.log(total);
        }

        innerFunction();
    }

    outerFunction();

    document.getElementById("varResult").innerHTML =
        "Variable and scope examples are displayed in Console.";
}


// MODULE 2: FUNCTIONS

// Function Declaration
function normalFunction() {
    document.getElementById("funResult").innerHTML =
        "This is a normal function.";
}

// Function Expression
var expressionFunction = function() {
    document.getElementById("funResult").innerHTML =
        "This is[] a function expression.";
};

// Arrow Function
function arrowFunction() {
    let message = () => "This is an arrow function.";
    document.getElementById("funResult").innerHTML = message();
}

// Anonymous Function
function anonymousFunction() {
    setTimeout(function() {
        document.getElementById("funResult").innerHTML =
            "This is an anonymous function.";
    }, 500);
}

// IIFE Function
function iifeFunction() {
    (function() {
        document.getElementById("funResult").innerHTML =
            "IIFE function executed.";
    })();
}

// Function with parameters
function addNumbers(a, b) {
    return a + b;
}

// Function without parameters
function welcome() {
    console.log("Welcome to Campus Canteen");
}

// Function with return value
function calculateBill(price, quantity) {
    return price * quantity;
}

// Function without return value
function displayMessage() {
    console.log("Thank you for visiting.");
}

console.log(addNumbers(10, 20));
console.log(calculateBill(100, 2));
welcome();
displayMessage();


// MODULE 3: EVENTS

let mouseBox = document.getElementById("mouseBox");

// Mouse events
mouseBox.addEventListener("click", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse clicked";
});

mouseBox.addEventListener("dblclick", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse double clicked";
});

mouseBox.addEventListener("mouseover", function() {
    mouseBox.style.backgroundColor = "yellow";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.style.backgroundColor = "lightblue";
});

mouseBox.addEventListener("mousedown", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse button pressed";
});

mouseBox.addEventListener("mouseup", function() {
    document.getElementById("mouseResult").innerHTML =
        "Mouse button released";
});

mouseBox.addEventListener("mousemove", function() {
    console.log("Mouse is moving");
});


// Keyboard events
document.getElementById("keyInput").addEventListener("keydown", function(event) {
    document.getElementById("keyResult").innerHTML =
        "Key pressed: " + event.key;
});

document.getElementById("keyInput").addEventListener("keyup", function() {
    console.log("Key released");
});


// Form events
let nameInput = document.getElementById("studentName");

nameInput.addEventListener("focus", function() {
    nameInput.style.backgroundColor = "lightyellow";
});

nameInput.addEventListener("blur", function() {
    nameInput.style.backgroundColor = "white";
});

nameInput.addEventListener("input", function() {
    console.log(nameInput.value);
});

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formResult").innerHTML =
        "Hello " + nameInput.value;
});

nameInput.addEventListener("change", function() {
    console.log("Name changed");
});


// Window and document events
window.addEventListener("load", function() {
    console.log("Page loaded");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML page is ready");
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("scroll", function() {
    console.log("Page scrolled");
});


// MODULE 4: EVENT TRIGGERS

// Inline event
function inlineMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Inline event executed";
}

// DOM event property
document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerResult").innerHTML =
        "DOM event executed";
};

// addEventListener
function myMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Event listener executed";
}

let listenerButton = document.getElementById("listenerButton");

listenerButton.addEventListener("click", myMessage);

// removeEventListener
function removeMyListener() {
    listenerButton.removeEventListener("click", myMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event listener removed";
}

// click() event
function triggerButton() {
    document.getElementById("sampleButton").click();
}

// dispatchEvent
document.getElementById("cartItems").addEventListener("itemAdded", function() {
    console.log("Cart updated");
});

// Custom event
function customEvent() {
    let myEvent = new CustomEvent("myEvent");

    document.dispatchEvent(myEvent);
}

document.addEventListener("myEvent", function() {
    document.getElementById("triggerResult").innerHTML =
        "Custom event executed";
});


// MODULE 5: POPUP BOXES

function showAlert() {
    alert("Welcome to Campus Canteen");
}

function showConfirm() {
    let result = confirm("Do you want to continue?");

    if (result == true) {
        document.getElementById("popupResult").innerHTML =
            "You selected OK";
    } else {
        document.getElementById("popupResult").innerHTML =
            "You selected Cancel";
    }
}

function showPrompt() {
    let customerName = prompt("Enter your name");

    if (customerName != null && customerName != "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome " + customerName;
    }
}


// FOOD MENU AND SHOPPING CART

// Add food to cart
function addToCart(name, price) {

    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].name == name) {
            cart[i].quantity++;
            found = true;
        }
    }

    if (found == false) {
        let item = {
            name: name,
            price: price,
            quantity: 1
        };

        cart.push(item);
    }

    updateCart();

    // Trigger cart event
    let event = new Event("itemAdded");
    document.getElementById("cartItems").dispatchEvent(event);
}


// Search food using input event
document.getElementById("search").addEventListener("input", function() {

    let value = this.value.toLowerCase();
    let foods = document.getElementsByClassName("food");

    for (let i = 0; i < foods.length; i++) {

        let name = foods[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();

        if (name.includes(value)) {
            foods[i].style.display = "inline-block";
        } else {
            foods[i].style.display = "none";
        }
    }
});


// Calculate GST using function expression
let calculateGST = function(amount) {
    return amount * gstRate / 100;
};

// Calculate discount using arrow function
let calculateDiscount = (amount) => amount * 0.10;


// Display cart items
function updateCart() {

    let cartHTML = "";
    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {

        let itemTotal = cart[i].price * cart[i].quantity;

        subtotal = subtotal + itemTotal;

        cartHTML +=
            "<p>" + cart[i].name +
            " - ₹" + cart[i].price +
            " x <input type='number' min='1' value='" +
            cart[i].quantity +
            "' class='quantity' data-index='" + i + "'>" +
            " = ₹" + itemTotal +
            " <button onclick='removeItem(" + i + ")'>Remove</button></p>";
    }

    let discount = calculateDiscount(subtotal);
    let amount = subtotal - discount;
    let gst = calculateGST(amount);
    let total = amount + gst;

    document.getElementById("cartItems").innerHTML = cartHTML;

    document.getElementById("subtotal").innerHTML = subtotal.toFixed(2);
    document.getElementById("discount").innerHTML = discount.toFixed(2);
    document.getElementById("gst").innerHTML = gst.toFixed(2);
    document.getElementById("total").innerHTML = total.toFixed(2);
}


// Change quantity using change event
document.getElementById("cartItems").addEventListener("change", function(event) {

    if (event.target.className == "quantity") {

        let index = event.target.getAttribute("data-index");
        let quantity = parseInt(event.target.value);

        if (quantity >= 1) {
            cart[index].quantity = quantity;
            updateCart();
        } else {
            alert("Enter a valid quantity");
            updateCart();
        }
    }
});


// Remove item
function removeItem(index) {

    cart.splice(index, 1);
    updateCart();
}


// Place order
function placeOrder() {

    if (cart.length == 0) {
        alert("Your cart is empty");
        return;
    }

    let result = confirm("Do you want to place the order?");

    if (result == true) {

        let customerName = prompt("Enter your name");

        if (customerName == null || customerName == "") {
            alert("Please enter your name");
            return;
        }

        let total = document.getElementById("total").innerHTML;

        document.getElementById("orderResult").innerHTML =
            "Thank you " + customerName +
            ". Your order total is ₹" + total;

        // Custom event after order
        let orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                name: customerName,
                amount: total
            }
        });

        document.dispatchEvent(orderEvent);

        alert("Order placed successfully!");

        cart = [];
        updateCart();

    } else {
        alert("Order cancelled");
    }
}


// Listen for order event
document.addEventListener("orderPlaced", function(event) {
    console.log("Order placed by " + event.detail.name);
});


// Initialize application using IIFE
(function() {
    console.log("Campus Canteen Application Started");
})();