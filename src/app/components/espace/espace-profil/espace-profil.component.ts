import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { Profil } from '../../../models/espace';

/** Informations du compte connecté et changement de mot de passe. */
@Component({
  selector: 'app-espace-profil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './espace-profil.component.html',
  styleUrl: '../espace.css',
})
export class EspaceProfilComponent implements OnInit {
  profil: Profil | null = null;
  ancien = '';
  nouveau = '';
  confirmation = '';
  erreur = '';
  succes = '';
  enCours = false;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.profil = this.auth.profil;
    this.auth.chargerProfil().subscribe({ next: (p) => (this.profil = p) });
  }

  changerMotDePasse(): void {
    this.erreur = '';
    this.succes = '';
    if (this.nouveau.length < 6) {
      this.erreur = 'Le nouveau mot de passe doit contenir au moins 6 caractères.';
      return;
    }
    if (this.nouveau !== this.confirmation) {
      this.erreur = 'La confirmation ne correspond pas au nouveau mot de passe.';
      return;
    }
    this.enCours = true;
    this.auth.changerMotDePasse(this.ancien, this.nouveau).subscribe({
      next: () => {
        this.succes = 'Mot de passe modifié. Utilisez-le à votre prochaine connexion.';
        this.ancien = this.nouveau = this.confirmation = '';
        this.enCours = false;
      },
      error: (err) => {
        this.erreur = typeof err.error === 'string' ? err.error : 'Modification impossible.';
        this.enCours = false;
      },
    });
  }
}
