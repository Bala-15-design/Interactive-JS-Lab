// Global variables
var canteenName = "Campus Canteen";
let cartItems = 0;
const gstRate = 5;

// Explore Variable Scope
document.getElementById("scopeBtn").addEventListener("click", function() {

    // Global scope
    console.log(canteenName);

    // Function scope
    function calculateBill() {
        let total = 500;
        console.log("Total Bill: " + total);
    }

    calculateBill();

    // Block scope
    if (true) {
        let discount = 50;
        console.log("Discount: " + discount);
    }

    // Lexical scope
    function cart() {
        let price = 100;

        function displayPrice() {
            console.log("Price: " + price);
        }

        displayPrice();
    }

    cart();

    document.getElementById("scopeResult").innerText =
        "Canteen: " + canteenName + " | GST: " + gstRate + "%";

});

// Module 2: JavaScript Functions

// 1. Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn")
.addEventListener("click", function() {
    let total = calculateTotal(100, 2);
    alert("Total Price: Rs. " + total);
});

// 2. Function Expression
const calculateGST = function(amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn")
.addEventListener("click", function() {
    let gst = calculateGST(500);
    alert("GST Amount: Rs. " + gst);
});

// 3. Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn")
.addEventListener("click", function() {
    let discount = calculateDiscount(500);
    alert("Discount: Rs. " + discount);
});

// 4. Anonymous Function
document.getElementById("anonymousBtn")
.addEventListener("click", function() {
    alert("Anonymous Function Executed!");
});

// 5. Immediately Invoked Function Expression (IIFE)
(function() {
    console.log("Canteen Application Initialized");
})();

document.getElementById("iifeBtn")
.addEventListener("click", function() {
    alert("IIFE executed when the page loaded.");
});

// 6. Function without Parameters
function welcome() {
    console.log("Welcome to Campus Canteen");
}

welcome();

// 7. Function without Return Value
function showMessage() {
    console.log("Order placed successfully");
}


// Module 3: JavaScript Events

// 1. Mouse Events
let mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {
    alert("Mouse Click Event");
});

mouseBtn.addEventListener("dblclick", function() {
    alert("Double Click Event");
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.backgroundColor = "green";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.backgroundColor = "#e65100";
});

mouseBtn.addEventListener("mousedown", function() {
    mouseBtn.style.color = "yellow";
});

mouseBtn.addEventListener("mouseup", function() {
    mouseBtn.style.color = "white";
});

mouseBtn.addEventListener("mousemove", function() {
    console.log("Mouse is moving");
});

// 2. Keyboard Events
let search = document.getElementById("search");

search.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
});

search.addEventListener("keyup", function() {
    console.log("Search: " + search.value);
});

search.addEventListener("input", function() {
    console.log("Input: " + search.value);
});

// 3. Form Events
search.addEventListener("focus", function() {
    search.style.backgroundColor = "lightyellow";
});

search.addEventListener("blur", function() {
    search.style.backgroundColor = "white";
});

// 4. Window and Document Events
window.addEventListener("load", function() {
    console.log("Page Loaded Successfully");
});

window.addEventListener("resize", function() {
    console.log("Window Resized");
});

window.addEventListener("scroll", function() {
    console.log("Page Scrolled");
});

// Module 3: JavaScript Events

// 1. Mouse Events

mouseBtn.addEventListener("click", function() {
    alert("Mouse Click Event");
});

mouseBtn.addEventListener("dblclick", function() {
    alert("Double Click Event");
});

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.backgroundColor = "green";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.backgroundColor = "#e65100";
});

mouseBtn.addEventListener("mousedown", function() {
    mouseBtn.style.color = "yellow";
});

mouseBtn.addEventListener("mouseup", function() {
    mouseBtn.style.color = "white";
});

mouseBtn.addEventListener("mousemove", function() {
    console.log("Mouse is moving");
});

// 2. Keyboard Events

search.addEventListener("keydown", function(event) {
    console.log("Key pressed: " + event.key);
});

search.addEventListener("keyup", function() {
    console.log("Search: " + search.value);
});

search.addEventListener("input", function() {
    console.log("Input: " + search.value);
});

// 3. Form Events
search.addEventListener("focus", function() {
    search.style.backgroundColor = "lightyellow";
});

search.addEventListener("blur", function() {
    search.style.backgroundColor = "white";
});

// 4. Window and Document Events
window.addEventListener("load", function() {
    console.log("Page Loaded Successfully");
});

window.addEventListener("resize", function() {
    console.log("Window Resized");
});

window.addEventListener("scroll", function() {
    console.log("Page Scrolled");
});

document.getElementById("testForm")
.addEventListener("submit",function(event) 
{event.preventDefault();
    alert("Form Submitted Successfully");
});

// Module 4 - Event Triggers and Handling
document.getElementById("triggerBtn").addEventListener("click", function() {
    document.getElementById("alertBtn").click();
});

document.getElementById("autoBtn").addEventListener("click", function() {
    cartItems++;

    document.getElementById("cart").innerHTML =
        "Items in Cart: " + cartItems;
});

function temporaryEvent() {
    alert("Temporary event is working!");
}

let removeBtn = document.getElementById("removeListenerBtn");

removeBtn.addEventListener("click", temporaryEvent);

removeBtn.removeEventListener("click", temporaryEvent);

function temporaryEvent() {
    alert("Temporary event is working!");
}

document.getElementById("mouseBtn")
    .addEventListener("click", temporaryEvent);

document.getElementById("removeListenerBtn")
    .addEventListener("click", function() {

    document.getElementById("mouseBtn")
        .removeEventListener("click", temporaryEvent);

    alert("Event listener removed!");
});

document.getElementById("customBtn").addEventListener("click", function() {

    let foodEvent = new CustomEvent("foodAdded", {
        detail: {
            food: "Fried Rice"
        }
    });

    document.dispatchEvent(foodEvent);
});

document.addEventListener("foodAdded", function(event) {

    alert(event.detail.food + " added successfully!");

});

document.getElementById("triggerBtn").ondblclick = function() {
    alert("Double click event triggered!");
};

function inlineEvent() {
    alert("Inline event is working!");
}

// Module 5 - Popup Boxes

document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Kuchupuchu Fast Foods!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {

    let result = confirm("Do you want to place your order?");

    if (result == true) {
        alert("Order Confirmed!");
    }
    else {
        alert("Order Cancelled!");
    }

});

document.getElementById("promptBtn").addEventListener("click", function() {

    let name = prompt("Enter your name:");

    if (name != null && name != "") {
        alert("Welcome " + name + "!");
    }
    else {
        alert("Name not entered!");
    }

});

// Final Module - Food Menu and Cart

let foods = [
    { name: "Fried Rice", price: 80, image: "images/friedrice.jpg"},
    { name: "Noodles", price: 70, image: "images/noodles.jpg"},
    { name: "Burger", price: 60, image: "images/burger.jpg"},
    { name: "Pizza", price: 120, image: "images/pizza.jpg"},
    { name: "Sandwich", price: 50, image: "images/sandwich.jpg" }
];

let totalBill = 0;

let foodContainer = document.getElementById("foodContainer");

foods.forEach(function(food, index) {

    foodContainer.innerHTML += `
        <div class="food-card">
        <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>

            <button onclick="addToCart(${index})">
                Add to Cart
            </button>
        </div>
    `;

});

function addToCart(index) {

    cartItems++;

    totalBill = totalBill + foods[index].price;

    document.getElementById("cart").innerHTML =
        "Items in Cart: " + cartItems;

    document.getElementById("bill").innerHTML =
        "Total Bill: ₹" + totalBill;

    alert(foods[index].name + " added to cart!");

}

document.getElementById("orderBtn")
.addEventListener("click", function() {

    if (cartItems == 0) {

        alert("Your cart is empty!");

    } else {

        let customer = prompt("Enter Customer Name:");

        if (customer != null && customer.trim() != "") {

            let result = confirm(
                "Customer: " + customer +
                "\nTotal Bill: ₹" + totalBill +
                "\nConfirm your order?"
            );

            if (result == true) {

                alert("Order placed successfully!");

                cartItems = 0;
                totalBill = 0;

                document.getElementById("cart").innerHTML =
                    "Items in Cart: 0";

                document.getElementById("bill").innerHTML =
                    "Total Bill: ₹0";
            }

        }

    }

});
const typed = new Typed("#typewriter",{
    strings: [
        "good food",
        "good mood",
        "good vibes"
    ],
    typeSpeed: 80,
    backSpeed: 40,
    loop: true
});
particlesJS("particlesjs", {
    particles: {
        number: {
            value: 60,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#1dc926"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.4,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out"
        }
    },

    interactivity: {
        detect_on: "canvas",

        events: {
            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            },

            resize: true
        },

        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 1
                }
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true
});

function initializeTilt() {

    if (typeof VanillaTilt === "undefined") {
        console.error("Vanilla Tilt JS is not loaded!");
        return;
    }

    VanillaTilt.init(
        document.querySelectorAll(".food-card"),
        {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            scale: 1.03
        }
    );

    VanillaTilt.init(
        document.querySelectorAll(".tilt-card"),
        {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.2
        }
    );

}
window.addEventListener("load", initializeTilt);