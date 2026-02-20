package al.tourist.touristspack.service;

import al.tourist.touristspack.dto.ActivationRequest;
import al.tourist.touristspack.model.Activation;

public interface ActivationService {
    Activation activate(Long packId, ActivationRequest req);
    Activation deactivate(Long activationId);

}
