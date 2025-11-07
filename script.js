function calculate() {
    // Get input values
    const billAmount = parseFloat(document.getElementById('billAmount').value);
    const tipPercentage = parseFloat(document.getElementById('tipPercentage').value);

    // Validate inputs
    if (isNaN(billAmount) || isNaN(tipPercentage) || billAmount < 0 || tipPercentage < 0) {
        alert('Please enter valid positive numbers for bill amount and tip percentage.');
        return; // Stop function if input is invalid
    }

    // Calculate tip and total amount
    const tipAmount = (billAmount * tipPercentage) / 100;
    const totalAmount = billAmount + tipAmount;

    // Format as currency (Rwandan Franc)
    const formattedTotal = new Intl.NumberFormat('rw-RW', {
        style: 'currency',
        currency: 'RWF'
    }).format(totalAmount);

    // Display results
    document.getElementById('totalAmount').innerText = formattedTotal;
}
