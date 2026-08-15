const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function Generate_Url(req, res) {
    const body = req.body;

    if (!body.url) {
        return res.status(400).render("home", {
            error: "URL is required",
        });
    }

    const shortID = nanoid(8);

    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.render("home", {
        id: shortID,
    });
}

module.exports = {
    Generate_Url,
};