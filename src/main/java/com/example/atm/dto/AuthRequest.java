package com.example.atm.dto;
import lombok.Data;

@Data
public class AuthRequest {
    private String accountNumber;
    private String pin;
}

