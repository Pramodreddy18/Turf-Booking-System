package com.example.demo.dto;

import com.example.demo.entity.Venue;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalTime;

@Getter
@Setter
public class VenueResponseDTO {

    private Integer venueId;
    private String name;
    private String address;
    private String location;
    private String sport;
    private BigDecimal hourlyRate;
    private LocalTime openTime;
    private LocalTime closeTime;
    private String amenities;
    private String imageUrl; 
    
    public static VenueResponseDTO fromEntity(Venue venue, String imageUrl) {
        VenueResponseDTO dto = new VenueResponseDTO();
        dto.setVenueId(venue.getVenueId());
        dto.setName(venue.getName());
        dto.setAddress(venue.getAddress());
        dto.setLocation(venue.getLocation());
        dto.setSport(venue.getSport());
        dto.setHourlyRate(venue.getHourlyRate());
        dto.setOpenTime(venue.getOpenTime());
        dto.setCloseTime(venue.getCloseTime());
        dto.setAmenities(venue.getAmenities());
        dto.setImageUrl(imageUrl);
        return dto;
    }
}
