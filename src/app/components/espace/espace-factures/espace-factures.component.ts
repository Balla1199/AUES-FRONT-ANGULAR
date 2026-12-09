import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EspaceService } from '../../../services/espace.service';
import { Facture } from '../../../models/facture';
import { enFrancs } from '../format';

/** Factures du client, avec paiement en ligne (Mobile Money par défaut). */
@Component({
  selector: 'app-espace-factures',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './espace-factures.component.html',
  styleUrl: '../espace.css',
})
export class EspaceFacturesComponent implements OnInit {
  factures: Facture[] = [];
  enPaiement: Facture | null = null;
  montant = 0;
  mode = 'MobileMoney';
  erreur = '';
  succes = '';
  enCours = false;
  enFrancs = enFrancs;
  private aOuvrir: number | null = null;

  constructor(private service: EspaceService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('payer');
    this.aOuvrir = id ? Number(id) : null;
    this.charger();
  }

  reste(f: Facture): number {
    return Number(f.montant) - Number(f.montantPaye);
  }

  ouvrir(f: Facture): void {
    this.erreur = '';
    this.succes = '';
    this.enPaiement = f;
    this.montant = this.reste(f);
  }

  payer(): void {
    if (!this.enPaiement) return;
    const reste = this.reste(this.enPaiement);
    if (!(this.montant > 0) || this.montant > reste) {
      this.erreur = 'Le montant doit être compris entre 1 et ' + enFrancs(reste) + '.';
      return;
    }
    this.enCours = true;
    this.erreur = '';
    this.service.payer(this.enPaiement.id, this.montant, this.mode).subscribe({
      next: () => {
        this.succes = 'Paiement de ' + enFrancs(this.montant) + ' enregistré pour la facture ' + this.enPaiement!.numero + '.';
        this.enPaiement = null;
        this.enCours = false;
        this.charger();
      },
      error: (err) => {
        this.enCours = false;
        this.erreur = typeof err.error === 'string' ? err.error : 'Le paiement a échoué.';
      },
    });
  }

  private charger(): void {
    this.service.factures().subscribe({
      next: (factures) => {
        this.factures = factures;
        if (this.aOuvrir !== null) {
          const f = factures.find((x) => x.id === this.aOuvrir && x.statut === 'Impayee');
          if (f) this.ouvrir(f);
          this.aOuvrir = null;
        }
      },
      error: () => (this.erreur = 'Impossible de charger vos factures.'),
    });
  }
}
