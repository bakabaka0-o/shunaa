import axios from "axios";
import fs from "fs";

export default async function handler(req, res) {
  const code = req.query.code;
  if (!code) return res.status(400).send("No code provided");

  const params = new URLSearchParams();
  params.append("client_id", process.env.CLIENT_ID);
  params.append("client_secret", process.env.CLIENT_SECRET);
  params.append("grant_type", "authorization_code");
  params.append("code", code);
  params.append("redirect_uri", process.env.REDIRECT_URI);
  params.append("scope", "identify guilds");

  try {
    const tokenRes = await axios.post("https://discord.com/api/oauth2/token", params, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    });

    const token = tokenRes.data.access_token;
    const userRes = await axios.get("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const guildsRes = await axios.get("https://discord.com/api/users/@me/guilds", {
      headers: { Authorization: `Bearer ${token}` }
    });

    // حفظ مؤقت في settings.json
    let settings = {};
    try { settings = JSON.parse(fs.readFileSync("settings.json")); } catch {}
    settings[userRes.data.id] = { user: userRes.data, guilds: guildsRes.data };
    fs.writeFileSync("settings.json", JSON.stringify(settings, null, 2));

    res.redirect("/");
  } catch (e) {
    console.error(e);
    res.status(500).send("Error logging in");
  }
}
