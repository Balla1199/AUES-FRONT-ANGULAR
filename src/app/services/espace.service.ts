import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { MonCompteur, MonReleve, ResumeClient } from '../models/espace';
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

  payer(idFacture: number, montant: number, mode: string): Observable<Payement> {
    return this.http.post<Payement>(BASE_URL + '/factures/' + idFacture + '/payer', { montant, mode });
  }
}
