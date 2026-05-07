import db from "../../db";


export async function getSetting(key) {
  const setting = await db.settings.get(key);

  return setting ? setting : null;
}

export async function setSetting(key, value) {
  await db.settings.put({ key, value });
}