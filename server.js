const express = require("express");
const fs = require("fs").promises;
const app = express();
const PORT = 3000;


// 2nd Step- Callback!
app.get('/callback', (req, res) => {
    setTimeout(() => {
        res.json({ id: 1, name: "Sana Shirzad" });
    }, 1000);
});


// 3rd Step- Promise!
app.get("/promise", (req, res) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 2, name: "Sana Shirzad" });
    }, 1000);
  })
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json({ error: "Promise Failed" }));
});


// 4th Step- async/await!
app.get("/async", async (req, res) => {
  try {
    const getData = () => new Promise((resolve) => {
        setTimeout(() => {
          resolve({ id: 3, name: "Sana Shirzad" });
        }, 1000);
      });

    const data = await getData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Async/Await Failed" });
  }
});


// 5th Step- File read!
app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("sample.txt", "utf-8");
    res.json({ fileContent: content });
  } catch (err) {
    res.status(500).json({ error: "Unable to read the file" });
  }
});


// 6th Step- Chain!
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(1000);
    steps.push("Login Complete");

    await simulateDelay(1000);
    steps.push("Fetched user data");

    await simulateDelay(1000);
    steps.push("Rendered UI");

    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify({ steps }, null, 2));
  } catch (err) {
    res.status(500).json({ error: "Chain Failed" });
  }
});


app.listen(PORT, () => {
  console.log(` The Server is running at http://localhost:${PORT}`);
});
