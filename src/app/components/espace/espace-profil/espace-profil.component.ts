import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Profil } from '../../../models/espace';

/** Informations du compte connecté. */
@Component({
  selector: 'app-espace-profil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './espace-profil.component.html',
  styleUrl: '../espace.css',
})
export class EspaceProfilComponent implements OnInit {
  profil: Profil | null = null;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.profil = this.auth.profil;
    this.auth.chargerProfil().subscribe({ next: (p) => (this.profil = p) });
  }
}
