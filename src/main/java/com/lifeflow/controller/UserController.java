package com.lifeflow.controller;

import com.lifeflow.dto.ApiResponse;
import com.lifeflow.dto.ChangePasswordRequest;
import com.lifeflow.dto.UpdateProfileRequest;
import com.lifeflow.dto.UserProfileResponse;
import com.lifeflow.entity.User;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

/**
 * Authenticated user profile & password endpoints.
 * Mounted under /api/users/** so JWT authentication is enforced by SecurityConfig.
 */
@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "Authenticated user profile and password management")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PutMapping("/profile")
    @Operation(summary = "Update the authenticated user's display name (email cannot be modified)")
    public ResponseEntity<ApiResponse<UserProfileResponse>> updateProfile(
            @Valid @RequestBody UpdateProfileRequest request,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        user.setName(request.getName().trim());
        userRepository.save(user);

        UserProfileResponse response = new UserProfileResponse(user.getName(), user.getEmail());
        return ResponseEntity.ok(ApiResponse.success("Username updated successfully.", response));
    }

    @PutMapping("/password")
    @Operation(summary = "Change the authenticated user's password")
    public ResponseEntity<ApiResponse<Void>> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            Authentication authentication
    ) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        return ResponseEntity.ok(ApiResponse.success("Password updated successfully.", null));
    }
}
