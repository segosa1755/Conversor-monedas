// Tipos de cambio base
const rates = {
    EUR: 1,
    USD: 1.08,
    GBP: 0.86,
    JPY: 162.50
};

// Referencias DOM
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

// Funciones de conversión
function toEuro(amount, currency) {
    return amount / rates[currency];
}

function fromEuro(amount, currency) {
    return amount * rates[currency];
}

// Función principal de conversión
function convert() {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        result.textContent = "Introduce una cantidad válida";
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    let euros = toEuro(amount, from);
    let finalAmount = fromEuro(euros, to);

    let symbol = "";
    if (to === "EUR") symbol = "€";
    if (to === "USD") symbol = "$";
    if (to === "GBP") symbol = "£";
    if (to === "JPY") symbol = "¥";

    result.textContent = `Resultado: ${finalAmount.toFixed(2)} ${symbol}`;
}

// Event listeners
convertBtn.addEventListener("click", convert);

amountInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        convert();
    }
});
