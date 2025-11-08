package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

interface PropertyRepository extends JpaRepository<Property, Long> {
    
    List<Property> findByAvailableTrue();
    List<Property> findByType(String type);
    List<Property> findByPriceLessThan(Double price);
    List<Property> findByBedroomsGreaterThanEqual(Integer bedrooms);
}