package al.tourist.touristspack.repository;

import al.tourist.touristspack.model.TouristModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TouristPackRepository extends JpaRepository<TouristModel, Long> {
}
