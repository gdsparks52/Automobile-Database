DROP TABLE Owns        CASCADE CONSTRAINTS PURGE;
DROP TABLE Sale        CASCADE CONSTRAINTS PURGE;
DROP TABLE Vehicle     CASCADE CONSTRAINTS PURGE;
DROP TABLE Options     CASCADE CONSTRAINTS PURGE;
DROP TABLE Model       CASCADE CONSTRAINTS PURGE;
DROP TABLE Brands      CASCADE CONSTRAINTS PURGE;
DROP TABLE Customer    CASCADE CONSTRAINTS PURGE;
DROP TABLE Dealer      CASCADE CONSTRAINTS PURGE;

CREATE TABLE Brands (
    Brand_ID     NUMBER         PRIMARY KEY,
    name         VARCHAR2(50)   NOT NULL,
    HQ_location  VARCHAR2(100)
);

CREATE TABLE Model (
    model_ID     NUMBER         PRIMARY KEY,
    body_style   VARCHAR2(30),
    name         VARCHAR2(50)   NOT NULL,
    brand_ID     NUMBER         NOT NULL,
    CONSTRAINT fk_model_brand
        FOREIGN KEY (brand_ID)
        REFERENCES Brands(Brand_ID)
);

CREATE TABLE Options (
    option_ID    NUMBER         PRIMARY KEY,
    color        VARCHAR2(30),
    engine_type  VARCHAR2(50)
);

CREATE TABLE Dealer (
    dealer_id    NUMBER         PRIMARY KEY,
    name         VARCHAR
