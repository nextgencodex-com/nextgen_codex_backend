import db from "./database.js";

// Create admin table if it doesn't exist
export const initializeAdminTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS admin (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Admin table initialized");
  } catch (error) {
    console.error("Error initializing admin table:", error);
  }
};

// Create projects table if it doesn't exist
export const initializeProjectsTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description LONGTEXT NOT NULL,
        image VARCHAR(500) NOT NULL,
        tags JSON DEFAULT NULL,
        category JSON NOT NULL,
        featured BOOLEAN DEFAULT FALSE,
        status ENUM('completed', 'ongoing') DEFAULT 'ongoing',
        github_link VARCHAR(500) NULL,
        website_link VARCHAR(500) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_status (status),
        INDEX idx_featured (featured),
        INDEX idx_created_at (created_at)
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Projects table initialized");
  } catch (error) {
    console.error("Error initializing projects table:", error);
  }
};

// Create initial admin if none exists
export const seedAdminUser = async (username, hashedPassword) => {
  try {
    const query = `
      INSERT INTO admin (username, password) 
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE password = ?
    `;

    await db.query(query, [username, hashedPassword, hashedPassword]);
  } catch (error) {
    console.error("Error seeding admin user:", error);
  }
};

//Create blog table if it doesn't exist
export const initializeBlogTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS blogs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        content LONGTEXT NOT NULL,
        excerpt TEXT,
        author VARCHAR(255),
        cover_image VARCHAR(255),
        category VARCHAR(100),
        tags JSON,
        featured BOOLEAN DEFAULT FALSE,
        status ENUM('draft', 'published') DEFAULT 'draft',
        published_at TIMESTAMP NULL,
        meta_title VARCHAR(255),
        meta_description TEXT,
        read_time INT,
        video_url VARCHAR(500) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Blogs table initialized");
  } catch (error) {
    console.error("Error initializing blogs table:", error);
  }
};

// Create clients table if it doesn't exist
export const initializeClientsTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS clients (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NULL,
        company VARCHAR(255) NULL,
        status ENUM('Active', 'Inactive') DEFAULT 'Active',
        last_interaction DATETIME NULL,
        notes TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_client_status (status),
        INDEX idx_client_name (name)
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Clients table initialized");
  } catch (error) {
    console.error("Error initializing clients table:", error);
  }
};

// Create client projects table if it doesn't exist
export const initializeClientProjectsTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS client_projects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        client_id INT NOT NULL,
        name VARCHAR(255) NOT NULL,
        status ENUM('Planning', 'In Progress', 'Pending', 'Completed', 'On Hold') DEFAULT 'Pending',
        start_date DATE NULL,
        end_date DATE NULL,
        progress INT DEFAULT 0,
        description TEXT NULL,
        approval_status ENUM('Approved', 'Rejected') NULL,
        approved_by VARCHAR(255) NULL,
        approved_date DATE NULL,
        rejection_reason TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_client_project_status (status),
        INDEX idx_client_project_client (client_id),
        CONSTRAINT fk_client_projects_client
          FOREIGN KEY (client_id) REFERENCES clients(id)
          ON DELETE CASCADE
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Client projects table initialized");
  } catch (error) {
    console.error("Error initializing client projects table:", error);
  }
};

// Create client payments table if it doesn't exist
export const initializeClientPaymentsTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS client_payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        client_id INT NOT NULL,
        project VARCHAR(255) NOT NULL,
        cost DECIMAL(12,2) NOT NULL,
        type ENUM('monthly', 'yearly') NOT NULL,
        due_date DATE NOT NULL,
        status ENUM('paid', 'pending') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_client_payment_client (client_id),
        INDEX idx_client_payment_status (status),
        CONSTRAINT fk_client_payments_client
          FOREIGN KEY (client_id) REFERENCES clients(id)
          ON DELETE CASCADE
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Client payments table initialized");
  } catch (error) {
    console.error("Error initializing client payments table:", error);
  }
};

// Create client documents table if it doesn't exist
export const initializeClientDocumentsTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS client_documents (
        id INT AUTO_INCREMENT PRIMARY KEY,
        client_id INT NOT NULL,
        file_name VARCHAR(255) NOT NULL,
        file_type VARCHAR(100) NOT NULL,
        file_size INT NOT NULL,
        file_url VARCHAR(500) NOT NULL,
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_client_documents_client (client_id),
        CONSTRAINT fk_client_documents_client
          FOREIGN KEY (client_id) REFERENCES clients(id)
          ON DELETE CASCADE
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Client documents table initialized");
  } catch (error) {
    console.error("Error initializing client documents table:", error);
  }
};

// Create careers table if it doesn't exist
export const initializeCareersTable = async () => {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS careers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        department ENUM('Engineering', 'Design', 'Business') NOT NULL,
        location VARCHAR(255) NOT NULL,
        type VARCHAR(100) NOT NULL,
        description LONGTEXT NOT NULL,
        requirements JSON NOT NULL,
        technologies JSON NOT NULL,
        status ENUM('active', 'closed') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_department (department),
        INDEX idx_status (status)
      )
    `;

    await db.query(createTableQuery);
    console.log("✅ Careers table initialized");
  } catch (error) {
    console.error("Error initializing careers table:", error);
  }
};

// Add a column only when it is missing (MySQL has no ADD COLUMN IF NOT EXISTS)
const ensureColumn = async (table, column, definition) => {
  const [rows] = await db.query(
    `SELECT 1 FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [table, column]
  );
  if (rows.length === 0) {
    await db.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
  }
};

// Employee management tables (employees, attendance, leave_records, notifications).
// Mirrors database/ems_tables.sql and database/add_employee_fields.sql so a fresh
// database works without running those files by hand.
export const initializeEmployeeTables = async () => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id INT PRIMARY KEY AUTO_INCREMENT,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(20),
        position VARCHAR(100) NOT NULL,
        department VARCHAR(100),
        joining_date DATE,
        birthday DATE,
        end_date DATE,
        salary DECIMAL(10, 2),
        photo VARCHAR(255),
        address TEXT,
        emergency_contact VARCHAR(255),
        status ENUM('active', 'inactive', 'terminated') DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_department (department),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Older databases created from ems_tables.sql lack these two columns
    await ensureColumn("employees", "birthday", "DATE AFTER joining_date");
    await ensureColumn("employees", "end_date", "DATE AFTER birthday");

    await db.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT PRIMARY KEY AUTO_INCREMENT,
        employee_id INT NOT NULL,
        date DATE NOT NULL,
        status ENUM('present', 'absent', 'half_day', 'late') NOT NULL,
        check_in_time TIME,
        check_out_time TIME,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
        UNIQUE KEY unique_employee_date (employee_id, date),
        INDEX idx_date (date),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS leave_records (
        id INT PRIMARY KEY AUTO_INCREMENT,
        employee_id INT NOT NULL,
        leave_type ENUM('sick', 'casual', 'annual', 'unpaid', 'other') NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        reason TEXT,
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        approved_by INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
        INDEX idx_employee (employee_id),
        INDEX idx_status (status),
        INDEX idx_dates (start_date, end_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS notifications (
        id INT PRIMARY KEY AUTO_INCREMENT,
        type ENUM('birthday', 'contract_ending', 'leave_request', 'other') NOT NULL,
        employee_id INT,
        title VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        is_read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
        INDEX idx_type (type),
        INDEX idx_read (is_read),
        INDEX idx_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log("✅ Employee management tables initialized");
  } catch (error) {
    console.error("Error initializing employee management tables:", error);
  }
};

// Check the database before anything else, with a message that says what to fix
export const checkDatabaseConnection = async () => {
  try {
    await db.query("SELECT 1");
    console.log(`✅ Database connected (${process.env.DB_HOST}:${process.env.DB_PORT || 3306}/${process.env.DB_NAME})`);
    return true;
  } catch (error) {
    console.error(
      `❌ Cannot reach MySQL at ${process.env.DB_HOST}:${process.env.DB_PORT || 3306} ` +
        `(database "${process.env.DB_NAME}"): ${error.code || error.message}. ` +
        "Check that MySQL is running and that DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME in .env are correct."
    );
    return false;
  }
};
