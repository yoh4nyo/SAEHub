// Gere l'upload et la lecture des images de galerie.
package tp.reactmobile.sae_manager.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tp.reactmobile.sae_manager.service.AuthService;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/uploads")
@CrossOrigin(origins = "*")
public class UploadController {

    private final AuthService authService;
    private final Path uploadPath;

    public UploadController(
            AuthService authService,
            @Value("${app.upload.dir:./uploads}") String uploadDir) {
        this.authService = authService;
        this.uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();

        try {
            Files.createDirectories(this.uploadPath);
        } catch (IOException exception) {
            throw new IllegalStateException("Impossible de creer le dossier d'upload.", exception);
        }
    }

    @PostMapping("/images")
    public ResponseEntity<?> uploadImage(
            @RequestHeader(value = "X-Auth-Token", required = false) String authToken,
            @RequestParam("file") MultipartFile file) {
        if (!authService.isAuthenticated(authToken)) {
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED);
        }

        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body("Le fichier est obligatoire.");
        }

        String contentType = file.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            return ResponseEntity.badRequest().body("Le fichier doit etre une image.");
        }

        String extension = buildExtension(file.getOriginalFilename(), contentType);
        String fileName = UUID.randomUUID() + extension;
        Path targetPath = uploadPath.resolve(fileName).normalize();

        try {
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Impossible d'enregistrer l'image.");
        }

        String fileUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/api/uploads/files/")
                .path(fileName)
                .toUriString();

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("url", fileUrl));
    }

    @GetMapping("/files/{fileName:.+}")
    public ResponseEntity<Resource> getImage(@PathVariable String fileName) {
        Path filePath = uploadPath.resolve(fileName).normalize();
        if (!filePath.startsWith(uploadPath)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        try {
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                return new ResponseEntity<>(HttpStatus.NOT_FOUND);
            }

            MediaType mediaType = MediaTypeFactory.getMediaType(resource)
                    .orElse(MediaType.APPLICATION_OCTET_STREAM);

            return ResponseEntity.ok()
                    .contentType(mediaType)
                    .body(resource);
        } catch (IOException exception) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    private String buildExtension(String originalFileName, String contentType) {
        if (originalFileName != null) {
            int lastDotIndex = originalFileName.lastIndexOf('.');
            if (lastDotIndex >= 0 && lastDotIndex < originalFileName.length() - 1) {
                return originalFileName.substring(lastDotIndex);
            }
        }

        return switch (contentType) {
            case "image/png" -> ".png";
            case "image/webp" -> ".webp";
            case "image/gif" -> ".gif";
            default -> ".jpg";
        };
    }
}