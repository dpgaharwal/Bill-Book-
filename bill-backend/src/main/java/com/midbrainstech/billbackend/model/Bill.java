package com.midbrainstech.billbackend.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bills")
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many bills belong to one customer
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @OneToMany(mappedBy = "bill", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<BillProduct> billProducts = new ArrayList<>();

    @Column(nullable = false)
    private Double totalAmount;

    @Column(nullable = false)
    private Double totalDiscount;

    @Column(nullable = false)
    private Double netAmount;

    @Column(nullable = false)
    private Double paidAmount;

    @Column(nullable = false)
    private String paymentType;

    @Column(nullable = false)
    private Double dueAmount;

    // Constructors
    public Bill() {
    }

    public Bill(Customer customer, List<BillProduct> billProducts, Double totalAmount, Double totalDiscount, Double netAmount, Double paidAmount, String paymentType, Double dueAmount) {
        this.customer = customer;
        this.billProducts = billProducts;
        this.totalAmount = totalAmount;
        this.totalDiscount = totalDiscount;
        this.netAmount = netAmount;
        this.paidAmount = paidAmount;
        this.paymentType = paymentType;
        this.dueAmount = dueAmount;
    }

    // Getters and setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) { this.id = id; }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public List<BillProduct> getBillProducts() {
        return billProducts;
    }

    public void setBillProducts(List<BillProduct> billProducts) {
        this.billProducts = billProducts;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public Double getTotalDiscount() {
        return totalDiscount;
    }

    public void setTotalDiscount(Double totalDiscount) {
        this.totalDiscount = totalDiscount;
    }

    public Double getNetAmount() {
        return netAmount;
    }

    public void setNetAmount(Double netAmount) {
        this.netAmount = netAmount;
    }

    public Double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(Double paidAmount) {
        this.paidAmount = paidAmount;
    }

    public String getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(String paymentType) {
        this.paymentType = paymentType;
    }

    public Double getDueAmount() {
        return dueAmount;
    }

    public void setDueAmount(Double dueAmount) {
        this.dueAmount = dueAmount;
    }
}
