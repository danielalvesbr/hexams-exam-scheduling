package com.hexamsorg.utils;

public class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}