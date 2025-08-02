const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
  secret: 'food-secret-key',
  resave: false,
  saveUninitialized: false
}));

// Dummy user storage
const users = [];

// Auth middleware
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next();
  }
  res.redirect('/login.html');
}

// Routes
app.post('/signup', (req, res) => {
  const { email, password } = req.body;
  const exists = users.find(user => user.email === email);
  if (exists) return res.send('User already exists. <a href="/signup.html">Go back</a>');

  users.push({ email, password });
  res.send('Signup successful! <a href="/login.html">Login here</a>');
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    req.session.user = user;
    res.redirect('/index.html');
  } else {
    res.send('Invalid credentials. <a href="/login.html">Try again</a>');
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login.html');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
