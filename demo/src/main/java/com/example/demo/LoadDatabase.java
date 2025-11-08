package com.example.demo;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class LoadDatabase {

  private static final Logger log = LoggerFactory.getLogger(LoadDatabase.class);

  @Bean
CommandLineRunner initDatabase(PropertyRepository repository) {
    return args -> {
        log.info("Preloading " + repository.save(new Property(
            "Rua das Flores, 123", "CASA", 150.0, 3, 2, 350000.00, true, "Casa com jardim espaçoso"
        )));
        log.info("Preloading " + repository.save(new Property(
            "Av. Principal, 456", "APARTAMENTO", 80.0, 2, 1, 180000.00, true, "Apartamento novo com vista"
        )));
    };
  }
}