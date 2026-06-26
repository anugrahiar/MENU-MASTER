const express = require("express");
const cors = require("cors");
const http = require("http");
const { WebSocketServer } = require("ws");
const db = require("./database");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);


const wss = new WebSocketServer({ server });

function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) client.send(msg);
  });
}


app.get("/api/dishes", (req, res) => {
  const dishes = db.prepare("SELECT * FROM dishes").all();

  res.json(dishes.map((d) => ({ ...d, isPublished: !!d.isPublished })));
});


app.patch("/api/dishes/:id/toggle", (req, res) => {
  const { id } = req.params;
  const dish = db.prepare("SELECT * FROM dishes WHERE dishId = ?").get(id);
  if (!dish) return res.status(404).json({ error: "Dish not found" });

  const newStatus = dish.isPublished ? 0 : 1;
  db.prepare("UPDATE dishes SET isPublished = ? WHERE dishId = ?").run(newStatus, id);

  const updated = { ...dish, isPublished: !!newStatus };

  broadcast({ type: "DISH_UPDATED", dish: updated });

  res.json(updated);
});

server.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));