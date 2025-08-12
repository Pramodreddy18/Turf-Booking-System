package com.example.demo.service;

import com.example.demo.entity.VenueImage;
import java.util.List;

public interface VenueImageService {

   
  public  List<VenueImage> findImagesByVenueId(Integer venueId);

    
   public  VenueImage addImageToVenue(Integer venueId, String imageUrl);

    
  public  void deleteImage(Integer imageId);
}
