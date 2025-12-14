document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const billNumberSpan = document.getElementById('billNumber');
    const programUidInput = document.getElementById('programUid');
    const programNameInput = document.getElementById('programName');
    const coordinatorNameInput = document.getElementById('coordinatorName');
    const programDateInput = document.getElementById('programDate');
    const programTimeInput = document.getElementById('programTime');
    const itemSelect = document.getElementById('itemSelect');
    const itemQty = document.getElementById('itemQty');
    const displayPrice = document.getElementById('displayPrice');
    const rateTypeSelect = document.getElementById('rateTypeSelect');
    const addItemForm = document.getElementById('addItemForm');
    const billTableBody = document.querySelector('#billTable tbody');
    const emptyState = document.getElementById('billEmptyState');
    const grandTotalSpan = document.getElementById('grandTotal');
    const generateBillBtn = document.getElementById('generateBillBtn');

    // State
    let currentBillItems = [];
    let menuItems = DataManager.getMenu();
    let currentBillNo = DataManager.getNextBillNumber();

    // Init Info
    billNumberSpan.textContent = `Bill No: #${currentBillNo}`;

    // Populate Dropdown
    if (menuItems.length === 0) {
        const option = document.createElement('option');
        option.text = "No items in menu";
        itemSelect.add(option);
        itemSelect.disabled = true;
    } else {
        menuItems.forEach((item, index) => {
            const option = document.createElement('option');
            option.value = index; // Store index as value
            option.text = item.name;
            option.dataset.arate = item.aRate ?? item.price ?? 0;
            option.dataset.brate = item.bRate ?? item.price ?? 0;
            option.dataset.crate = item.cRate ?? item.price ?? 0;
            itemSelect.add(option);
        });
    }

    function getSelectedPrice() {
        const selectedOption = itemSelect.options[itemSelect.selectedIndex];
        if (!selectedOption) return 0;
        const type = rateTypeSelect.value;
        const priceMap = {
            a: selectedOption.dataset.arate,
            b: selectedOption.dataset.brate,
            c: selectedOption.dataset.crate
        };
        return parseFloat(priceMap[type] ?? 0);
    }

    function updateDisplayedPrice() {
        const price = getSelectedPrice();
        displayPrice.value = Formatter.currency(price || 0);
    }

    // Update Price on Selection
    itemSelect.addEventListener('change', updateDisplayedPrice);
    rateTypeSelect.addEventListener('change', updateDisplayedPrice);

    // Add Item Logic
    addItemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const selectedIndex = itemSelect.value;
        const qty = parseInt(itemQty.value);
        const rateType = rateTypeSelect.value;

        if (selectedIndex === "" || isNaN(qty) || qty < 1) return;

        const menuItem = menuItems[selectedIndex];
        const price = getSelectedPrice();

        // Check if item already exists in bill
        const existingItemIndex = currentBillItems.findIndex(i => i.name === menuItem.name && i.rateType === rateType);

        if (existingItemIndex !== -1) {
            currentBillItems[existingItemIndex].qty += qty;
            currentBillItems[existingItemIndex].total = currentBillItems[existingItemIndex].qty * currentBillItems[existingItemIndex].price;
        } else {
            currentBillItems.push({
                name: menuItem.name,
                price,
                rateType,
                qty: qty,
                total: price * qty
            });
        }

        renderBill();
        itemQty.value = 1;
        // Keep same item selected for rapid entry? Or reset?
        // Let's keep it.
    });

    // Remove Item from Bill
    window.removeBillItem = (index) => {
        currentBillItems.splice(index, 1);
        renderBill();
    };

    // Render Bill Table
    function renderBill() {
        billTableBody.innerHTML = '';
        let grandTotal = 0;

        if (currentBillItems.length === 0) {
            emptyState.style.display = 'block';
            generateBillBtn.disabled = true;
        } else {
            emptyState.style.display = 'none';
            generateBillBtn.disabled = false;
        }

        currentBillItems.forEach((item, index) => {
            grandTotal += item.total;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>${Formatter.currency(item.price)}</td>
                <td>${Formatter.currency(item.total)}</td>
                <td><button class="bill-action-btn" onclick="removeBillItem(${index})">Delete</button></td>
            `;
            billTableBody.appendChild(row);
        });

        grandTotalSpan.textContent = Formatter.currency(grandTotal);
    }

    // Generate Bill
    generateBillBtn.addEventListener('click', () => {
        if (currentBillItems.length === 0) return;

        const programUid = programUidInput.value.trim();
        const programName = programNameInput.value.trim();
        const coordinatorName = coordinatorNameInput.value.trim();
        const programDate = programDateInput.value;
        const programTime = programTimeInput.value;

        // Basic validation for program metadata (optional fields allowed, but notify if empty?)
        // Require date/time? Not specified; keep optional but store whatever is entered.

        const billData = {
            id: currentBillNo,
            date: new Date().toISOString(),
            items: currentBillItems,
            total: currentBillItems.reduce((sum, item) => sum + item.total, 0),
            programUid,
            programName,
            coordinatorName,
            programDate,
            programTime
        };

        DataManager.saveBill(billData);
        alert(`Bill #${currentBillNo} Generated Successfully!`);

        // Ask if user wants to print
        if (confirm("Do you want to print this bill now?")) {
            // Encode the ID to pass it, though simple ID is fine
            window.location.href = `print-bill.html?id=${currentBillNo}`;
        } else {
            // Reload to reset for next bill
            window.location.reload();
        }
    });

});


