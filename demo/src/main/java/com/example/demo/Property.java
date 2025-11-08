package com.example.demo;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
class Property {
    
    @Id
    @GeneratedValue
    private Long id;
    
    private String address;
    private String type;         // CASA, APARTAMENTO, COMERCIAL, TERRENO
    private Double area;         // m²
    private Integer bedrooms;
    private Integer bathrooms;
    private Double price;
    private Boolean available;
    private String description;

    public Property() {}

    public Property(String address, String type, Double area, 
                   Integer bedrooms, Integer bathrooms, Double price, 
                   Boolean available, String description) {
        this.address = address;
        this.type = type;
        this.area = area;
        this.bedrooms = bedrooms;
        this.bathrooms = bathrooms;
        this.price = price;
        this.available = available;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public Double getArea() { return area; }
    public void setArea(Double area) { this.area = area; }
    
    public Integer getBedrooms() { return bedrooms; }
    public void setBedrooms(Integer bedrooms) { this.bedrooms = bedrooms; }
    
    public Integer getBathrooms() { return bathrooms; }
    public void setBathrooms(Integer bathrooms) { this.bathrooms = bathrooms; }
    
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    
    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Property)) return false;
        Property property = (Property) o;
        return Objects.equals(id, property.id) && 
               Objects.equals(address, property.address) &&
               Objects.equals(type, property.type) &&
               Objects.equals(area, property.area) &&
               Objects.equals(bedrooms, property.bedrooms) &&
               Objects.equals(bathrooms, property.bathrooms) &&
               Objects.equals(price, property.price) &&
               Objects.equals(available, property.available) &&
               Objects.equals(description, property.description);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, address, type, area, bedrooms, bathrooms, price, available, description);
    }

    @Override
    public String toString() {
        return "Property{" +
                "id=" + id +
                ", address='" + address + '\'' +
                ", type='" + type + '\'' +
                ", area=" + area +
                ", bedrooms=" + bedrooms +
                ", bathrooms=" + bathrooms +
                ", price=" + price +
                ", available=" + available +
                ", description='" + description + '\'' +
                '}';
    }
}