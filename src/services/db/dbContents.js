import db from "../../db";


export async function getContentsCronologically() {
  const contents = await db.contents.orderBy('createdAt').reverse().toArray();

  return contents || [];
}

export async function getAllContents() {
  const contents = await db.contents.toArray();

  return contents || [];
}
