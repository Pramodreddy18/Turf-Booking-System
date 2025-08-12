package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import com.example.demo.dto.VenueResponseDTO;
import com.example.demo.entity.Venue;



public interface VenueService {

	public List<VenueResponseDTO> findAllVenuesWithImages();
	
	public Optional<Venue> findById(int id);
	public Venue save(Venue v);
	public void deleteById(int id);
	List<VenueResponseDTO> searchVenues(String query);
}
