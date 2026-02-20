package al.tourist.touristspack.repository;

import al.tourist.touristspack.model.Activation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActivationRepository extends JpaRepository<Activation, Long> {
    // JPA derived query to check if an activation exists for given phone + pack
    boolean existsByPhoneAndPack_Id(String phone, Long packId);

    // JPA derived query to check if an activation exists for given email + pack
    boolean existsByEmailAndPack_Id(String email, Long packId);
}
