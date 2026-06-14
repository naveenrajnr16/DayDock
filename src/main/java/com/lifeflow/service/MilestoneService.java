package com.lifeflow.service;

import com.lifeflow.dto.MilestoneRequest;
import com.lifeflow.dto.MilestoneResponse;
import com.lifeflow.entity.Milestone;
import com.lifeflow.entity.User;
import com.lifeflow.exception.ResourceNotFoundException;
import com.lifeflow.repository.MilestoneRepository;
import com.lifeflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service class for milestone operations.
 * Handles CRUD operations for milestones, scoped to the authenticated user.
 */
@Service
public class MilestoneService {

    @Autowired
    private MilestoneRepository milestoneRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Get all milestones for the authenticated user.
     */
    public List<MilestoneResponse> getAllMilestones(String email) {
        User user = getUser(email);

        // Fetch all milestones belonging to the user and map to response DTOs
        return milestoneRepository.findAllByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a specific milestone by ID for the authenticated user.
     * Verifies that the milestone belongs to the user.
     */
    public MilestoneResponse getMilestoneById(Long id, String email) {
        User user = getUser(email);

        // Find the milestone by ID
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Verify that the milestone belongs to the authenticated user
        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        return mapToResponse(milestone);
    }

    /**
     * Create a new milestone for the authenticated user.
     */
    public MilestoneResponse createMilestone(MilestoneRequest request, String email) {
        User user = getUser(email);

        // Build the milestone entity from the request DTO
        Milestone milestone = new Milestone();
        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setStartDate(request.getStartDate());
        milestone.setCategory(request.getCategory());
        milestone.setUser(user);

        // Save the milestone to the database
        Milestone savedMilestone = milestoneRepository.save(milestone);

        return mapToResponse(savedMilestone);
    }

    /**
     * Update an existing milestone for the authenticated user.
     * Verifies ownership before updating.
     */
    public MilestoneResponse updateMilestone(Long id, MilestoneRequest request, String email) {
        User user = getUser(email);

        // Find the milestone by ID
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Verify that the milestone belongs to the authenticated user
        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        // Update the milestone fields with new values
        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setStartDate(request.getStartDate());
        milestone.setCategory(request.getCategory());

        // Save the updated milestone
        Milestone updatedMilestone = milestoneRepository.save(milestone);

        return mapToResponse(updatedMilestone);
    }

    /**
     * Delete a milestone for the authenticated user.
     * Verifies ownership before deleting.
     */
    public void deleteMilestone(Long id, String email) {
        User user = getUser(email);

        // Find the milestone by ID
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Verify that the milestone belongs to the authenticated user
        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        // Delete the milestone from the database
        milestoneRepository.delete(milestone);
    }

    // ==================== Private Helper Methods ====================

    /**
     * Convert a Milestone entity to a MilestoneResponse DTO.
     */
    private MilestoneResponse mapToResponse(Milestone milestone) {
        return new MilestoneResponse(
                milestone.getId(),
                milestone.getTitle(),
                milestone.getDescription(),
                milestone.getStartDate(),
                milestone.getCategory(),
                milestone.getCreatedAt()
        );
    }

    /**
     * Get the User entity by email.
     * Throws ResourceNotFoundException if the user is not found.
     */
    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
}
