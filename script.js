// ===============================
// ORO ENTERPRISE FOOD ORDER SYSTEM
// Existing ordering logic preserved
// ===============================

const prices = [50, 50, 90, 100];

const foods = [
    "Spiced Beef Samosa",
    "Plain Beef Samosa",
    "Smocha + Boiled Egg",
    "Smocha + Omelette"
];

let quantities = [0, 0, 0, 0];

function increase(index) {
    quantities[index]++;
    updateDisplay();
}

function decrease(index) {
    if (quantities[index] > 0) {
        quantities[index]--;
    }
    updateDisplay();
}

function updateDisplay() {
    let total = 0;

    for (let i = 0; i < quantities.length; i++) {
        const quantityElement = document.getElementById("qty" + i);

        if (quantityElement) {
            quantityElement.textContent = quantities[i];
        }

        total += quantities[i] * prices[i];
    }

    const totalElement = document.getElementById("total");

    if (totalElement) {
        totalElement.textContent = total;
    }
}

// ===============================
// SEND ORDER TO WHATSAPP
// ===============================

function sendOrder() {
    let total = 0;

    let message = "🍽 *ORO ENTERPRISE ORDER*%0A%0A";

    let ordered = false;

    for (let i = 0; i < quantities.length; i++) {
        if (quantities[i] > 0) {
            const subtotal = quantities[i] * prices[i];

            total += subtotal;
            ordered = true;

            message +=
                "• " +
                foods[i] +
                " x" +
                quantities[i] +
                " = KSh " +
                subtotal +
                "%0A";
        }
    }

    if (!ordered) {
        alert("Please select at least one food item.");
        return;
    }

    message += "%0A💰 *TOTAL: KSh " + total + "*";
    message += "%0A%0APlease confirm my order.";

    const url =
        "https://wa.me/254741085160?text=" + message;

    window.open(url, "_blank", "noopener,noreferrer");
}

// ===============================
// RESERVATION
// ===============================

function reserveOrder() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const pickup = document.getElementById("pickup").value;
    const notes = document.getElementById("notes").value.trim();

    let items = "";
    let total = 0;

    for (let i = 0; i < quantities.length; i++) {
        if (quantities[i] > 0) {
            items +=
                foods[i] +
                " x" +
                quantities[i] +
                "%0A";

            total += quantities[i] * prices[i];
        }
    }

    if (name === "" || phone === "") {
        alert("Please enter your Name and Phone Number.");
        return;
    }

    if (items === "") {
        items = "No food selected.%0A";
    }

    const message =
        "📌 *ORDER RESERVATION*%0A%0A" +
        "👤 Name: " + encodeURIComponent(name) + "%0A" +
        "📞 Phone: " + encodeURIComponent(phone) + "%0A%0A" +
        "🍽 Food Ordered:%0A" +
        items +
        "%0A💰 Total: KSh " + total +
        "%0A%0A⏰ Pickup Time: " +
        encodeURIComponent(pickup || "Not specified") +
        "%0A%0A📝 Notes: " +
        encodeURIComponent(notes || "None") +
        "%0A%0APlease confirm my reservation.";

    const url =
        "https://wa.me/254741085160?text=" + message;

    window.open(url, "_blank", "noopener,noreferrer");
}

// ===============================
// CURRENT YEAR
// ===============================

window.addEventListener("DOMContentLoaded", function () {
    updateDisplay();

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
