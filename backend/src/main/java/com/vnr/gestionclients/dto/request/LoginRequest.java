package com.vnr.gestionclients.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(

        @Schema(example = "admin")
        @NotBlank(message = "Le nom d'utilisateur est obligatoire")
        String username,

        @Schema(example = "Admin@123")
        @NotBlank(message = "Le mot de passe est obligatoire")
        String password
) {
}
