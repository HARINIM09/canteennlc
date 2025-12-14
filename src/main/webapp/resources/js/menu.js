// Load menu items
function loadMenu() {
    fetch("http://localhost:8080/api/menu")
        .then(res => res.json())
        .then(data => {
            const tbody = document.querySelector("#menuTable tbody");
            tbody.innerHTML = "";

            if (data.length === 0) {
                document.getElementById("emptyState").style.display = "block";
                return;
            }

            document.getElementById("emptyState").style.display = "none";

            data.forEach((item, index) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${item.itemCode}</td>
                        <td>${item.itemName}</td>
                        <td>${item.aRate}</td>
                        <td>${item.bRate}</td>
                        <td>${item.cRate}</td>
                        <td><button>Edit</button></td>
                    </tr>
                `;
            });
        });
}

// Handle POST form submit
document.getElementById("addItemForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const item = {
        itemCode: document.getElementById("itemCode").value,
        itemName: document.getElementById("itemName").value,
        aRate: document.getElementById("itemRateA").value,
        bRate: document.getElementById("itemRateB").value,
        cRate: document.getElementById("itemRateC").value
    };

    fetch("http://localhost:8080/api/menu/save", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(item)
    })
    .then(res => {
        if (!res.ok) return alert("Item code must be unique!");
        return res.json();
    })
    .then(() => {
        loadMenu();
        document.getElementById("addModal").style.display = "none";
        document.getElementById("addItemForm").reset();
    });
});

// Modal open/close
document.getElementById("openAddModalBtn").onclick =
    () => document.getElementById("addModal").style.display = "block";

document.querySelector(".close-modal").onclick =
    () => document.getElementById("addModal").style.display = "none";

document.getElementById("cancelBtn").onclick =
    () => document.getElementById("addModal").style.display = "none";

// Load menu on page load
window.onload = loadMenu;
