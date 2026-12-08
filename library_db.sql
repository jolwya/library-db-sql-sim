DROP DATABASE IF EXISTS library_db;
CREATE DATABASE library_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE library_db;

CREATE TABLE books (
  book_id          CHAR(4)      NOT NULL,
  title            VARCHAR(255) NOT NULL,
  author           VARCHAR(255) NOT NULL,
  isbn             CHAR(13)     NOT NULL,
  genre            ENUM(
                     'Web Development & Java',
                     'Mathematics',
                     'Software Programming',
                     'Theoretical Computer Science',
                     'Database Management',
                     'Algorithms & Data Structures',
                     'Others'
                   ) NOT NULL,
  format_type      ENUM('Print', 'Digital') NOT NULL,
  publication_date DATE         NOT NULL,
  available_copies INT          NOT NULL,
  CONSTRAINT pk_books PRIMARY KEY (book_id),
  CONSTRAINT uq_books_isbn UNIQUE (isbn),
  CONSTRAINT chk_books_id CHECK (book_id REGEXP '^[0-9]{4}$' AND book_id <> '0000'),
  CONSTRAINT chk_books_isbn CHECK (isbn REGEXP '^[0-9]{13}$'),
  CONSTRAINT chk_books_copies CHECK (available_copies >= 0),
  CONSTRAINT chk_books_title CHECK (CHAR_LENGTH(TRIM(title)) >= 1),
  CONSTRAINT chk_books_author CHECK (CHAR_LENGTH(TRIM(author)) >= 1)
);

CREATE TABLE members (
  member_id       CHAR(6)      NOT NULL,
  name            VARCHAR(150) NOT NULL,
  contact_info    VARCHAR(11)  NOT NULL,
  membership_type ENUM('Student', 'Faculty', 'Librarian', 'Guest') NOT NULL,
  CONSTRAINT pk_members PRIMARY KEY (member_id),
  CONSTRAINT uq_members_contact UNIQUE (contact_info),
  CONSTRAINT chk_members_id CHECK (
    REGEXP_LIKE(member_id, '^[SFLG]-[0-9]{4}$', 'c')
    AND member_id <> CONCAT(LEFT(member_id, 2), '0000')
  ),
  CONSTRAINT chk_members_prefix CHECK (
    LEFT(member_id, 1) = CASE membership_type
      WHEN 'Student'   THEN 'S'
      WHEN 'Faculty'   THEN 'F'
      WHEN 'Librarian' THEN 'L'
      WHEN 'Guest'     THEN 'G'
    END
  ),
  CONSTRAINT chk_members_contact CHECK (contact_info REGEXP '^09[0-9]{9}$'),
  CONSTRAINT chk_members_name CHECK (CHAR_LENGTH(TRIM(name)) >= 1)
);

CREATE TABLE transactions (
  transaction_id INT     NOT NULL AUTO_INCREMENT,
  book_id        CHAR(4) NOT NULL,
  member_id      CHAR(6) NOT NULL,
  loan_date      DATE    NOT NULL,
  due_date       DATE    NOT NULL,
  return_date    DATE    NULL,
  CONSTRAINT pk_transactions PRIMARY KEY (transaction_id),
  CONSTRAINT uq_transactions_loan UNIQUE (book_id, member_id, loan_date),
  CONSTRAINT fk_transactions_book
    FOREIGN KEY (book_id) REFERENCES books (book_id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_transactions_member
    FOREIGN KEY (member_id) REFERENCES members (member_id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_transactions_due CHECK (due_date >= loan_date),
  CONSTRAINT chk_transactions_return CHECK (return_date IS NULL OR return_date >= loan_date)
);

INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies) VALUES
('0001', 'Head First Servlets and JSP 1st Edition', 'Bert Bates, Kathy Sierra, Bryan Basham', '9780596005405', 'Web Development & Java', 'Print', '2004-08-01', 2),
('0002', 'Head First Servlets and JSP 2nd Edition', 'Bert Bates, Kathy Sierra, Bryan Basham', '9780596516680', 'Web Development & Java', 'Print', '2008-04-29', 2),
('0003', 'Head First Servlets and JSP 2nd Edition', 'Bert Bates, Kathy Sierra, Bryan Basham', '9780596522261', 'Web Development & Java', 'Digital', '2008-03-25', 1),
('0004', 'Simplified Approach to Differential Calculus', 'Jonathan B. Cabero', '9789710865826', 'Mathematics', 'Print', '2006-01-01', 2),
('0005', 'Java Essentials Volume 1: Programming Fundamentals', 'Lawrence G. Decamora III, Michelle C. Decamora', '9781636515021', 'Software Programming', 'Print', '2025-09-25', 1),
('0006', 'Java Essentials Volume 2: Object-Oriented Programming and Beyond', 'Lawrence G. Decamora III, Michelle C. Decamora', '9781636516578', 'Software Programming', 'Print', '2026-01-12', 2),
('0007', 'Theory of Computation', 'George Tourlakis', '9781118014783', 'Theoretical Computer Science', 'Print', '2012-04-17', 3),
('0008', 'SQL QuickStart Guide', 'Walter Shields', '9781945051753', 'Database Management', 'Print', '2019-11-18', 1),
('0009', 'MySQL for Beginners: Learn MySQL Database Using PHP', 'Bruce Herbert', '9781070203898', 'Database Management', 'Print', '2019-05-25', 1),
('0010', 'Data structures and algorithms', 'Cecil Jose A. Delfinado', '9789719804352', 'Algorithms & Data Structures', 'Print', '2016-01-01', 2),
('0011', 'Automata Theory', 'Cecil Jose A. Delfinado', '9789719801733', 'Theoretical Computer Science', 'Print', '2014-01-01', 0),
('0012', 'The Algorithm Design Manual 3rd Edition', 'Steven S. Skiena', '9783030542559', 'Algorithms & Data Structures', 'Digital', '2020-10-06', 1),
('0013', 'Linear Algebra with Applications', 'Gareth Williams', '9781284154696', 'Mathematics', 'Print', '2017-01-01', 2),
('0014', 'Advanced Algorithms and Data Structures', 'Marcello La Rocca', '9781638350224', 'Algorithms & Data Structures', 'Digital', '2021-06-29', 0),
('0015', 'MySQL Cookbook', 'Sveta Smirnova, Alkin Tezuysal', '9781492093138', 'Database Management', 'Digital', '2022-08-02', 3),
('0016', 'Introduction to Algorithms 4th edition', 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein', '9780262046305', 'Algorithms & Data Structures', 'Print', '2022-04-05', 2),
('0017', 'Logic and Language Models for Computer Science 4th Edition', 'Dana Richards and Henry Hamburger', '9789811260667', 'Theoretical Computer Science', 'Print', '2023-01-27', 2),
('0018', 'Foundation Mathematics for Computer Science', 'John Vince', '9783031665493', 'Mathematics', 'Digital', '2024-09-26', 0),
('0019', 'Calculus for Computer Graphics', 'John Vince', '9783030113766', 'Mathematics', 'Digital', '2019-03-12', 1),
('0020', 'Fundamental Concepts in Computer Science', 'Erol Gelenbe, Jean-Pierre Kahane', '9781848168176', 'Theoretical Computer Science', 'Print', '2009-02-06', 3);

INSERT INTO members (member_id, name, contact_info, membership_type) VALUES
('S-0001', 'Caitlin Julia', '09174829104', 'Student'),
('S-0002', 'Guian Paulo Lara', '09187352049', 'Student'),
('S-0003', 'Mikhail Joshua Latorre', '09956148372', 'Student'),
('S-0004', 'Jillianne Lorenzo', '09082945610', 'Student'),
('S-0005', 'Aisha Julliene Reyes', '09918473205', 'Student'),
('F-0001', 'Asst. Prof. Lawrence G. Decamora III', '09275037891', 'Faculty'),
('F-0002', 'Asst. Prof. Cecil Jose A. Delfinado', '09479201468', 'Faculty'),
('F-0003', 'Asst. Prof. Jonathan B. Cabero', '09663184920', 'Faculty'),
('L-0001', 'Maria Cecilia D. Lobo', '09297640531', 'Librarian'),
('L-0002', 'Kristi Ma. Fevie Macasaet-Recinto', '09951426893', 'Librarian'),
('G-0001', 'Juan Luna', '09193847261', 'Guest');

INSERT INTO transactions (transaction_id, book_id, member_id, loan_date, due_date, return_date) VALUES
(1, '0001', 'S-0001', '2026-10-01', '2026-10-15', '2026-10-12'),
(2, '0004', 'S-0002', '2026-10-03', '2026-10-17', '2026-10-16'),
(3, '0007', 'S-0003', '2026-10-05', '2026-10-19', '2026-10-21'),
(4, '0010', 'F-0001', '2026-10-10', '2026-11-09', '2026-11-02'),
(5, '0012', 'S-0004', '2026-10-14', '2026-10-28', '2026-10-28'),
(6, '0005', 'S-0005', '2026-10-20', '2026-11-03', '2026-11-01'),
(7, '0016', 'F-0002', '2026-11-01', '2026-12-01', '2026-11-18'),
(8, '0018', 'S-0001', '2026-11-05', '2026-11-19', NULL),
(9, '0002', 'F-0003', '2026-11-10', '2026-12-10', NULL),
(10, '0011', 'S-0002', '2026-11-15', '2026-11-29', NULL),
(11, '0014', 'S-0003', '2026-11-18', '2026-12-02', NULL),
(12, '0008', 'S-0005', '2026-11-20', '2026-12-04', NULL);
