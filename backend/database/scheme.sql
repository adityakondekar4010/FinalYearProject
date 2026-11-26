CREATE DATABASE IF NOT EXISTS bus_management;
USE bus_management;

-- 1. User table (matches your existing Node.js user.js style)
CREATE TABLE user (
    uid INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    mobile VARCHAR(15)
);

-- 2. Bus Schedules
CREATE TABLE bus_schedules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    Bus_no VARCHAR(100) UNIQUE,
    `From` VARCHAR(100),
    Destination VARCHAR(100),
    time TIME,
    route VARCHAR(200),
    Fare FLOAT DEFAULT 0,
    stops VARCHAR(200),
    bus_image VARCHAR(255)
);

-- 3. Bus Drivers
CREATE TABLE bus_drivers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    drv_name VARCHAR(100),
    drv_age VARCHAR(100),
    rating VARCHAR(100),
    trips INT,
    route VARCHAR(200),
    Experience INT DEFAULT 0,
    drv_image VARCHAR(255)
);

-- 4. Orders
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    Bus_no_id INT NOT NULL,
    `From` VARCHAR(100) NOT NULL,
    Destination VARCHAR(100) NOT NULL,
    time TIME NOT NULL,
    route VARCHAR(200) NOT NULL,
    Fare FLOAT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES user(uid) ON DELETE CASCADE,
    FOREIGN KEY (Bus_no_id) REFERENCES bus_schedules(id) ON DELETE CASCADE
);

-- 5. Ticket
CREATE TABLE ticket (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT 1,
    full_name VARCHAR(255) NOT NULL,
    aadhaar_number VARCHAR(12),
    bus_number VARCHAR(10) NOT NULL,
    date_of_journey DATE NOT NULL,
    qr_code VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES user(uid) ON DELETE CASCADE
);

-- 6. Booking
CREATE TABLE booking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    source VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    total_fare DECIMAL(10, 2) NOT NULL,
    num_persons INT DEFAULT 1,
    gender VARCHAR(10) DEFAULT 'Unknown',
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    payment_status VARCHAR(20) DEFAULT 'Pending',
    bus_number VARCHAR(20),
    seat_info VARCHAR(50),
    time TIME,
    route VARCHAR(200)
);

-- 7. Payment
CREATE TABLE payment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    payment_method ENUM('credit_debit', 'upi', 'net_banking') NOT NULL,
    transaction_id VARCHAR(100) UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_status ENUM('Success', 'Failed', 'Pending') DEFAULT 'Pending',
    FOREIGN KEY (booking_id) REFERENCES booking(id) ON DELETE CASCADE
);

-- 8. Previous Orders
CREATE TABLE previous_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_id INT NOT NULL,
    date_time DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES user(uid) ON DELETE CASCADE,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- 9. Pass New
CREATE TABLE pass_new (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pass_type ENUM('monthly', 'yearly', 'student', 'elderly', 'regular') NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    payment_status ENUM('Success', 'Failed', 'Pending') DEFAULT 'Pending',
    transaction_id VARCHAR(100) UNIQUE,
    qr_code_data LONGTEXT,
    FOREIGN KEY (user_id) REFERENCES user(uid) ON DELETE CASCADE
);

-- 10. Work Schedule
CREATE TABLE work_schedule (
    id INT AUTO_INCREMENT PRIMARY KEY,
    driver_id INT NOT NULL,
    date DATE NOT NULL,
    shift VARCHAR(50) NOT NULL,
    FOREIGN KEY (driver_id) REFERENCES bus_drivers(id) ON DELETE CASCADE
);

-- 11. Payroll
CREATE TABLE payroll (
    id INT AUTO_INCREMENT PRIMARY KEY,
    driver_id INT NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    bonus DECIMAL(10, 2) DEFAULT 0.00,
    deductions DECIMAL(10, 2) DEFAULT 0.00,
    pay_date DATE DEFAULT '2024-01-01',
    FOREIGN KEY (driver_id) REFERENCES bus_drivers(id) ON DELETE CASCADE
);

-- 12. Performance
CREATE TABLE performance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    driver_id INT NOT NULL,
    month VARCHAR(20) DEFAULT 'January',
    attendance INT DEFAULT 0,
    feedback TEXT,
    FOREIGN KEY (driver_id) REFERENCES bus_drivers(id) ON DELETE CASCADE
);

-- 13. Attendance
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    driver_id INT NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    FOREIGN KEY (driver_id) REFERENCES bus_drivers(id) ON DELETE CASCADE
);