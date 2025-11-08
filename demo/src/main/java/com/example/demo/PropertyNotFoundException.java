package com.example.demo;

class PropertyNotFoundException extends RuntimeException {

    PropertyNotFoundException(Long id) {
        super("Could not find property with id: " + id);
    }
}