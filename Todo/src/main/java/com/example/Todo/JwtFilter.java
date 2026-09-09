package com.example.Todo;

import com.example.Todo.Utils.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        System.out.println("REQUEST = " + request.getRequestURI());
        System.out.println("AUTH HEADER = " + authHeader);

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);

            System.out.println("TOKEN RECEIVED = " + token);

            if (jwtUtil.validateJwtToken(token)) {

                System.out.println("TOKEN VALID");

                String email = jwtUtil.extractEmail(token);

                System.out.println("EMAIL = " + email);

                var auth = new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        List.of()
                );

                SecurityContextHolder.getContext().setAuthentication(auth);

                System.out.println(
                        "AUTHENTICATION = " +
                                SecurityContextHolder.getContext().getAuthentication()
                );

            } else {
                System.out.println("TOKEN INVALID");
            }

        } else {
            System.out.println("NO BEARER TOKEN");

        }

        filterChain.doFilter(request, response);
    }
}
