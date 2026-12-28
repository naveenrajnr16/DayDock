package com.lifeflow.service;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.lifeflow.dto.AuthResponse;
import com.lifeflow.dto.LoginRequest;
import com.lifeflow.dto.RegisterRequest;
import com.lifeflow.entity.User;
import com.lifeflow.enums.AuthProvider;
import com.lifeflow.exception.DuplicateEmailException;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.UserRepository;
import com.lifeflow.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Locale;
import java.util.Set;

/**
 * Service class for authentication operations (LOCAL & Google OAuth2).
 */
@Service
public class AuthService {

    private static final Set<String> DISPOSABLE_OR_PLACEHOLDER_DOMAINS = Set.of(
            "example.com", "example.org", "example.net",
            "test.com", "fake.com", "invalid.com",
            "mailinator.com", "guerrillamail.com", "tempmail.com",
            "10minutemail.com", "throwawaymail.com", "yopmail.com",
            "trashmail.com", "sharklasers.com", "getnada.com"
    );

    @Value("${google.client-id:}")
    private String googleClientId;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);
        validateEmailDomain(normalizedEmail);

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateEmailException("Email '" + normalizedEmail + "' is already registered");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAuthProvider(AuthProvider.LOCAL);

        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token, user.getName(), user.getEmail());
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Email not matched. Please create an account."));

        if (user.getAuthProvider() == AuthProvider.GOOGLE && (user.getPassword() == null || user.getPassword().isBlank())) {
            throw new IllegalArgumentException("This account uses Google Sign-In. Please click 'Continue with Google'.");
        }

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.getPassword())
        );

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token, user.getName(), user.getEmail());
    }

    public AuthResponse loginWithGoogle(String credential) {
        if (googleClientId == null || googleClientId.isBlank()) {
            throw new IllegalArgumentException("Google Sign-In is not configured on the server.");
        }

        GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                new NetHttpTransport(),
                GsonFactory.getDefaultInstance()
        )
                .setAudience(Collections.singletonList(googleClientId.trim()))
                .build();

        GoogleIdToken idToken;
        try {
            idToken = verifier.verify(credential);
        } catch (Exception ex) {
            throw new IllegalArgumentException("Failed to verify Google token.");
        }

        if (idToken == null) {
            throw new IllegalArgumentException("Invalid Google ID token.");
        }

        GoogleIdToken.Payload payload = idToken.getPayload();
        if (!Boolean.TRUE.equals(payload.getEmailVerified())) {
            throw new IllegalArgumentException("Your Google email address is not verified.");
        }

        String email = payload.getEmail().trim().toLowerCase(Locale.ROOT);
        String name = (String) payload.get("name");
        if (name == null || name.isBlank()) {
            name = email.substring(0, email.indexOf('@'));
        }

        final String resolvedName = name;
        User user = userRepository.findByEmail(email).orElseGet(() -> {
            User newUser = new User();
            newUser.setEmail(email);
            newUser.setName(resolvedName);
            newUser.setPassword(null);
            newUser.setAuthProvider(AuthProvider.GOOGLE);
            return userRepository.save(newUser);
        });

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse(token, user.getName(), user.getEmail());
    }

    private void validateEmailDomain(String email) {
        int atIndex = email.indexOf('@');
        if (atIndex < 1 || atIndex >= email.length() - 1) {
            throw new IllegalArgumentException("Please enter a valid email address.");
        }
        String domain = email.substring(atIndex + 1).toLowerCase(Locale.ROOT);
        if (DISPOSABLE_OR_PLACEHOLDER_DOMAINS.contains(domain)) {
            throw new IllegalArgumentException("Please use a real, non-disposable email address.");
        }
    }
}
