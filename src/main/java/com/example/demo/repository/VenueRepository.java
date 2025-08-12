package com.example.demo.repository;



import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Venue;



@Repository
public interface VenueRepository extends JpaRepository<Venue, Integer> {
	 @Query("SELECT v FROM Venue v WHERE LOWER(v.name) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(v.sport) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(v.address) LIKE LOWER(CONCAT('%', :query, '%'))")
	    List<Venue> searchVenues(@Param("query") String query);
	

}
