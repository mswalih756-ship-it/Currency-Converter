// Static exchange rates (USD is the base)
        const exchangeRates = {
            USD: 1.0,  
            EUR: 0.92,
            GBP: 0.79,
            INR: 83.00,
            JPY: 151.00
        };

        // Function to perform the currency conversion
        function convertCurrency() {
            // 1. Get values
            const amountInput = document.getElementById('amount');
            const fromCurrency = document.getElementById('fromCurrency').value;
            const toCurrency = document.getElementById('toCurrency').value;
            const resultText = document.getElementById('resultText');

            const amount = parseFloat(amountInput.value);

            // 2. Input Validation
            if (isNaN(amount) || amount <= 0) {
                resultText.textContent = "❌ Please enter a valid positive amount.";
                resultText.style.color = "red";
                return;
            }

            // 3. Conversion Logic
            try {
                // Convert 'From' amount to the common base (USD)
                const amountInUSD = amount / exchangeRates[fromCurrency];
                
                // Convert USD amount to the 'To' currency
                const convertedAmount = amountInUSD * exchangeRates[toCurrency];
                
                // 4. Display the result
                const formattedAmount = convertedAmount.toFixed(2);
                
                resultText.textContent = `✅ ${amount} ${fromCurrency} = ${formattedAmount} ${toCurrency}`;
                resultText.style.color = "#333"; // Reset color to dark text

            } catch (error) {
                resultText.textContent = "⚠️ Error: Currency code missing or invalid rate.";
                resultText.style.color = "orange";
            }
        }

        // Attach the function to the button when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            const convertBtn = document.getElementById('convertBtn');
            convertBtn.addEventListener('click', convertCurrency);
        });