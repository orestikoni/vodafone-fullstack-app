package al.tourist.touristspack.controller;

import al.tourist.touristspack.dto.ActivationRequest;
import al.tourist.touristspack.dto.ActivationResponse;
import al.tourist.touristspack.dto.CreateTouristPackRequest;
import al.tourist.touristspack.model.Activation;
import al.tourist.touristspack.model.TouristModel;
import al.tourist.touristspack.service.ActivationService;
import al.tourist.touristspack.service.TouristPackService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packs")
@CrossOrigin(origins = "http://localhost:3000")
public class TouristController {

    private final TouristPackService packService;
    private final ActivationService activationService;

    public TouristController(TouristPackService packService, ActivationService activationService) {
        this.packService = packService;
        this.activationService = activationService;
    }

    @GetMapping
    public ResponseEntity<List<TouristModel>> getAllPackages() {
        try {
            return ResponseEntity.ok(packService.findAll());
        } catch (Exception ex){
            ex.printStackTrace();
            return ResponseEntity.ok(List.of());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<TouristModel> getPackage(@PathVariable Long id) {
        return ResponseEntity.ok(packService.findById(id));
    }

    @PostMapping
    public ResponseEntity<TouristModel> createPackage(@Valid @RequestBody CreateTouristPackRequest req) {
        TouristModel created = packService.create(req);
        return ResponseEntity.status(201).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TouristModel> updatePackage(@PathVariable Long id, @Valid @RequestBody CreateTouristPackRequest req) {
        TouristModel updated = packService.update(id, req);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePackage(@PathVariable Long id) {
        packService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/activate")
    public ResponseEntity<ActivationResponse> activatePackage(@PathVariable Long id, @Valid @RequestBody ActivationRequest req) {
        Activation act = activationService.activate(id, req);
        ActivationResponse resp = new ActivationResponse(
                act.getId(),
                act.getPack() != null ? act.getPack().getId() : null,
                act.getStatus(),
                act.getCreatedAt()
        );
        return ResponseEntity.status(201).body(resp);
    }

    @PostMapping("/activations/{id}/deactivate")
    public ResponseEntity<ActivationResponse> deactivate(@PathVariable Long id) {
        Activation a = activationService.deactivate(id);
        ActivationResponse resp = new ActivationResponse(a.getId(), a.getPack() != null ? a.getPack().getId() : null, a.getStatus(), a.getCreatedAt());
        return ResponseEntity.ok(resp);
    }


}
