package com.vnr.gestionclients.dto.response;

import java.time.LocalDateTime;
import java.util.Map;

public record ErrorResponse(
        LocalDateTime horodatage,
        int statut,
        String erreur,
        String message,
        String chemin,
        Map<String, String> champsInvalides
) {
    public static ErrorResponse of(int statut, String erreur, String message, String chemin) {
        return new ErrorResponse(LocalDateTime.now(), statut, erreur, message, chemin, null);
    }

    public static ErrorResponse ofValidation(int statut, String erreur, String message, String chemin,
                                               Map<String, String> champsInvalides) {
        return new ErrorResponse(LocalDateTime.now(), statut, erreur, message, chemin, champsInvalides);
    }
}
