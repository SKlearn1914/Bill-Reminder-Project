const billForm = document.getElementById('bill-form');
const billList = document.getElementById('bill-list');
const darkModeToggle = document.getElementById('darkModeToggle');

let bills = JSON.parse(localStorage.getItem('bills')) || [];

// Display bills
function displayBills() {
    billList.innerHTML = '';
    bills.sort((a, b) => new Date(a.dueDate + 'T' + a.dueTime) - new Date(b.dueDate + 'T' + b.dueTime));
    bills.forEach((bill, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${bill.name}</td>
            <td>$${bill.amount}</td>
            <td>${bill.dueDate} ${bill.dueTime}</td>
            <td>${bill.frequency}</td>
            <td><button class="delete-btn" onclick="deleteBill(${index})">Delete</button></td>
        `;
        billList.appendChild(row);
    });
}

// Add bill
billForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const amount = document.getElementById('amount').value;
    const dueDate = document.getElementById('dueDate').value;
    const dueTime = document.getElementById('dueTime').value;
    const frequency = document.getElementById('frequency').value;

    bills.push({ name, amount, dueDate, dueTime, frequency });
    localStorage.setItem('bills', JSON.stringify(bills));

    billForm.reset();
    displayBills();
    checkAlerts();
});

// Delete bill
function deleteBill(index) {
    bills.splice(index, 1);
    localStorage.setItem('bills', JSON.stringify(bills));
    displayBills();
}

// Check alerts for exact date & time
function checkAlerts() {
    const now = new Date();
    bills.forEach(bill => {
        const billTime = new Date(`${bill.dueDate}T${bill.dueTime}`);
        if (Math.abs(now - billTime) < 1000) { // alert at the exact second
            alert(`⏰ Reminder: ${bill.name} of $${bill.amount} is due now!`);
        }
    });
}

// Check alerts every second
setInterval(checkAlerts, 1000);

// Dark mode toggle
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

displayBills();
