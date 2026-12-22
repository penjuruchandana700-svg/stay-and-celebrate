
const hotelOptions = [
    { name: "Luxury Resort", price: 4000 },
    { name: "Deluxe Hotel", price: 2500 },
    { name: "Standard Hotel", price: 1500 }
];

const eventOptions = [
    { name: "Birthday Party", price: 5000 },
    { name: "Wedding Event", price: 20000 },
    { name: "Conference Hall", price: 10000 }
];

const type = document.getElementById("type");
const item = document.getElementById("item");
const guests = document.getElementById("guests");
const price = document.getElementById("price");

let selectedPrice = 0;

function loadOptions() {
    item.innerHTML = '<option value="">Select an option</option>';

    const options = type.value === "hotel"
        ? hotelOptions
        : eventOptions;

    if (!type.value) return;

    options.forEach((option, index) => {
        const opt = document.createElement("option");

        opt.value = index;
        opt.textContent = option.name + " - ₹" + option.price;

        item.appendChild(opt);
    });

    calculatePrice();
}

function calculatePrice() {
    const options = type.value === "hotel"
        ? hotelOptions
        : eventOptions;

    if (item.value === "") {
        selectedPrice = 0;
        price.textContent = "₹0";
        return;
    }

    selectedPrice = options[Number(item.value)].price;

    const total = selectedPrice * Number(guests.value);

    price.textContent = "₹" + total.toLocaleString("en-IN");
}

type.addEventListener("change", loadOptions);
item.addEventListener("change", calculatePrice);
guests.addEventListener("input", calculatePrice);

function selectBooking(bookingType, name, amount) {
    type.value = bookingType;
    loadOptions();

    const options = bookingType === "hotel"
        ? hotelOptions
        : eventOptions;

    const index = options.findIndex(
        option => option.name === name
    );

    item.value = index;
    calculatePrice();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

document.getElementById("bookingForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = dateInput.value;
    const count = Number(guests.value);

    if (!item.value || !type.value) {
        alert("Please select a hotel or event.");
        return;
    }

    if (!Number.isInteger(count) || count < 1) {
        alert("Please enter a valid guest count.");
        return;
    }

    const options = type.value === "hotel"
        ? hotelOptions
        : eventOptions;

    const selected = options[Number(item.value)];

    const total = selected.price * count;

    const bookingId = "BK" + Date.now();

    document.getElementById("result").innerHTML = `
        <h2>✓ Booking Successful!</h2>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Customer:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Selection:</strong> ${selected.name}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Guests:</strong> ${count}</p>
        <p><strong>Total:</strong> ₹${total.toLocaleString("en-IN")}</p>
    `;

    this.reset();
    item.innerHTML = '<option value="">Select an option</option>';
    price.textContent = "₹0";
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
