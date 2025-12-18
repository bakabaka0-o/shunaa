import fs from "fs";

export default function handler(req, res) {
  let settings = {};
  try { settings = JSON.parse(fs.readFileSync("settings.json")); } catch {}
  const userIds = Object.keys(settings);
  if (!userIds.length) return res.status(401).send({ error: "Not logged in" });

  const user = settings[userIds[0]].user; // أخد أول مستخدم
  res.json({ username: user.username, avatar: `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png` });
}
