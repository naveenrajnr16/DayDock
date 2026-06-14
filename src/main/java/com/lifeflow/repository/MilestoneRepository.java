package com.lifeflow.repository;

import com.lifeflow.entity.Milestone;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for Milestone entity.
 */
@Repository
public interface MilestoneRepository extends JpaRepository<Milestone, Long> {

    // Get all milestones belonging to a specific user
    List<Milestone> findAllByUserId(Long userId);

    // Count total milestones for a user (used for dashboard)
    long countByUserId(Long userId);
}
