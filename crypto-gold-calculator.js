function calculateCrypto() {
  const buy = parseFloat(document.getElementById("cryptoBuy").value);
  const sell = parseFloat(document.getElementById("cryptoSell").value);
  const amount = parseFloat(document.getElementById("cryptoAmount").value);
  const resultEl = document.getElementById("cryptoResult");

  if (!buy || !sell || !amount) {
    resultEl.textContent = "Please fill in all fields.";
    return;
  }

  const profit = (sell - buy) * amount;
  const percent = ((sell - buy) / buy) * 100;

  resultEl.textContent =
    profit >= 0
      ? `Profit: $${profit.toFixed(2)} (${percent.toFixed(2)}%)`
      : `Loss: $${Math.abs(profit).toFixed(2)} (${percent.toFixed(2)}%)`;
}

function calculateGold() {
  const buy = parseFloat(document.getElementById("goldBuy").value);
  const sell = parseFloat(document.getElementById("goldSell").value);
  const amount = parseFloat(document.getElementById("goldAmount").value);
  const resultEl = document.getElementById("goldResult");

  if (!buy || !sell || !amount) {
    resultEl.textContent = "Please fill in all fields.";
    return;
  }

  const profit = (sell - buy) * amount;
  const percent = ((sell - buy) / buy) * 100;

  resultEl.textContent =
    profit >= 0
      ? `Profit: $${profit.toFixed(2)} (${percent.toFixed(2)}%)`
      : `Loss: $${Math.abs(profit).toFixed(2)} (${percent.toFixed(2)}%)`;
}