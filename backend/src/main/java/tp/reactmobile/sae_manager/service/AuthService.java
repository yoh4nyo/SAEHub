// Gere l'authentification simple de l'application.
package tp.reactmobile.sae_manager.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AuthService {

    private final String expectedUsername;
    private final String expectedPassword;
    private final Set<String> activeTokens = ConcurrentHashMap.newKeySet();

    public AuthService(
            @Value("${app.auth.username}") String expectedUsername,
            @Value("${app.auth.password}") String expectedPassword) {
        this.expectedUsername = expectedUsername;
        this.expectedPassword = expectedPassword;
    }

    public Optional<String> login(String username, String password) {
        if (isBlank(username) || isBlank(password)) {
            return Optional.empty();
        }

        if (!expectedUsername.equals(username.trim()) || !expectedPassword.equals(password)) {
            return Optional.empty();
        }

        String token = UUID.randomUUID().toString();
        activeTokens.add(token);
        return Optional.of(token);
    }

    public boolean isAuthenticated(String token) {
        return token != null && activeTokens.contains(token.trim());
    }

    public void logout(String token) {
        if (token == null) {
            return;
        }
        activeTokens.remove(token.trim());
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }
}