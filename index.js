import express from "express";
import fetch from "node-fetch";
import * as cheerio from "cheerio";

const app = express();

app.get("/parse", async (req, res) => {
  const url = req.query.url;

  if (!url) {
    return res.json({ error: "no url" });
  }

  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0"
    }
  });

  const html = await response.text();
  const $ = cheerio.load(html);

  const title =
    $('meta[property="og:title"]').attr("content");

  const price =
    $('meta[name="twitter:data1"]').attr("content");

  res.json({ title, price });
});

app.listen(3000, () => {
  console.log("running");
});
