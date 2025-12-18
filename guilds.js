import fs from "fs";

export default function handler(req, res) {
  let settings = {};
  try { settings = JSON.parse(fs.readFileSync("settings.json")); } catch {}
  const userIds = Object.keys(settings);
  if (!userIds.length) return res.status(401).send({ error: "Not logged in" });

  const guilds = settings[userIds[0]].guilds;
  res.json(guilds);
}
