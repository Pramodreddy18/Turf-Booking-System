package com.example.demo.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.User;
import com.example.demo.service.UserService;

@RestController
public class UserController {

	@Autowired
	 private UserService us;
	
	@GetMapping("/api/users")
	public List<User> get(){
		return us.findAll();
	}
	@GetMapping("/api/users/{vid}")
	public Optional< User>getById(@PathVariable int  vid){
		return us.findById(vid);
	}
	
	@PostMapping("/api/users")
	public User adduser(@RequestBody User user) {
		return us.save(user);
	}
	@PutMapping("/api/users")
	public User updateuser(@RequestBody User user) {
		return us.save(user);
	}
	
	@DeleteMapping("/api/users/{vid}")
	public void delete(@PathVariable int  vid) {
		us.deleteById(vid);
	}
}
