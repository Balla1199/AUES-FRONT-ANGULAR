import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EspaceService } from '../../../services/espace.service';
import { Payement } from '../../../models/payement';
import { Facture } from '../../../models/facture';
import { enFrancs } from '../format';

/** Historique des paiements du client. */
@Component({
  selector: 'app-espace-paiements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './espace-paiements.component.html',
  styleUrl: '../espace.css',
})
export class EspacePaiementsComponent implements OnInit {
  payements: Payement[] = [];
  numeros = new Map<number, string>();
  erreur = '';
  enFrancs = enFrancs;

  readonly libellesModes: Record<string, string> = {
    Especes: 'Espèces',
    OrangeMoney: 'Orange Money',
    MobileMoney: 'Mobile Money',
    Virement: 'Virement',
    Cheque: 'Chèque',
  };

  constructor(private service: EspaceService) {}

  ngOnInit(): void {
    this.service.factures().subscribe({
      next: (f: Facture[]) => f.forEach((x) => this.numeros.set(x.id, x.numero)),
    });
    this.service.payements().subscribe({
      next: (p) => (this.payements = p),
      error: () => (this.erreur = 'Impossible de charger vos paiements.'),
    });
  }
}
