const Database = require("better-sqlite3");
const db = new Database("dishes.db");


db.exec(`
  CREATE TABLE IF NOT EXISTS dishes (
    dishId TEXT PRIMARY KEY,
    dishName TEXT NOT NULL,
    imageUrl TEXT,
    isPublished INTEGER DEFAULT 1
  )
`);


const count = db.prepare("SELECT COUNT(*) as c FROM dishes").get().c;
if (count === 0) {
  const insert = db.prepare(
    "INSERT INTO dishes (dishId, dishName, imageUrl, isPublished) VALUES (?, ?, ?, ?)"
  );
  const dishes = [
   { dishId: "1", dishName: "Margherita Pizza", imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400", isPublished: 1 },
{ dishId: "2", dishName: "Spaghetti Carbonara", imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400", isPublished: 1 },
{ dishId: "3", dishName: "Caesar Salad", imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400", isPublished: 0 },
{ dishId: "4", dishName: "Beef Burger", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", isPublished: 1 },
{ dishId: "5", dishName: "Chicken Tikka", imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400", isPublished: 1 },
  ];
  for (const d of dishes) insert.run(d.dishId, d.dishName, d.imageUrl, d.isPublished);
  console.log("✅ Database seeded.");
}

module.exports = db;