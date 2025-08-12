package com.example.demo.repository;

import com.example.demo.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {

  
	@Query("SELECT b FROM Booking b WHERE b.venue.venueId = :venueId AND b.bookingDate = :bookingDate AND b.sport = :sport AND b.status = 'CONFIRMED' AND b.startTime < :endTime AND b.endTime > :startTime")
    List<Booking> findOverlappingBookings(
            @Param("venueId") Integer venueId,
            @Param("bookingDate") LocalDate bookingDate,
            @Param("startTime") LocalTime startTime,
            @Param("endTime") LocalTime endTime,
            @Param("sport") String sport);

   
    List<Booking> findByUser_Id(Integer userId);
    
    
      List<Booking> findByVenue_VenueIdAndBookingDateAndSportAndStatus(
            Integer venueId, LocalDate bookingDate, String sport, String status
    	    );
}
