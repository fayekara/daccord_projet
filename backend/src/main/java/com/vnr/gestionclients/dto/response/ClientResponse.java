package com.vnr.gestionclients.dto.response;

import java.time.LocalDateTime;
import java.util.UUID;

public record ClientResponse(
        UUID id,
        String nom,
        String telephone,
        String email,
        String adresse,
        LocalDateTime dateCreation,
        LocalDateTime dateModification
) {
}
