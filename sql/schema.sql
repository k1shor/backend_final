CREATE DATABASE IF NOT EXISTS hikehub_db;
USE hikehub_db;

CREATE TABLE IF NOT EXISTS users (
  _id VARCHAR(24) PRIMARY KEY,
  username VARCHAR(255) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role INT NOT NULL DEFAULT 0,
  image VARCHAR(255) NULL,
  experience INT NULL,
  age INT NULL,
  dailyRate DECIMAL(10,2) NOT NULL DEFAULT 0,
  bio TEXT NULL,
  specialization VARCHAR(255) NULL,
  isVerified TINYINT(1) NOT NULL DEFAULT 0,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tokens (
  _id VARCHAR(24) PRIMARY KEY,
  token VARCHAR(255) NOT NULL,
  user VARCHAR(24) NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tokens_token (token),
  INDEX idx_tokens_user (user),
  CONSTRAINT fk_tokens_user FOREIGN KEY (user) REFERENCES users(_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS destinations (
  _id VARCHAR(24) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  images JSON NULL,
  descriptions TEXT NOT NULL,
  location VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration VARCHAR(255) NOT NULL,
  discount DECIMAL(10,2) NOT NULL DEFAULT 0,
  groupSize INT NOT NULL,
  status ENUM('active', 'not-active') NOT NULL DEFAULT 'active',
  availability JSON NULL,
  isBestSeller TINYINT(1) NOT NULL DEFAULT 0,
  isNewTrip TINYINT(1) NOT NULL DEFAULT 0,
  isPromo TINYINT(1) NOT NULL DEFAULT 0,
  itinerary JSON NULL,
  inclusions JSON NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  _id VARCHAR(24) PRIMARY KEY,
  userId VARCHAR(24) NOT NULL,
  destinationId VARCHAR(24) NOT NULL,
  travelerCount INT NOT NULL DEFAULT 1,
  bookingDate DATETIME NOT NULL,
  hasGuide TINYINT(1) NOT NULL DEFAULT 0,
  hasPorter TINYINT(1) NOT NULL DEFAULT 0,
  guideId VARCHAR(24) NULL,
  guideCost DECIMAL(10,2) NOT NULL DEFAULT 0,
  porterCost DECIMAL(10,2) NOT NULL DEFAULT 0,
  totalPrice DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'pending',
  paymentMethod ENUM('esewa', 'stripe', 'none') NOT NULL DEFAULT 'esewa',
  transactionId VARCHAR(255) NULL UNIQUE,
  bookedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_bookings_userId (userId),
  INDEX idx_bookings_destinationId (destinationId),
  INDEX idx_bookings_guideId (guideId),
  CONSTRAINT fk_bookings_user FOREIGN KEY (userId) REFERENCES users(_id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_destination FOREIGN KEY (destinationId) REFERENCES destinations(_id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_guide FOREIGN KEY (guideId) REFERENCES users(_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reviews (
  _id VARCHAR(24) PRIMARY KEY,
  user VARCHAR(24) NOT NULL,
  destination VARCHAR(24) NOT NULL,
  rating INT NOT NULL,
  comment TEXT NOT NULL,
  images JSON NULL,
  guide VARCHAR(24) NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_reviews_user (user),
  INDEX idx_reviews_destination (destination),
  INDEX idx_reviews_guide (guide),
  CONSTRAINT fk_reviews_user FOREIGN KEY (user) REFERENCES users(_id) ON DELETE CASCADE,
  CONSTRAINT fk_reviews_destination FOREIGN KEY (destination) REFERENCES destinations(_id) ON DELETE CASCADE,
  CONSTRAINT fk_reviews_guide FOREIGN KEY (guide) REFERENCES users(_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS faqs (
  _id VARCHAR(24) PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(255) NOT NULL,
  section ENUM('Before you book', 'Before your trip', 'During your trip') NOT NULL,
  `order` INT NOT NULL DEFAULT 0,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_faq_section_category_order (section, category, `order`)
);
