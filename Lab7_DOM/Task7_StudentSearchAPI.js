const express = require("express");

const app = express();
const PORT = 3001;

const students = [
  { id: 1, name: "Ali", semester: 5 },
  { id: 2, name: "Ayesha", semester: 6 },
  { id: 3, name: "Hassan", semester: 4 },
  { id: 4, name: "Ali Raza", semester: 7 }
];

function normalize(v) {
  return String(v || "").toLowerCase().trim();
}

app.get("/students", (req, res) => {
  const qName = normalize(req.query.name);
  if (!qName) return res.json(students);

  const matches = students.filter((s) => normalize(s.name).includes(qName));
  if (matches.length === 0) return res.status(404).send("No student found");
  res.json(matches);
});

app.listen(PORT, () => {
  console.log(`Task7 server running on http://localhost:${PORT}`);
  console.log("Routes:");
  console.log("  GET /students");
  console.log("  GET /students?name=Ali");
});

