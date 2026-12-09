import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from './services/auth.service';

/** Redirige vers /login tant qu'aucun token JWT valide n'est en session. */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.estConnecte() ? true : inject(Router).createUrlTree(['/login']);
};

/** Pages de gestion : réservées aux administrateurs ; un client est renvoyé vers son espace. */
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.estConnecte()) return router.createUrlTree(['/login']);
  return auth.estAdmin() ? true : router.createUrlTree(['/espace/accueil']);
};
