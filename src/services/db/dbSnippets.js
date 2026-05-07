import db from "../../db";

export async function getAllSnippetsByRecentlyCreated() {
  const snippets = await db.snippets.orderBy('createdAt').reverse().toArray();

  return snippets || [];
}

export async function createSnippet(snippet) {
  await db.snippets.add(snippet);
}

export async function updateSnippet(id, updatedFields) {
  await db.snippets.update(id, updatedFields);
}

export async function deleteSnippet(id) {
  await db.snippets.delete(id);
}