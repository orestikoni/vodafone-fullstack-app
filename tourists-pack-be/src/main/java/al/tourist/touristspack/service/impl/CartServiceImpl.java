package al.tourist.touristspack.service.impl;

import al.tourist.touristspack.dto.AddCartItemRequest;
import al.tourist.touristspack.dto.CartItemResponse;
import al.tourist.touristspack.dto.CartResponse;
import al.tourist.touristspack.exception.ResourceNotFoundException;
import al.tourist.touristspack.model.Cart;
import al.tourist.touristspack.model.CartItem;
import al.tourist.touristspack.model.Product;
import al.tourist.touristspack.repository.CartItemRepository;
import al.tourist.touristspack.repository.CartRepository;
import al.tourist.touristspack.repository.ProductRepository;
import al.tourist.touristspack.service.CartService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.stream.Collectors;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepo;
    private final ProductRepository productRepo;
    private final CartItemRepository itemRepo;

    public CartServiceImpl(CartRepository cartRepo, ProductRepository productRepo, CartItemRepository itemRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.itemRepo = itemRepo;
    }

    @Override
    public CartResponse createCart() {
        Cart c = Cart.builder()
                .createdAt(Instant.now())
                .build();
        Cart saved = cartRepo.save(c);
        return toDto(saved);
    }

    @Override
    public CartResponse getCart(Long cartId) {
        Cart c = cartRepo.findById(cartId).orElseThrow(() -> new ResourceNotFoundException("Cart", cartId));
        return toDto(c);
    }

    @Override
    @Transactional
    public CartResponse addItem(Long cartId, AddCartItemRequest req) {
        Cart cart = cartRepo.findById(cartId).orElseThrow(() -> new ResourceNotFoundException("Cart", cartId));
        Product p = productRepo.findById(req.getProductId()).orElseThrow(() -> new ResourceNotFoundException("Product", req.getProductId()));

        // check if item already in cart -> increase qty
        CartItem existing = cart.getItems().stream()
                .filter(i -> req.getProductId().equals(i.getProductId()))
                .findFirst()
                .orElse(null);

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + (req.getQuantity() == null ? 1 : req.getQuantity()));
            itemRepo.save(existing);
        } else {
            CartItem item = CartItem.builder()
                    .productId(p.getId())
                    .title(p.getTitle())
                    .priceLek(p.getPriceLek())
                    .quantity(req.getQuantity() == null ? 1 : req.getQuantity())
                    .cart(cart)
                    .build();
            cart.getItems().add(item);
            itemRepo.save(item);
        }
        cartRepo.save(cart);
        return toDto(cart);
    }

    @Override
    @Transactional
    public CartResponse removeItem(Long cartId, Long itemId) {
        Cart cart = cartRepo.findById(cartId).orElseThrow(() -> new ResourceNotFoundException("Cart", cartId));
        CartItem item = itemRepo.findById(itemId).orElseThrow(() -> new ResourceNotFoundException("CartItem", itemId));
        if (!item.getCart().getId().equals(cartId)) throw new ResourceNotFoundException("CartItem", itemId);
        cart.getItems().removeIf(i -> i.getId().equals(itemId));
        itemRepo.delete(item);
        cartRepo.save(cart);
        return toDto(cart);
    }

    @Override
    @Transactional
    public void clearCart(Long cartId) {
        Cart cart = cartRepo.findById(cartId).orElseThrow(() -> new ResourceNotFoundException("Cart", cartId));
        cart.getItems().forEach(itemRepo::delete);
        cart.getItems().clear();
        cartRepo.save(cart);
    }

    private CartResponse toDto(Cart cart) {
        return CartResponse.builder()
                .id(cart.getId())
                .items(cart.getItems().stream()
                        .map(i -> CartItemResponse.builder()
                                .id(i.getId())
                                .productId(i.getProductId())
                                .title(i.getTitle())
                                .priceLek(i.getPriceLek())
                                .quantity(i.getQuantity())
                                .build())
                        .collect(Collectors.toList()))
                .build();
    }
}
