package com.lifeflow.service;

import com.lifeflow.dto.AuthResponse;
import com.lifeflow.dto.LoginRequest;
import com.lifeflow.dto.RegisterRequest;
import com.lifeflow.entity.User;
import com.lifeflow.exception.DuplicateEmailException;
import com.lifeflow.repository.UserRepository;
import com.lifeflow.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Service class for authentication operations.
 * Handles user registration and login logic.
 */
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    /**
     * Register a new user.
     * 1. Check if email already exists
     * 2. Hash the password
     * 3. Save the user
     * 4. Generate and return JWT token
     */
    public AuthResponse register(RegisterRequest request) {
        // Check if email is already taken
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException("Email '" + request.getEmail() + "' is already registered");
        }

        // Create new user entity
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Save to database
        userRepository.save(user);

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail());

        // Return response with token and user info
        return new AuthResponse(token, user.getName(), user.getEmail());
    }

    /**
     * Login an existing user.
     * 1. Authenticate credentials using Spring Security
     * 2. Generate and return JWT token
     */
    public AuthResponse login(LoginRequest request) {
        // Authenticate using Spring Security's AuthenticationManager
        // This will throw BadCredentialsException if credentials are wrong
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        // If authentication is successful, find the user and generate token
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtUtil.generateToken(user.getEmail());

        return new AuthResponse(token, user.getName(), user.getEmail());
    }
}
