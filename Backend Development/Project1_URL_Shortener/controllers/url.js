import shortid from "shortid";
import { Url } from "../Models/URL.js";
export const createdShortUrl = async (req, res) => {
  const longUrl = req.body.longUrl;
  const shortCode = shortid.generate();
  const shortUrl = `http://localhost:3000/${shortCode}`;
  const newUrl = new Url({
    shortCode,
    longUrl,
  });
  await newUrl.save();
  console.log("short saved", newUrl);
  res.render("index.ejs", { shortUrl });
};
export const getOriginalUrl = async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });

    if (!url) {
      return res.send("URL not found");
    }

    res.redirect(url.longUrl);
  } catch (error) {
    res.send("Error redirecting");
  }
};
