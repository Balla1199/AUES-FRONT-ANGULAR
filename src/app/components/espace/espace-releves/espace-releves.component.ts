import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EspaceService } from '../../../services/espace.service';
import { MonReleve } from '../../../models/espace';

/** Historique des relevés du client et consommation par mois. */
@Component({
  selector: 'app-espace-releves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './espace-releves.component.html',
  styleUrl: '../espace.css',
})
export class EspaceRelevesComponent implements OnInit {
  releves: MonReleve[] = [];
  parMois: { mois: string; unites: number }[] = [];
  maximum = 1;
  erreur = '';

  constructor(private service: EspaceService) {}

  ngOnInit(): void {
    this.service.releves().subscribe({
      next: (releves) => {
        this.releves = releves;
        const cumul = new Map<string, number>();
        for (const r of releves) {
          const mois = (r.date || '').slice(0, 7);
          cumul.set(mois, (cumul.get(mois) || 0) + (r.unites || 0));
        }
        this.parMois = [...cumul.entries()]
          .sort((a, b) => a[0].localeCompare(b[0]))
          .slice(-12)
          .map(([mois, unites]) => ({ mois, unites }));
        this.maximum = Math.max(1, ...this.parMois.map((m) => m.unites));
      },
      error: () => (this.erreur = 'Impossible de charger vos relevés.'),
    });
  }
}
