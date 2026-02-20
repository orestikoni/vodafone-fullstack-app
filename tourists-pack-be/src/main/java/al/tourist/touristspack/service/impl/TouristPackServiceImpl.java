package al.tourist.touristspack.service.impl;

import al.tourist.touristspack.dto.CreateTouristPackRequest;
import al.tourist.touristspack.exception.ResourceNotFoundException;
import al.tourist.touristspack.model.TouristModel;
import al.tourist.touristspack.repository.TouristPackRepository;
import al.tourist.touristspack.service.TouristPackService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TouristPackServiceImpl implements TouristPackService {

    private final TouristPackRepository repo;

    public TouristPackServiceImpl(TouristPackRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<TouristModel> findAll() {
        return repo.findAll();
    }

    @Override
    public TouristModel findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("TouristPack", id));
    }

    @Override
    public TouristModel create(CreateTouristPackRequest req) {
        List<String> features = req.getFeatures() != null ? req.getFeatures() : new ArrayList<>();

        TouristModel p = TouristModel.builder()
                .title(req.getTitle())
                .price(req.getPrice())
                .internet(req.getInternet())
                .nationalCalls(req.getNationalCalls())
                .validityDays(req.getValidityDays())
                .features(features)
                .build();
        return repo.save(p);
    }

    @Override
    public TouristModel update(Long id, CreateTouristPackRequest req) {
        TouristModel existing = findById(id);
        existing.setTitle(req.getTitle());
        existing.setPrice(req.getPrice());
        existing.setInternet(req.getInternet());
        existing.setNationalCalls(req.getNationalCalls());
        existing.setValidityDays(req.getValidityDays());
        existing.setFeatures(req.getFeatures() != null ? req.getFeatures() : new ArrayList<>());
        return repo.save(existing);
    }

    @Override
    public void delete(Long id) {
        if (!repo.existsById(id)) throw new ResourceNotFoundException("TouristPack", id);
        repo.deleteById(id);
    }
}
