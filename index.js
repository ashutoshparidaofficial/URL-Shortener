const express = require("express");
const path = require("path");
const URL = require("./models/url");
const urlRoute = require("./routes/url");
const { connectMongoDB } = require("./connect");

const app = express();
const PORT = 8001;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use("/url", urlRoute);

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/url/:shortId", async (req, res) => {
    try {
        const shortId = req.params.shortId;

        const entry = await URL.findOneAndUpdate(
            { shortId: shortId },
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now(),
                    },
                },
            }
        );

        if (!entry) {
            return res.status(404).send("Short URL not found");
        }

        return res.redirect(entry.redirectURL);
    } catch (error) {
        console.error(error);
        return res.status(500).send("Something went wrong");
    }
});

// Connect MongoDB first, then start server
connectMongoDB("mongodb://127.0.0.1:27017/short-url")
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(PORT, () => {
            console.log(`Server started at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error);
    });