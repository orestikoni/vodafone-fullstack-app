package al.tourist.touristspack.service.impl;

import al.tourist.touristspack.dto.ActivationRequest;
import al.tourist.touristspack.exception.ResourceNotFoundException;
import al.tourist.touristspack.exception.ResourceAlreadyExistsException;
import al.tourist.touristspack.model.Activation;
import al.tourist.touristspack.model.TouristModel;
import al.tourist.touristspack.repository.ActivationRepository;
import al.tourist.touristspack.repository.TouristPackRepository;
import al.tourist.touristspack.service.ActivationService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class ActivationServiceImpl implements ActivationService {

    private final TouristPackRepository packRepo;
    private final ActivationRepository activationRepo;

    public ActivationServiceImpl(TouristPackRepository packRepo, ActivationRepository activationRepo) {
        this.packRepo = packRepo;
        this.activationRepo = activationRepo;
    }

    @Override
    @Transactional
    public Activation activate(Long packId, ActivationRequest req) {
        TouristModel pack = packRepo.findById(packId)
                .orElseThrow(() -> new ResourceNotFoundException("TouristPack", packId));

        // Prevent duplicate activation by same phone OR same email for the same pack
        if (req.getPhone() != null && activationRepo.existsByPhoneAndPack_Id(req.getPhone(), packId)) {
            throw new ResourceAlreadyExistsException("Activation", req.getPhone());
        }

        if (req.getEmail() != null && activationRepo.existsByEmailAndPack_Id(req.getEmail(), packId)) {
            throw new ResourceAlreadyExistsException("Activation", req.getEmail());
        }

        Activation a = Activation.builder()
                .pack(pack)
                .name(req.getName())
                .surname(req.getSurname())
                .email(req.getEmail())
                .phone(req.getPhone())
                .status("CONFIRMED")
                .createdAt(Instant.now())
                .build();

        return activationRepo.save(a);
    }

    @Override
    @Transactional
    public Activation deactivate(Long activationId) {
        Activation a = activationRepo.findById(activationId)
                .orElseThrow(() -> new ResourceNotFoundException("Activation", activationId));
        a.setStatus("CANCELLED");
        return activationRepo.save(a);
    }
}
