-- Optional drops for re-runs
-- Optional drops
DROP TABLE Owns           CASCADE CONSTRAINTS PURGE;
DROP TABLE Sale           CASCADE CONSTRAINTS PURGE;
DROP TABLE UserAccount    CASCADE CONSTRAINTS PURGE;
DROP TABLE Vehicle        CASCADE CONSTRAINTS PURGE;
DROP TABLE Options        CASCADE CONSTRAINTS PURGE;
DROP TABLE Model          CASCADE CONSTRAINTS PURGE;
DROP TABLE Brands         CASCADE CONSTRAINTS PURGE;
DROP TABLE Supplier       CASCADE CONSTRAINTS PURGE;
DROP TABLE Customer       CASCADE CONSTRAINTS PURGE;
DROP TABLE Dealer         CASCADE CONSTRAINTS PURGE;

-- BRANDS
CREATE TABLE Brands (
    Brand_ID     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR2(50)   NOT NULL UNIQUE,
    HQ_location  VARCHAR2(100) DEFAULT 'Unknown'
);


-- MODEL
CREATE TABLE Model (
    model_ID     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    body_style   VARCHAR2(30),
    name         VARCHAR2(50)   NOT NULL,
    brand_ID_FK  NUMBER         NOT NULL,
    CONSTRAINT fk_model_brand
        FOREIGN KEY (brand_ID_FK)
        REFERENCES Brands(Brand_ID)
);

-- OPTIONS
CREATE TABLE Options (
    option_ID    NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    color        VARCHAR2(30),
    engine_type  VARCHAR2(50),
    transmission VARCHAR2(20)
);

-- SUPPLIER
CREATE TABLE Supplier (
    supplier_ID  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR2(100)  NOT NULL,
    user_id_FK   NUMBER
);

-- DEALER
CREATE TABLE Dealer (
    dealer_id     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name          VARCHAR2(100)  NOT NULL,
    location      VARCHAR2(100),
    max_capacity  NUMBER,
    user_id       NUMBER
);

-- VEHICLE  (VIN is manually assigned, not identity)
CREATE TABLE Vehicle (
    VIN          VARCHAR2(20)   PRIMARY KEY,
    model_ID_FK  NUMBER         NOT NULL,
    year         NUMBER(4)      NOT NULL,
    option_ID_FK NUMBER,
    dealer_id    NUMBER,
    price        NUMBER(10,2)   NOT NULL,
    CONSTRAINT fk_vehicle_model
        FOREIGN KEY (model_ID_FK)
        REFERENCES Model(model_ID),
    CONSTRAINT fk_vehicle_options
        FOREIGN KEY (option_ID_FK)
        REFERENCES Options(option_ID),
    CONSTRAINT fk_vehicle_dealer
        FOREIGN KEY (dealer_id)
        REFERENCES Dealer(dealer_id)
);

-- CUSTOMER
CREATE TABLE Customer (
    customer_id  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR2(100)  NOT NULL,
    phone        VARCHAR2(20),
    address      VARCHAR2(200),
    income       NUMBER(12,2),
    user_ID      NUMBER
);

-- USER (accounts)
CREATE TABLE UserAccount (
    user_id     NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email       VARCHAR2(100)  UNIQUE NOT NULL,
    password    VARCHAR2(200)  NOT NULL,
    role        VARCHAR2(20)   NOT NULL   -- 'CUSTOMER','DEALER','SUPPLIER'
);

-- SALE
CREATE TABLE Sale (
    sale_id        NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_ID_FK NUMBER         NOT NULL,
    dealer_ID_FK   NUMBER         NOT NULL,
    sale_date      DATE           NOT NULL,
    price          NUMBER(12,2)   NOT NULL,
    VIN            VARCHAR2(20)   NOT NULL,
    CONSTRAINT fk_sale_customer
        FOREIGN KEY (customer_ID_FK)
        REFERENCES Customer(customer_id),
    CONSTRAINT fk_sale_dealer
        FOREIGN KEY (dealer_ID_FK)
        REFERENCES Dealer(dealer_id),
    CONSTRAINT fk_sale_vehicle
        FOREIGN KEY (VIN)
        REFERENCES Vehicle(VIN)
);

-- OWNS
CREATE TABLE Owns (
    VIN          VARCHAR2(20)   PRIMARY KEY,
    customer_id  NUMBER         NOT NULL,
    CONSTRAINT fk_owns_vehicle
        FOREIGN KEY (VIN)
        REFERENCES Vehicle(VIN),
    CONSTRAINT fk_owns_customer
        FOREIGN KEY (customer_id)
        REFERENCES Customer(customer_id)
);

SELECT table_name FROM user_tables;
