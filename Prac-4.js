
let count = 0;
let cart = [];

const buttons = document.getElementsByClassName("addBtn");
const heading = document.querySelector("#products h2");
const products = document.querySelectorAll(".product");

// Change heading
heading.innerHTML = "Explore Our Products";

// Add to cart
for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        let name = this.getAttribute("data-name");

        cart.push(name);
        count++;

        document.getElementById("count").innerHTML = count;

        let item = document.createElement("li");
        item.innerHTML = name;

        document.getElementById("cartList").appendChild(item);

        alert(name + " added to cart!");
    });
}

// Mouse events
products.forEach(function(product) {

    product.addEventListener("mouseover", function() {
        product.style.border = "2px solid orange";
    });

    product.addEventListener("mouseout", function() {
        product.style.border = "none";
    });

    product.addEventListener("dblclick", function() {
        product.style.backgroundColor = "#fff0d9";
    });
});

// Theme change
document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// Clear cart
document.getElementById("clearBtn").addEventListener("click", function() {

    cart = [];
    count = 0;

    document.getElementById("count").innerHTML = count;
    document.getElementById("cartList").innerHTML = "";

    alert("Shopping cart cleared!");
});

// Keyboard events
document.getElementById("username").addEventListener("keydown", function() {
    document.getElementById("output").innerHTML = "Typing...";
});

document.getElementById("username").addEventListener("keyup", function() {
    document.getElementById("output").innerHTML =
        "Hello " + this.value;
});

// Submit button
document.getElementById("submitBtn").addEventListener("click", function() {

    let name = document.getElementById("username").value;

    if (name === "") {
        document.getElementById("output").innerHTML =
            "Please enter your name.";
    } else {
        document.getElementById("output").innerHTML =
            "Thank you for visiting ShopEase, " + name + "!";
    }
});
