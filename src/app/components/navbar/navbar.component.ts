import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { EspaceService } from '../../services/espace.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  /** Factures impayées de l'abonné connecté (cloche). */
  impayees = 0;

  constructor(private auth: AuthService, private espace: EspaceService, private router: Router) {}

  get nom(): string {
    return this.auth.profil?.nom || this.auth.telephone || '';
  }

  get estAdmin(): boolean {
    return this.auth.estAdmin();
  }

  ngOnInit(): void {
    this.rafraichir();
    // Recompte à chaque navigation (ex. après un paiement).
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.rafraichir());
  }

  private rafraichir(): void {
    if (this.estAdmin || !this.auth.estConnecte()) return;
    this.espace.resume().subscribe({ next: (r) => (this.impayees = r.nbFacturesImpayees) });
  }
}
