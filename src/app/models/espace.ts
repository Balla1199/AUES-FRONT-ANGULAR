/** Données de l'espace personnel (GET /mon-espace/...). */
export interface Profil {
  id: number;
  nom: string;
  telephone: string;
  adresse: string;
  role: 'ADMINISTRATEUR' | 'CLIENT';
}

export interface ResumeClient {
  nbCompteurs: number;
  consommationTotale: number;
  nbFactures: number;
  nbFacturesImpayees: number;
  montantImpaye: number;
  montantPaye: number;
}

export interface MonCompteur {
  id: number;
  code: string;
  valeur: number;
  statut: 'Active' | 'Inactive';
}

export interface MonReleve {
  id: number;
  date: string;
  numeroCompteur: string;
  valeur: number;
  unites: number;
  tarif: number;
}

export interface PaiementOrangeMoney {
  orderId: string;
  paymentUrl: string;
  /** true tant que le backend est en mode simulation (pas de vrai débit). */
  simulation: boolean;
}

export interface StatutOrangeMoney {
  orderId: string;
  statut: 'INITIEE' | 'REUSSIE' | 'ECHOUEE' | 'EXPIREE';
  montant: number;
  facture: string;
}
