import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { Profil } from '../models/espace';

const BASE_URL = '/backend';
const TOKEN_KEY = 'aues_token';
const USER_KEY = 'aues_utilisateur';
const PROFIL_KEY = 'aues_profil';

/**
 * Authentification auprès du backend Spring (JWT) :
 * POST /connexion {"username": <téléphone>, "password": ...} → {"bearer": "..."}
 * puis GET /mon-espace/profil pour connaître le nom et le rôle.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  /** Le backend utilise le numéro de téléphone comme username. */
  login(telephone: string, password: string): Observable<Record<string, string>> {
    const corps = { username: telephone, password: password };
    return this.http.post<Record<string, string>>(BASE_URL + '/connexion', corps);
  }

  /** Stocke le token et le téléphone pour la session. */
  enregistrerSession(bearer: string, telephone: string): void {
    localStorage.setItem(TOKEN_KEY, bearer);
    localStorage.setItem(USER_KEY, telephone);
  }

  /** Récupère le profil (nom, rôle) de l'utilisateur connecté et le garde en session. */
  chargerProfil(): Observable<Profil> {
    return this.http
      .get<Profil>(BASE_URL + '/mon-espace/profil')
      .pipe(tap((profil) => localStorage.setItem(PROFIL_KEY, JSON.stringify(profil))));
  }

  /** Changement de mot de passe de l'utilisateur connecté. */
  changerMotDePasse(ancien: string, nouveau: string): Observable<string> {
    return this.http.post(BASE_URL + '/mon-espace/mot-de-passe', { ancien, nouveau }, { responseType: 'text' });
  }

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  get telephone(): string | null {
    return localStorage.getItem(USER_KEY);
  }

  get profil(): Profil | null {
    const brut = localStorage.getItem(PROFIL_KEY);
    try {
      return brut ? (JSON.parse(brut) as Profil) : null;
    } catch {
      return null;
    }
  }

  estAdmin(): boolean {
    return this.profil?.role === 'ADMINISTRATEUR';
  }

  /** Page d'accueil selon le rôle. */
  get accueil(): string {
    return this.estAdmin() ? '/dashboard' : '/espace/accueil';
  }

  /** Connecté = token présent, non expiré (le JWT du backend dure 30 min). */
  estConnecte(): boolean {
    const token = this.token;
    if (!token) return false;
    try {
      const charge = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (charge.exp && charge.exp * 1000 < Date.now()) {
        this.seDeconnecter();
        return false;
      }
    } catch {
      // Token illisible : on laisse le backend trancher.
    }
    return true;
  }

  seDeconnecter(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(PROFIL_KEY);
  }
}
