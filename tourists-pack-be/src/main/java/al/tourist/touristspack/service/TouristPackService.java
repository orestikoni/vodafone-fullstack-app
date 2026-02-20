package al.tourist.touristspack.service;

import al.tourist.touristspack.dto.CreateTouristPackRequest;
import al.tourist.touristspack.model.TouristModel;

import java.util.List;

public interface TouristPackService {
    List<TouristModel> findAll();
    TouristModel findById(Long id);
    TouristModel create(CreateTouristPackRequest req);
    TouristModel update(Long id, CreateTouristPackRequest req);
    void delete(Long id);

}
