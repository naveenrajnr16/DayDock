package com.lifeflow.controller;

import com.lifeflow.dto.ApiResponse;
import com.lifeflow.dto.MilestoneRequest;
import com.lifeflow.dto.MilestoneResponse;
import com.lifeflow.service.MilestoneService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for milestone management endpoints.
 * All endpoints require JWT authentication.
 */
@RestController
@RequestMapping("/api/milestones")
@Tag(name = "Milestones", description = "Milestone management endpoints")
public class MilestoneController {

    @Autowired
    private MilestoneService milestoneService;

    /**
     * Get all milestones for the authenticated user.
     * GET /api/milestones
     */
    @GetMapping
    @Operation(summary = "Get all milestones for the authenticated user")
    public ResponseEntity<ApiResponse<List<MilestoneResponse>>> getAllMilestones(Authentication authentication) {
        String email = authentication.getName();
        List<MilestoneResponse> milestones = milestoneService.getAllMilestones(email);
        return ResponseEntity.ok(ApiResponse.success("Milestones retrieved successfully", milestones));
    }

    /**
     * Get a specific milestone by ID.
     * GET /api/milestones/{id}
     */
    @GetMapping("/{id}")
    @Operation(summary = "Get a milestone by ID")
    public ResponseEntity<ApiResponse<MilestoneResponse>> getMilestoneById(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        MilestoneResponse milestone = milestoneService.getMilestoneById(id, email);
        return ResponseEntity.ok(ApiResponse.success("Milestone retrieved successfully", milestone));
    }

    /**
     * Create a new milestone.
     * POST /api/milestones
     */
    @PostMapping
    @Operation(summary = "Create a new milestone")
    public ResponseEntity<ApiResponse<MilestoneResponse>> createMilestone(@Valid @RequestBody MilestoneRequest request, Authentication authentication) {
        String email = authentication.getName();
        MilestoneResponse milestone = milestoneService.createMilestone(request, email);
        return new ResponseEntity<>(ApiResponse.success("Milestone created successfully", milestone), HttpStatus.CREATED);
    }

    /**
     * Update an existing milestone.
     * PUT /api/milestones/{id}
     */
    @PutMapping("/{id}")
    @Operation(summary = "Update an existing milestone")
    public ResponseEntity<ApiResponse<MilestoneResponse>> updateMilestone(@PathVariable Long id, @Valid @RequestBody MilestoneRequest request, Authentication authentication) {
        String email = authentication.getName();
        MilestoneResponse milestone = milestoneService.updateMilestone(id, request, email);
        return ResponseEntity.ok(ApiResponse.success("Milestone updated successfully", milestone));
    }

    /**
     * Delete a milestone.
     * DELETE /api/milestones/{id}
     */
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a milestone")
    public ResponseEntity<ApiResponse<Void>> deleteMilestone(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();
        milestoneService.deleteMilestone(id, email);
        return ResponseEntity.ok(ApiResponse.success("Milestone deleted successfully", null));
    }
}
