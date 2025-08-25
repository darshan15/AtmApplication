// src/main/java/com/example/atm/service/AccountService.java
package com.example.atm.service;

import com.example.atm.exception.*;
import com.example.atm.model.Account;
import com.example.atm.repository.AccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final AccountRepository accountRepository;

    public boolean authenticate(String accountNumber, String pin) {
        Account account = getAccountByNumber(accountNumber);
        if (!account.getPin().equals(pin)) {
            throw new InvalidPinException("Invalid PIN provided.");
        }
        return true;
    }

    public Account getAccountDetails(String accountNumber) {
        return getAccountByNumber(accountNumber);
    }

    @Transactional
    public Account deposit(String accountNumber, BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Deposit amount must be positive.");
        }
        Account account = getAccountByNumber(accountNumber);
        account.setBalance(account.getBalance().add(amount));
        return accountRepository.save(account);
    }

    @Transactional
    public Account withdraw(String accountNumber, BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Withdrawal amount must be positive.");
        }
        Account account = getAccountByNumber(accountNumber);

        // Reset daily withdrawal amount if it's a new day
        if (!account.getLastWithdrawalDate().equals(LocalDate.now())) {
            account.setTodaysWithdrawals(BigDecimal.ZERO);
            account.setLastWithdrawalDate(LocalDate.now());
        }

        // Check if withdrawal exceeds daily limit
        if (account.getTodaysWithdrawals().add(amount).compareTo(account.getDailyWithdrawalLimit()) > 0) {
            throw new LimitExceededException("Daily withdrawal limit exceeded.");
        }

        // Check for sufficient funds
        if (account.getBalance().compareTo(amount) < 0) {
            throw new InsufficientFundsException("Insufficient funds.");
        }

        account.setBalance(account.getBalance().subtract(amount));
        account.setTodaysWithdrawals(account.getTodaysWithdrawals().add(amount));
        return accountRepository.save(account);
    }

    private Account getAccountByNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new AccountNotFoundException("Account not found."));
    }
}