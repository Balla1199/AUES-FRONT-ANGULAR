import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})

export class LoginComponent {
  loginForm: FormGroup;
  erreur = '';
  enCours = false;

  constructor(
    private service: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      telephone: ['', Validators.required],
      password: ['', Validators.required],
    });
    if (this.service.estConnecte() && this.service.profil) {
      this.router.navigate([this.service.accueil]);
    }
  }

  submitForm() {
    if (this.loginForm.invalid) {
      this.erreur = 'Veuillez renseigner votre numéro et votre mot de passe.';
      return;
    }
    this.enCours = true;
    this.erreur = '';
    this.service.login(this.loginForm.value.telephone, this.loginForm.value.password).subscribe({
      next: (reponse) => {
        // /connexion renvoie {"bearer": "..."} — désérialisé en objet simple.
        const bearer = (reponse as any)?.bearer;
        if (bearer) {
          this.service.enregistrerSession(bearer, this.loginForm.value.telephone);
          // Le rôle (admin / abonné) décide de la page d'accueil.
          this.service.chargerProfil().subscribe({
            next: () => this.router.navigate([this.service.accueil]),
            error: () => {
              this.service.seDeconnecter();
              this.enCours = false;
              this.erreur = 'Impossible de récupérer votre profil.';
            },
          });
        } else {
          this.enCours = false;
          this.erreur = 'Réponse inattendue du serveur.';
        }
      },
      error: (err) => {
        this.enCours = false;
        // 401/403 = identifiants refusés ; sinon le backend est injoignable ou ce n'est pas lui
        // (ex. 405 quand le port du proxy pointe vers un autre service).
        this.erreur =
          err?.status === 401 || err?.status === 403
            ? 'Numéro ou mot de passe incorrect.'
            : 'Serveur AUES injoignable (code ' + (err?.status ?? '?') + '). Vérifiez que le backend tourne sur le port 8081.';
      },
    });
  }
}
