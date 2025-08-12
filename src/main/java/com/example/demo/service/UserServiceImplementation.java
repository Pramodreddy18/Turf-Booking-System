package com.example.demo.service;

import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImplementation implements UserService {
	
	private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

	@Autowired
	public UserServiceImplementation(UserRepository userRepository) {
		this.userRepository = userRepository;
        
		this.passwordEncoder = new BCryptPasswordEncoder(); 
	}

    @Override
    public User registerUser(User user) {
        // Check if a user with this email already exists to prevent duplicates
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new IllegalStateException("Email is already in use. Please use a different email.");
        }

        // Hash the plain-text password before saving it to the database
        String encodedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(encodedPassword);

        // Set a default role for all new users
        user.setRole("ROLE_USER");

        // Save the new user to the database
        return userRepository.save(user);
    }

	@Override
	public List<User> findAll() {
		return userRepository.findAll();
	}

	@Override
	public Optional<User> findById(int id) {
		return userRepository.findById(id);
	}
    
    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

	@Override
	public void deleteById(int id) {
	    userRepository.deleteById(id);
	}

	@Override
	public User save(User user) {
        
	    return	userRepository.save(user);
	}
}
