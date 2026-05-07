import db from "../../db";


export async function getFormulasCronologically() {
  const formulas = await db.formulas.orderBy('createdAt').reverse().toArray();

  return formulas || [];
}

export async function updateFormula(id, updatedFields) {
  await db.formulas.update(id, updatedFields);
}

export async function createFormula(formula) {
  await db.formulas.add(formula);
}

export async function deleteFormula(id) {
  await db.formulas.delete(id);
}