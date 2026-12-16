const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

const employees = [
  { name: 'Priya Raman', department: 'Engineering' },
  { name: 'Arjun Kumar', department: 'IT Support' },
  { name: 'Fathima Noor', department: 'Human Resources' },
  { name: 'David Joseph', department: 'Finance' },
];

const page = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; color: #1c2b36; background: #f5f8fa; }
    h1 { color: #0b5c75; }
    nav a { margin-right: 1rem; color: #0b5c75; }
    table { width: 100%; border-collapse: collapse; background: #fff; }
    th, td { padding: 0.75rem; text-align: left; border-bottom: 1px solid #d5e0e6; }
    th { background: #0b5c75; color: #fff; }
  </style>
</head>
<body>
  <nav><a href="/">Home</a><a href="/employees">Employees</a></nav>
  <h1>${title}</h1>
  ${body}
</body>
</html>`;

app.get('/', (req, res) => {
  res.send(page('Employee Directory', '<p>Find your colleagues and their departments on the <a href="/employees">employee list</a>.</p>'));
});

app.get('/employees', (req, res) => {
  const rows = employees
    .map((e) => `<tr><td>${e.name}</td><td>${e.department}</td></tr>`)
    .join('');
  res.send(page('Employees', `<table><thead><tr><th>Name</th><th>Department</th></tr></thead><tbody>${rows}</tbody></table>`));
});

app.listen(PORT, () => console.log(`Employee Directory running on http://localhost:${PORT}`));
