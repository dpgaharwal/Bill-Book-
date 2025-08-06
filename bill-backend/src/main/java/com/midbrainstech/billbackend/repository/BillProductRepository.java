package com.midbrainstech.billbackend.repository;

import com.midbrainstech.billbackend.model.BillProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BillProductRepository extends JpaRepository<BillProduct, Long> {
    // Add custom queries if needed
}

