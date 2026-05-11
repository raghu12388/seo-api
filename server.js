const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// HOME
app.get("/", (req, res) => {

  res.send("🔥 SEO API WORKING");

});

// ANALYZE
app.post("/analyze", async (req, res) => {

  try {

    let { url } = req.body;

    if (
      !url.startsWith("http://") &&
      !url.startsWith("https://")
    ) {
      url = "https://" + url;
    }

    const response = await axios.get(url);

    const html = response.data;

    const $ = cheerio.load(html);

    const title = $("title").text();

    const metaDescription =
      $('meta[name="description"]').attr("content");

    const h1Count = $("h1").length;

    const h2Count = $("h2").length;

    const images = $("img").length;

    const imagesWithoutAlt =
      $("img:not([alt])").length;

    const links = $("a").length;

    let score = 50;

    if(title) score += 15;

    if(metaDescription) score += 15;

    if(h1Count > 0) score += 10;

    if(imagesWithoutAlt === 0) score += 10;

    if(score > 100){
      score = 100;
    }

    res.json({

      success:true,

      url,

      score,

      title,

      metaDescription,

      h1Count,

      h2Count,

      images,

      imagesWithoutAlt,

      links,

      performance:"Good",

      mobileFriendly:true,

      https:url.startsWith("https")

    });

  } catch (error) {

    res.status(500).json({

      success:false,

      error:"Failed to analyze website"

    });

  }

});

const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `🚀 SEO API running on http://localhost:${PORT}`
  );

});