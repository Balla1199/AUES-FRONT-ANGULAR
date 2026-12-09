import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EspaceService } from '../../../services/espace.service';
import { Facture } from '../../../models/facture';
import { StatutOrangeMoney } from '../../../models/espace';
import { enFrancs } from '../format';

/**
 * Factures de l'abonné et paiement Orange Money :
 * l'abonné est redirigé vers la page Orange, puis revient ici avec ?om=<transaction>.
 */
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
  erreur = '';
  succes = '';
  attente = '';
  enCours = false;
  /** Transaction Orange Money dont on attend la confirmation. */
  transaction: StatutOrangeMoney | null = null;
  enFrancs = enFrancs;
  private aOuvrir: number | null = null;

  constructor(private service: EspaceService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    const id = params.get('payer');
    this.aOuvrir = id ? Number(id) : null;
    const om = params.get('om');
    if (om) this.verifierTransaction(om);
    this.charger();
  }

  reste(f: Facture): number {
    return Number(f.montant) - Number(f.montantPaye);
  }

  ouvrir(f: Facture): void {
    this.erreur = '';
    this.succes = '';
    this.enPaiement = f;
    this.montant = Math.ceil(this.reste(f));
  }

  /** Crée le paiement côté backend puis part sur la page Orange Money. */
  payer(): void {
    if (!this.enPaiement) return;
    const reste = this.reste(this.enPaiement);
    if (!(this.montant > 0) || this.montant > Math.ceil(reste) || !Number.isInteger(Number(this.montant))) {
      this.erreur = 'Le montant doit être un nombre entier entre 1 et ' + enFrancs(reste) + '.';
      return;
    }
    this.enCours = true;
    this.erreur = '';
    const urlRetour = window.location.origin + '/espace/factures';
    this.service.payerOrangeMoney(this.enPaiement.id, Number(this.montant), urlRetour).subscribe({
      next: (rep) => (window.location.href = rep.paymentUrl),
      error: (err) => {
        this.enCours = false;
        this.erreur = typeof err.error === 'string' ? err.error : 'Orange Money est indisponible pour le moment.';
      },
    });
  }

  /** Au retour d'Orange : affiche le résultat (et réessaie tant que c'est en attente). */
  verifierTransaction(orderId: string, essai = 0): void {
    this.service.statutOrangeMoney(orderId).subscribe({
      next: (t) => {
        this.transaction = t;
        this.attente = '';
        if (t.statut === 'REUSSIE') {
          this.succes = 'Paiement Orange Money de ' + enFrancs(t.montant) + ' reçu pour la facture ' + t.facture + '. Merci !';
          this.charger();
        } else if (t.statut === 'ECHOUEE') {
          this.erreur = 'Le paiement Orange Money a été annulé ou refusé. Aucun montant n\'a été débité.';
        } else if (t.statut === 'EXPIREE') {
          this.erreur = 'Le paiement Orange Money a expiré. Vous pouvez recommencer.';
        } else {
          this.attente = 'Paiement en attente de confirmation par Orange Money…';
          if (essai < 10) setTimeout(() => this.verifierTransaction(orderId, essai + 1), 3000);
        }
        // Nettoie l'adresse pour qu'un rechargement ne réaffiche pas le message.
        if (t.statut !== 'INITIEE') {
          this.router.navigate([], { queryParams: {}, replaceUrl: true });
        }
      },
      error: () => (this.erreur = 'Impossible de vérifier le paiement Orange Money.'),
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
