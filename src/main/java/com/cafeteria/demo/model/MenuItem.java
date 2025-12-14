package com.cafeteria.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "MENU_ITEM")
public class MenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private int itemCode;

    private String itemName;
    private double aRate;
    private double bRate;
    private double cRate;

    public Long getId() { return id; }
    public int getItemCode() { return itemCode; }
    public String getItemName() { return itemName; }
    public double getaRate() { return aRate; }
    public double getbRate() { return bRate; }
    public double getcRate() { return cRate; }

    public void setId(Long id) { this.id = id; }
    public void setItemCode(int itemCode) { this.itemCode = itemCode; }
    public void setItemName(String itemName) { this.itemName = itemName; }
    public void setaRate(double aRate) { this.aRate = aRate; }
    public void setbRate(double bRate) { this.bRate = bRate; }
    public void setcRate(double cRate) { this.cRate = cRate; }
}
