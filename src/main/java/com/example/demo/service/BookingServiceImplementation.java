package com.example.demo.service;
import com.example.demo.entity.Booking;
import com.example.demo.entity.User;
import com.example.demo.entity.Venue;
import com.example.demo.repository.BookingRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.VenueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class BookingServiceImplementation implements BookingService {

	private final BookingRepository bookingRepository;
	private final VenueRepository venueRepository;
	private final UserRepository userRepository;
	
	@Autowired
	public BookingServiceImplementation(BookingRepository bookingRepository, VenueRepository venueRepository, UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.venueRepository = venueRepository;
        this.userRepository = userRepository;
    }
	
	@Override
	public List<Booking> findBookingsByUserId(Integer userId) {
		return bookingRepository.findByUser_Id(userId);
	}
	@Override
	public List<Booking> findAllBookings() {
	    return bookingRepository.findAll();
	}
	@Override
	@Transactional
	public Booking createBooking(Booking booking) {
        User user = userRepository.findById(booking.getUser().getId())
                .orElseThrow(() -> new IllegalStateException("User not found with ID: " + booking.getUser().getId()));
        Venue venue = venueRepository.findById(booking.getVenue().getVenueId())
                .orElseThrow(() -> new IllegalStateException("Venue not found with ID: " + booking.getVenue().getVenueId()));

        List<Booking> conflictingBookings = bookingRepository.findOverlappingBookings(
                venue.getVenueId(),
                booking.getBookingDate(),
                booking.getStartTime(),
                booking.getEndTime(),
                booking.getSport()
        );

        if (!conflictingBookings.isEmpty()) {
        	 throw new IllegalStateException("This time slot for " + booking.getSport() + " is already booked.");
        }

        long hours = java.time.Duration.between(booking.getStartTime(), booking.getEndTime()).toHours();
        if (hours <= 0) {
            hours = 1;
        }

        BigDecimal hourlyRate = venue.getHourlyRate();
        BigDecimal totalAmount = hourlyRate.multiply(BigDecimal.valueOf(hours));

        booking.setAmount(totalAmount);
        booking.setStatus("CONFIRMED");
        booking.setUser(user);
        booking.setVenue(venue);
        
        return bookingRepository.save(booking);
	}

    
    @Override
    public List<LocalTime> findBookedHoursByVenueAndDateAndSport(Integer venueId, LocalDate bookingDate, String sport) {
        // 1. Get all confirmed bookings for the specific sport on that day
        List<Booking> bookings = bookingRepository.findByVenue_VenueIdAndBookingDateAndSportAndStatus(
            venueId, bookingDate, sport, "CONFIRMED"
        );
        
        // 2. Create a list to hold every single booked hour
        List<LocalTime> bookedHours = new ArrayList<>();
        
        // 3. Loop through each booking and expand it into individual hours
        for (Booking booking : bookings) {
            LocalTime startTime = booking.getStartTime();
            LocalTime endTime = booking.getEndTime();
            
            LocalTime currentTime = startTime;
            while (currentTime.isBefore(endTime)) {
                bookedHours.add(currentTime);
                currentTime = currentTime.plusHours(1);
            }
        }
        return bookedHours;
    }
}
