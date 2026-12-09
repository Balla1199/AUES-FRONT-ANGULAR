/** Formatage commun des montants en francs CFA (ex. 3 758 FCFA). */
export function enFrancs(montant: number | null | undefined): string {
  return Math.round(Number(montant ?? 0)).toLocaleString('fr-FR') + ' FCFA';
}
