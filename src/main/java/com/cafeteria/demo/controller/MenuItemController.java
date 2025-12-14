package com.cafeteria.demo.controller;

import com.cafeteria.demo.model.MenuItem;
import com.cafeteria.demo.repository.MenuItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin("*")
public class MenuItemController {

    @Autowired
    private MenuItemRepository repo;

    @GetMapping
    public List<MenuItem> getAllItems() {
        return repo.findAll();
    }

    @PostMapping("/save")
    public MenuItem save(@RequestBody MenuItem item) {
        return repo.save(item);
    }
}
