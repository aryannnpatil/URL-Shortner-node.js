const express = require("express");
const { connectMongoDB } = require("./connect");
const { log, timeStamp } = require("node:console");
const cookieParser=require("cookie-parser")
const path = require("node:path");
const {restrictToLoggedinUserOnly,checkAuth}=require("./middlewares/auth")

const URL = require("./models/url");


const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const UserRoute= require("./routes/user")

const app = express();
const port = 3000;

connectMongoDB("mongodb://localhost:27017/short-url").then(() =>
  console.log("DB connected!!!!!")
);

app.set("view engine", "ejs");

app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());



// restrictTo(["NORMAL"]
app.use("/", checkAuth,staticRoute);
app.use("/url", restrictToLoggedinUserOnly,urlRoute);
app.use("/user", UserRoute);

app.get('/url/:shortID', async (req, res) => {
  try {
    const shortID = req.params.shortID;
    const entry = await URL.findOneAndUpdate(
      { shortID },
      {
        $push: {
          visitHistory: { timestamp: Date.now() }
        }
      },
      { new: true } // return updated doc
    );

    if (!entry) {
      return res.status(404).send("URL not found");
    }

    res.redirect(entry.redirectUrl);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.listen(port, () => console.log(`Server Started on port ${port}!`));
