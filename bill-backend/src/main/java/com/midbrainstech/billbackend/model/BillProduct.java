package com.midbrainstech.billbackend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "bill_products")
public class BillProduct {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "bill_id", nullable = false)
    private Bill bill;


    // Many BillProducts belong to one Product
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double tax;

    @Column(nullable = false)
    private Double total;

    // Constructors
    public BillProduct() {
    }

    public BillProduct(Bill bill, Product product, Integer quantity, Double tax, Double total) {
        this.bill = bill;
        this.product = product;
        this.quantity = quantity;
        this.tax = tax;
        this.total = total;
    }

    // Getters and setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) { this.id = id; }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getTax() {
        return tax;
    }

    public void setTax(Double tax) {
        this.tax = tax;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}

