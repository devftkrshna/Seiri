import db from "../../db";


export async function getContentsCronologically() {
  const contents = await db.contents.orderBy('createdAt').reverse().toArray();

  return contents || [];
}

export async function getAllContents() {
  const contents = await db.contents.toArray();

  return contents || [];
}

export async function createContent(content) {
  await db.contents.add(content);
}

export async function updateContent(id, updatedFields) {
  await db.contents.update(id, updatedFields);
}

export async function deleteContent(id) {
  await db.contents.delete(id);
}