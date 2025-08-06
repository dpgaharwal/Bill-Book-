package com.midbrainstech.billbackend.repository;

import com.midbrainstech.billbackend.model.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    // Add custom queries if needed
}

