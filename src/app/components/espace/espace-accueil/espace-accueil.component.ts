import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EspaceService } from '../../../services/espace.service';
import { AuthService } from '../../../services/auth.service';
import { MonCompteur, ResumeClient } from '../../../models/espace';
import { Facture } from '../../../models/facture';
import { enFrancs } from '../format';

/** Accueil du client : chiffres clés, ses compteurs et ses factures à régler. */
@Component({
  selector: 'app-espace-accueil',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './espace-accueil.component.html',
  styleUrl: '../espace.css',
})
export class EspaceAccueilComponent implements OnInit {
  resume: ResumeClient | null = null;
  compteurs: MonCompteur[] = [];
  aRegler: Facture[] = [];
  erreur = '';
  enFrancs = enFrancs;

  constructor(private service: EspaceService, private auth: AuthService) {}

  get nom(): string {
    return this.auth.profil?.nom || '';
  }

  ngOnInit(): void {
    const echec = () => (this.erreur = 'Impossible de charger vos informations.');
    this.service.resume().subscribe({ next: (r) => (this.resume = r), error: echec });
    this.service.compteurs().subscribe({ next: (c) => (this.compteurs = c), error: echec });
    this.service.factures().subscribe({
      next: (f) => (this.aRegler = f.filter((x) => x.statut === 'Impayee')),
      error: echec,
    });
  }
}
