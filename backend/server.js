// server.js
import express from "express";
import cors from "cors";
import oracledb from "oracledb";

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  user: "carsite",
  password: "carsite123",
  connectString: "localhost:1521/FREEPDB1",
};

// Utility: get connection with object output
async function queryDB(sql, binds = {}) {
  const conn = await oracledb.getConnection(dbConfig);
  const result = await conn.execute(sql, binds, { outFormat: oracledb.OUT_FORMAT_OBJECT });
  await conn.close();
  return result.rows;
}

// ----- BRANDS -----
// GET all brands
app.get("/api/brands", async (req, res) => {
  try {
    const rows = await queryDB(
      `SELECT Brand_ID, name, HQ_location FROM Brands`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const normalized = rows.map(r => ({
      id: r.BRAND_ID ?? r.Brand_ID,
      name: r.NAME ?? r.name,
      hq: r.HQ_LOCATION ?? r.HQ_location,
    }));

    res.json(normalized);
  } catch (err) {
    console.error("Get brands error:", err);
    res.status(500).json({ error: "DB Error" });
  }
});


// POST add or update brand
app.post("/api/brands", async (req, res) => {
  const { name, HQ_location } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    // Check if brand exists
    const existing = await conn.execute(
      `SELECT Brand_ID FROM Brands WHERE LOWER(name) = LOWER(:name)`,
      { name },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (existing.rows.length > 0) {
      // Update HQ freely (not restricted to 'Unknown')
      await conn.execute(
        `UPDATE Brands SET HQ_location = :hq WHERE LOWER(name) = LOWER(:name)`,
        { hq: HQ_location || "Unknown", name },
        { autoCommit: true }
      );
    } else {
      // Insert new brand
      await conn.execute(
        `INSERT INTO Brands (name, HQ_location) VALUES (:name, :hq)`,
        { name, hq: HQ_location || "Unknown" },
        { autoCommit: true }
      );
    }

    // Fetch normalized brand
    const result = await conn.execute(
      `SELECT Brand_ID, name, HQ_location FROM Brands WHERE LOWER(name) = LOWER(:name)`,
      { name },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const b = result.rows[0];
    res.json({
      id: b.BRAND_ID ?? b.Brand_ID,
      name: b.NAME ?? b.name,
      hq: b.HQ_LOCATION ?? b.HQ_location,
    });
  } catch (err) {
    console.error("Add brand error:", err);
    res.status(500).json({ error: "DB Error" });
  } finally {
    if (conn) {
      try { await conn.close(); } catch {}
    }
  }
});


// PUT update HQ for a brand
app.put("/api/brands/hq", async (req, res) => {
  const { name, HQ_location } = req.body;

  if (!name || !HQ_location) {
    return res.status(400).json({ error: "Brand name and HQ_location are required" });
  }

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    const result = await conn.execute(
      `UPDATE Brands
       SET HQ_location = :hq
       WHERE LOWER(name) = LOWER(:name)`,
      { name, hq: HQ_location },
      { autoCommit: true }
    );

    await conn.close();

    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: `No brand '${name}' found.` });
    }

    res.json({ message: `HQ for '${name}' updated to '${HQ_location}'.` });
  } catch (err) {
    console.error("Update HQ error:", err);
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- MODELS -----
app.get("/api/models", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT model_ID, name, body_style, brand_ID_FK FROM Model`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- OPTIONS -----
app.get("/api/options", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT option_ID, color, engine_type, transmission FROM Options`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- DEALERS -----
app.get("/api/dealers", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT dealer_id, name, location, max_capacity FROM Dealer`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- VEHICLES (joined for full car info) -----
// ----- VEHICLES (joined for full car info, with filters) -----
app.get("/api/cars", async (req, res) => {
  try {
    const { year, make, model, vin, color, transmission, engine_type, price } = req.query;

    let sql = `
      SELECT v.VIN AS "vin",
             v.year AS "year",
             v.price AS "price",
             m.name AS "model",
             b.name AS "make",
             o.color AS "color",
             o.engine_type AS "engine_type",
             o.transmission AS "transmission"
      FROM Vehicle v
      JOIN Model m ON v.model_ID_FK = m.model_ID
      JOIN Brands b ON m.brand_ID_FK = b.Brand_ID
      LEFT JOIN Options o ON v.option_ID_FK = o.option_ID
      WHERE 1=1
    `;

    const binds = {};

    if (vin) {
      sql += " AND v.VIN = :vin";
      binds.vin = vin;
    }
    if (year) {
      sql += " AND v.year = :year";
      binds.year = year;
    }
    if (make) {
      sql += " AND LOWER(b.name) LIKE LOWER(:make)";
      binds.make = `%${make}%`;
    }
    if (model) {
      sql += " AND LOWER(m.name) LIKE LOWER(:model)";
      binds.model = `%${model}%`;
    }
    if (color) {
      sql += " AND LOWER(o.color) LIKE LOWER(:color)";
      binds.color = `%${color}%`;
    }
    if (transmission) {
      sql += " AND o.transmission = :transmission";
      binds.transmission = transmission;
    }
    if (engine_type) {
      sql += " AND o.engine_type = :engine_type";
      binds.engine_type = engine_type;
    }
    if (price) {
      sql += " AND v.price <= :price"; // treat as max price
      binds.price = price;
    }

    const rows = await queryDB(sql, binds);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB Error" });
  }
});


// ----- ADD CAR -----
app.post("/api/cars", async (req, res) => {
  const { VIN, year, make, model, color, engine_type, transmission, price } = req.body;

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    // Step 1: Brand check/insert
    const brandResult = await conn.execute(
      `SELECT Brand_ID FROM Brands WHERE name = :name`,
      { name: make },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    let brand_ID;
    if (brandResult.rows.length > 0) {
      brand_ID = brandResult.rows[0].BRAND_ID;
    } else {
      const insertBrand = await conn.execute(
        `INSERT INTO Brands (name, HQ_location)
         VALUES (:name, :hq)
         RETURNING Brand_ID INTO :id`,
        { name: make, hq: "Unknown", id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } },
        { autoCommit: false }
      );
      brand_ID = insertBrand.outBinds.id[0];
    }

    // Step 2: Model check/insert
    const modelResult = await conn.execute(
      `SELECT model_ID FROM Model WHERE name = :model AND brand_ID_FK = :brand_ID`,
      { model, brand_ID },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    let model_ID_FK;
    if (modelResult.rows.length > 0) {
      model_ID_FK = modelResult.rows[0].MODEL_ID;
    } else {
      const insertModel = await conn.execute(
        `INSERT INTO Model (name, body_style, brand_ID_FK)
         VALUES (:name, :body_style, :brand_ID)
         RETURNING model_ID INTO :id`,
        { name: model, body_style: "Sedan", brand_ID, id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } },
        { autoCommit: false }
      );
      model_ID_FK = insertModel.outBinds.id[0];
    }

    // Step 3: Insert options
    const optionResult = await conn.execute(
      `INSERT INTO Options (color, engine_type, transmission)
       VALUES (:color, :engine_type, :transmission)
       RETURNING option_ID INTO :id`,
      { color, engine_type, transmission, id: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER } },
      { autoCommit: false }
    );
    const option_ID_FK = optionResult.outBinds.id[0];

    // Step 4: Insert vehicle
    await conn.execute(
      `INSERT INTO Vehicle (VIN, model_ID_FK, year, option_ID_FK, dealer_id, price)
       VALUES (:VIN, :model_ID_FK, :year, :option_ID_FK, NULL, :price)`,
      { VIN, model_ID_FK, year, option_ID_FK, price },
      { autoCommit: true }
    );

    await conn.close();
    res.status(201).json({ message: "Car added successfully", VIN });
  } catch (err) {
    console.error(err);
    if (conn) {
      try { await conn.rollback(); } catch {}
      try { await conn.close(); } catch {}
    }
    res.status(500).json({ error: "Failed to add car" });
  }
});


// // ----- CUSTOMERS -----
// app.get("/api/customers", async (req, res) => {
//   try {
//     const rows = await queryDB(`SELECT customer_id, name, phone, address, income FROM Customer`);
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ error: "DB Error" });
//   }
// });

// ----- USERS -----
app.get("/api/users", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT user_id, email, role FROM UserAccount`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- SALES -----
app.get("/api/sales", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT sale_id, customer_ID_FK, dealer_ID_FK, sale_date, price, VIN FROM Sale`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// ----- OWNS -----
app.get("/api/owns", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT VIN, customer_id FROM Owns`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "DB Error" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on port 5000");
});

// DELETE /api/cars/:vin
app.delete("/api/cars/:vin", async (req, res) => {
  const vinRaw = req.params.vin || "";
  const vin = vinRaw.trim(); // avoid whitespace/case surprises

  if (!vin) return res.status(400).json({ error: "VIN is required" });

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    // turn off autocommit to control the transaction
    const deleteOwns = await conn.execute(
      `DELETE FROM Owns WHERE VIN = :vin`,
      { vin },
      { autoCommit: false }
    );
    const deleteSales = await conn.execute(
      `DELETE FROM Sale WHERE VIN = :vin`,
      { vin },
      { autoCommit: false }
    );
    const deleteVehicle = await conn.execute(
      `DELETE FROM Vehicle WHERE VIN = :vin`,
      { vin },
      { autoCommit: false }
    );

    // If vehicle wasn't found, nothing to delete
    if ((deleteVehicle.rowsAffected || 0) === 0) {
      await conn.rollback();
      return res.status(404).json({ error: `Vehicle with VIN ${vin} not found` });
    }

    await conn.commit();
    res.json({
      message: `Deleted VIN ${vin}`,
      deleted: {
        owns: deleteOwns.rowsAffected || 0,
        sales: deleteSales.rowsAffected || 0,
        vehicle: deleteVehicle.rowsAffected || 0,
      },
    });
  } catch (err) {
    console.error("Delete error:", err);
    if (conn) {
      try { await conn.rollback(); } catch {}
    }
    res.status(500).json({ error: "Failed to delete car" });
  } finally {
    if (conn) {
      try { await conn.close(); } catch {}
    }
  }
});

// ----- ENGINE TYPES -----
app.get("/api/engine-types", async (req, res) => {
  try {
    const rows = await queryDB(`SELECT DISTINCT engine_type FROM Options WHERE engine_type IS NOT NULL`);
    // Oracle returns objects like { ENGINE_TYPE: 'V6' }, so normalize keys
    const engines = rows.map(r => r.ENGINE_TYPE || r.engine_type);
    res.json(engines);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB Error" });
  }
});

//LOGIN SIGNUp


// ----- SIGNUP -----
app.post("/api/signup", async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: "Email, password, and role are required" });
  }

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    // Check if user exists
    const existing = await conn.execute(
      `SELECT user_id FROM UserAccount WHERE LOWER(email) = LOWER(:email)`,
      { email },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "User already exists" });
    }

    // Insert new user
    await conn.execute(
      `INSERT INTO UserAccount (email, password, role)
       VALUES (:email, :password, :role)`,
      { email, password, role },
      { autoCommit: true }
    );

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "DB Error" });
  } finally {
    if (conn) { try { await conn.close(); } catch {} }
  }
});

// ----- LOGIN -----
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    const result = await conn.execute(
      `SELECT password, role FROM UserAccount WHERE LOWER(email) = LOWER(:email)`,
      { email },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const dbUser = result.rows[0];
    if (dbUser.PASSWORD !== password && dbUser.password !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    res.json({ message: "Login successful", role: dbUser.ROLE ?? dbUser.role });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "DB Error" });
  } finally {
    if (conn) { try { await conn.close(); } catch {} }
  }
});

//Customers:
// ----- CUSTOMERS -----
app.get("/api/customers", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(
      `SELECT user_id, email 
       FROM UserAccount 
       WHERE UPPER(role) = 'CUSTOMER'`
    );

    res.json(result.rows.map(r => ({ id: r[0], email: r[1] })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  } finally {
    if (connection) {
      try { await connection.close(); } catch (err) { console.error(err); }
    }
  }
});

// ----- DEALER EMPLOYEES -----
app.get("/api/employees", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(
      `SELECT user_id, email, role 
       FROM UserAccount 
       WHERE UPPER(role) = 'DEALER'`
    );

    res.json(result.rows.map(r => ({
      id: r[0],
      email: r[1],
      role: r[2]
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  } finally {
    if (connection) {
      try { await connection.close(); } catch (err) { console.error(err); }
    }
  }
});
