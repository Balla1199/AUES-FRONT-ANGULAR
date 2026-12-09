import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Compteur } from '../models/compteur';

const BASE_URL = '/backend';

/** Compteurs (endpoints de l'équipe : /compteur). */
@Injectable({ providedIn: 'root' })
export class CompteurService {
  constructor(private http: HttpClient) {}

  toutes(): Observable<Compteur[]> {
    return this.http.get<Compteur[]>(BASE_URL + '/compteur');
  }

  /** POST /compteur {code, cpteurChiffre, statut} */
  ajouter(dto: { code: string; cpteurChiffre: number; statut: string }): Observable<string> {
    return this.http.post(BASE_URL + '/compteur', dto, { responseType: 'text' });
  }

  chercher(id: number): Observable<Compteur> {
    return this.http.get<Compteur>(BASE_URL + '/compteur/' + id);
  }

  /** PUT /compteur/{id} : le backend ne met à jour que le code et le statut. */
  modifier(id: number, dto: { code: string; statut: string }): Observable<string> {
    return this.http.put(BASE_URL + '/compteur/' + id, dto, { responseType: 'text' });
  }

  supprimer(id: number): Observable<string> {
    return this.http.delete(BASE_URL + '/compteur/' + id, { responseType: 'text' });
  }
}
