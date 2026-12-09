/** Facture renvoyée par GET /facture/ (FactureDto du backend). */
export interface Facture {
  id: number;
  numero: string;
  dateTrs: string;
  /** yyyy-MM-dd */
  dateEcheance: string;
  /** 'Payee' | 'Impayee' */
  statut: string;
  montant: number;
  montantPaye: number;
  numeroCompteur: string;
}

export const MODES_PAIEMENT = ['Especes', 'OrangeMoney', 'Virement', 'Cheque'] as const;

/** Libellés lisibles des modes de paiement. */
export const LIBELLES_MODES: Record<string, string> = {
  Especes: 'Espèces',
  OrangeMoney: 'Orange Money',
  MobileMoney: 'Mobile Money',
  Virement: 'Virement',
  Cheque: 'Chèque',
};
export const STATUTS_FACTURE = ['Payee', 'Impayee'] as const;
