package com.example.onlinestore.controller;

import com.example.onlinestore.dto.AddToCartRequest;
import com.example.onlinestore.dto.CartItemResponse;
import com.example.onlinestore.dto.CartResponse;
import com.example.onlinestore.service.CartService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users/{userId}/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<CartResponse> getCart(@PathVariable Long userId) {
        CartResponse cart = cartService.getCart(userId);
        return ResponseEntity.ok(cart);
    }

    @PostMapping
    public ResponseEntity<CartItemResponse> addToCart(@PathVariable Long userId,
            @Valid @RequestBody AddToCartRequest request) {
        CartItemResponse cartItem = cartService.addToCart(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartItem);
    }

    @PutMapping("/{itemId}")
    public ResponseEntity<CartItemResponse> updateQuantity(@PathVariable Long userId,
            @PathVariable Long itemId, @RequestParam int quantity) {
        CartItemResponse cartItem = cartService.updateQuantity(userId, itemId, quantity);
        if (cartItem == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(cartItem);
    }

    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long userId, @PathVariable Long itemId) {
        cartService.removeFromCart(userId, itemId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> clearCart(@PathVariable Long userId) {
        cartService.clearCart(userId);
        return ResponseEntity.noContent().build();
    }
}
