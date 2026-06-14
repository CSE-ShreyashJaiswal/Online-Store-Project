package com.example.onlinestore.service;

import com.example.onlinestore.dto.AddToCartRequest;
import com.example.onlinestore.dto.CartItemResponse;
import com.example.onlinestore.dto.CartResponse;
import com.example.onlinestore.model.CartItem;
import com.example.onlinestore.model.Item;
import com.example.onlinestore.model.User;
import com.example.onlinestore.repository.CartItemRepository;
import com.example.onlinestore.repository.ItemRepository;
import com.example.onlinestore.repository.UserRepository;
import com.example.onlinestore.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final ItemRepository itemRepository;

    public CartService(CartItemRepository cartItemRepository, UserRepository userRepository,
            ItemRepository itemRepository) {
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.itemRepository = itemRepository;
    }

    public CartItemResponse addToCart(Long userId, AddToCartRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Item item = itemRepository.findById(request.getItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Item not found"));

        Optional<CartItem> existingEntry = cartItemRepository.findByUserIdAndItemId(userId, request.getItemId());

        CartItem cartItem;
        if (existingEntry.isPresent()) {
            cartItem = existingEntry.get();
            cartItem.setQuantity(cartItem.getQuantity() + request.getQuantity());
        } else {
            cartItem = new CartItem(user, item, request.getQuantity());
        }

        CartItem saved = cartItemRepository.save(cartItem);
        return toCartItemResponse(saved);
    }

    public CartResponse getCart(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }

        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        List<CartItemResponse> itemResponses = cartItems.stream()
                .map(this::toCartItemResponse)
                .collect(Collectors.toList());

        int totalItems = cartItems.stream().mapToInt(CartItem::getQuantity).sum();
        double totalPrice = itemResponses.stream().mapToDouble(CartItemResponse::getLineTotal).sum();

        return new CartResponse(userId, itemResponses, totalItems, totalPrice);
    }

    public CartItemResponse updateQuantity(Long userId, Long itemId, int quantity) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }

        CartItem cartItem = cartItemRepository.findByUserIdAndItemId(userId, itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (quantity <= 0) {
            cartItemRepository.delete(cartItem);
            return null; // Signals controller that the item was successfully dropped and the stack should render a specific status or generic clear array
        }

        cartItem.setQuantity(quantity);
        CartItem saved = cartItemRepository.save(cartItem);
        return toCartItemResponse(saved);
    }

    @Transactional
    public void removeFromCart(Long userId, Long itemId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }

        CartItem cartItem = cartItemRepository.findByUserIdAndItemId(userId, itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        cartItemRepository.delete(cartItem);
    }

    @Transactional
    public void clearCart(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }

        cartItemRepository.deleteByUserId(userId);
    }

    private CartItemResponse toCartItemResponse(CartItem cartItem) {
        return new CartItemResponse(
                cartItem.getId(),
                cartItem.getItem().getId(),
                cartItem.getItem().getName(),
                cartItem.getItem().getPrice(),
                cartItem.getQuantity(),
                cartItem.getAddedAt());
    }
}
