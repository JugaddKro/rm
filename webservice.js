const express = require('express');

const app = express();
const PORT = 4000;

// Addition Service
app.get('/add/:a/:b', (req, res) => {

    const a = Number(req.params.a);
    const b = Number(req.params.b);

    const result = a + b;

    res.json({
        operation: "Addition",
        number1: a,
        number2: b,
        result: result
    });
});

// Subtraction Service
app.get('/subtract/:a/:b', (req, res) => {

    const a = Number(req.params.a);
    const b = Number(req.params.b);

    const result = a - b;

    res.json({
        operation: "Subtraction",
        number1: a,
        number2: b,
        result: result
    });
});

// Multiplication Service
app.get('/multiply/:a/:b', (req, res) => {

    const a = Number(req.params.a);
    const b = Number(req.params.b);

    const result = a * b;

    res.json({
        operation: "Multiplication",
        number1: a,
        number2: b,
        result: result
    });
});

// Division Service
app.get('/divide/:a/:b', (req, res) => {

    const a = Number(req.params.a);
    const b = Number(req.params.b);

    if (b === 0) {
        return res.status(400).json({
            error: "Division by zero not allowed"
        });
    }

    const result = a / b;

    res.json({
        operation: "Division",
        number1: a,
        number2: b,
        result: result
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Calculator Web Service running on port ${PORT}`);
});