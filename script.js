let currentOrder = [];
let total = 0;

let orders = JSON.parse(localStorage.getItem("orders")) || [];
function addItem(name, price) {
    currentOrder.push({
        name: name,
        price: price
    });
    total = total + price;

    updateCurrent();
}
function updateCurrent() {

    let orderBox = document.getElementById("currentOrder");

    orderBox.innerHTML = "";

    for (let i = 0; i < currentOrder.length; i++) {

        orderBox.innerHTML += `
        <div class="orderItem">
            <span>${currentOrder[i].name}</span>
            <span>₹${currentOrder[i].price}</span>
        </div>
        `;
    }

    document.getElementById("total").innerHTML = total;
}
function saveOrder() {

    let order = {
        id: Date.now(),
        items: currentOrder,
        total: total
    };

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order Saved");

    newCustomer();
}
function filter(category) {

    let items = document.querySelectorAll(".item");

    for (let i = 0; i < items.length; i++) {

        if (category == "all") {
            items[i].style.display = "block";
        }
        else if (items[i].classList.contains(category)) {
            items[i].style.display = "block";
        }
        else {
            items[i].style.display = "none";
        }
    }
}
function deleteOrder(id) {

    let newOrders = [];

    for (let i = 0; i < orders.length; i++) {

        if (orders[i].id != id) {
            newOrders.push(orders[i]);
        }
    }

    orders = newOrders;

    localStorage.setItem("orders", JSON.stringify(orders));

    loadHistory();
}
function newCustomer() {

    currentOrder = [];
    total = 0;

    updateCurrent();
}
function openHistory() {

    window.location.href = "orders.html";
}
function searchFood() {

    let input = document.getElementById("search").value.toLowerCase();

    let items = document.querySelectorAll(".item");

    for (let i = 0; i < items.length; i++) {

        let foodName = items[i].querySelector("h3").innerHTML.toLowerCase();

        if (foodName.includes(input)) {
            items[i].style.display = "block";
        }
        else {
            items[i].style.display = "none";
        }
    }
}
function loadOrders() {
    let box = document.getElementById("history");
    box.innerHTML = "";

    console.log(orders); 

    if (orders.length === 0) {
        box.innerHTML = "<center><p><b>No orders found</b></p></center>";
        return;
    }
    orders.forEach(order => {
        box.innerHTML += `
        <center>
            <div class="savedorderBox">
                <h3>Order ID: ${order.id}</h3>
                ${order.items.map(item => `
                    <div class="savedorderItem">
                        <span>${item.name}</span>
                        <span>₹${item.price}</span>
                    </div>
                `).join("")}
                <h4 >
                <span><button class="delete"onclick="deleteOrder(${order.id})">Delete</button></span>
                <span>Total: ₹${order.total}</span>
                </h4>
            </div>
            </center>
        `;
    });
}

function deleteOrder(id) {
    orders = orders.filter(o => o.id !== id);
    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders();
}

loadOrders();