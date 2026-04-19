const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

const USERS_FILE = path.join(__dirname, 'users.txt');

app.use(express.static(__dirname)); // Serve HTML/CSS/JS as static files
app.use(bodyParser.json());

// Helper to read users as array of { name, email, password }
function readUsers() {
    if (!fs.existsSync(USERS_FILE)) return [];
    const lines = fs.readFileSync(USERS_FILE, 'utf8').split('\n').filter(Boolean);
    return lines.map(line => {
        const [name, email, password] = line.split(',');
        return { name, email, password };
    });
}

// Signup route
app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    const users = readUsers();
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Email already registered' });
    }
    fs.appendFileSync(USERS_FILE, `${name},${email},${password}\n`);
    res.json({ message: 'Signup successful' });
});

// Login route
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ message: 'Login successful', name: user.name });
    } else {
        res.status(400).json({ message: 'Invalid email or password' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
