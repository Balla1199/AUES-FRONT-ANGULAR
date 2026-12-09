import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  constructor(private auth: AuthService, private router: Router) {}

  get estAdmin(): boolean {
    return this.auth.estAdmin();
  }

  seDeconnecter(): void {
    this.auth.seDeconnecter();
    this.router.navigate(['/login']);
  }
}
