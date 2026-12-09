import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Utilisateur, UtilisateurInscription } from '../models/utilisateur';

const BASE_URL = '/backend';

/** Utilisateurs (endpoints de l'équipe : /afficher, /inscrire). */
@Injectable({ providedIn: 'root' })
export class UtilisateurService {
  constructor(private http: HttpClient) {}

  /** GET /afficher — note : ce endpoint n'est PAS préfixé par /utilisateur. */
  tous(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(BASE_URL + '/afficher');
  }

  /** POST /inscrire (réservé aux administrateurs côté backend). */
  inscrire(dto: UtilisateurInscription): Observable<string> {
    // Le backend répond en texte brut : sans responseType 'text', un succès passait en erreur.
    return this.http.post(BASE_URL + '/inscrire', dto, { responseType: 'text' });
  }

  /** PUT /utilisateurs/{id} : nom, adresse, téléphone, rôle, compteur à rattacher. */
  modifier(id: number, dto: Partial<UtilisateurInscription>): Observable<string> {
    return this.http.put(BASE_URL + '/utilisateurs/' + id, dto, { responseType: 'text' });
  }

  /** DELETE /utilisateurs/{id} : ses compteurs sont conservés et désactivés. */
  supprimer(id: number): Observable<string> {
    return this.http.delete(BASE_URL + '/utilisateurs/' + id, { responseType: 'text' });
  }
}
