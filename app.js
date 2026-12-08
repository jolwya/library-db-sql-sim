(function () {
  'use strict';

  const engine = new window.LibraryDbEngine();

  const DRILLS = [
    // --- CRUD DRILLS ---
    {
      id: 'crud-insert-book',
      category: 'crud',
      title: 'CRUD (Create): Insert a new book',
      desc: "Add a new book with book_id '0021', title 'Clean Code', author 'Robert C. Martin', isbn '9780132350884', genre 'Software Programming', format_type 'Print', publication_date '2008-08-01', and 2 available_copies.",
      hint: "Use INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies) VALUES (...);",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0021', 'Clean Code', 'Robert C. Martin', '9780132350884', 'Software Programming', 'Print', '2008-08-01', 2);",
      check: (sql, res) => res.ok && /^insert\s+into\s+books/i.test(sql) && res.affectedRows >= 1
    },
    {
      id: 'crud-insert-member',
      category: 'crud',
      title: 'CRUD (Create): Register a new member',
      desc: "Register a new Student member with member_id 'S-0006', name 'Juan Dela Cruz', contact_info '09171234567', and membership_type 'Student'.",
      hint: "Make sure member_id starts with 'S-' to match 'Student' and contact_info is 11 digits starting with '09'.",
      solution: "INSERT INTO members (member_id, name, contact_info, membership_type)\nVALUES ('S-0006', 'Juan Dela Cruz', '09171234567', 'Student');",
      check: (sql, res) => res.ok && /^insert\s+into\s+members/i.test(sql) && res.affectedRows >= 1
    },
    {
      id: 'crud-read-filter',
      category: 'crud',
      title: 'CRUD (Read): Filter & sort books',
      desc: "Display book_id, title, and available_copies of all books in the 'Software Programming' genre, sorted alphabetically by title.",
      hint: "Use SELECT book_id, title, available_copies FROM books WHERE genre = 'Software Programming' ORDER BY title;",
      solution: "SELECT book_id, title, available_copies\nFROM books\nWHERE genre = 'Software Programming'\nORDER BY title;",
      check: (sql, res) => res.ok && /^select\s+/i.test(sql) && /from\s+books/i.test(sql) && /where\s+/i.test(sql)
    },
    {
      id: 'crud-read-unreturned',
      category: 'crud',
      title: 'CRUD (Read): Find unreturned transactions',
      desc: "List all rows from transactions where return_date is empty (NULL).",
      hint: "In SQL, check for NULL using IS NULL (not = NULL).",
      solution: "SELECT * FROM transactions WHERE return_date IS NULL;",
      check: (sql, res) => res.ok && /^select\s+/i.test(sql) && /from\s+transactions/i.test(sql) && /is\s+null/i.test(sql)
    },
    {
      id: 'crud-update-copies',
      category: 'crud',
      title: 'CRUD (Update): Change available copies',
      desc: "Update book '0011' so its available_copies becomes 3.",
      hint: "Use UPDATE books SET available_copies = 3 WHERE book_id = '0011';",
      solution: "UPDATE books SET available_copies = 3 WHERE book_id = '0011';",
      check: (sql, res) => res.ok && /^update\s+books/i.test(sql) && res.matchedRows >= 1
    },
    {
      id: 'crud-update-return',
      category: 'crud',
      title: 'CRUD (Update): Mark a book returned',
      desc: "Update transaction_id 8 in transactions so its return_date is '2026-12-08'.",
      hint: "Use UPDATE transactions SET return_date = '2026-12-08' WHERE transaction_id = 8;",
      solution: "UPDATE transactions SET return_date = '2026-12-08' WHERE transaction_id = 8;",
      check: (sql, res) => res.ok && /^update\s+transactions/i.test(sql) && res.matchedRows >= 1
    },
    {
      id: 'crud-delete-book',
      category: 'crud',
      title: 'CRUD (Delete): Delete a book with no loan history',
      desc: "Delete book '0013' (Linear Algebra with Applications) from books.",
      hint: "Book '0013' has no rows in transactions, so DELETE FROM books WHERE book_id = '0013'; will succeed.",
      solution: "DELETE FROM books WHERE book_id = '0013';",
      check: (sql, res) => res.ok && /^delete\s+from\s+books/i.test(sql) && res.affectedRows >= 1
    },

    // --- ERROR DRILLS ---
    {
      id: 'err-datatype-int',
      category: 'error',
      title: 'Error: Incorrect data type (INT)',
      desc: "Trigger an incorrect data type error by inserting a non-numeric word (like 'many') into books.available_copies.",
      hint: "Try inserting a new book ('0022') with 'many' instead of an integer for available_copies.",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0022', 'Test Book', 'Test Author', '9780000000022', 'Others', 'Print', '2024-01-01', 'many');",
      check: (sql, res) => !res.ok && res.errorCode === 1366
    },
    {
      id: 'err-datatype-date',
      category: 'error',
      title: 'Error: Incorrect data type / invalid date',
      desc: "Trigger a date error (ERROR 1292) by inserting a bad date like 'not-a-date' or '2026-02-30' into transactions or books.",
      hint: "Use INSERT INTO transactions (book_id, member_id, loan_date, due_date) VALUES ('0001', 'S-0001', '2026-02-30', '2026-03-15');",
      solution: "INSERT INTO transactions (book_id, member_id, loan_date, due_date)\nVALUES ('0001', 'S-0001', '2026-02-30', '2026-03-15');",
      check: (sql, res) => !res.ok && res.errorCode === 1292
    },
    {
      id: 'err-format-isbn',
      category: 'error',
      title: 'Error: Invalid data format (ISBN)',
      desc: "Trigger a CHECK constraint error on books by inserting an ISBN that is NOT 13 digits (e.g., '12345').",
      hint: "chk_books_isbn requires ^[0-9]{13}$. Give a valid book_id like '0022' so it reaches the ISBN check.",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0022', 'Test Book', 'Test Author', '12345', 'Others', 'Print', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 3819 && /chk_books_isbn/i.test(res.errorMessage)
    },
    {
      id: 'err-format-member-prefix',
      category: 'error',
      title: 'Error: Invalid data format (Member ID prefix mismatch)',
      desc: "Trigger a CHECK constraint error on members by using a member_id prefix that doesn't match membership_type (e.g., 'F-0099' with 'Student').",
      hint: "chk_members_prefix checks that Student starts with S, Faculty with F, Librarian with L, Guest with G.",
      solution: "INSERT INTO members (member_id, name, contact_info, membership_type)\nVALUES ('F-0099', 'Test Student', '09170000099', 'Student');",
      check: (sql, res) => !res.ok && res.errorCode === 3819 && /chk_members_prefix/i.test(res.errorMessage)
    },
    {
      id: 'err-format-contact',
      category: 'error',
      title: 'Error: Invalid data format (Contact number)',
      desc: "Trigger chk_members_contact by inserting a member whose contact_info does not start with '09' or is not 11 digits.",
      hint: "Try contact_info = '08123456789' or '12345' with a valid member_id like 'S-0099'.",
      solution: "INSERT INTO members (member_id, name, contact_info, membership_type)\nVALUES ('S-0099', 'Test User', '12345', 'Student');",
      check: (sql, res) => !res.ok && res.errorCode === 3819 && /chk_members_contact/i.test(res.errorMessage)
    },
    {
      id: 'err-format-due-date',
      category: 'error',
      title: 'Error: Invalid date logic (due_date < loan_date)',
      desc: "Trigger chk_transactions_due by inserting a transaction where due_date is earlier than loan_date.",
      hint: "Use existing book '0001' and member 'S-0001', with loan_date '2026-12-10' and due_date '2026-12-01'.",
      solution: "INSERT INTO transactions (book_id, member_id, loan_date, due_date)\nVALUES ('0001', 'S-0001', '2026-12-10', '2026-12-01');",
      check: (sql, res) => !res.ok && res.errorCode === 3819 && /chk_transactions_due/i.test(res.errorMessage)
    },
    {
      id: 'err-update-negative-copies',
      category: 'error',
      title: 'Error on UPDATE: Negative available_copies',
      desc: "Use UPDATE on books to trigger chk_books_copies by setting available_copies to -1.",
      hint: "UPDATE books SET available_copies = -1 WHERE book_id = '0001';",
      solution: "UPDATE books SET available_copies = -1 WHERE book_id = '0001';",
      check: (sql, res) => !res.ok && /^update\s+/i.test(sql) && res.errorCode === 3819 && /chk_books_copies/i.test(res.errorMessage)
    },
    {
      id: 'err-fk-insert-book',
      category: 'error',
      title: 'Error: Non-existing Foreign Key (book_id)',
      desc: "Try to borrow book '9999' (which doesn't exist) in transactions to trigger a foreign key error.",
      hint: "Use a valid member_id like 'S-0001' and non-existent book_id '9999'.",
      solution: "INSERT INTO transactions (book_id, member_id, loan_date, due_date)\nVALUES ('9999', 'S-0001', '2026-12-08', '2026-12-22');",
      check: (sql, res) => !res.ok && res.errorCode === 1452 && /fk_transactions_book/i.test(res.errorMessage)
    },
    {
      id: 'err-fk-insert-member',
      category: 'error',
      title: 'Error: Non-existing Foreign Key (member_id)',
      desc: "Try to insert a transaction for member 'S-9999' (who is not registered) to trigger a foreign key error.",
      hint: "Use an existing book_id like '0001' and non-existent member_id 'S-9999'.",
      solution: "INSERT INTO transactions (book_id, member_id, loan_date, due_date)\nVALUES ('0001', 'S-9999', '2026-12-08', '2026-12-22');",
      check: (sql, res) => !res.ok && res.errorCode === 1452 && /fk_transactions_member/i.test(res.errorMessage)
    },
    {
      id: 'err-fk-delete-parent',
      category: 'error',
      title: 'Error: Delete a book referenced by transactions',
      desc: "Try to delete book '0001' or member 'S-0001' to show that ON DELETE RESTRICT blocks deleting records with loan history.",
      hint: "DELETE FROM books WHERE book_id = '0001';",
      solution: "DELETE FROM books WHERE book_id = '0001';",
      check: (sql, res) => !res.ok && res.errorCode === 1451
    },
    {
      id: 'err-dup-pk',
      category: 'error',
      title: 'Error: Duplicate Primary Key',
      desc: "Try to insert a book with an existing book_id ('0001') to trigger a Duplicate entry PRIMARY key error.",
      hint: "Make sure the ISBN is unique (e.g., '9780000000099') so it hits the book_id PRIMARY key error.",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0001', 'Duplicate Book', 'Test Author', '9780000000099', 'Others', 'Print', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 1062 && /PRIMARY/i.test(res.errorMessage)
    },
    {
      id: 'err-dup-unique',
      category: 'error',
      title: 'Error: Duplicate UNIQUE field (ISBN or Contact)',
      desc: "Insert a new book ('0022') using an ISBN that already belongs to book '0001' ('9780596005405') — or a new member with an existing contact_info.",
      hint: "Give a new book_id ('0022') and reuse '9780596005405' for isbn.",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0022', 'Another Book', 'Test Author', '9780596005405', 'Others', 'Print', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 1062 && /(uq_books_isbn|uq_members_contact|uq_transactions_loan)/i.test(res.errorMessage)
    },
    {
      id: 'err-missing-null',
      category: 'error',
      title: 'Error: Missing required field (explicit NULL)',
      desc: "Trigger ERROR 1048 by passing NULL into a NOT NULL column (such as books.title or members.name).",
      hint: "Replace the title value with NULL (without quotes).",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0022', NULL, 'Test Author', '9780000000022', 'Others', 'Print', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 1048
    },
    {
      id: 'err-missing-omitted',
      category: 'error',
      title: 'Error: Missing required field (omitted column)',
      desc: "Trigger ERROR 1364 by omitting a NOT NULL column (like name or author) from your INSERT column list.",
      hint: "Example: INSERT INTO members (member_id, contact_info, membership_type) VALUES ('S-0099', '09170000099', 'Student');",
      solution: "INSERT INTO members (member_id, contact_info, membership_type)\nVALUES ('S-0099', '09170000099', 'Student');",
      check: (sql, res) => !res.ok && res.errorCode === 1364
    },
    {
      id: 'err-enum-invalid',
      category: 'error',
      title: 'Error: Invalid ENUM option',
      desc: "Trigger ERROR 1265 by passing a value not in the ENUM list (e.g., format_type = 'Audio' or membership_type = 'Admin').",
      hint: "format_type only allows 'Print' or 'Digital'. Try 'Audio'!",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('0022', 'Test Book', 'Test Author', '9780000000022', 'Others', 'Audio', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 1265
    },
    {
      id: 'err-too-long',
      category: 'error',
      title: 'Error: Data too long for column',
      desc: "Trigger ERROR 1406 by passing more characters than a CHAR/VARCHAR column allows (e.g., 5 digits in book_id CHAR(4)).",
      hint: "Try book_id = '00001' (5 chars) or contact_info = '091712345678' (12 chars).",
      solution: "INSERT INTO books (book_id, title, author, isbn, genre, format_type, publication_date, available_copies)\nVALUES ('00001', 'Test Book', 'Test Author', '9780000000022', 'Others', 'Print', '2024-01-01', 1);",
      check: (sql, res) => !res.ok && res.errorCode === 1406
    },
    {
      id: 'err-nonexistent-update-delete',
      category: 'error',
      title: 'Behavior Check: Update/Delete non-existing record',
      desc: "Attempt to UPDATE or DELETE book '9999' (which doesn't exist) and observe that MySQL returns 0 rows affected instead of an error.",
      hint: "UPDATE books SET available_copies = 5 WHERE book_id = '9999';",
      solution: "UPDATE books SET available_copies = 5 WHERE book_id = '9999';",
      check: (sql, res) => res.ok && /^(update|delete)\s+/i.test(sql) && res.affectedRows === 0
    },

    // --- PHASE 3: JOINS, VIEWS, SELECT INTO, ALTER, TRUNCATE (FROM PROF PPTs) ---
    {
      id: 'adv-join-who-borrowed',
      category: 'advanced',
      title: 'JOIN: Who borrowed what (3-table INNER JOIN)',
      desc: "Show transaction_id, member name, book title, and loan_date by joining transactions with members and books.",
      hint: "Join transactions t with members m ON t.member_id = m.member_id and books b ON t.book_id = b.book_id.",
      solution: "SELECT t.transaction_id, m.name, b.title, t.loan_date\nFROM transactions t\nINNER JOIN members m ON t.member_id = m.member_id\nINNER JOIN books b ON t.book_id = b.book_id;",
      check: (sql, res) => res.ok && res.hasJoin && /members/i.test(sql) && /books/i.test(sql)
    },
    {
      id: 'adv-join-overdue',
      category: 'advanced',
      title: 'JOIN: Currently overdue loans',
      desc: "List transaction_id, member name, book title, and due_date for all unreturned loans (return_date IS NULL) whose due_date is before CURRENT_DATE.",
      hint: "Add WHERE t.return_date IS NULL AND t.due_date < CURRENT_DATE to your 3-table JOIN.",
      solution: "SELECT t.transaction_id, m.name, b.title, t.due_date\nFROM transactions t\nINNER JOIN members m ON t.member_id = m.member_id\nINNER JOIN books b ON t.book_id = b.book_id\nWHERE t.return_date IS NULL AND t.due_date < CURRENT_DATE;",
      check: (sql, res) => res.ok && res.hasJoin && /is\s+null/i.test(sql) && /due_date\s*</i.test(sql)
    },
    {
      id: 'adv-left-join',
      category: 'advanced',
      title: 'LEFT JOIN: All books & any loan IDs',
      desc: "List every book's book_id and title alongside any transaction_id (showing NULL for books never borrowed) using LEFT JOIN.",
      hint: "SELECT b.book_id, b.title, t.transaction_id FROM books b LEFT JOIN transactions t ON b.book_id = t.book_id;",
      solution: "SELECT b.book_id, b.title, t.transaction_id\nFROM books b\nLEFT JOIN transactions t ON b.book_id = t.book_id;",
      check: (sql, res) => res.ok && res.hasJoin && /left\s+(?:outer\s+)?join/i.test(sql)
    },
    {
      id: 'adv-create-view',
      category: 'advanced',
      title: 'SQL View: Create an active_loans view',
      desc: "Create a virtual table (View) named active_loans that shows transaction_id, book_id, member_id, and due_date for unreturned books.",
      hint: "Use CREATE VIEW active_loans AS SELECT transaction_id, book_id, member_id, due_date FROM transactions WHERE return_date IS NULL;",
      solution: "CREATE VIEW active_loans AS\nSELECT transaction_id, book_id, member_id, due_date\nFROM transactions\nWHERE return_date IS NULL;",
      check: (sql, res) => res.ok && /^create\s+(?:or\s+replace\s+)?view\s+/i.test(sql)
    },
    {
      id: 'adv-query-view',
      category: 'advanced',
      title: 'SQL View: Query your active_loans view',
      desc: "Select all rows from the active_loans view (if you haven't created it yet, create it first!).",
      hint: "SELECT * FROM active_loans;",
      solution: "SELECT * FROM active_loans;",
      check: (sql, res) => res.ok && /^select\s+/i.test(sql) && /from\s+active_loans/i.test(sql)
    },
    {
      id: 'adv-copy-table',
      category: 'advanced',
      title: 'Copying Tables (SELECT INTO vs MySQL CREATE TABLE AS)',
      desc: "Your PPT shows SELECT * INTO backup FROM table (SQL Server). In MySQL, use CREATE TABLE books_backup AS SELECT * FROM books WHERE genre = 'Database Management';",
      hint: "Run CREATE TABLE books_backup AS SELECT * FROM books WHERE genre = 'Database Management';",
      solution: "CREATE TABLE books_backup AS\nSELECT * FROM books\nWHERE genre = 'Database Management';",
      check: (sql, res) => res.ok && /^create\s+table\s+/i.test(sql) && /\s+as\s+select\s+/i.test(sql)
    },
    {
      id: 'adv-alter-table',
      category: 'advanced',
      title: 'ALTER TABLE: Add a column to books',
      desc: "Use ALTER TABLE to add a new column named shelf_code with datatype VARCHAR(20) to books.",
      hint: "ALTER TABLE books ADD shelf_code VARCHAR(20);",
      solution: "ALTER TABLE books ADD shelf_code VARCHAR(20);",
      check: (sql, res) => res.ok && /^alter\s+table\s+books\s+add\s+/i.test(sql)
    },
    {
      id: 'adv-truncate-table',
      category: 'advanced',
      title: 'TRUNCATE TABLE: Wipe transactions (vs FK block on books)',
      desc: "Run TRUNCATE TABLE transactions; to empty all rows and reset AUTO_INCREMENT to 1. (Tip: TRUNCATE TABLE books; is blocked by ERROR 1701 because of foreign keys!)",
      hint: "Type TRUNCATE TABLE transactions; (you can click Reset DB afterward to restore the 12 rows).",
      solution: "TRUNCATE TABLE transactions;",
      check: (sql, res) => res.ok && /^truncate\s+/i.test(sql)
    }
  ];

  const AUTOCOMPLETE_WORDS = [
    'SELECT', 'FROM', 'WHERE', 'ORDER BY', 'LIMIT', 'INSERT INTO', 'VALUES',
    'UPDATE', 'SET', 'DELETE FROM', 'INNER JOIN', 'LEFT JOIN', 'ON',
    'CREATE VIEW', 'DROP VIEW', 'CREATE TABLE', 'ALTER TABLE', 'ADD', 'DROP COLUMN', 'MODIFY COLUMN', 'TRUNCATE TABLE',
    'DESCRIBE', 'SHOW CREATE TABLE', 'SHOW TABLES',
    'USE library_db;', 'IS NULL', 'IS NOT NULL', 'CURRENT_DATE', 'LIKE', 'AND', 'OR',
    'books', 'members', 'transactions',
    'book_id', 'title', 'author', 'isbn', 'genre', 'format_type', 'publication_date', 'available_copies',
    'member_id', 'name', 'contact_info', 'membership_type',
    'transaction_id', 'loan_date', 'due_date', 'return_date'
  ];

  // DOM elements
  const terminalOutput = document.getElementById('terminal-output');
  const terminalForm = document.getElementById('terminal-form');
  const sqlInput = document.getElementById('sql-input');
  const promptLabel = document.getElementById('prompt-label');

  const btnModeDrill = document.getElementById('btn-mode-drill');
  const btnModeFree = document.getElementById('btn-mode-free');
  const btnResetDb = document.getElementById('btn-reset-db');
  const btnClearTerm = document.getElementById('btn-clear-term');

  const drillPanel = document.getElementById('drill-panel');
  const drillTag = document.getElementById('drill-tag');
  const drillCounter = document.getElementById('drill-counter');
  const drillTitle = document.getElementById('drill-title');
  const drillDesc = document.getElementById('drill-desc');
  const drillStatus = document.getElementById('drill-status');
  const drillHintBox = document.getElementById('drill-hint-box');
  const drillHintText = document.getElementById('drill-hint-text');
  const drillSolutionBox = document.getElementById('drill-solution-box');
  const drillScore = document.getElementById('drill-score');
  const drillFilter = document.getElementById('drill-filter');

  const btnPrevDrill = document.getElementById('btn-prev-drill');
  const btnRandomDrill = document.getElementById('btn-random-drill');
  const btnNextDrill = document.getElementById('btn-next-drill');
  const btnToggleHint = document.getElementById('btn-toggle-hint');
  const btnToggleSolution = document.getElementById('btn-toggle-solution');
  const btnUseSolution = document.getElementById('btn-use-solution');
  const btnNextPhase = document.getElementById('btn-next-phase');
  const btnPhaseCrud = document.getElementById('btn-phase-crud');
  const btnPhaseError = document.getElementById('btn-phase-error');
  const btnPhaseAdvanced = document.getElementById('btn-phase-advanced');
  const phaseCrudCount = document.getElementById('phase-crud-count');
  const phaseErrorCount = document.getElementById('phase-error-count');
  const phaseAdvCount = document.getElementById('phase-adv-count');

  const schemaContent = document.getElementById('schema-content');
  const tabBtns = document.querySelectorAll('.tab-btn');
  const btnQuickSelect = document.getElementById('btn-quick-select');
  const btnQuickDesc = document.getElementById('btn-quick-desc');
  const btnQuickShow = document.getElementById('btn-quick-show');

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildDrillList(mode) {
    const crud = DRILLS.filter((d) => d.category === 'crud');
    const errors = DRILLS.filter((d) => d.category === 'error');
    const advanced = DRILLS.filter((d) => d.category === 'advanced');
    if (mode === 'crud') return crud;
    if (mode === 'error') return shuffleArray(errors);
    if (mode === 'advanced') return advanced;
    if (mode === 'all') return [...DRILLS];
    // 'guided': CRUD in order, then randomized errors, then Joins/Views/DDL
    return [...crud, ...shuffleArray(errors), ...advanced];
  }

  // State
  let history = [];
  let historyIndex = -1;
  let multilineBuffer = '';
  let activeTable = 'books';
  let filteredDrills = buildDrillList('guided');
  let currentDrillIndex = 0;
  const completedDrills = new Set();

  function appendBanner() {
    const div = document.createElement('div');
    div.className = 'log-banner';
    div.textContent = [
      'Welcome to the library_db MySQL 8.0 Exam Simulator.',
      'Loaded: books (20 rows), members (11 rows), transactions (12 rows).',
      "Type SQL commands ending with ';' or type HELP; for shortcuts."
    ].join('\n');
    terminalOutput.appendChild(div);
  }

  function appendCommandLog(cmdText, result) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';

    const cmdLine = document.createElement('div');
    cmdLine.className = 'log-cmd';
    const prefix = document.createElement('span');
    prefix.className = 'prompt-prefix';
    prefix.textContent = 'mysql>';
    cmdLine.appendChild(prefix);
    cmdLine.appendChild(document.createTextNode(cmdText));
    entry.appendChild(cmdLine);

    if (result && result.output) {
      const out = document.createElement('div');
      if (result.type === 'error') out.className = 'log-error';
      else if (result.type === 'table') out.className = 'log-table';
      else if (result.type === 'info') out.className = 'log-info';
      else out.className = 'log-ok';
      out.textContent = result.output;
      entry.appendChild(out);
    }

    terminalOutput.appendChild(entry);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function resizeTextarea() {
    sqlInput.style.height = 'auto';
    sqlInput.style.height = Math.min(sqlInput.scrollHeight, 140) + 'px';
  }

  function runSql(rawText) {
    const fullCommand = (multilineBuffer ? multilineBuffer + '\n' + rawText : rawText).trim();
    if (!fullCommand) return;

    // Immediate single-word shortcuts without semicolon
    const quick = fullCommand.toLowerCase();
    if (quick === 'clear' || quick === '\\c') {
      multilineBuffer = '';
      promptLabel.textContent = 'mysql>';
      terminalOutput.innerHTML = '';
      appendBanner();
      return;
    }

    const res = engine.execute(fullCommand);
    if (res.type === 'clear') {
      multilineBuffer = '';
      promptLabel.textContent = 'mysql>';
      terminalOutput.innerHTML = '';
      appendBanner();
      return;
    }

    history.unshift(fullCommand);
    historyIndex = -1;
    multilineBuffer = '';
    promptLabel.textContent = 'mysql>';

    appendCommandLog(fullCommand, res);
    evaluateDrill(fullCommand, res);
  }

  function evaluateDrill(sql, res) {
    if (drillPanel.hidden) return;
    const drill = filteredDrills[currentDrillIndex];
    if (!drill) return;

    // Ignore pure inspection commands when evaluating drills
    if (/^(show|describe|desc|use|help)\b/i.test(sql.trim())) return;

    if (drill.check(sql, res)) {
      completedDrills.add(drill.id);
      drillStatus.hidden = false;
      drillStatus.className = 'drill-status passed';
      drillStatus.textContent = 'PASSED! Your command produced the expected result.';
      updateScore();
    } else if (!completedDrills.has(drill.id)) {
      drillStatus.hidden = false;
      drillStatus.className = 'drill-status try-again';
      if (drill.category === 'error' && res.ok) {
        drillStatus.textContent = 'That succeeded instead of triggering the target error. Check the Hint if needed!';
      } else if (drill.category === 'error' && !res.ok) {
        drillStatus.textContent = `Got ERROR ${res.errorCode}, which is a different error than this prompt asks for. Check the Hint!`;
      } else {
        drillStatus.textContent = 'Not quite matching this drill yet. Check the table/conditions in the prompt.';
      }
    }
  }

  function updateScore() {
    const crudTotal = DRILLS.filter((d) => d.category === 'crud').length;
    const errorTotal = DRILLS.filter((d) => d.category === 'error').length;
    const advTotal = DRILLS.filter((d) => d.category === 'advanced').length;
    const crudDone = DRILLS.filter((d) => d.category === 'crud' && completedDrills.has(d.id)).length;
    const errorDone = DRILLS.filter((d) => d.category === 'error' && completedDrills.has(d.id)).length;
    const advDone = DRILLS.filter((d) => d.category === 'advanced' && completedDrills.has(d.id)).length;

    drillScore.textContent = `Total Completed: ${completedDrills.size} / ${DRILLS.length}`;
    phaseCrudCount.textContent = `${crudDone}/${crudTotal}`;
    phaseErrorCount.textContent = `${errorDone}/${errorTotal}`;
    phaseAdvCount.textContent = `${advDone}/${advTotal}`;

    btnPhaseCrud.classList.toggle('done', crudDone === crudTotal);
    btnPhaseError.classList.toggle('done', errorDone === errorTotal);
    btnPhaseAdvanced.classList.toggle('done', advDone === advTotal);

    const current = filteredDrills[currentDrillIndex];
    if (current) {
      btnPhaseCrud.classList.toggle('active', current.category === 'crud');
      btnPhaseError.classList.toggle('active', current.category === 'error');
      btnPhaseAdvanced.classList.toggle('active', current.category === 'advanced');
    }

    const isOnCrud = current && current.category === 'crud';
    const hasErrorsInList = filteredDrills.some((d) => d.category === 'error');
    const isLastCrud = isOnCrud && filteredDrills[currentDrillIndex + 1]?.category === 'error';
    btnNextPhase.hidden = !(isOnCrud && (crudDone === crudTotal || (isLastCrud && completedDrills.has(current.id))) && (hasErrorsInList || drillFilter.value === 'crud'));
  }

  function renderDrill() {
    if (!filteredDrills.length) return;
    if (currentDrillIndex >= filteredDrills.length) currentDrillIndex = 0;
    const d = filteredDrills[currentDrillIndex];

    drillTag.textContent = d.category === 'crud' ? 'PHASE 1 · CRUD' : d.category === 'error' ? 'PHASE 2 · ERROR' : 'PHASE 3 · JOINS & DDL';
    drillTag.className = `drill-tag ${d.category === 'error' ? 'tag-error' : 'tag-crud'}`;
    drillCounter.textContent = `Drill ${currentDrillIndex + 1} / ${filteredDrills.length}`;
    drillTitle.textContent = d.title;
    drillDesc.textContent = d.desc;
    drillHintText.textContent = d.hint;
    drillSolutionBox.textContent = d.solution;

    drillHintBox.hidden = true;
    drillSolutionBox.hidden = true;
    btnUseSolution.hidden = true;
    btnToggleHint.textContent = 'Show Hint';
    btnToggleSolution.textContent = 'Show Solution';

    if (completedDrills.has(d.id)) {
      drillStatus.hidden = false;
      drillStatus.className = 'drill-status passed';
      drillStatus.textContent = 'Completed!';
    } else {
      drillStatus.hidden = true;
    }
    updateScore();
  }

  function renderSchema(tableName) {
    activeTable = tableName;
    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.table === tableName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    const cols = window.LIBRARY_SCHEMA_INFO[tableName] || [];
    schemaContent.innerHTML = '';
    const list = document.createElement('div');
    list.className = 'schema-list';

    cols.forEach((col) => {
      const card = document.createElement('div');
      card.className = 'schema-col';

      const top = document.createElement('div');
      top.className = 'schema-col-top';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'col-name';
      nameSpan.textContent = col.name;

      const typeSpan = document.createElement('span');
      typeSpan.className = 'col-type';
      typeSpan.textContent = col.type;

      top.appendChild(nameSpan);
      top.appendChild(typeSpan);

      const rule = document.createElement('div');
      rule.className = 'col-rule';
      rule.textContent = col.rule;

      card.appendChild(top);
      card.appendChild(rule);
      list.appendChild(card);
    });

    schemaContent.appendChild(list);
  }

  // Event Listeners
  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = sqlInput.value;
    sqlInput.value = '';
    resizeTextarea();
    runSql(val);
    sqlInput.focus();
  });

  sqlInput.addEventListener('input', resizeTextarea);

  sqlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const val = sqlInput.value;
      const trimmed = val.trim();
      const lower = trimmed.toLowerCase();

      // If it doesn't end with ';' and isn't a quick command, allow multi-line buffer like MySQL CLI
      if (trimmed && !trimmed.endsWith(';') && lower !== 'clear' && lower !== '\\c' && lower !== 'help') {
        multilineBuffer = multilineBuffer ? multilineBuffer + '\n' + val : val;
        promptLabel.textContent = '   ->';
        sqlInput.value = '';
        resizeTextarea();
        return;
      }

      sqlInput.value = '';
      resizeTextarea();
      runSql(val);
    } else if (e.key === 'ArrowUp' && sqlInput.selectionStart === 0 && !multilineBuffer) {
      if (history.length > 0 && historyIndex < history.length - 1) {
        e.preventDefault();
        historyIndex++;
        sqlInput.value = history[historyIndex];
        resizeTextarea();
      }
    } else if (e.key === 'ArrowDown' && !multilineBuffer) {
      if (historyIndex > 0) {
        e.preventDefault();
        historyIndex--;
        sqlInput.value = history[historyIndex];
        resizeTextarea();
      } else if (historyIndex === 0) {
        e.preventDefault();
        historyIndex = -1;
        sqlInput.value = '';
        resizeTextarea();
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const pos = sqlInput.selectionStart;
      const before = sqlInput.value.slice(0, pos);
      const match = /([a-zA-Z_][a-zA-Z0-9_]*)$/.exec(before);
      if (!match) return;
      const word = match[1].toLowerCase();
      const hit = AUTOCOMPLETE_WORDS.find((w) => w.toLowerCase().startsWith(word));
      if (hit) {
        const after = sqlInput.value.slice(pos);
        sqlInput.value = before.slice(0, before.length - match[1].length) + hit + after;
        const newPos = before.length - match[1].length + hit.length;
        sqlInput.setSelectionRange(newPos, newPos);
      }
    }
  });

  btnModeDrill.addEventListener('click', () => {
    btnModeDrill.classList.add('active');
    btnModeFree.classList.remove('active');
    drillPanel.hidden = false;
  });

  btnModeFree.addEventListener('click', () => {
    btnModeFree.classList.add('active');
    btnModeDrill.classList.remove('active');
    drillPanel.hidden = true;
  });

  btnResetDb.addEventListener('click', () => {
    runSql('RESET;');
    sqlInput.focus();
  });

  btnClearTerm.addEventListener('click', () => {
    runSql('CLEAR;');
    sqlInput.focus();
  });

  btnPrevDrill.addEventListener('click', () => {
    currentDrillIndex = (currentDrillIndex - 1 + filteredDrills.length) % filteredDrills.length;
    renderDrill();
  });

  btnNextDrill.addEventListener('click', () => {
    currentDrillIndex = (currentDrillIndex + 1) % filteredDrills.length;
    renderDrill();
  });

  btnRandomDrill.addEventListener('click', () => {
    if (filteredDrills.length <= 1) return;
    let next = currentDrillIndex;
    while (next === currentDrillIndex) {
      next = Math.floor(Math.random() * filteredDrills.length);
    }
    currentDrillIndex = next;
    renderDrill();
  });

  btnToggleHint.addEventListener('click', () => {
    const show = drillHintBox.hidden;
    drillHintBox.hidden = !show;
    btnToggleHint.textContent = show ? 'Hide Hint' : 'Show Hint';
  });

  btnToggleSolution.addEventListener('click', () => {
    const show = drillSolutionBox.hidden;
    drillSolutionBox.hidden = !show;
    btnUseSolution.hidden = !show;
    btnToggleSolution.textContent = show ? 'Hide Solution' : 'Show Solution';
  });

  btnUseSolution.addEventListener('click', () => {
    const d = filteredDrills[currentDrillIndex];
    if (!d) return;
    multilineBuffer = '';
    promptLabel.textContent = 'mysql>';
    sqlInput.value = d.solution;
    resizeTextarea();
    sqlInput.focus();
  });

  drillFilter.addEventListener('change', () => {
    filteredDrills = buildDrillList(drillFilter.value);
    currentDrillIndex = 0;
    renderDrill();
  });

  function jumpToPhase(phase) {
    const firstIdx = filteredDrills.findIndex((d) => d.category === phase);
    if (firstIdx !== -1) {
      currentDrillIndex = firstIdx;
      renderDrill();
      return;
    }
    drillFilter.value = 'guided';
    filteredDrills = buildDrillList('guided');
    currentDrillIndex = Math.max(0, filteredDrills.findIndex((d) => d.category === phase));
    renderDrill();
  }

  btnPhaseCrud.addEventListener('click', () => jumpToPhase('crud'));
  btnPhaseError.addEventListener('click', () => jumpToPhase('error'));
  btnPhaseAdvanced.addEventListener('click', () => jumpToPhase('advanced'));
  btnNextPhase.addEventListener('click', () => jumpToPhase('error'));

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderSchema(btn.dataset.table));
  });

  btnQuickSelect.addEventListener('click', () => {
    runSql(`SELECT * FROM ${activeTable};`);
    sqlInput.focus();
  });

  btnQuickDesc.addEventListener('click', () => {
    runSql(`DESCRIBE ${activeTable};`);
    sqlInput.focus();
  });

  btnQuickShow.addEventListener('click', () => {
    runSql(`SHOW CREATE TABLE ${activeTable};`);
    sqlInput.focus();
  });

  // Init
  appendBanner();
  renderDrill();
  renderSchema('books');
  sqlInput.focus();
})();
