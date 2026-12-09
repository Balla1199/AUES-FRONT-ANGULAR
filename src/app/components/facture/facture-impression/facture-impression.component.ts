import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Facture } from '../../../models/facture';
import { FactureService } from '../../../services/facture.service';
import { EspaceService } from '../../../services/espace.service';
import { enFrancs } from '../../espace/format';

/**
 * Facture imprimable (bouton « Imprimer / PDF » du navigateur).
 * Route admin : /facture/imprimer/:id — route abonné : /espace/factures/:id/imprimer.
 */
@Component({
  selector: 'app-facture-impression',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './facture-impression.component.html',
  styleUrl: './facture-impression.component.css',
})
export class FactureImpressionComponent implements OnInit {
  facture: Facture | null = null;
  erreur = '';
  enFrancs = enFrancs;
  aujourdHui = new Date();

  constructor(
    private route: ActivatedRoute,
    private factures: FactureService,
    private espace: EspaceService,
    private location: Location
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const source: Observable<Facture> = this.route.snapshot.data['abonne']
      ? this.espace.facture(id)
      : this.factures.parId(id);
    source.subscribe({
      next: (f) => (this.facture = f),
      error: () => (this.erreur = 'Facture introuvable.'),
    });
  }

  get reste(): number {
    return this.facture ? Number(this.facture.montant) - Number(this.facture.montantPaye) : 0;
  }

  imprimer(): void {
    window.print();
  }

  retour(): void {
    this.location.back();
  }
}
