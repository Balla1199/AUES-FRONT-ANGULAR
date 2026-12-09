import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importation des composants
import { UtilisateurFormComponent } from './components/utilisateur/utilisateur-form/utilisateur-form.component';
import { UtilisateurListComponent } from './components/utilisateur/utilisateur-list/utilisateur-list.component';
import { CompteurFormComponent } from './components/compteur/compteur-form/compteur-form.component';
import { CompteurListComponent } from './components/compteur/compteur-list/compteur-list.component';
import { PayementFormComponent } from './components/payement/payement-form/payement-form.component';
import { PayementListComponent } from './components/payement/payement-list/payement-list.component';
import { FactureListComponent } from './components/facture/facture-list/facture-list.component';
import { ReleveFormComponent } from './components/releve/releve-form/releve-form.component';
import { ReleveListComponent } from './components/releve/releve-list/releve-list.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { adminGuard, authGuard } from './auth.guard';
import { FactureImpressionComponent } from './components/facture/facture-impression/facture-impression.component';
import { EspaceAccueilComponent } from './components/espace/espace-accueil/espace-accueil.component';
import { EspaceRelevesComponent } from './components/espace/espace-releves/espace-releves.component';
import { EspaceFacturesComponent } from './components/espace/espace-factures/espace-factures.component';
import { EspacePaiementsComponent } from './components/espace/espace-paiements/espace-paiements.component';
import { EspaceProfilComponent } from './components/espace/espace-profil/espace-profil.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [adminGuard] },
  { path: 'utilisateur/add', component: UtilisateurFormComponent, canActivate: [adminGuard] },
  { path: 'utilisateur/edit/:id', component: UtilisateurFormComponent, canActivate: [adminGuard] },
  { path: 'utilisateur/list', component: UtilisateurListComponent, canActivate: [adminGuard] },
  { path: 'compteur/add', component: CompteurFormComponent, canActivate: [adminGuard] },
  { path: 'compteur/edit/:id', component: CompteurFormComponent, canActivate: [adminGuard] },
  { path: 'compteur/list', component: CompteurListComponent, canActivate: [adminGuard] },
  { path: 'payement/add', component: PayementFormComponent, canActivate: [adminGuard] },
  { path: 'payement/list', component: PayementListComponent, canActivate: [adminGuard] },
  { path: 'facture/imprimer/:id', component: FactureImpressionComponent, canActivate: [adminGuard] },
  { path: 'facture/list', component: FactureListComponent, canActivate: [adminGuard] },
  { path: 'releve/add', component: ReleveFormComponent, canActivate: [adminGuard] },
  { path: 'releve/list', component: ReleveListComponent, canActivate: [adminGuard] },
  // Espace abonné (client) : ses propres données uniquement
  { path: 'espace/accueil', component: EspaceAccueilComponent, canActivate: [authGuard] },
  { path: 'espace/consommation', component: EspaceRelevesComponent, canActivate: [authGuard] },
  { path: 'espace/factures', component: EspaceFacturesComponent, canActivate: [authGuard] },
  { path: 'espace/factures/:id/imprimer', component: FactureImpressionComponent, canActivate: [authGuard], data: { abonne: true } },
  { path: 'espace/paiements', component: EspacePaiementsComponent, canActivate: [authGuard] },
  { path: 'espace/profil', component: EspaceProfilComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // Page par défaut : Login
  { path: '**', redirectTo: 'login' } // Redirection pour les routes non trouvées
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
