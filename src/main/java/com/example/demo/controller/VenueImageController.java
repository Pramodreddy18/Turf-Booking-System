package com.example.demo.controller;

import com.example.demo.entity.VenueImage;
import com.example.demo.service.VenueImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/venues/{venueId}/images") 
public class VenueImageController {

    private final VenueImageService venueImageService;

    @Autowired
    public VenueImageController(VenueImageService venueImageService) {
        this.venueImageService = venueImageService;
    }

    
    @GetMapping
    public ResponseEntity<List<VenueImage>> getImagesForVenue(@PathVariable Integer venueId) {
        List<VenueImage> images = venueImageService.findImagesByVenueId(venueId);
        return new ResponseEntity<>(images, HttpStatus.OK);
    }

   
    @PostMapping
    public ResponseEntity<?> addImageToVenue(@PathVariable Integer venueId, @RequestBody Map<String, String> payload) {
        try {
            String imageUrl = payload.get("imageUrl");
            if (imageUrl == null || imageUrl.trim().isEmpty()) {
                return new ResponseEntity<>("imageUrl cannot be empty.", HttpStatus.BAD_REQUEST);
            }
            VenueImage savedImage = venueImageService.addImageToVenue(venueId, imageUrl);
            return new ResponseEntity<>(savedImage, HttpStatus.CREATED);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    
    @DeleteMapping("/{imageId}")
    public ResponseEntity<String> deleteImage(@PathVariable Integer venueId, @PathVariable Integer imageId) {
        try {
            // The venueId is in the path for good RESTful practice, but not strictly needed for the delete logic
            venueImageService.deleteImage(imageId);
            return new ResponseEntity<>("Image deleted successfully.", HttpStatus.OK);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }
}
