package com.vnr.gestionclients.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ClientRequest(

        @Schema(description = "Nom complet du client", example = "Amadou Ndiaye")
        @NotBlank(message = "Le nom est obligatoire")
        @Size(max = 120, message = "Le nom ne doit pas dépasser 120 caractères")
        String nom,

        @Schema(description = "Numéro de téléphone (unique)", example = "+221771234567")
        @NotBlank(message = "Le téléphone est obligatoire")
        @Pattern(regexp = "^[0-9+()\\-\\s]{6,30}$", message = "Le téléphone n'est pas valide")
        String telephone,

        @Schema(description = "Adresse email (optionnelle)", example = "amadou.ndiaye@example.com")
        @Email(message = "L'email n'est pas valide")
        String email,

        @Schema(description = "Adresse postale (optionnelle)", example = "Thiès, Sénégal")
        @Size(max = 255, message = "L'adresse ne doit pas dépasser 255 caractères")
        String adresse
) {
}
