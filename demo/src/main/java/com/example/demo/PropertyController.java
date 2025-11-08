package com.example.demo;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin

class PropertyController {

    private final PropertyRepository repository;

    PropertyController(PropertyRepository repository) {
        this.repository = repository;
    }

    // GET - Listar todos os imóveis
    @GetMapping("/properties")
    List<Property> all() {
        return repository.findAll();
    }

    // GET - Buscar imóvel por ID
    @GetMapping("/properties/{id}")
    Property one(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new PropertyNotFoundException(id));
    }

    // POST - Criar novo imóvel
    @PostMapping("/properties")
    Property newProperty(@RequestBody Property newProperty) {
        return repository.save(newProperty);
    }

    // PUT - Atualizar imóvel
    @PutMapping("/properties/{id}")
    Property replaceProperty(@RequestBody Property newProperty, @PathVariable Long id) {
        return repository.findById(id)
                .map(property -> {
                    property.setAddress(newProperty.getAddress());
                    property.setType(newProperty.getType());
                    property.setArea(newProperty.getArea());
                    property.setBedrooms(newProperty.getBedrooms());
                    property.setBathrooms(newProperty.getBathrooms());
                    property.setPrice(newProperty.getPrice());
                    property.setAvailable(newProperty.getAvailable());
                    property.setDescription(newProperty.getDescription());
                    return repository.save(property);
                })
                .orElseGet(() -> {
                    newProperty.setId(id);
                    return repository.save(newProperty);
                });
    }

    // DELETE - Excluir imóvel
    @DeleteMapping("/properties/{id}")
    void deleteProperty(@PathVariable Long id) {
        repository.deleteById(id);
    }

    // GET - Buscar imóveis disponíveis
    @GetMapping("/properties/available")
    List<Property> availableProperties() {
        return repository.findByAvailableTrue();
    }

    // GET - Buscar imóveis por tipo
    @GetMapping("/properties/type/{type}")
    List<Property> byType(@PathVariable String type) {
        return repository.findByType(type);
    }
}