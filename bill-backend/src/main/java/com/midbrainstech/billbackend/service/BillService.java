package com.midbrainstech.billbackend.service;

import com.midbrainstech.billbackend.model.Bill;
import com.midbrainstech.billbackend.model.BillProduct;
import com.midbrainstech.billbackend.model.Product;
import com.midbrainstech.billbackend.repository.BillProductRepository;
import com.midbrainstech.billbackend.repository.BillRepository;
import com.midbrainstech.billbackend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BillService {

    @Autowired
    private ProductRepository productRepository;

    private final BillRepository billRepository;
    private final BillProductRepository billProductRepository;

    @Autowired
    public BillService(BillRepository billRepository, BillProductRepository billProductRepository) {
        this.billRepository = billRepository;
        this.billProductRepository = billProductRepository;
    }

    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    public Optional<Bill> getBillById(Long id) {
        return billRepository.findById(id);
    }

    /**
     * Save a bill along with its line items (billProducts) in a transactional way,
     * computing totals per line item and aggregating bill totals.
     */
    @Transactional
    public Bill saveBill(Bill bill) {
        if (bill.getBillProducts() == null || bill.getBillProducts().isEmpty()) {
            throw new IllegalArgumentException("Bill must contain at least one BillProduct");
        }

        // For each BillProduct, validate and load managed Product entity
        for (BillProduct bp : bill.getBillProducts()) {
            if (bp.getProduct() == null || bp.getProduct().getId() == null) {
                throw new IllegalArgumentException("Each bill product requires a product with valid ID");
            }
            Long productId = bp.getProduct().getId();

            // Load Product from DB
            Product managedProduct = productRepository.findById(productId)
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));
            bp.setProduct(managedProduct);

            // Set back-reference to the Bill for JPA to persist relationship
            bp.setBill(bill);
        }

        // Calculate totals for the bill and line items
        calculateBillTotals(bill);

        // Save Bill and cascade to BillProducts
        return billRepository.save(bill);
    }


    @Transactional
    public Bill updateBill(Long id, Bill updatedBill) {
        return billRepository.findById(id).map(existingBill -> {
            existingBill.setCustomer(updatedBill.getCustomer());
            existingBill.setPaymentType(updatedBill.getPaymentType());
            existingBill.setPaidAmount(updatedBill.getPaidAmount());

            // Remove old billProducts explicitly or rely on orphanRemoval=true
            if (existingBill.getBillProducts() != null) {
                existingBill.getBillProducts().clear();
            } else {
                existingBill.setBillProducts(new ArrayList<>());
            }

            // Set new billProducts with proper bidirectional linking
            if (updatedBill.getBillProducts() != null) {
                for (BillProduct bp : updatedBill.getBillProducts()) {
                    bp.setBill(existingBill);
                    existingBill.getBillProducts().add(bp);
                }
            }

            // Recalculate totals after updating line items
            calculateBillTotals(existingBill);

            // Save updated Bill with cascaded BillProducts
            return billRepository.save(existingBill);
        }).orElseThrow(() -> new RuntimeException("Bill not found with id: " + id));
    }

    public void deleteBill(Long id) {
        if (billRepository.existsById(id)) {
            billRepository.deleteById(id);
        } else {
            throw new RuntimeException("Bill not found with id: " + id);
        }
    }

    /**
     * Calculate line item totals and sums for the bill.
     */
    private void calculateBillTotals(Bill bill) {
        if (bill.getBillProducts() == null || bill.getBillProducts().isEmpty()) {
            bill.setTotalAmount(0.0);
            bill.setTotalDiscount(0.0);
            bill.setNetAmount(0.0);
            bill.setDueAmount(0.0);
            return;
        }

        double totalAmount = 0;
        double totalDiscount = 0; // Extend if discounts used
        double paidAmount = bill.getPaidAmount() != null ? bill.getPaidAmount() : 0;

        for (BillProduct bp : bill.getBillProducts()) {
            double rate = bp.getProduct() != null && bp.getProduct().getRate() != null ? bp.getProduct().getRate() : 0;
            int quantity = bp.getQuantity() != null ? bp.getQuantity() : 0;
            double tax = bp.getTax() != null ? bp.getTax() : 0;

            double lineTotal = rate * quantity * (1 + tax / 100);
            bp.setTotal(lineTotal);

            totalAmount += lineTotal;
            // Add discount handling here if applicable
        }

        double netAmount = totalAmount - totalDiscount;
        double dueAmount = netAmount - paidAmount;

        bill.setTotalAmount(totalAmount);
        bill.setTotalDiscount(totalDiscount);
        bill.setNetAmount(netAmount);
        bill.setDueAmount(dueAmount);
    }
}
