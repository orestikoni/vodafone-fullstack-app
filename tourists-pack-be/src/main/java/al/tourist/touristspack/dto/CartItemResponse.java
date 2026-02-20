package al.tourist.touristspack.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemResponse {
    private Long id;
    private String productId;
    private String title;
    private Integer priceLek;
    private Integer quantity;
}
