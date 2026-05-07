import db from "../../db";


export async function getAllQuickLinks(orderBy = 'order') {
  const quickLinks = await db.quickLinks.orderBy(orderBy).toArray();

  return quickLinks || [];
}

export async function getQuickLinksCount() {
  const count = await db.quickLinks.count();

  return count || 0;
}

export async function createQuickLink(quickLink) {
  await db.quickLinks.add(quickLink);
}

export async function updateQuickLink(id, updatedFields) {
  await db.quickLinks.update(id, updatedFields);
}

export async function deleteQuickLink(id) {
  await db.quickLinks.delete(id);
}