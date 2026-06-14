package com.example.onlinestore.controller;

import com.example.onlinestore.dto.CategoryRequest;
import com.example.onlinestore.dto.CategoryResponse;
import com.example.onlinestore.model.Item;
import com.example.onlinestore.service.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<CategoryResponse> createCategory(@Valid @RequestBody CategoryRequest request) {
        CategoryResponse response = categoryService.createCategory(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public List<CategoryResponse> getAllCategories() {
        return categoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoryResponse> getCategoryById(@PathVariable Long id) {
        CategoryResponse response = categoryService.getCategoryById(id);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CategoryResponse> updateCategory(@PathVariable Long id,
            @Valid @RequestBody CategoryRequest request) {
        CategoryResponse response = categoryService.updateCategory(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/items")
    public List<Item> getItemsByCategory(@PathVariable Long id) {
        return categoryService.getItemsByCategory(id);
    }

    @PutMapping("/{categoryId}/items/{itemId}")
    public ResponseEntity<Item> assignItemToCategory(@PathVariable Long categoryId,
            @PathVariable Long itemId) {
        Item item = categoryService.assignItemToCategory(itemId, categoryId);
        return ResponseEntity.ok(item);
    }

    @DeleteMapping("/{categoryId}/items/{itemId}")
    public ResponseEntity<Item> removeItemFromCategory(@PathVariable Long categoryId,
            @PathVariable Long itemId) {
        Item item = categoryService.removeItemFromCategory(itemId);
        return ResponseEntity.ok(item);
    }
}
