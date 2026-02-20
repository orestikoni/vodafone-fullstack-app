package al.tourist.touristspack.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tourist_packs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TouristModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    // single price only
    private Integer price;

    // numeric fields
    private Integer internet;
    private Integer nationalCalls;

    private Integer validityDays;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "tourist_pack_features", joinColumns = @JoinColumn(name = "pack_id"))
    @Column(name = "feature")
    @Builder.Default
    private List<String> features = new ArrayList<>();
}

