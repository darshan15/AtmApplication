package com.example.atm.controller;

import com.example.atm.dto.AuthRequest;
import com.example.atm.dto.TransactionRequest;
import com.example.atm.model.Account;
import com.example.atm.service.AccountService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping("/auth")
    @Operation(summary = "Authenticate user with account number and PIN")
    public ResponseEntity<?> authenticate(@RequestBody AuthRequest authRequest) {
        boolean isAuthenticated = accountService.authenticate(authRequest.getAccountNumber(), authRequest.getPin());
        if (isAuthenticated) {
            return ResponseEntity.ok(Map.of("message", "Authentication successful"));
        }
        return ResponseEntity.status(401).body(Map.of("message", "Authentication failed"));
    }

    @GetMapping("/accounts/{accountNumber}")
    @Operation(summary = "Get account balance and daily withdrawal limit")
    public ResponseEntity<Account> getAccountDetails(@PathVariable String accountNumber) {
        return ResponseEntity.ok(accountService.getAccountDetails(accountNumber));
    }

    @PostMapping("/accounts/{accountNumber}/deposit")
    @Operation(summary = "Deposit funds into an account")
    public ResponseEntity<Account> deposit(@PathVariable String accountNumber, @RequestBody TransactionRequest request) {
        return ResponseEntity.ok(accountService.deposit(accountNumber, request.getAmount()));
    }

    @PostMapping("/accounts/{accountNumber}/withdraw")
    @Operation(summary = "Withdraw funds from an account")
    public ResponseEntity<Account> withdraw(@PathVariable String accountNumber, @RequestBody TransactionRequest request) {
        return ResponseEntity.ok(accountService.withdraw(accountNumber, request.getAmount()));
    }
}