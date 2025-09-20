const express = require("express");
const { ConnecttoDB } = require("./connect");
const app = express();
const urlRoute = require("./routes/url");
const port = process.env.PORT;
const URL = require("./models/models");

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});
app.use(express.json());
app.use("/url", urlRoute);

ConnecttoDB(process.env.MONGO_URL).then(() => console.log("mongoDB connected"));

app.use("/:shortID", async (req, res) => {
  const shortID = req.params.shortID;
  const entry = await URL.findOneAndUpdate(
    {
      shortID,
    },
    {
      $push: {
        visithistory: {
          timestamp: Date.now(),
        },
      },
    }
  );
  res.redirect(entry.redirecturl);
});

app.listen(port, () => console.log("server started at PORT", port));
