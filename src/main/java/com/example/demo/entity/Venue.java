package com.example.demo.entity;


import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;

import org.hibernate.annotations.CreationTimestamp;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="venue")
public class Venue {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name="venue_id")
	private Integer venueId; // Changed to camelCase

	@Column(name="name", length = 200)
	private String name;

	@Column(name="location", length=255)
	private String location;

	@Column(name="address", length = 255)
	private String address;

	@Column(name="sport", length = 50)
	private String sport;

	@Column(name="hourly_rate", precision = 10, scale = 2)
	private BigDecimal hourlyRate; // Changed to camelCase

	@Column(name="open_time")
	private LocalTime openTime; // Changed to camelCase

	@Column(name="close_time")
	private LocalTime closeTime; // Changed to camelCase

	@CreationTimestamp
	@Column(name="created_at", nullable = false, updatable = false)
	private LocalDateTime createdAt;

	@Column(name="amenities", length = 150)
	private String amenities;

}
