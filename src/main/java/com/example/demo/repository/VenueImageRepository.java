package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.VenueImage;

@Repository
public interface VenueImageRepository extends JpaRepository<VenueImage, Integer> {

	List<VenueImage> findByVenue_VenueId(Integer venueId);
}
