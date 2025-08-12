package com.example.demo.service;

import java.util.List;
import java.util.Optional;
import com.example.demo.entity.User;

public interface UserService {

  
    User registerUser(User user);

   
    Optional<User> findByEmail(String email);
    List<User> findAll();
    Optional<User> findById(int id);
    User save(User user);
    void deleteById(int id);
}
