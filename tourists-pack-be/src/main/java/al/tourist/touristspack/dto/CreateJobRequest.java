package al.tourist.touristspack.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateJobRequest {
    // optional id: if present and available it will be used; if absent, server generates a UUID-like id
    private String id;

    @NotBlank
    private String title;

    @NotBlank
    private String dept;

    @NotBlank
    private String location;

    @NotBlank
    private String type;

    private String intro;
    private List<String> responsibilities;
    private List<String> requirements;
    private String salary;
    private String image;
}
