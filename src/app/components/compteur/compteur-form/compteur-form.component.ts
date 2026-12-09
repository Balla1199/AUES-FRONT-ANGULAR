import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CompteurService } from '../../../services/compteur.service';

/** Ajout (/compteur/add) et modification (/compteur/edit/:id) d'un compteur. */
@Component({
  selector: 'app-compteur-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './compteur-form.component.html',
  styleUrl: './compteur-form.component.css',
})
export class CompteurFormComponent implements OnInit {
  compteurForm: FormGroup;
  erreurs = '';
  succes = '';
  /** Renseigné en mode modification. */
  idCompteur: number | null = null;

  constructor(
    private service: CompteurService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.compteurForm = this.fb.group({
      code: ['', Validators.required],
      cpteurChiffre: ['', [Validators.required, Validators.min(0)]],
      statut: ['Active', Validators.required],
    });
  }

  get enModification(): boolean {
    return this.idCompteur !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.idCompteur = Number(id);
    // La valeur du compteur évolue avec les relevés : non modifiable ici.
    this.compteurForm.get('cpteurChiffre')?.disable();
    this.service.chercher(this.idCompteur).subscribe({
      next: (c) =>
        this.compteurForm.patchValue({
          code: c.code,
          cpteurChiffre: c.CpteurChiffre ?? c.cpteurChiffre ?? 0,
          statut: c.statut,
        }),
      error: () => (this.erreurs = 'Compteur introuvable.'),
    });
  }

  enregistrer(): void {
    this.erreurs = '';
    this.succes = '';
    if (this.compteurForm.invalid) {
      this.erreurs = 'Veuillez renseigner le numéro du compteur et sa valeur initiale.';
      return;
    }
    if (this.idCompteur !== null) {
      const { code, statut } = this.compteurForm.getRawValue();
      this.service.modifier(this.idCompteur, { code, statut }).subscribe({
        next: () => this.router.navigate(['/compteur/list']),
        error: () => (this.erreurs = 'Erreur du serveur : le numéro du compteur doit être unique.'),
      });
      return;
    }
    this.service.ajouter(this.compteurForm.value).subscribe({
      next: () => {
        this.succes = 'Le compteur a été ajouté avec succès.';
        this.compteurForm.reset({ code: '', cpteurChiffre: '', statut: 'Active' });
      },
      error: () => (this.erreurs = "Erreur du serveur : le numéro du compteur doit être unique."),
    });
  }
}
