const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sample data (replace with a database later)
const employees = [
  { id: 1, name: "Priya Sharma", department: "Engineering" },
  { id: 2, name: "Arun Kumar", department: "IT Support" },
  { id: 3, name: "Meena Raj", department: "Human Resources" },
  { id: 4, name: "Karthik Subramanian", department: "Finance" },
];

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

const styles = `
  body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; color: #222; }
  header { background: #2c3e50; color: #fff; padding: 20px 40px; }
  main { max-width: 800px; margin: 30px auto; padding: 0 20px; }
  table { width: 100%; border-collapse: collapse; background: #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,.1); }
  th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #e5e5e5; }
  th { background: #34495e; color: #fff; }
  tr:hover td { background: #f0f4f8; }
  a.button { display: inline-block; margin-top: 20px; padding: 10px 18px;
             background: #3498db; color: #fff; text-decoration: none; border-radius: 4px; }
`;

const page = (title, body) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>${styles}</style>
</head>
<body>
  <header><h1>${title}</h1></header>
  <main>${body}</main>
</body>
</html>`;

// GET / - home page
app.get("/", (req, res) => {
  res.send(
    page(
      "Employee Directory",
      `<p>Welcome! Browse the list of employees below.</p>
       <a class="button" href="/employees">View Employees</a>`
    )
  );
});

// GET /employees - listing page
app.get("/employees", (req, res) => {
  const rows = employees
    .map(
      (e) => `<tr><td>${e.id}</td><td>${escapeHtml(e.name)}</td><td>${escapeHtml(e.department)}</td></tr>`
    )
    .join("");

  res.send(
    page(
      "Employees",
      `<table>
         <thead><tr><th>ID</th><th>Name</th><th>Department</th></tr></thead>
         <tbody>${rows}</tbody>
       </table>
       <a class="button" href="/">Back to Home</a>`
    )
  );
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use((req, res) => {
  res.status(404).send(page("Not Found", `<p>Page not found.</p><a class="button" href="/">Home</a>`));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(page("Error", `<p>Something went wrong.</p>`));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
