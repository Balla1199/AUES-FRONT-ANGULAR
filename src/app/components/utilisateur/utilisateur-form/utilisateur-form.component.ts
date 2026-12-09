import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UtilisateurService } from '../../../services/utilisateur.service';
import { CompteurService } from '../../../services/compteur.service';

@Component({
  selector: 'app-utilisateur-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './utilisateur-form.component.html',
  styleUrl: './utilisateur-form.component.css',
})
export class UtilisateurFormComponent implements OnInit {
  /** Compteurs libres (inactifs) : le backend les active en les rattachant. */
  compteursLibres: string[] = [];
  /** Renseigné en mode modification (/utilisateur/edit/:id). */
  idUtilisateur: number | null = null;
  compteursActuels = '';
  utilisateurForm: FormGroup;
  erreurs = '';
  succes = '';

  constructor(
    private service: UtilisateurService,
    private compteurService: CompteurService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.utilisateurForm = this.fb.group({
      nom: ['', Validators.required],
      adresse: ['', Validators.required],
      telephone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['CLIENT', Validators.required],
      numeroCompteur: [''],
    });
  }

  get enModification(): boolean {
    return this.idUtilisateur !== null;
  }

  ngOnInit(): void {
    this.chargerCompteurs();
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.idUtilisateur = Number(id);
    // Le mot de passe ne se modifie pas ici (l'utilisateur le change dans « Mon profil »).
    this.utilisateurForm.get('password')?.clearValidators();
    this.utilisateurForm.get('password')?.updateValueAndValidity();
    this.service.tous().subscribe({
      next: (liste) => {
        const u = liste.find((x) => x.id === this.idUtilisateur);
        if (!u) {
          this.erreurs = 'Utilisateur introuvable.';
          return;
        }
        this.utilisateurForm.patchValue({ nom: u.nom, adresse: u.adresse, telephone: u.telephone, role: u.role });
        this.compteursActuels = (u.compteurs || []).map((c) => c.code).join(', ');
      },
    });
  }

  private chargerCompteurs(): void {
    this.compteurService.toutes().subscribe({
      next: (c) => (this.compteursLibres = c.filter((x) => x.statut === 'Inactive').map((x) => x.code)),
    });
  }

  enregistrer(): void {
    this.erreurs = '';
    this.succes = '';
    if (this.utilisateurForm.invalid) {
      this.erreurs = 'Veuillez renseigner tous les champs (mot de passe : 6 caractères minimum).';
      return;
    }
    if (this.idUtilisateur !== null) {
      const { nom, adresse, telephone, role, numeroCompteur } = this.utilisateurForm.value;
      this.service.modifier(this.idUtilisateur, { nom, adresse, telephone, role, numeroCompteur }).subscribe({
        next: () => this.router.navigate(['/utilisateur/list']),
        error: (err) => (this.erreurs = typeof err.error === 'string' ? err.error : 'Modification impossible.'),
      });
      return;
    }
    this.service.inscrire(this.utilisateurForm.value).subscribe({
      next: (reponse) => {
        this.succes = typeof reponse === 'string' ? reponse : 'Utilisateur inscrit avec succès.';
        this.utilisateurForm.reset({ nom: '', adresse: '', telephone: '', password: '', role: 'CLIENT', numeroCompteur: '' });
        this.chargerCompteurs();
      },
      error: (err) => {
        this.erreurs =
          typeof err.error === 'string'
            ? err.error
            : 'Erreur du serveur (inscription réservée aux administrateurs).';
      },
    });
  }
}
