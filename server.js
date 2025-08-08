const express = require('express');
const request = require('request');
const app = express();

app.use(express.json());

app.post('/jeebly-rates', (req, res) => {
    const { rate } = req.body; // Extract rate from body
    const { origin, destination, items } = rate; // Destructure origin, destination, items from rate
    let weight = 0;
    items.forEach(item => {
        weight += item.grams / 1000; // Convert grams to kg
    });
    let rateAmount = 18; // Base rate for 0-5 kg
    if (weight > 5 && weight <= 20) {
        rateAmount += (weight - 5) * 2; // 2 AED per kg above 5 kg
    } else if (weight > 20) {
        weight = 20; // Cap at 20 kg
        rateAmount += (weight - 5) * 2;
    }
    res.json({
        rates: [{
            service_name: "Jeebly Next Day Delivery",
            service_code: "JEELYNDD",
            total_price: (rateAmount * 100).toFixed(0), // Convert to cents for Shopify
            currency: "AED",
            min_delivery_date: new Date().toISOString().split('T')[0],
            max_delivery_date: new Date(Date.now() + 86400000).toISOString().split('T')[0] // Next day
        }]
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));