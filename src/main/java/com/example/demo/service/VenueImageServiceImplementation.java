package com.example.demo.service;

import com.example.demo.entity.Venue;
import com.example.demo.entity.VenueImage;
import com.example.demo.repository.VenueImageRepository;
import com.example.demo.repository.VenueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VenueImageServiceImplementation implements VenueImageService {

    private final VenueImageRepository venueImageRepository;
    private final VenueRepository venueRepository;

    @Autowired
    public VenueImageServiceImplementation(VenueImageRepository venueImageRepository, VenueRepository venueRepository) {
        this.venueImageRepository = venueImageRepository;
        this.venueRepository = venueRepository;
    }

   
    @Override
    public List<VenueImage> findImagesByVenueId(Integer venueId) {
        return venueImageRepository.findByVenue_VenueId(venueId);
    }

    @Override
    public VenueImage addImageToVenue(Integer venueId, String imageUrl) {
        // Find the venue that this image will belong to
        Venue venue = venueRepository.findById(venueId)
                .orElseThrow(() -> new IllegalStateException("Venue not found with ID: " + venueId));

        // Create a new VenueImage object
        VenueImage newImage = new VenueImage();
        newImage.setVenue(venue);
        newImage.setImgUrl(imageUrl);

        // Save the new image to the database
        return venueImageRepository.save(newImage);
    }

    @Override
    public void deleteImage(Integer imageId) {
        // Check if the image exists before deleting
        if (!venueImageRepository.existsById(imageId)) {
            throw new IllegalStateException("Image not found with ID: " + imageId);
        }
        venueImageRepository.deleteById(imageId);
    }
}
