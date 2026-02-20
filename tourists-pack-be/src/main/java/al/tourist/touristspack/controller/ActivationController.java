package al.tourist.touristspack.controller;

import al.tourist.touristspack.dto.ActivationResponse;
import al.tourist.touristspack.model.Activation;
import al.tourist.touristspack.service.ActivationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/activations")
@CrossOrigin(origins = "http://localhost:3000")
public class ActivationController {

    private final ActivationService activationService;

    public ActivationController(ActivationService activationService) {
        this.activationService = activationService;
    }

    @PostMapping("/{id}/deactivate")
    public ResponseEntity<ActivationResponse> deactivate(@PathVariable Long id) {
        Activation act = activationService.deactivate(id);
        ActivationResponse resp = new ActivationResponse(
                act.getId(),
                act.getPack() != null ? act.getPack().getId() : null,
                act.getStatus(),
                act.getCreatedAt()
        );
        return ResponseEntity.ok(resp);
    }
}
