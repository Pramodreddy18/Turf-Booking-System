package com.example.demo.controller;

import com.example.demo.dto.VenueResponseDTO;
import com.example.demo.entity.Venue;
import com.example.demo.service.VenueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize; 
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/venues")
public class VenueController {

    private final VenueService venueService;

    @Autowired
    public VenueController(VenueService venueService) {
        this.venueService = venueService;
    }

    // This endpoint remains public for anyone to view venues
    @GetMapping
    public ResponseEntity<List<VenueResponseDTO>> getAllVenues() {
        List<VenueResponseDTO> venues = venueService.findAllVenuesWithImages();
        return new ResponseEntity<>(venues, HttpStatus.OK);
    }

    // This endpoint also remains public
    @GetMapping("/{vid}")
    public ResponseEntity<Venue> getById(@PathVariable int vid) {
        Optional<Venue> venueOptional = venueService.findById(vid);
        return venueOptional
                .map(venue -> new ResponseEntity<>(venue, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

   
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Venue> createVenue(@RequestBody Venue venue) {
    	
        Venue savedVenue = venueService.save(venue);
        return new ResponseEntity<>(savedVenue, HttpStatus.CREATED);
    }

    @PutMapping("/{vid}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Venue> updateVenue(@PathVariable int vid, @RequestBody Venue venueDetails) {
        Optional<Venue> venueOptional = venueService.findById(vid);
        if (venueOptional.isPresent()) {
            venueDetails.setVenueId(vid);
            Venue updatedVenue = venueService.save(venueDetails);
            return new ResponseEntity<>(updatedVenue, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{vid}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> delete(@PathVariable int vid) {
        if (venueService.findById(vid).isPresent()) {
            venueService.deleteById(vid);
            return new ResponseEntity<>("Venue with ID " + vid + " was deleted successfully.", HttpStatus.OK);
        } else {
            return new ResponseEntity<>("Venue not found.", HttpStatus.NOT_FOUND);
        }
    }
    @GetMapping("/search")
    public ResponseEntity<List<VenueResponseDTO>> searchVenues(@RequestParam String query) {
        List<VenueResponseDTO> venues = venueService.searchVenues(query);
        return new ResponseEntity<>(venues, HttpStatus.OK);
    }
}
