import db from "../../db";


export async function getAllQuickLinks(orderBy = 'order') {
  const quickLinks = await db.quickLinks.orderBy(orderBy).toArray();

  return quickLinks || [];
}
