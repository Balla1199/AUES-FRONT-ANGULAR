import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UtilisateurService } from '../../../services/utilisateur.service';
import { AuthService } from '../../../services/auth.service';
import { Utilisateur } from '../../../models/utilisateur';

@Component({
  selector: 'app-utilisateur-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './utilisateur-list.component.html',
  styleUrl: './utilisateur-list.component.css',
})
export class UtilisateurListComponent implements OnInit {
  utilisateurs: Utilisateur[] = [];
  erreur = '';
  succes = '';

  constructor(private service: UtilisateurService, private auth: AuthService) {}

  ngOnInit(): void {
    this.charger();
  }

  estMoi(u: Utilisateur): boolean {
    return u.telephone === this.auth.profil?.telephone;
  }

  compteurs(u: Utilisateur): string {
    return (u.compteurs || []).map((c) => c.code).join(', ') || '—';
  }

  supprimer(u: Utilisateur): void {
    if (!confirm('Supprimer ' + u.nom + ' ? Ses compteurs seront conservés mais désactivés.')) return;
    this.erreur = '';
    this.succes = '';
    this.service.supprimer(u.id).subscribe({
      next: (message) => {
        this.succes = message;
        this.charger();
      },
      error: (err) => (this.erreur = typeof err.error === 'string' ? err.error : 'Suppression impossible.'),
    });
  }

  private charger(): void {
    this.service.tous().subscribe({
      next: (utilisateurs) => (this.utilisateurs = utilisateurs),
      error: () => (this.erreur = 'Impossible de charger les utilisateurs.'),
    });
  }
}
