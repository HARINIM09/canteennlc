package com.cafeteria.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cafeteria.demo.model.MenuItem;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {}
