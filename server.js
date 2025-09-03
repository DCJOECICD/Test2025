const express = require('express');
const app = express();
const path = require('path');

const API_KEY = "12345"; // ❌ Hardcoded secret

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// ❌ No input validation, no auth
app.post('/api/count', (req, res) => {
    const { start, end } = req.body;
    let result = [];

    for (let i = start; i <= end; i++) {
        result.push(i);
    }

    res.send({
        message: `Counting from ${start} to ${end}`,
        result
    });
});

app.listen(3000, () => {
    console.log('🚀 Server running on http://localhost:3000');
});
