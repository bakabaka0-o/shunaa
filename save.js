import fs from "fs";

export default function handler(req, res) {
  let settings = {};
  try { settings = JSON.parse(fs.readFileSync("settings.json")); } catch {}
  const data = req.body;

  if (!data.guild_id) return res.status(400).send({ error: "No guild_id provided" });
  settings[data.guild_id] = data;

  fs.writeFileSync("settings.json", JSON.stringify(settings, null, 2));
  res.json({ success: true });
}
