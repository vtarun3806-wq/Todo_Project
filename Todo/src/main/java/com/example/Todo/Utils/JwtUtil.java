package com.example.Todo.Utils;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtUtil {
    private final String SECRET = "uyright08gk0958inboyhowareyoufungiknowsonbutdkhowdoyoudothesedaysdoug";
    private final long EXPIRATION = 1000*60*60;
    private final SecretKey secretkey = Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));

    public String generateToken(String email)
    {
        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(secretkey)
                .compact();
    }
    public String extractEmail(String token)
    {
        return Jwts.parser()
                .verifyWith(secretkey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }
    public boolean validateJwtToken(String token)
    {
        try{
            extractEmail(token);
            return true;
        }catch(JwtException exception)
        {
            return false;
        }
    }
}
