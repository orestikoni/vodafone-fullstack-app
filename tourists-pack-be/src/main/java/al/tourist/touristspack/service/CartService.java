package al.tourist.touristspack.service;

import al.tourist.touristspack.dto.AddCartItemRequest;
import al.tourist.touristspack.dto.CartResponse;

public interface CartService {
    CartResponse createCart();
    CartResponse getCart(Long cartId);
    CartResponse addItem(Long cartId, AddCartItemRequest req);
    CartResponse removeItem(Long cartId, Long itemId);
    void clearCart(Long cartId);
}
