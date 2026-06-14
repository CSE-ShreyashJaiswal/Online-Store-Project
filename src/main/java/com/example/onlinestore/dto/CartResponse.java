package com.example.onlinestore.dto;

import java.util.List;

public class CartResponse {

    private Long userId;
    private List<CartItemResponse> items;
    private int totalItems;
    private Double totalPrice;

    public CartResponse() {
    }

    public CartResponse(Long userId, List<CartItemResponse> items, int totalItems, Double totalPrice) {
        this.userId = userId;
        this.items = items;
        this.totalItems = totalItems;
        this.totalPrice = totalPrice;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public List<CartItemResponse> getItems() {
        return items;
    }

    public void setItems(List<CartItemResponse> items) {
        this.items = items;
    }

    public int getTotalItems() {
        return totalItems;
    }

    public void setTotalItems(int totalItems) {
        this.totalItems = totalItems;
    }

    public Double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }
}
