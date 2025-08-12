package com.example.demo.service;

import com.example.demo.entity.Booking;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface BookingService {
	
    Booking createBooking(Booking booking);

	List<Booking> findBookingsByUserId(Integer userId);

	List<Booking> findAllBookings();

    List<LocalTime> findBookedHoursByVenueAndDateAndSport(Integer venueId, LocalDate bookingDate,String sport);
}
