package al.tourist.touristspack.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateTouristPackRequest {
    @NotBlank
    private String title;

    @NotNull
    private Integer price;

    @NotNull
    private Integer internet;

    @NotNull
    private Integer nationalCalls;

    @NotNull
    private Integer validityDays;

    private List<String> features;
}
