package com.example.demo.configuration;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // This configuration allows your React app (running on localhost:3000)
        // to make API calls to your Spring Boot app (running on localhost:8080)
        registry.addMapping("/api/**") // Apply to all routes under /api/
            .allowedOrigins("http://localhost:5173") // Trust requests from this origin
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Allow these HTTP methods
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}

