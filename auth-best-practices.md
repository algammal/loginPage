# Authentication & Authorization Best Practices

This document outlines the core requirements and best practices for creating a secure login page and managing user sessions, specifically focusing on JWTs (JSON Web Tokens).

## 1. Token Storage Strategy (Crucial)

- **Never use `localStorage` or `sessionStorage`** for storing access tokens or refresh tokens. These storage mechanisms are accessible via JavaScript, making your application highly vulnerable to Cross-Site Scripting (XSS) attacks. If an attacker injects malicious scripts, they can easily steal the tokens.
- **Store tokens in `HttpOnly` Cookies.**
  - `HttpOnly`: Ensures the cookie cannot be accessed via client-side JavaScript (`document.cookie`), neutralizing the risk of token theft via XSS.
  - `Secure`: Ensures the cookie is only sent over HTTPS connections, protecting against Man-in-the-Middle (MitM) attacks.
  - `SameSite=Strict` or `Lax`: Protects against Cross-Site Request Forgery (CSRF) by preventing the browser from sending the cookie with cross-site requests.

## 2. JWT Architecture (Access & Refresh Tokens)

- **Short-lived Access Tokens**: JWT access tokens should have a very short lifespan (e.g., 5 to 15 minutes). This limits the window of opportunity if a token is somehow compromised.
- **Long-lived Refresh Tokens**: Use refresh tokens (valid for e.g., 7 days or 30 days) to obtain new access tokens without requiring the user to re-authenticate manually.
- **Refresh Token Rotation**: Implement token rotation. Every time a refresh token is used to get a new access token, issue a brand new refresh token and invalidate the old one. If an attacker steals a refresh token and the legitimate user also uses their token, the reuse will be detected, and the server can revoke the entire token family, requiring the user to log in again.

## 3. Login Page UI & API Best Practices

- **HTTPS is Mandatory**: The login page and API must be served over HTTPS. Never transmit passwords or tokens over plain HTTP.
- **Generic Error Messages**: Prevent username/email enumeration. Instead of returning "Email not found" or "Incorrect password", return a generic message like "Invalid email or password."
- **Rate Limiting**: Protect the login endpoint with rate limiting to prevent brute-force attacks and credential stuffing.
- **Progressive Delays / Account Lockout**: Implement a system that introduces delays (e.g., waiting 30 seconds after 5 failed attempts) or temporarily locks an account to deter repeated guessing attacks.
- **CSRF Protection**: If using cookies for session management, ensure you have anti-CSRF tokens in place for state-changing requests, especially if `SameSite=Lax` is not fully sufficient for your architecture.
- **No Inline Styles**: Adhere to clean UI code practices by using modern utility classes (like Tailwind CSS) or external stylesheets instead of messy inline styles (`style={{...}}`).
