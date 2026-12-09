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
