import db from "../../db";


export async function getFormulasCronologically() {
  const formulas = await db.formulas.orderBy('createdAt').reverse().toArray();

  return formulas || [];
}