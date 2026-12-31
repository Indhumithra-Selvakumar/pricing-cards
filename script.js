const billing = document.getElementById('billing');
const prices = document.querySelectorAll('.price');

// Show monthly or yearly prices based on the switch
function updatePrices() {
  const yearly = billing.checked;

  prices.forEach(price => {
    const amount = Number(yearly ? price.dataset.yearly : price.dataset.monthly);
    const period = yearly ? '/year' : '/month';
    price.innerHTML = `₹${amount.toLocaleString('en-IN')} <span>${period}</span>`;
  });
}

billing.addEventListener('change', updatePrices);
updatePrices();
