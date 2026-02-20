package al.tourist.touristspack.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivationResponse {
    private Long id;
    private Long packId;
    private String status;
    private Instant createdAt;
}
