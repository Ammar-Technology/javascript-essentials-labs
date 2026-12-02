function groceryTracker(amount1, amount2, amount3) {
  let total = amount1 + amount2 + amount3;
  document.getElementById('groceryResult').innerText = `The total amount is :$ ${total}`;
}

function calculateGroceryTotal() {
  let amount1 = parseFloat(document.getElementById('grocery1').value) || 0;
  let amount2 = parseFloat(document.getElementById('grocery2').value) || 0;
  let amount3 = parseFloat(document.getElementById('grocery3').value) || 0;

  groceryTracker(amount1, amount2, amount3);
}