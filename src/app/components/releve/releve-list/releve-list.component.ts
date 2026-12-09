import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReleveService } from '../../../services/releve.service';
import { Releve } from '../../../models/releve';

@Component({
  selector: 'app-releve-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './releve-list.component.html',
  styleUrl: './releve-list.component.css',
})
export class ReleveListComponent implements OnInit {
  releves: Releve[] = [];
  erreur = '';
  succes = '';
  /** Relevé en cours de correction. */
  enCorrection: Releve | null = null;
  nouvelIndex = 0;
  nouveauTarif = 0;

  constructor(private service: ReleveService) {}

  ngOnInit(): void {
    this.charger();
  }

  supprimer(releve: Releve): void {
    if (!confirm('Supprimer le relevé n° ' + releve.id + ' ?')) return;
    this.erreur = '';
    this.service.supprimer(releve.id).subscribe({
      next: () => this.charger(),
      error: () =>
        (this.erreur = 'Suppression impossible : une facture est déjà liée à ce relevé.'),
    });
  }

  ouvrirCorrection(releve: Releve): void {
    this.erreur = '';
    this.succes = '';
    this.enCorrection = releve;
    this.nouvelIndex = this.indexReleve(releve);
    this.nouveauTarif = releve.tarif;
  }

  /** Le backend renvoie « ValLorsRelev » et/ou « valLorsRelev » selon la sérialisation. */
  indexReleve(releve: Releve): number {
    return (releve as any).valLorsRelev ?? (releve as any).ValLorsRelev ?? 0;
  }

  corriger(): void {
    if (!this.enCorrection) return;
    this.service
      .corriger(this.enCorrection.id, { valLorsRelev: Number(this.nouvelIndex), tarif: Number(this.nouveauTarif) })
      .subscribe({
        next: (message) => {
          this.succes = message;
          this.enCorrection = null;
          this.charger();
        },
        error: (err) => (this.erreur = typeof err.error === 'string' ? err.error : 'Correction impossible.'),
      });
  }

  private charger(): void {
    this.service.toutes().subscribe({
      next: (releves) => (this.releves = releves),
      error: () => (this.erreur = 'Impossible de charger les relevés.'),
    });
  }
}
