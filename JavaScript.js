
const button = document.getElementById('b1');

button.addEventListener('click', function () {
    const inputCurrencyValue = document.querySelector(".input-currency").value; // Vai guardar o VALOR do input.
    const currencySelect = document.getElementById('currency-select');

    const dolarToday = 5.7;
    const euroToday = 6.2;
    const bitcoinToday = 263552.00;

    if (currencySelect.value === "US$ DÓLAR Americano") {
        const convertedValue = inputCurrencyValue / dolarToday;

        const convertedCurrencyValue = document.querySelector(".P-convertida-valor"); // Vai guardar o valor do P-convertida-valor.
        convertedCurrencyValue.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(convertedValue); // Vai mostrar o valor convertido no P-convertida-valor.


    } else if (currencySelect.value === "€ EURO") {
        const convertedValue = inputCurrencyValue / euroToday;

        const convertedCurrencyValue = document.querySelector(".P-convertida-valor"); // Vai guardar o valor do P-convertida-valor.
        convertedCurrencyValue.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(convertedValue); // Vai mostrar o valor convertido no P-convertida-valor.


    } else if (currencySelect.value === "₿ BITCOIN") {
        const convertedValue = inputCurrencyValue / bitcoinToday;

        const convertedCurrencyValue = document.querySelector(".P-convertida-valor"); // Vai guardar o valor do P-convertida-valor.
        convertedCurrencyValue.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'BTC' }).format(convertedValue); // Vai mostrar o valor convertido no P-convertida-valor.

    }



    const currencyValueToConvert = document.querySelector(".P-Aconverter-valor"); // Vai guardar o valor do P-Aconverter-valor.
    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(inputCurrencyValue); // Vai mostrar o valor do input no P-Aconverter-valor.

});



const currencySelect = document.getElementById('currency-select');

currencySelect.addEventListener('input', function () {
    const currencySelect = document.getElementById('currency-select');
    const imgConverted = document.getElementById('imagem2');
    const pConverted = document.querySelector(".P-convertida");
    const pConvertedValue = document.querySelector(".P-convertida-valor");

    if (currencySelect.value === "€ EURO") {
        imgConverted.src = "./Assets/icone EURO.png";
        pConverted.innerHTML = "EURO";
        pConvertedValue.innerHTML = "€ 0,00";

    } else if (currencySelect.value === "US$ DÓLAR Americano") {
        imgConverted.src = "./Assets/icone EUA.png";
        pConverted.innerHTML = "DÓLAR";
        pConvertedValue.innerHTML = "$ 0,00";

    } else if (currencySelect.value === "₿ BITCOIN") {
        imgConverted.src = "./Assets/icone BITCOIN.png";
        pConverted.innerHTML = "BITCOIN";
        pConvertedValue.innerHTML = "BTC 0,00";
    }
});


