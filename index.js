import express from 'express';
import { MongoClient } from 'mongodb';
import 'dotenv/config';
import cors from 'cors'
const app = express();

app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;
const client = new MongoClient(process.env.MONGODB_URI);


export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
connectToMongoDB();


const mongoClient= await connectToMongoDB();

const db = mongoClient.db("pizzahub");
const pizzaCollection = db.collection("pizzaCollection");

// Test route
app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// API route
app.get("/api/hello", (req, res) => {
  res.json({
    success: true,
    message: "Hello from Express server!",
  });
});

app.get("/pizzaCollection", async(req, res) => {
  const result = await pizzaCollection.find().toArray();
  res.send(result);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});