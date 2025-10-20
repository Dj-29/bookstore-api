const express = require("express");
const cors = require("cors");
const { mongoose } = require("mongoose");
const app = express();

app.use(express.json());
app.use(cors());

const PORT = 8080;

const BookSchema = {
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
  },
  author: {
    type: String,
    required: [true, "Author is required"],
    trim: true,
  },
  type: {
    type: String,
    required: [true, "Type of book is required"],
    trim: true,
  },

  publishedDate: Date,
  price: Number,
};
//connect to the data base

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/books  ");
    console.log("connect to DB");
  } catch (e) {
    console.log(e);
    process.exit(1);
  }
};

connectDB();

// create model
const Book = mongoose.model("Book", new mongoose.Schema(BookSchema));
const Client = mongoose.model(
  "Client",
  new mongoose.Schema({}, { strict: false })
);
// create routes

app.post("/books", async (req, res) => {
  console.log("first", req.body);
  try {
    const book = new Book(req.body);
    await book.save();
    res.json(book).status(201);
  } catch (e) {
    console.log(e);
    res.status(301).json({ status: "error", error: e });
  }
});

app.get("/books", async (req, res) => {
  console.log("first", req.body);
  try {
    const id = req.params.id;
    await Book.find();
    res.json(book).status(201);
  } catch (e) {
    console.log(e);
    res.status(301).json({ status: "error", error: e });
  }
});

app.listen(PORT, () => console.log("your app is running in port:", PORT));
