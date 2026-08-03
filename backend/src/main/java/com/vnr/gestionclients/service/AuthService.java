package com.vnr.gestionclients.service;

import com.vnr.gestionclients.dto.request.LoginRequest;
import com.vnr.gestionclients.dto.response.AuthResponse;
import com.vnr.gestionclients.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthResponse login(LoginRequest request) {
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();

        String role = userDetails.getAuthorities().stream()
                .findFirst()
                .map(Object::toString)
                .orElse("USER")
                .replace("ROLE_", "");

        String token = jwtService.generateToken(userDetails, role);

        return AuthResponse.of(token, userDetails.getUsername(), role, jwtService.getExpirationMs());
    }
}
