package com.lifeflow.service;

import com.lifeflow.dto.MilestoneRequest;
import com.lifeflow.dto.MilestoneResponse;
import com.lifeflow.entity.Milestone;
import com.lifeflow.entity.User;
import com.lifeflow.enums.Status;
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

    public List<MilestoneResponse> getAllMilestones(String email) {
        User user = getUser(email);

        return milestoneRepository.findAllByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MilestoneResponse getMilestoneById(Long id, String email) {
        User user = getUser(email);

        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        return mapToResponse(milestone);
    }

    public MilestoneResponse createMilestone(MilestoneRequest request, String email) {
        User user = getUser(email);
        int progress = clampProgress(request.getProgress());

        Milestone milestone = new Milestone();
        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setStartDate(request.getStartDate());
        milestone.setCategory(request.getCategory());
        milestone.setProgress(progress);
        milestone.setStatus(resolveStatus(progress));
        milestone.setUser(user);

        Milestone savedMilestone = milestoneRepository.save(milestone);

        return mapToResponse(savedMilestone);
    }

    public MilestoneResponse updateMilestone(Long id, MilestoneRequest request, String email) {
        User user = getUser(email);

        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        int progress = clampProgress(request.getProgress());

        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setStartDate(request.getStartDate());
        milestone.setCategory(request.getCategory());
        milestone.setProgress(progress);
        milestone.setStatus(resolveStatus(progress));

        Milestone updatedMilestone = milestoneRepository.save(milestone);

        return mapToResponse(updatedMilestone);
    }

    public void deleteMilestone(Long id, String email) {
        User user = getUser(email);

        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        if (!milestone.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Milestone not found with id: " + id);
        }

        milestoneRepository.delete(milestone);
    }

    // ==================== Private Helper Methods ====================

    private int clampProgress(Integer rawProgress) {
        if (rawProgress == null) {
            return 0;
        }
        return Math.max(0, Math.min(100, rawProgress));
    }

    private Status resolveStatus(int progress) {
        return progress == 100 ? Status.COMPLETED : Status.UPCOMING;
    }

    private MilestoneResponse mapToResponse(Milestone milestone) {
        int safeProgress = clampProgress(milestone.getProgress());
        Status safeStatus = milestone.getStatus() != null
                ? milestone.getStatus()
                : resolveStatus(safeProgress);

        return new MilestoneResponse(
                milestone.getId(),
                milestone.getTitle(),
                milestone.getDescription(),
                milestone.getStartDate(),
                milestone.getCategory(),
                safeProgress,
                safeStatus,
                milestone.getCreatedAt()
        );
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
}
