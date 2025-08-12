package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "user") // Maps this class to the 'user' table
@Getter
@Setter
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Corresponds to auto_increment
    @Column(name = "user_id")
    private Integer id;

    @Column(name = "name", length = 150)
    private String name;

    @Column(name = "email", nullable = false, unique = true, length = 255)
    private String email;

    @Column(name = "phone")
    private Long phone;

    @Column(name = "profile_pic", length = 255)
    private String profilePic;

    @Column(name = "role", length = 150)
    private String role;

    @CreationTimestamp // Automatically sets the value on creation
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp // Automatically sets the value on update
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
    @Column(name = "password", nullable = false)
    private String password;

}
