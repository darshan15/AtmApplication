package com.example.atm.config;

import com.example.atm.model.Account;
import com.example.atm.repository.AccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;
import java.time.LocalDate;

@Configuration
public class AppConfig {

    @Bean
    CommandLineRunner commandLineRunner(AccountRepository repository) {
        return args -> {
            // Account 1
            if (repository.findByAccountNumber("123456789").isEmpty()) {
                Account account1 = new Account(
                        null, "123456789", "1234",
                        new BigDecimal("5000.00"), new BigDecimal("1000.00"),
                        BigDecimal.ZERO, LocalDate.now()
                );
                repository.save(account1);
                System.out.println("Default account created. Account: 123456789, PIN: 1234");
            }

            // Account 2
            if (repository.findByAccountNumber("987654321").isEmpty()) {
                Account account2 = new Account(
                        null, "987654321", "4321",
                        new BigDecimal("2500.00"), new BigDecimal("1000.00"),
                        BigDecimal.ZERO, LocalDate.now()
                );
                repository.save(account2);
                System.out.println("Second account created. Account: 987654321, PIN: 4321");
            }
        };
    }
}