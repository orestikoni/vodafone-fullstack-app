package al.tourist.touristspack.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddCartItemRequest {
    private String productId;
    private Integer quantity = 1;
}
