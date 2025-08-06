package com.midbrainstech.billbackend.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String mobile;

    private String prevDues;

    @Column(nullable = false)
    private String invoiceNo;

    @Column(nullable = false)
    private LocalDate invoiceDate;

    // Constructors
    public Customer() {
    }

    public Customer(String name, String mobile, String prevDues, String invoiceNo, LocalDate invoiceDate) {
        this.name = name;
        this.mobile = mobile;
        this.prevDues = prevDues;
        this.invoiceNo = invoiceNo;
        this.invoiceDate = invoiceDate;
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) { this.id = id; }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getMobile() {
        return mobile;
    }

    public void setMobile(String mobile) {
        this.mobile = mobile;
    }

    public String getPrevDues() {
        return prevDues;
    }

    public void setPrevDues(String prevDues) {
        this.prevDues = prevDues;
    }

    public String getInvoiceNo() {
        return invoiceNo;
    }

    public void setInvoiceNo(String invoiceNo) {
        this.invoiceNo = invoiceNo;
    }

    public LocalDate getInvoiceDate() {
        return invoiceDate;
    }

    public void setInvoiceDate(LocalDate invoiceDate) {
        this.invoiceDate = invoiceDate;
    }
}

