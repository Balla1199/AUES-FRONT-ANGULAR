import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { MonCompteur, MonReleve, PaiementOrangeMoney, ResumeClient, StatutOrangeMoney } from '../models/espace';
import { Facture } from '../models/facture';
import { Payement } from '../models/payement';

const BASE_URL = '/backend/mon-espace';

/** Espace personnel : uniquement les données de l'utilisateur connecté. */
@Injectable({ providedIn: 'root' })
export class EspaceService {
  constructor(private http: HttpClient) {}

  resume(): Observable<ResumeClient> {
    return this.http.get<ResumeClient>(BASE_URL + '/resume');
  }

  compteurs(): Observable<MonCompteur[]> {
    return this.http.get<MonCompteur[]>(BASE_URL + '/compteurs');
  }

  releves(): Observable<MonReleve[]> {
    return this.http.get<MonReleve[]>(BASE_URL + '/releves');
  }

  factures(): Observable<Facture[]> {
    return this.http.get<Facture[]>(BASE_URL + '/factures');
  }

  payements(): Observable<Payement[]> {
    return this.http.get<Payement[]>(BASE_URL + '/payements');
  }

  facture(id: number): Observable<Facture> {
    return this.http.get<Facture>(BASE_URL + '/factures/' + id);
  }

  /** Démarre un paiement Orange Money : renvoie l'URL de la page Orange. */
  payerOrangeMoney(idFacture: number, montant: number, urlRetour: string): Observable<PaiementOrangeMoney> {
    return this.http.post<PaiementOrangeMoney>(BASE_URL + '/factures/' + idFacture + '/orange-money', {
      montant,
      urlRetour,
    });
  }

  /** Statut d'un paiement Orange Money (INITIEE, REUSSIE, ECHOUEE, EXPIREE). */
  statutOrangeMoney(orderId: string): Observable<StatutOrangeMoney> {
    return this.http.get<StatutOrangeMoney>(BASE_URL + '/orange-money/' + orderId);
  }
}
