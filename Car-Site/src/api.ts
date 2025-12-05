// src/api.ts

// ----- Interfaces -----
export interface Car {
  vin: string;
  year: number;
  make: string;
  model: string;
  color: string;
  engine_type: string;
  transmission: string;
  price: number;
}

export interface Brand {
  id: number;
  name: string;
  hq: string;
}

// ----- API Base -----
const API_URL = "http://localhost:5000/api";

// ----- Cars -----
export async function getCars(): Promise<Car[]> {
  const res = await fetch(`${API_URL}/cars`);
  if (!res.ok) throw new Error("Failed to fetch cars");
  return res.json();
}

export async function addCar(car: Car): Promise<void> {
  const res = await fetch(`${API_URL}/cars`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(car),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to add car");
  }
}

// ----- Brands -----
export async function getBrands(): Promise<Brand[]> {
  const res = await fetch(`${API_URL}/brands`);
  if (!res.ok) throw new Error("Failed to fetch brands");
  return res.json();
}

/**
 * Save a brand:
 * - If brand does not exist → inserts with HQ.
 * - If brand exists and HQ is 'Unknown' → overwrites HQ.
 * - If brand exists and HQ is already set → backend leaves unchanged.
 */
export async function saveBrand(name: string, hq: string): Promise<void> {
  const res = await fetch(`${API_URL}/brands`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, HQ_location: hq }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to save brand");
  }
}

//LOGIN SIGNUP

// User responses
export interface UserResponse {
  message: string;
  role?: string;
  error?: string;
}

// ----- Users (Signup/Login) -----
export async function signup(email: string, password: string, role: string): Promise<UserResponse> {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role }),
  });
  return res.json();
}

export async function login(email: string, password: string): Promise<UserResponse> {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

//customers
export async function getCustomers() {
  const response = await fetch("http://localhost:5000/api/customers");
  if (!response.ok) {
    throw new Error("Failed to fetch customers");
  }
  return response.json();
}
