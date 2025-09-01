package com.bankofapis.auth.web;
import com.bankofapis.common.dto.LoginRequest;
import com.bankofapis.common.dto.RegisterRequest;
import com.bankofapis.common.dto.TokenResponse;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private static final String SECRET = System.getenv().getOrDefault("JWT_SECRET","dev-secret-change-me-please-dev-secret");
  @PostMapping("/register")
  public ResponseEntity<Map<String,Object>> register(@RequestBody RegisterRequest req){
    return ResponseEntity.ok(Map.of("status","REGISTERED","email",req.email(),"name",req.name()));
  }
  @PostMapping("/login")
  public ResponseEntity<TokenResponse> login(@RequestBody LoginRequest req){
    String token = Jwts.builder()
      .subject(req.email())
      .issuedAt(new Date())
      .expiration(Date.from(Instant.now().plusSeconds(3600)))
      .signWith(Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8)))
      .compact();
    return ResponseEntity.ok(new TokenResponse(token));
  }
  @GetMapping("/me")
  public ResponseEntity<Map<String,Object>> me(@RequestHeader("Authorization") String authHeader){
    String sub = "unknown";
    try {
      var jws = Jwts.parserBuilder().setSigningKey(Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8))).build()
        .parseClaimsJws(authHeader.replace("Bearer ",""));
      sub = jws.getBody().getSubject();
    } catch (Exception ignored){}
    return ResponseEntity.ok(Map.of("email", sub));
  }
}
