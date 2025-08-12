package com.example.demo.service;

import com.example.demo.dto.VenueResponseDTO;
import com.example.demo.entity.Venue;
import com.example.demo.entity.VenueImage;
import com.example.demo.repository.VenueImageRepository;
import com.example.demo.repository.VenueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class VenueServiceImplementation implements VenueService {

    private final VenueRepository venueRepository;
    private final VenueImageRepository venueImageRepository;

    @Autowired
    public VenueServiceImplementation(VenueRepository venueRepository, VenueImageRepository venueImageRepository) {
        this.venueRepository = venueRepository;
        this.venueImageRepository = venueImageRepository;
    }

    // This method now returns a List of DTOs
    public List<VenueResponseDTO> findAllVenuesWithImages() {
        List<Venue> venues = venueRepository.findAll();
        
        return venues.stream().map(venue -> {
            // For each venue, find its images
            List<VenueImage> images = venueImageRepository.findByVenue_VenueId(venue.getVenueId());
            String imageUrl = images.isEmpty() ? null : images.get(0).getImgUrl();
            
            // Create a DTO with the venue details and the first image URL
            return VenueResponseDTO.fromEntity(venue, imageUrl);
        }).collect(Collectors.toList());
    }

    @Override
    public List<VenueResponseDTO> searchVenues(String query) {
        List<Venue> venues = venueRepository.searchVenues(query);
        
        return venues.stream().map(venue -> {
            List<VenueImage> images = venueImageRepository.findByVenue_VenueId(venue.getVenueId());
            String imageUrl = images.isEmpty() ? null : images.get(0).getImgUrl();
            return VenueResponseDTO.fromEntity(venue, imageUrl);
        }).collect(Collectors.toList());
    }
    public Optional<Venue> findById(int id) {
        return venueRepository.findById(id);
    }

    public Venue save(Venue v) {
        return venueRepository.save(v);
    }

    public void deleteById(int id) {
        venueRepository.deleteById(id);
    }

	
}
