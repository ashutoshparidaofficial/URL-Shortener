const express = require("express");
const { Generate_Url } = require("../controllers/url");

const router = express.Router();

router.post("/", Generate_Url);

module.exports = router;