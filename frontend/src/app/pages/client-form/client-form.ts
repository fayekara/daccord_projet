import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ErrorResponse } from '../../core/models/client.model';
import { ClientService } from '../../core/services/client.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './client-form.html',
  styleUrl: './client-form.css',
})
export class ClientForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly clientService = inject(ClientService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly form = this.fb.group({
    nom: ['', [Validators.required, Validators.maxLength(120)]],
    telephone: ['', [Validators.required, Validators.pattern(/^[0-9+()\-\s]{6,30}$/)]],
    email: ['', [Validators.email]],
    adresse: ['', [Validators.maxLength(255)]],
  });

  readonly modeEdition = signal(false);
  readonly clientId = signal<string | null>(null);
  readonly enregistrement = signal(false);
  readonly chargementInitial = signal(false);
  readonly erreurGenerale = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modeEdition.set(true);
      this.clientId.set(id);
      this.chargerClient(id);
    }
  }

  private chargerClient(id: string): void {
    this.chargementInitial.set(true);
    this.clientService.obtenir(id).subscribe({
      next: (client) => {
        this.form.patchValue({
          nom: client.nom,
          telephone: client.telephone,
          email: client.email ?? '',
          adresse: client.adresse ?? '',
        });
        this.chargementInitial.set(false);
      },
      error: () => {
        this.chargementInitial.set(false);
        this.erreurGenerale.set('Impossible de charger ce client.');
      },
    });
  }

  soumettre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enregistrement.set(true);
    this.erreurGenerale.set(null);

    const valeurs = this.form.getRawValue();
    const payload = {
      nom: valeurs.nom!.trim(),
      telephone: valeurs.telephone!.trim(),
      email: valeurs.email?.trim() ? valeurs.email.trim() : null,
      adresse: valeurs.adresse?.trim() ? valeurs.adresse.trim() : null,
    };

    const id = this.clientId();
    const requete$ = this.modeEdition() && id
      ? this.clientService.modifier(id, payload)
      : this.clientService.creer(payload);

    requete$.subscribe({
      next: () => {
        this.enregistrement.set(false);
        this.router.navigate(['/clients']);
      },
      error: (err: HttpErrorResponse) => {
        this.enregistrement.set(false);
        this.gererErreur(err);
      },
    });
  }

  private gererErreur(err: HttpErrorResponse): void {
    const corps = err.error as ErrorResponse | undefined;

    if (err.status === 409) {
      this.erreurGenerale.set(corps?.message ?? 'Ce téléphone est déjà utilisé par un autre client.');
      return;
    }

    if (err.status === 400 && corps?.champsInvalides) {
      Object.entries(corps.champsInvalides).forEach(([champ, message]) => {
        const controle = this.form.get(champ);
        if (controle) {
          controle.setErrors({ serveur: message });
        }
      });
      this.erreurGenerale.set('Certains champs sont invalides.');
      return;
    }

    this.erreurGenerale.set("Une erreur est survenue lors de l'enregistrement.");
  }
}
