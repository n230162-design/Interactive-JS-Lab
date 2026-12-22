
/* =====================================
   CAMPUS CANTEEN ORDERING SYSTEM
===================================== */

// Global variables
const canteenName = "RGUKT Campus Canteen";
const gstRate = 0.05;

let cart = [];
let customerName = "Student";

// IIFE - Immediately Invoked Function Expression
(function () {
    console.log(canteenName + " Initialized");
    console.log("Application is ready");
})();


// =====================================
// MODULE 1: VARIABLES AND SCOPE
// =====================================

function exploreScope() {

    // var, let and const
    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    // Global scope
    console.log("Global variable:", canteenName);

    // Function scope
    function calculateBill() {
        let total = price * quantity;
        console.log("Function scope total:", total);
    }

    // Block scope
    if (true) {
        let discount = 30;
        const gst = 5;

        console.log("Block discount:", discount);
        console.log("Block GST:", gst);
    }

    // Lexical scope
    function cartDetails() {
        let total = 300;

        function displayTotal() {
            console.log("Lexical scope total:", total);
        }

        displayTotal();
    }

    calculateBill();
    cartDetails();

    console.log("Food item:", foodItem);

    document.getElementById("scopeResult").innerText =
        "Canteen: " + canteenName +
        " | Food: " + foodItem +
        " | Quantity: " + quantity +
        " | Price: ₹" + price +
        ". Check Console for scope demonstrations.";
}


// =====================================
// MODULE 2: FUNCTIONS
// =====================================

// A. Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

function functionDeclaration() {
    let total = calculateTotal(100, 2);

    document.getElementById("functionResult").innerText =
        "Function Declaration: Total = ₹" + total;
}


// B. Function Expression
const calculateGST = function (amount) {
    return amount * 0.05;
};

function functionExpression() {
    let gst = calculateGST(500);

    document.getElementById("functionResult").innerText =
        "Function Expression: GST = ₹" + gst;
}


// C. Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

function arrowFunction() {
    let discount = calculateDiscount(500);

    document.getElementById("functionResult").innerText =
        "Arrow Function: 10% Discount = ₹" + discount;
}


// D. Anonymous Function
document.getElementById("anonymousBtn")
.addEventListener("click", function () {

    document.getElementById("functionResult").innerText =
        "Anonymous Function executed successfully!";

    console.log("Anonymous function executed");
});


// E. IIFE demonstration
function runIIFE() {

    (function () {
        document.getElementById("functionResult").innerText =
            "IIFE executed immediately when called!";
    })();

}


// Function with parameters
function addToCart(item, quantity) {
    console.log(item, quantity);
}

// Function without parameters
function welcome() {
    console.log("Welcome to RGUKT Canteen");
}

// Function with return value
function billAmount(price, quantity) {
    return price * quantity;
}

// Function without return value
function showMessage() {
    console.log("Order placed successfully");
}


// =====================================
// MODULE 3: JAVASCRIPT EVENTS
// =====================================

// Mouse Events
const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("click", function () {
    document.getElementById("mouseResult").innerText =
        "Click event occurred!";
});

mouseBox.addEventListener("dblclick", function () {
    document.getElementById("mouseResult").innerText =
        "Double click event occurred!";
});

mouseBox.addEventListener("mouseover", function () {
    document.getElementById("mouseResult").innerText =
        "Mouse entered the box!";
});

mouseBox.addEventListener("mouseout", function () {
    document.getElementById("mouseResult").innerText =
        "Mouse left the box!";
});

mouseBox.addEventListener("mousedown", function () {
    console.log("Mouse button pressed");
    document.getElementById("mouseResult").innerText =
        "Mouse button pressed!";
});

mouseBox.addEventListener("mouseup", function () {
    console.log("Mouse button released");
});

mouseBox.addEventListener("mousemove", function () {
    console.log("Mouse is moving");
});


// Keyboard Events
const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    document.getElementById("keyResult").innerText =
        "Key pressed: " + event.key;
});

keyboardInput.addEventListener("keyup", function (event) {
    console.log("Key released:", event.key);
});


// Form Events
const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function () {
    this.style.background = "#e6eedc";
});

demoName.addEventListener("blur", function () {
    this.style.background = "white";
});

demoName.addEventListener("input", function () {
    console.log("Input:", this.value);
});

document.getElementById("demoForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    document.getElementById("formResult").innerText =
        "Welcome " + demoName.value + "! Form submitted.";

});


// Change Event - cart quantity inputs
document.addEventListener("change", function (event) {
    if (event.target.classList.contains("quantity-input")) {

        const index = Number(event.target.dataset.index);
        const value = Number(event.target.value);

        if (!Number.isInteger(value) || value < 1 || value > 99) {
            alert("Quantity must be between 1 and 99.");
            updateCart();
            return;
        }

        cart[index].quantity = value;
        updateCart();
    }
});


// Input and Keyup Events - food search
const searchFood = document.getElementById("searchFood");

searchFood.addEventListener("input", searchItems);

searchFood.addEventListener("keyup", function (event) {
    console.log("Search key:", event.key);
});

function searchItems() {

    let searchValue = searchFood.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function (card) {

        let foodName = card.querySelector("h3").innerText.toLowerCase();

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}


// Window and Document Events
window.addEventListener("load", function () {
    console.log("Window loaded successfully");
});

document.addEventListener("DOMContentLoaded", function () {
    console.log("HTML document loaded");
});

window.addEventListener("resize", function () {
    console.log("Window resized");
});

window.addEventListener("scroll", function () {
    console.log("Page scrolling");
});


function testEvents() {
    document.getElementById("mouseResult").innerText =
        "Mouse events are working. Try clicking and hovering over the box.";

    document.getElementById("keyResult").innerText =
        "Type in the keyboard input box to test keyboard events.";

    document.getElementById("formResult").innerText =
        "Enter your name and submit the form to test form events.";
}


// =====================================
// MODULE 4: EVENT HANDLING AND TRIGGERS
// =====================================

// A. Inline Event Handling
function inlineDemo() {

    document.getElementById("triggerResult").innerText =
        "Inline event handling executed!";
}


// B. DOM Event Property
document.getElementById("domButton").onclick = function () {

    document.getElementById("triggerResult").innerText =
        "DOM Event Property executed!";
};


// C. addEventListener()
const listenerButton = document.getElementById("listenerButton");

function listenerMessage() {

    document.getElementById("triggerResult").innerText =
        "Event Listener is working!";
}

listenerButton.addEventListener("click", listenerMessage);


// D. removeEventListener()
document.getElementById("removeButton").addEventListener("click", function () {

    listenerButton.removeEventListener("click", listenerMessage);

    document.getElementById("triggerResult").innerText =
        "Event Listener removed successfully!";
});


// click() - Automatically trigger another button
document.getElementById("realAddButton")
.addEventListener("click", function () {

    addFoodToCart("Veg Fried Rice", 80);

    document.getElementById("triggerResult").innerText =
        "Sample food automatically added to cart!";
});

function autoAdd() {

    document.getElementById("realAddButton").click();

}


// dispatchEvent() - Custom cart event
const cartElement = document.getElementById("cartItems");

cartElement.addEventListener("itemAdded", function () {

    document.getElementById("triggerResult").innerText =
        "Custom cart update event received!";

});

function generateCustomEvent() {

    const event = new Event("itemAdded");

    cartElement.dispatchEvent(event);

}


// CustomEvent() - Order notification
document.addEventListener("orderPlaced", function (event) {

    console.log("Order ID:", event.detail.orderId);
    console.log("Status:", event.detail.status);

    document.getElementById("orderResult").innerText =
        "Order ID: " + event.detail.orderId +
        " | Status: " + event.detail.status;

});


// =====================================
// MODULE 5: POPUP BOXES
// =====================================

// Alert Box
function showAlert() {

    alert("Welcome to RGUKT Campus Canteen!");
}


// Confirm Box
function showConfirm() {

    let result = confirm("Do you want to confirm your order?");

    if (result) {

        document.getElementById("popupResult").innerText =
            "Order Confirmed!";

    } else {

        document.getElementById("popupResult").innerText =
            "Order Cancelled!";

    }
}


// Prompt Box
function getCustomerName() {

    let name = prompt("Please enter your name:");

    if (name !== null && name.trim() !== "") {

        customerName = name.trim();

        document.getElementById("popupResult").innerText =
            "Welcome, " + customerName + "!";

    } else if (name !== null) {

        document.getElementById("popupResult").innerText =
            "Please enter a valid name.";

    }

}


// =====================================
// FOOD MENU AND SHOPPING CART
// =====================================

// Add food item to cart
function addFoodToCart(name, price) {

    let existingItem = cart.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    // Notify using custom event
    const event = new CustomEvent("cartUpdated", {
        detail: {
            itemName: name
        }
    });

    document.dispatchEvent(event);

}


// Listen for cart updates
document.addEventListener("cartUpdated", function (event) {

    console.log("Cart updated:", event.detail.itemName);

});


// Add to cart buttons
document.querySelectorAll(".add-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        addFoodToCart(name, price);

    });

});


// Calculate item subtotal
function calculateItemSubtotal(price, quantity) {
    return price * quantity;
}


// Remove item from cart
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Update Shopping Cart
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cart.forEach(function (item, index) {

            let itemTotal = calculateItemSubtotal(
                item.price,
                item.quantity
            );

            subtotal += itemTotal;

            let row = document.createElement("div");

            row.className = "cart-row";

            let details = document.createElement("div");

            let name = document.createElement("strong");
            name.textContent = item.name;

            let price = document.createElement("p");
            price.textContent =
                "₹" + item.price + " × " + item.quantity +
                " = ₹" + itemTotal.toFixed(2);

            details.appendChild(name);
            details.appendChild(price);

            let quantityInput = document.createElement("input");

            quantityInput.type = "number";
            quantityInput.min = "1";
            quantityInput.max = "99";
            quantityInput.value = item.quantity;
            quantityInput.className = "quantity-input";
            quantityInput.dataset.index = index;
            quantityInput.setAttribute("aria-label", "Quantity for " + item.name);

            let removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                removeItem(index);
            });

            row.appendChild(details);
            row.appendChild(quantityInput);
            row.appendChild(removeButton);

            cartItems.appendChild(row);

        });

    }


    // Arrow Function - Calculate Discount
    const discount = calculateDiscount(subtotal);

    // Function Expression - Calculate GST
    const gst = calculateGST(subtotal - discount);

    // Final Bill
    const finalTotal = subtotal - discount + gst;

    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("finalTotal").innerText =
        finalTotal.toFixed(2);

}


// =====================================
// PLACE ORDER
// =====================================

function placeOrder() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");
        return;

    }

    // Prompt Box
    let name = prompt("Enter your name to place the order:");

    if (name === null || name.trim() === "") {

        alert("Please enter a valid customer name.");
        return;

    }

    customerName = name.trim();

    // Confirm Box
    let confirmation = confirm(
        "Hello " + customerName +
        ", your final bill is ₹" +
        document.getElementById("finalTotal").innerText +
        ". Do you want to place the order?"
    );

    if (confirmation) {

        // Custom Event
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Date.now(),
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        // Alert Box
        alert(
            "Order placed successfully!\n" +
            "Thank you, " + customerName + "!"
        );

        // Clear cart after successful order
        cart = [];

        updateCart();

    } else {

        document.getElementById("orderResult").innerText =
            "Order cancelled.";

        alert("Your order was cancelled.");

    }

}


// Initial cart display
updateCart();