(function (global) {
  'use strict';

  const GENRES = [
    'Web Development & Java',
    'Mathematics',
    'Software Programming',
    'Theoretical Computer Science',
    'Database Management',
    'Algorithms & Data Structures',
    'Others'
  ];

  const FORMATS = ['Print', 'Digital'];
  const MEMBERSHIP_TYPES = ['Student', 'Faculty', 'Librarian', 'Guest'];
  const PREFIX_MAP = {
    Student: 'S',
    Faculty: 'F',
    Librarian: 'L',
    Guest: 'G'
  };

  const INITIAL_BOOKS = [
    { book_id: '0001', title: 'Head First Servlets and JSP 1st Edition', author: 'Bert Bates, Kathy Sierra, Bryan Basham', isbn: '9780596005405', genre: 'Web Development & Java', format_type: 'Print', publication_date: '2004-08-01', available_copies: 2 },
    { book_id: '0002', title: 'Head First Servlets and JSP 2nd Edition', author: 'Bert Bates, Kathy Sierra, Bryan Basham', isbn: '9780596516680', genre: 'Web Development & Java', format_type: 'Print', publication_date: '2008-04-29', available_copies: 2 },
    { book_id: '0003', title: 'Head First Servlets and JSP 2nd Edition', author: 'Bert Bates, Kathy Sierra, Bryan Basham', isbn: '9780596522261', genre: 'Web Development & Java', format_type: 'Digital', publication_date: '2008-03-25', available_copies: 1 },
    { book_id: '0004', title: 'Simplified Approach to Differential Calculus', author: 'Jonathan B. Cabero', isbn: '9789710865826', genre: 'Mathematics', format_type: 'Print', publication_date: '2006-01-01', available_copies: 2 },
    { book_id: '0005', title: 'Java Essentials Volume 1: Programming Fundamentals', author: 'Lawrence G. Decamora III, Michelle C. Decamora', isbn: '9781636515021', genre: 'Software Programming', format_type: 'Print', publication_date: '2025-09-25', available_copies: 1 },
    { book_id: '0006', title: 'Java Essentials Volume 2: Object-Oriented Programming and Beyond', author: 'Lawrence G. Decamora III, Michelle C. Decamora', isbn: '9781636516578', genre: 'Software Programming', format_type: 'Print', publication_date: '2026-01-12', available_copies: 2 },
    { book_id: '0007', title: 'Theory of Computation', author: 'George Tourlakis', isbn: '9781118014783', genre: 'Theoretical Computer Science', format_type: 'Print', publication_date: '2012-04-17', available_copies: 3 },
    { book_id: '0008', title: 'SQL QuickStart Guide', author: 'Walter Shields', isbn: '9781945051753', genre: 'Database Management', format_type: 'Print', publication_date: '2019-11-18', available_copies: 1 },
    { book_id: '0009', title: 'MySQL for Beginners: Learn MySQL Database Using PHP', author: 'Bruce Herbert', isbn: '9781070203898', genre: 'Database Management', format_type: 'Print', publication_date: '2019-05-25', available_copies: 1 },
    { book_id: '0010', title: 'Data structures and algorithms', author: 'Cecil Jose A. Delfinado', isbn: '9789719804352', genre: 'Algorithms & Data Structures', format_type: 'Print', publication_date: '2016-01-01', available_copies: 2 },
    { book_id: '0011', title: 'Automata Theory', author: 'Cecil Jose A. Delfinado', isbn: '9789719801733', genre: 'Theoretical Computer Science', format_type: 'Print', publication_date: '2014-01-01', available_copies: 0 },
    { book_id: '0012', title: 'The Algorithm Design Manual 3rd Edition', author: 'Steven S. Skiena', isbn: '9783030542559', genre: 'Algorithms & Data Structures', format_type: 'Digital', publication_date: '2020-10-06', available_copies: 1 },
    { book_id: '0013', title: 'Linear Algebra with Applications', author: 'Gareth Williams', isbn: '9781284154696', genre: 'Mathematics', format_type: 'Print', publication_date: '2017-01-01', available_copies: 2 },
    { book_id: '0014', title: 'Advanced Algorithms and Data Structures', author: 'Marcello La Rocca', isbn: '9781638350224', genre: 'Algorithms & Data Structures', format_type: 'Digital', publication_date: '2021-06-29', available_copies: 0 },
    { book_id: '0015', title: 'MySQL Cookbook', author: 'Sveta Smirnova, Alkin Tezuysal', isbn: '9781492093138', genre: 'Database Management', format_type: 'Digital', publication_date: '2022-08-02', available_copies: 3 },
    { book_id: '0016', title: 'Introduction to Algorithms 4th edition', author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein', isbn: '9780262046305', genre: 'Algorithms & Data Structures', format_type: 'Print', publication_date: '2022-04-05', available_copies: 2 },
    { book_id: '0017', title: 'Logic and Language Models for Computer Science 4th Edition', author: 'Dana Richards and Henry Hamburger', isbn: '9789811260667', genre: 'Theoretical Computer Science', format_type: 'Print', publication_date: '2023-01-27', available_copies: 2 },
    { book_id: '0018', title: 'Foundation Mathematics for Computer Science', author: 'John Vince', isbn: '9783031665493', genre: 'Mathematics', format_type: 'Digital', publication_date: '2024-09-26', available_copies: 0 },
    { book_id: '0019', title: 'Calculus for Computer Graphics', author: 'John Vince', isbn: '9783030113766', genre: 'Mathematics', format_type: 'Digital', publication_date: '2019-03-12', available_copies: 1 },
    { book_id: '0020', title: 'Fundamental Concepts in Computer Science', author: 'Erol Gelenbe, Jean-Pierre Kahane', isbn: '9781848168176', genre: 'Theoretical Computer Science', format_type: 'Print', publication_date: '2009-02-06', available_copies: 3 }
  ];

  const INITIAL_MEMBERS = [
    { member_id: 'S-0001', name: 'Caitlin Julia', contact_info: '09174829104', membership_type: 'Student' },
    { member_id: 'S-0002', name: 'Guian Paulo Lara', contact_info: '09187352049', membership_type: 'Student' },
    { member_id: 'S-0003', name: 'Mikhail Joshua Latorre', contact_info: '09956148372', membership_type: 'Student' },
    { member_id: 'S-0004', name: 'Jillianne Lorenzo', contact_info: '09082945610', membership_type: 'Student' },
    { member_id: 'S-0005', name: 'Aisha Julliene Reyes', contact_info: '09918473205', membership_type: 'Student' },
    { member_id: 'F-0001', name: 'Asst. Prof. Lawrence G. Decamora III', contact_info: '09275037891', membership_type: 'Faculty' },
    { member_id: 'F-0002', name: 'Asst. Prof. Cecil Jose A. Delfinado', contact_info: '09479201468', membership_type: 'Faculty' },
    { member_id: 'F-0003', name: 'Asst. Prof. Jonathan B. Cabero', contact_info: '09663184920', membership_type: 'Faculty' },
    { member_id: 'L-0001', name: 'Maria Cecilia D. Lobo', contact_info: '09297640531', membership_type: 'Librarian' },
    { member_id: 'L-0002', name: 'Kristi Ma. Fevie Macasaet-Recinto', contact_info: '09951426893', membership_type: 'Librarian' },
    { member_id: 'G-0001', name: 'Juan Luna', contact_info: '09193847261', membership_type: 'Guest' }
  ];

  const INITIAL_TRANSACTIONS = [
    { transaction_id: 1, book_id: '0001', member_id: 'S-0001', loan_date: '2026-10-01', due_date: '2026-10-15', return_date: '2026-10-12' },
    { transaction_id: 2, book_id: '0004', member_id: 'S-0002', loan_date: '2026-10-03', due_date: '2026-10-17', return_date: '2026-10-16' },
    { transaction_id: 3, book_id: '0007', member_id: 'S-0003', loan_date: '2026-10-05', due_date: '2026-10-19', return_date: '2026-10-21' },
    { transaction_id: 4, book_id: '0010', member_id: 'F-0001', loan_date: '2026-10-10', due_date: '2026-11-09', return_date: '2026-11-02' },
    { transaction_id: 5, book_id: '0012', member_id: 'S-0004', loan_date: '2026-10-14', due_date: '2026-10-28', return_date: '2026-10-28' },
    { transaction_id: 6, book_id: '0005', member_id: 'S-0005', loan_date: '2026-10-20', due_date: '2026-11-03', return_date: '2026-11-01' },
    { transaction_id: 7, book_id: '0016', member_id: 'F-0002', loan_date: '2026-11-01', due_date: '2026-12-01', return_date: '2026-11-18' },
    { transaction_id: 8, book_id: '0018', member_id: 'S-0001', loan_date: '2026-11-05', due_date: '2026-11-19', return_date: null },
    { transaction_id: 9, book_id: '0002', member_id: 'F-0003', loan_date: '2026-11-10', due_date: '2026-12-10', return_date: null },
    { transaction_id: 10, book_id: '0011', member_id: 'S-0002', loan_date: '2026-11-15', due_date: '2026-11-29', return_date: null },
    { transaction_id: 11, book_id: '0014', member_id: 'S-0003', loan_date: '2026-11-18', due_date: '2026-12-02', return_date: null },
    { transaction_id: 12, book_id: '0008', member_id: 'S-0005', loan_date: '2026-11-20', due_date: '2026-12-04', return_date: null }
  ];

  const CREATE_TABLE_DDL = {
    books: `CREATE TABLE \`books\` (
  \`book_id\` char(4) NOT NULL,
  \`title\` varchar(255) NOT NULL,
  \`author\` varchar(255) NOT NULL,
  \`isbn\` char(13) NOT NULL,
  \`genre\` enum('Web Development & Java','Mathematics','Software Programming','Theoretical Computer Science','Database Management','Algorithms & Data Structures','Others') NOT NULL,
  \`format_type\` enum('Print','Digital') NOT NULL,
  \`publication_date\` date NOT NULL,
  \`available_copies\` int NOT NULL,
  PRIMARY KEY (\`book_id\`),
  UNIQUE KEY \`uq_books_isbn\` (\`isbn\`),
  CONSTRAINT \`chk_books_id\` CHECK ((regexp_like(\`book_id\`,'^[0-9]{4}$') and (\`book_id\` <> '0000'))),
  CONSTRAINT \`chk_books_isbn\` CHECK (regexp_like(\`isbn\`,'^[0-9]{13}$')),
  CONSTRAINT \`chk_books_copies\` CHECK ((\`available_copies\` >= 0)),
  CONSTRAINT \`chk_books_title\` CHECK ((char_length(trim(\`title\`)) >= 1)),
  CONSTRAINT \`chk_books_author\` CHECK ((char_length(trim(\`author\`)) >= 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    members: `CREATE TABLE \`members\` (
  \`member_id\` char(6) NOT NULL,
  \`name\` varchar(150) NOT NULL,
  \`contact_info\` varchar(11) NOT NULL,
  \`membership_type\` enum('Student','Faculty','Librarian','Guest') NOT NULL,
  PRIMARY KEY (\`member_id\`),
  UNIQUE KEY \`uq_members_contact\` (\`contact_info\`),
  CONSTRAINT \`chk_members_id\` CHECK ((regexp_like(\`member_id\`,'^[SFLG]-[0-9]{4}$','c') and (\`member_id\` <> concat(left(\`member_id\`,2),'0000')))),
  CONSTRAINT \`chk_members_prefix\` CHECK ((left(\`member_id\`,1) = (case \`membership_type\` when 'Student' then 'S' when 'Faculty' then 'F' when 'Librarian' then 'L' when 'Guest' then 'G' end))),
  CONSTRAINT \`chk_members_contact\` CHECK (regexp_like(\`contact_info\`,'^09[0-9]{9}$')),
  CONSTRAINT \`chk_members_name\` CHECK ((char_length(trim(\`name\`)) >= 1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    transactions: `CREATE TABLE \`transactions\` (
  \`transaction_id\` int NOT NULL AUTO_INCREMENT,
  \`book_id\` char(4) NOT NULL,
  \`member_id\` char(6) NOT NULL,
  \`loan_date\` date NOT NULL,
  \`due_date\` date NOT NULL,
  \`return_date\` date DEFAULT NULL,
  PRIMARY KEY (\`transaction_id\`),
  UNIQUE KEY \`uq_transactions_loan\` (\`book_id\`,\`member_id\`,\`loan_date\`),
  KEY \`fk_transactions_member\` (\`member_id\`),
  CONSTRAINT \`fk_transactions_book\` FOREIGN KEY (\`book_id\`) REFERENCES \`books\` (\`book_id\`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT \`fk_transactions_member\` FOREIGN KEY (\`member_id\`) REFERENCES \`members\` (\`member_id\`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT \`chk_transactions_due\` CHECK ((\`due_date\` >= \`loan_date\`)),
  CONSTRAINT \`chk_transactions_return\` CHECK (((\`return_date\` is null) or (\`return_date\` >= \`loan_date\`)))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
  };

  const TABLE_META = {
    books: [
      { Field: 'book_id', Type: 'char(4)', Null: 'NO', Key: 'PRI', Default: null, Extra: '' },
      { Field: 'title', Type: 'varchar(255)', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'author', Type: 'varchar(255)', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'isbn', Type: 'char(13)', Null: 'NO', Key: 'UNI', Default: null, Extra: '' },
      { Field: 'genre', Type: "enum('Web Development & Java','Mathematics','Software Programming','Theoretical Computer Science','Database Management','Algorithms & Data Structures','Others')", Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'format_type', Type: "enum('Print','Digital')", Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'publication_date', Type: 'date', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'available_copies', Type: 'int', Null: 'NO', Key: '', Default: null, Extra: '' }
    ],
    members: [
      { Field: 'member_id', Type: 'char(6)', Null: 'NO', Key: 'PRI', Default: null, Extra: '' },
      { Field: 'name', Type: 'varchar(150)', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'contact_info', Type: 'varchar(11)', Null: 'NO', Key: 'UNI', Default: null, Extra: '' },
      { Field: 'membership_type', Type: "enum('Student','Faculty','Librarian','Guest')", Null: 'NO', Key: '', Default: null, Extra: '' }
    ],
    transactions: [
      { Field: 'transaction_id', Type: 'int', Null: 'NO', Key: 'PRI', Default: null, Extra: 'auto_increment' },
      { Field: 'book_id', Type: 'char(4)', Null: 'NO', Key: 'MUL', Default: null, Extra: '' },
      { Field: 'member_id', Type: 'char(6)', Null: 'NO', Key: 'MUL', Default: null, Extra: '' },
      { Field: 'loan_date', Type: 'date', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'due_date', Type: 'date', Null: 'NO', Key: '', Default: null, Extra: '' },
      { Field: 'return_date', Type: 'date', Null: 'YES', Key: '', Default: null, Extra: '' }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isValidDateString(str) {
    if (typeof str !== 'string') return false;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) return false;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
    const dt = new Date(Date.UTC(y, mo - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
  }

  function formatAsciiTable(rows, columns) {
    if (!rows.length) return 'Empty set (0.00 sec)';
    const cols = columns || Object.keys(rows[0]);
    const widths = cols.map((c) => c.length);
    const stringRows = rows.map((row) =>
      cols.map((c, idx) => {
        const val = row[c] === null || row[c] === undefined ? 'NULL' : String(row[c]);
        if (val.length > widths[idx]) widths[idx] = val.length;
        return val;
      })
    );

    const sep = '+' + widths.map((w) => '-'.repeat(w + 2)).join('+') + '+';
    const header = '| ' + cols.map((c, i) => c.padEnd(widths[i], ' ')).join(' | ') + ' |';
    const body = stringRows.map(
      (r) => '| ' + r.map((v, i) => v.padEnd(widths[i], ' ')).join(' | ') + ' |'
    );

    const noun = rows.length === 1 ? 'row' : 'rows';
    return [sep, header, sep, ...body, sep, `${rows.length} ${noun} in set (0.00 sec)`].join('\n');
  }

  // Split comma-separated list respecting single/double quotes and parentheses
  function splitTopLevel(str, delimiter = ',') {
    const out = [];
    let cur = '';
    let quote = null;
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < str.length) {
          cur += str[++i];
        } else if (ch === quote) {
          quote = null;
        }
        continue;
      }
      if (ch === "'" || ch === '"') {
        quote = ch;
        cur += ch;
      } else if (ch === '(') {
        depth++;
        cur += ch;
      } else if (ch === ')') {
        depth = Math.max(0, depth - 1);
        cur += ch;
      } else if (ch === delimiter && depth === 0) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim() !== '') out.push(cur.trim());
    return out;
  }

  function parseLiteral(token) {
    const t = token.trim();
    if (/^null$/i.test(t)) return { type: 'null', value: null };
    if (/^current_date(\(\))?$/i.test(t)) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      return { type: 'string', value: `${yyyy}-${mm}-${dd}` };
    }
    if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
      return { type: 'string', value: t.slice(1, -1).replace(/\\'/g, "'").replace(/\\"/g, '"') };
    }
    if (/^-?\d+$/.test(t)) {
      return { type: 'int', value: Number(t) };
    }
    if (/^-?\d+\.\d+$/.test(t)) {
      return { type: 'float', value: Number(t) };
    }
    return { type: 'raw', value: t };
  }

  function splitByKeywordOutsideQuotes(str, keywordRegex) {
    // Splits on top-level keyword (e.g., AND / OR)
    const tokens = [];
    let cur = '';
    let quote = null;
    let depth = 0;
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < str.length) {
          cur += str[++i];
        } else if (ch === quote) {
          quote = null;
        }
        i++;
        continue;
      }
      if (ch === "'" || ch === '"') {
        quote = ch;
        cur += ch;
        i++;
        continue;
      }
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);

      if (depth === 0) {
        const slice = str.slice(i);
        const match = keywordRegex.exec(slice);
        if (match && match.index === 0) {
          tokens.push(cur.trim());
          cur = '';
          i += match[0].length;
          continue;
        }
      }
      cur += ch;
      i++;
    }
    if (cur.trim() !== '') tokens.push(cur.trim());
    return tokens;
  }

  function likeToRegex(pattern) {
    let reg = '^';
    for (let i = 0; i < pattern.length; i++) {
      const c = pattern[i];
      if (c === '%') reg += '.*';
      else if (c === '_') reg += '.';
      else reg += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    reg += '$';
    return new RegExp(reg, 'i');
  }

  class LibraryDbEngine {
    constructor() {
      this.reset();
    }

    reset() {
      this.currentDb = 'library_db';
      this.tables = {
        books: clone(INITIAL_BOOKS),
        members: clone(INITIAL_MEMBERS),
        transactions: clone(INITIAL_TRANSACTIONS)
      };
      this.meta = clone(TABLE_META);
      this.views = {};
      this.nextTransactionId = 13;
    }

    getTableColumns(tableName) {
      return (this.meta[tableName] || []).map((c) => c.Field);
    }

    evalCondition(row, whereClause, tableName) {
      if (!whereClause) return true;
      let expr = whereClause.trim();
      if (expr.startsWith('(') && expr.endsWith(')')) {
        // Check if outer parens wrap the whole expression
        let depth = 0;
        let wrapsAll = true;
        let quote = null;
        for (let i = 0; i < expr.length; i++) {
          const c = expr[i];
          if (quote) {
            if (c === quote) quote = null;
            continue;
          }
          if (c === "'" || c === '"') quote = c;
          else if (c === '(') depth++;
          else if (c === ')') {
            depth--;
            if (depth === 0 && i < expr.length - 1) {
              wrapsAll = false;
              break;
            }
          }
        }
        if (wrapsAll) expr = expr.slice(1, -1).trim();
      }

      const orParts = splitByKeywordOutsideQuotes(expr, /^\s+OR\s+/i);
      if (orParts.length > 1) {
        return orParts.some((p) => this.evalCondition(row, p, tableName));
      }

      const andParts = splitByKeywordOutsideQuotes(expr, /^\s+AND\s+/i);
      if (andParts.length > 1) {
        return andParts.every((p) => this.evalCondition(row, p, tableName));
      }

      // Handle IS NULL / IS NOT NULL
      let m = /^([`a-zA-Z0-9_.]+)\s+IS\s+NOT\s+NULL$/i.exec(expr);
      if (m) {
        const rawCol = m[1].replace(/`/g, '');
        const col = rawCol.split('.').pop();
        this.assertColumnExists(tableName, col);
        const val = rawCol in row ? row[rawCol] : row[col];
        return val !== null && val !== undefined;
      }

      m = /^([`a-zA-Z0-9_.]+)\s+IS\s+NULL$/i.exec(expr);
      if (m) {
        const rawCol = m[1].replace(/`/g, '');
        const col = rawCol.split('.').pop();
        this.assertColumnExists(tableName, col);
        const val = rawCol in row ? row[rawCol] : row[col];
        return val === null || val === undefined;
      }

      // Handle LIKE
      m = /^([`a-zA-Z0-9_.]+)\s+(NOT\s+)?LIKE\s+(.+)$/i.exec(expr);
      if (m) {
        const rawCol = m[1].replace(/`/g, '');
        const col = rawCol.split('.').pop();
        this.assertColumnExists(tableName, col);
        const lit = parseLiteral(m[3]);
        const rawVal = rawCol in row ? row[rawCol] : row[col];
        const val = rawVal == null ? '' : String(rawVal);
        const matched = likeToRegex(String(lit.value)).test(val);
        return m[2] ? !matched : matched;
      }

      // Handle comparison operators
      m = /^([`a-zA-Z0-9_.]+)\s*(=|!=|<>|<=|>=|<|>)\s*(.+)$/.exec(expr);
      if (m) {
        const rawCol = m[1].replace(/`/g, '');
        const col = rawCol.split('.').pop();
        this.assertColumnExists(tableName, col);
        const op = m[2];
        const lit = parseLiteral(m[3]);
        const left = rawCol in row ? row[rawCol] : row[col];
        if (left === null || left === undefined || lit.value === null) return false;
        const lNum = typeof left === 'number' ? left : null;
        const rNum = typeof lit.value === 'number' ? lit.value : null;
        const a = lNum !== null && rNum !== null ? lNum : String(left);
        const b = lNum !== null && rNum !== null ? rNum : String(lit.value);
        switch (op) {
          case '=': return a == b; // intentional loose compare for '0001' vs 0001 or int
          case '!=':
          case '<>': return a != b;
          case '<': return a < b;
          case '<=': return a <= b;
          case '>': return a > b;
          case '>=': return a >= b;
        }
      }

      throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${expr}'` };
    }

    assertColumnExists(tableName, col) {
      if (!tableName) return;
      const valid = this.getTableColumns(tableName);
      if (!valid.includes(col)) {
        throw { code: 1054, sqlState: '42S22', message: `Unknown column '${col}' in 'where clause'` };
      }
    }

    validateAndCoerceRow(tableName, row, rowIndex, existingRowsOverride = null) {
      const meta = this.meta[tableName];
      const out = { ...row };

      // 1. Check NOT NULL & types & lengths
      for (const colMeta of meta) {
        const col = colMeta.Field;
        const val = out[col];

        if (col === 'transaction_id' && (val === undefined || val === null)) {
          continue; // AUTO_INCREMENT handled later
        }

        if (val === undefined) {
          if (colMeta.Null === 'NO') {
            throw { code: 1364, sqlState: 'HY000', message: `Field '${col}' doesn't have a default value` };
          }
          out[col] = null;
          continue;
        }

        if (val === null) {
          if (colMeta.Null === 'NO') {
            throw { code: 1048, sqlState: '23000', message: `Column '${col}' cannot be null` };
          }
          continue;
        }

        // Type validation
        if (colMeta.Type === 'int') {
          if (typeof val !== 'number' || !Number.isInteger(val)) {
            throw {
              code: 1366,
              sqlState: 'HY000',
              message: `Incorrect integer value: '${val}' for column '${col}' at row ${rowIndex}`
            };
          }
        } else if (colMeta.Type === 'date') {
          if (!isValidDateString(String(val))) {
            throw {
              code: 1292,
              sqlState: '22007',
              message: `Incorrect date value: '${val}' for column '${col}' at row ${rowIndex}`
            };
          }
          out[col] = String(val);
        } else if (colMeta.Type.startsWith('enum(')) {
          const allowed = col === 'genre' ? GENRES : col === 'format_type' ? FORMATS : MEMBERSHIP_TYPES;
          const strVal = String(val);
          const match = allowed.find((a) => a.toLowerCase() === strVal.toLowerCase());
          if (!match) {
            throw {
              code: 1265,
              sqlState: '01000',
              message: `Data truncated for column '${col}' at row ${rowIndex}`
            };
          }
          out[col] = match;
        } else {
          // char(n) or varchar(n)
          const lenMatch = /\((\d+)\)/.exec(colMeta.Type);
          const maxLen = lenMatch ? Number(lenMatch[1]) : 255;
          const strVal = String(val);
          if (strVal.length > maxLen) {
            throw {
              code: 1406,
              sqlState: '22001',
              message: `Data too long for column '${col}' at row ${rowIndex}`
            };
          }
          out[col] = strVal;
        }
      }

      // 2. CHECK constraints
      if (tableName === 'books') {
        if (!/^[0-9]{4}$/.test(out.book_id) || out.book_id === '0000') {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_books_id' is violated.` };
        }
        if (!/^[0-9]{13}$/.test(out.isbn)) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_books_isbn' is violated.` };
        }
        if (out.available_copies < 0) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_books_copies' is violated.` };
        }
        if (out.title.trim().length < 1) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_books_title' is violated.` };
        }
        if (out.author.trim().length < 1) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_books_author' is violated.` };
        }
      } else if (tableName === 'members') {
        if (!/^[SFLG]-[0-9]{4}$/.test(out.member_id) || out.member_id.endsWith('0000')) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_members_id' is violated.` };
        }
        if (out.member_id[0] !== PREFIX_MAP[out.membership_type]) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_members_prefix' is violated.` };
        }
        if (!/^09[0-9]{9}$/.test(out.contact_info)) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_members_contact' is violated.` };
        }
        if (out.name.trim().length < 1) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_members_name' is violated.` };
        }
      } else if (tableName === 'transactions') {
        if (out.due_date < out.loan_date) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_transactions_due' is violated.` };
        }
        if (out.return_date !== null && out.return_date < out.loan_date) {
          throw { code: 3819, sqlState: 'HY000', message: `Check constraint 'chk_transactions_return' is violated.` };
        }
      }

      // 3. PRIMARY KEY & UNIQUE constraints
      const rowsToCheck = existingRowsOverride || this.tables[tableName];

      if (tableName === 'books') {
        if (rowsToCheck.some((r) => r.book_id === out.book_id)) {
          throw { code: 1062, sqlState: '23000', message: `Duplicate entry '${out.book_id}' for key 'books.PRIMARY'` };
        }
        if (rowsToCheck.some((r) => r.isbn === out.isbn)) {
          throw { code: 1062, sqlState: '23000', message: `Duplicate entry '${out.isbn}' for key 'books.uq_books_isbn'` };
        }
      } else if (tableName === 'members') {
        if (rowsToCheck.some((r) => r.member_id === out.member_id)) {
          throw { code: 1062, sqlState: '23000', message: `Duplicate entry '${out.member_id}' for key 'members.PRIMARY'` };
        }
        if (rowsToCheck.some((r) => r.contact_info === out.contact_info)) {
          throw { code: 1062, sqlState: '23000', message: `Duplicate entry '${out.contact_info}' for key 'members.uq_members_contact'` };
        }
      } else if (tableName === 'transactions') {
        if (out.transaction_id !== undefined && out.transaction_id !== null) {
          if (rowsToCheck.some((r) => r.transaction_id === out.transaction_id)) {
            throw { code: 1062, sqlState: '23000', message: `Duplicate entry '${out.transaction_id}' for key 'transactions.PRIMARY'` };
          }
        }
        if (rowsToCheck.some((r) => r.book_id === out.book_id && r.member_id === out.member_id && r.loan_date === out.loan_date)) {
          throw {
            code: 1062,
            sqlState: '23000',
            message: `Duplicate entry '${out.book_id}-${out.member_id}-${out.loan_date}' for key 'transactions.uq_transactions_loan'`
          };
        }

        // 4. FOREIGN KEY constraints
        if (!this.tables.books.some((b) => b.book_id === out.book_id)) {
          throw {
            code: 1452,
            sqlState: '23000',
            message: "Cannot add or update a child row: a foreign key constraint fails (`library_db`.`transactions`, CONSTRAINT `fk_transactions_book` FOREIGN KEY (`book_id`) REFERENCES `books` (`book_id`) ON DELETE RESTRICT ON UPDATE CASCADE)"
          };
        }
        if (!this.tables.members.some((m) => m.member_id === out.member_id)) {
          throw {
            code: 1452,
            sqlState: '23000',
            message: "Cannot add or update a child row: a foreign key constraint fails (`library_db`.`transactions`, CONSTRAINT `fk_transactions_member` FOREIGN KEY (`member_id`) REFERENCES `members` (`member_id`) ON DELETE RESTRICT ON UPDATE CASCADE)"
          };
        }
      }

      return out;
    }

    execute(rawInput) {
      const cleaned = rawInput.trim().replace(/;+\s*$/, '').trim();
      if (!cleaned) {
        return { ok: true, type: 'empty', output: '' };
      }

      const lower = cleaned.toLowerCase();

      try {
        if (lower === 'help' || lower === '\\h') {
          return {
            ok: true,
            type: 'info',
            output: [
              'Supported commands in library_db simulator:',
              '  USE library_db;                  Select the database',
              '  SHOW TABLES;                     List all tables',
              '  DESCRIBE <table>;                Show columns & types',
              '  SHOW CREATE TABLE <table>;       Show exact CHECK, UNIQUE, FK rules',
              '  SELECT ... FROM <table> ...;     Query records (WHERE, LIKE, ORDER BY, LIMIT)',
              '  INSERT INTO <table> (...) VALUES (...);',
              '  UPDATE <table> SET ... WHERE ...;',
              '  DELETE FROM <table> WHERE ...;',
              '  CLEAR; / RESET;                  Clear terminal or reset DB to initial state'
            ].join('\n')
          };
        }

        if (lower === 'clear' || lower === '\\c') {
          return { ok: true, type: 'clear', output: '' };
        }

        if (lower === 'reset') {
          this.reset();
          return { ok: true, type: 'ok', output: 'Database reset to initial state (20 books, 11 members, 12 transactions).' };
        }

        if (/^drop\s+database\s+/i.test(cleaned)) {
          return { ok: true, type: 'ok', output: 'Query OK, 3 rows affected (0.00 sec)' };
        }

        if (/^create\s+database\s+/i.test(cleaned)) {
          this.reset();
          return { ok: true, type: 'ok', output: 'Query OK, 1 row affected (0.00 sec)' };
        }

        if (/^use\s+/i.test(cleaned)) {
          const db = cleaned.replace(/^use\s+/i, '').replace(/`/g, '').trim();
          if (db.toLowerCase() !== 'library_db') {
            throw { code: 1049, sqlState: '42000', message: `Unknown database '${db}'` };
          }
          this.currentDb = 'library_db';
          return { ok: true, type: 'ok', output: 'Database changed' };
        }

        if (/^show\s+tables$/i.test(cleaned)) {
          const allNames = [...Object.keys(this.tables), ...Object.keys(this.views)];
          const rows = allNames.map((n) => ({ Tables_in_library_db: n }));
          return { ok: true, type: 'table', output: formatAsciiTable(rows, ['Tables_in_library_db']), rowCount: rows.length };
        }

        let m = /^(?:describe|desc)\s+([`a-zA-Z0-9_]+)$/i.exec(cleaned);
        if (m) {
          const tbl = m[1].replace(/`/g, '').toLowerCase();
          if (!this.meta[tbl]) {
            throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
          }
          return {
            ok: true,
            type: 'table',
            output: formatAsciiTable(this.meta[tbl], ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra']),
            rowCount: this.meta[tbl].length
          };
        }

        m = /^show\s+create\s+table\s+([`a-zA-Z0-9_]+)$/i.exec(cleaned);
        if (m) {
          const tbl = m[1].replace(/`/g, '').toLowerCase();
          if (!CREATE_TABLE_DDL[tbl]) {
            throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
          }
          const rows = [{ Table: tbl, 'Create Table': CREATE_TABLE_DDL[tbl] }];
          return { ok: true, type: 'info', output: `Table: ${tbl}\n${CREATE_TABLE_DDL[tbl]}` };
        }

        if (/^create\s+(?:or\s+replace\s+)?view\s+/i.test(cleaned)) {
          return this.execCreateView(cleaned);
        }

        if (/^drop\s+view\s+/i.test(cleaned)) {
          return this.execDropView(cleaned);
        }

        if (/^create\s+table\s+([`a-zA-Z0-9_]+)\s+as\s+(select\s+[\s\S]+)$/i.test(cleaned)) {
          return this.execCreateTableAs(cleaned);
        }

        if (/^drop\s+table\s+/i.test(cleaned)) {
          return this.execDropTable(cleaned);
        }

        if (/^alter\s+table\s+/i.test(cleaned)) {
          return this.execAlterTable(cleaned);
        }

        if (/^truncate\s+/i.test(cleaned)) {
          return this.execTruncate(cleaned);
        }

        if (/^select\s+/i.test(cleaned)) {
          return this.execSelect(cleaned);
        }

        if (/^insert\s+/i.test(cleaned)) {
          return this.execInsert(cleaned);
        }

        if (/^update\s+/i.test(cleaned)) {
          return this.execUpdate(cleaned);
        }

        if (/^delete\s+/i.test(cleaned)) {
          return this.execDelete(cleaned);
        }

        throw {
          code: 1064,
          sqlState: '42000',
          message: `You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near '${cleaned.slice(0, 30)}'`
        };
      } catch (err) {
        if (err && err.code) {
          return {
            ok: false,
            type: 'error',
            errorCode: err.code,
            sqlState: err.sqlState,
            errorMessage: err.message,
            output: `ERROR ${err.code} (${err.sqlState}): ${err.message}`
          };
        }
        return {
          ok: false,
          type: 'error',
          errorCode: 1064,
          sqlState: '42000',
          errorMessage: String(err),
          output: `ERROR 1064 (42000): ${String(err)}`
        };
      }
    }

    execCreateView(sql) {
      const m = /^create\s+(?:or\s+replace\s+)?view\s+([`a-zA-Z0-9_]+)\s+as\s+([\s\S]+)$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }
      const viewName = m[1].replace(/`/g, '').toLowerCase();
      const selectSql = m[2].trim();
      if (!/^select\s+/i.test(selectSql)) {
        throw { code: 1064, sqlState: '42000', message: 'View definition must be a SELECT statement' };
      }
      this.execSelect(selectSql); // Validate view query
      this.views[viewName] = selectSql;
      return { ok: true, type: 'ok', view: viewName, output: 'Query OK, 0 rows affected (0.00 sec)' };
    }

    execDropView(sql) {
      const m = /^drop\s+view\s+(if\s+exists\s+)?([`a-zA-Z0-9_]+)$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }
      const ifExists = Boolean(m[1]);
      const viewName = m[2].replace(/`/g, '').toLowerCase();
      if (!this.views[viewName]) {
        if (ifExists) return { ok: true, type: 'ok', output: 'Query OK, 0 rows affected, 1 warning (0.00 sec)' };
        throw { code: 1051, sqlState: '42S02', message: `Unknown table 'library_db.${viewName}'` };
      }
      delete this.views[viewName];
      return { ok: true, type: 'ok', view: viewName, output: 'Query OK, 0 rows affected (0.00 sec)' };
    }

    execCreateTableAs(sql) {
      const m = /^create\s+table\s+([`a-zA-Z0-9_]+)\s+as\s+([\s\S]+)$/i.exec(sql);
      const newTbl = m[1].replace(/`/g, '').toLowerCase();
      if (this.tables[newTbl]) {
        throw { code: 1050, sqlState: '42S01', message: `Table '${newTbl}' already exists` };
      }
      const res = this.execSelect(m[2].trim());
      const cols = res.columns || (res.rows[0] ? Object.keys(res.rows[0]) : []);
      this.tables[newTbl] = clone(res.rows);
      this.meta[newTbl] = cols.map((c) => ({ Field: c, Type: 'varchar(255)', Null: 'YES', Key: '', Default: null, Extra: '' }));
      const count = res.rows.length;
      return { ok: true, type: 'ok', table: newTbl, affectedRows: count, output: `Query OK, ${count} ${count === 1 ? 'row' : 'rows'} affected (0.00 sec)` };
    }

    execDropTable(sql) {
      const m = /^drop\s+table\s+(if\s+exists\s+)?([`a-zA-Z0-9_]+)$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }
      const ifExists = Boolean(m[1]);
      const tbl = m[2].replace(/`/g, '').toLowerCase();
      if (!this.tables[tbl]) {
        if (ifExists) return { ok: true, type: 'ok', output: 'Query OK, 0 rows affected, 1 warning (0.00 sec)' };
        throw { code: 1051, sqlState: '42S02', message: `Unknown table 'library_db.${tbl}'` };
      }
      if ((tbl === 'books' || tbl === 'members') && this.tables.transactions) {
        throw { code: 3730, sqlState: 'HY000', message: `Cannot drop table '${tbl}' referenced by a foreign key constraint on table 'transactions'.` };
      }
      delete this.tables[tbl];
      delete this.meta[tbl];
      return { ok: true, type: 'ok', table: tbl, output: 'Query OK, 0 rows affected (0.00 sec)' };
    }

    execAlterTable(sql) {
      let m = /^alter\s+table\s+([`a-zA-Z0-9_]+)\s+add\s+(?:column\s+)?([`a-zA-Z0-9_]+)\s+([\s\S]+)$/i.exec(sql);
      if (m) {
        const tbl = m[1].replace(/`/g, '').toLowerCase();
        const col = m[2].replace(/`/g, '');
        const typeStr = m[3].trim();
        if (!this.tables[tbl]) throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
        if (this.getTableColumns(tbl).includes(col)) throw { code: 1060, sqlState: '42S21', message: `Duplicate column name '${col}'` };
        this.meta[tbl].push({ Field: col, Type: typeStr.toLowerCase(), Null: 'YES', Key: '', Default: null, Extra: '' });
        this.tables[tbl].forEach((r) => { r[col] = null; });
        return { ok: true, type: 'ok', table: tbl, action: 'add', output: 'Query OK, 0 rows affected (0.00 sec)\nRecords: 0  Duplicates: 0  Warnings: 0' };
      }

      m = /^alter\s+table\s+([`a-zA-Z0-9_]+)\s+drop\s+(?:column\s+)?([`a-zA-Z0-9_]+)$/i.exec(sql);
      if (m) {
        const tbl = m[1].replace(/`/g, '').toLowerCase();
        const col = m[2].replace(/`/g, '');
        if (!this.tables[tbl]) throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
        if (!this.getTableColumns(tbl).includes(col)) throw { code: 1091, sqlState: '42000', message: `Can't DROP '${col}'; check that column/key exists` };
        this.meta[tbl] = this.meta[tbl].filter((c) => c.Field !== col);
        this.tables[tbl].forEach((r) => { delete r[col]; });
        return { ok: true, type: 'ok', table: tbl, action: 'drop', output: 'Query OK, 0 rows affected (0.00 sec)\nRecords: 0  Duplicates: 0  Warnings: 0' };
      }

      m = /^alter\s+table\s+([`a-zA-Z0-9_]+)\s+modify\s+(?:column\s+)?([`a-zA-Z0-9_]+)\s+([\s\S]+)$/i.exec(sql);
      if (m) {
        const tbl = m[1].replace(/`/g, '').toLowerCase();
        const col = m[2].replace(/`/g, '');
        const typeStr = m[3].trim();
        if (!this.tables[tbl]) throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
        const colMeta = this.meta[tbl].find((c) => c.Field === col);
        if (!colMeta) throw { code: 1054, sqlState: '42S22', message: `Unknown column '${col}' in '${tbl}'` };
        colMeta.Type = typeStr.toLowerCase();
        return { ok: true, type: 'ok', table: tbl, action: 'modify', output: 'Query OK, 0 rows affected (0.00 sec)\nRecords: 0  Duplicates: 0  Warnings: 0' };
      }

      throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
    }

    execTruncate(sql) {
      const m = /^truncate\s+(?:table\s+)?([`a-zA-Z0-9_]+)$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }
      const tbl = m[1].replace(/`/g, '').toLowerCase();
      if (!this.tables[tbl]) {
        throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
      }
      if (tbl === 'books' || tbl === 'members') {
        throw {
          code: 1701,
          sqlState: '42000',
          message: `Cannot truncate a table referenced in a foreign key constraint (\`library_db\`.\`transactions\`, CONSTRAINT \`fk_transactions_${tbl === 'books' ? 'book' : 'member'}\`)`
        };
      }
      this.tables[tbl] = [];
      if (tbl === 'transactions') this.nextTransactionId = 1;
      return { ok: true, type: 'ok', table: tbl, output: 'Query OK, 0 rows affected (0.00 sec)' };
    }

    execSelect(sql) {
      // Catch SQL Server SELECT ... INTO newtable FROM ... syntax and give helpful MySQL tip
      const intoMatch = /^select\s+([\s\S]+?)\s+into\s+([`a-zA-Z0-9_]+)\s+from\s+/i.exec(sql);
      if (intoMatch) {
        throw {
          code: 1327,
          sqlState: '42000',
          message: `Undeclared variable: ${intoMatch[2]} (Note: SELECT ... INTO newtable is SQL Server syntax. In MySQL, use: CREATE TABLE ${intoMatch[2]} AS SELECT ... FROM ...)`
        };
      }

      const m = /^select\s+(distinct\s+)?([\s\S]+?)\s+from\s+([\s\S]+?)(?:\s+where\s+([\s\S]+?))?(?:\s+order\s+by\s+([\s\S]+?))?(?:\s+limit\s+(\d+))?$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }

      const isDistinct = Boolean(m[1]);
      const selectPart = m[2].trim();
      const fromPart = m[3].trim();
      const whereClause = m[4] ? m[4].trim() : null;
      const orderClause = m[5] ? m[5].trim() : null;
      const limit = m[6] ? Number(m[6]) : null;

      // Parse base table/view + optional JOINs
      const joinRegex = /\s+(inner\s+join|left\s+(?:outer\s+)?join|right\s+(?:outer\s+)?join|join)\s+([`a-zA-Z0-9_]+)(?:\s+(?:as\s+)?([a-zA-Z0-9_]+))?\s+on\s+([^\s]+\s*=\s*[^\s]+)/ig;
      const firstJoinIdx = fromPart.search(/\s+(?:inner\s+join|left\s+(?:outer\s+)?join|right\s+(?:outer\s+)?join|join)\s+/i);
      const basePart = (firstJoinIdx === -1 ? fromPart : fromPart.slice(0, firstJoinIdx)).trim();
      const baseMatch = /^([`a-zA-Z0-9_]+)(?:\s+(?:as\s+)?([a-zA-Z0-9_]+))?$/i.exec(basePart);
      if (!baseMatch) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${basePart}'` };
      }

      const baseName = baseMatch[1].replace(/`/g, '').toLowerCase();
      const baseAlias = (baseMatch[2] || baseName).toLowerCase();

      let baseRows;
      let baseCols;
      if (this.views[baseName]) {
        const vRes = this.execSelect(this.views[baseName]);
        baseRows = vRes.rows;
        baseCols = vRes.columns;
      } else if (this.tables[baseName]) {
        baseRows = this.tables[baseName];
        baseCols = this.getTableColumns(baseName);
      } else {
        throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${baseName}' doesn't exist` };
      }

      const joins = [];
      if (firstJoinIdx !== -1) {
        const joinStr = fromPart.slice(firstJoinIdx);
        let jm;
        while ((jm = joinRegex.exec(joinStr)) !== null) {
          const jType = jm[1].toUpperCase();
          const jTbl = jm[2].replace(/`/g, '').toLowerCase();
          const jAlias = (jm[3] || jTbl).toLowerCase();
          const onParts = jm[4].split('=').map((s) => s.trim().replace(/`/g, ''));
          if (!this.tables[jTbl]) {
            throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${jTbl}' doesn't exist` };
          }
          joins.push({ jType, jTbl, jAlias, leftKey: onParts[0], rightKey: onParts[1] });
        }
      }

      // Build combined rows with qualified keys (alias.col) AND unqualified keys (col)
      let workingRows = baseRows.map((r) => {
        const qualified = {};
        const flat = {};
        for (const c of baseCols) {
          qualified[`${baseAlias}.${c}`] = r[c];
          qualified[`${baseName}.${c}`] = r[c];
          flat[c] = r[c];
        }
        return { qualified, flat };
      });

      const availableAliases = { [baseAlias]: baseCols, [baseName]: baseCols };

      for (const j of joins) {
        const jCols = this.getTableColumns(j.jTbl);
        availableAliases[j.jAlias] = jCols;
        availableAliases[j.jTbl] = jCols;
        const nextRows = [];
        const isLeft = j.jType.startsWith('LEFT');

        for (const row of workingRows) {
          let matchedAny = false;
          for (const jr of this.tables[j.jTbl]) {
            const candidateQual = { ...row.qualified };
            for (const c of jCols) {
              candidateQual[`${j.jAlias}.${c}`] = jr[c];
              candidateQual[`${j.jTbl}.${c}`] = jr[c];
            }
            const lVal = candidateQual[j.leftKey.toLowerCase()] ?? candidateQual[j.leftKey] ?? row.flat[j.leftKey.split('.').pop()];
            const rVal = candidateQual[j.rightKey.toLowerCase()] ?? candidateQual[j.rightKey] ?? jr[j.rightKey.split('.').pop()];
            if (lVal !== undefined && lVal !== null && lVal === rVal) {
              matchedAny = true;
              const flat = { ...row.flat };
              for (const c of jCols) flat[c] = jr[c];
              nextRows.push({ qualified: candidateQual, flat });
            }
          }
          if (isLeft && !matchedAny) {
            const candidateQual = { ...row.qualified };
            const flat = { ...row.flat };
            for (const c of jCols) {
              candidateQual[`${j.jAlias}.${c}`] = null;
              candidateQual[`${j.jTbl}.${c}`] = null;
              if (!(c in flat)) flat[c] = null;
            }
            nextRows.push({ qualified: candidateQual, flat });
          }
        }
        workingRows = nextRows;
      }

      // Filter WHERE
      if (whereClause) {
        workingRows = workingRows.filter((w) => this.evalCondition({ ...w.flat, ...w.qualified }, whereClause, joins.length ? null : baseName));
      }

      // Project SELECT columns (supports aliases `AS foo`)
      let outCols = [];
      let projectedRows = [];

      if (selectPart === '*') {
        if (joins.length === 0) {
          outCols = baseCols;
          projectedRows = workingRows.map((w) => {
            const o = {};
            for (const c of outCols) o[c] = w.flat[c];
            return o;
          });
        } else {
          outCols = workingRows[0] ? Object.keys(workingRows[0].flat) : baseCols;
          projectedRows = workingRows.map((w) => ({ ...w.flat }));
        }
      } else {
        const specs = splitTopLevel(selectPart, ',').map((rawCol) => {
          const asMatch = /^([\s\S]+?)\s+as\s+([`a-zA-Z0-9_]+)$/i.exec(rawCol.trim());
          const expr = (asMatch ? asMatch[1] : rawCol).replace(/`/g, '').trim();
          const outName = (asMatch ? asMatch[2] : expr.split('.').pop()).replace(/`/g, '').trim();
          return { expr, outName };
        });

        outCols = specs.map((s) => s.outName);
        projectedRows = workingRows.map((w) => {
          const o = {};
          for (const s of specs) {
            const keyLower = s.expr.toLowerCase();
            if (s.expr in w.qualified) o[s.outName] = w.qualified[s.expr];
            else if (keyLower in w.qualified) o[s.outName] = w.qualified[keyLower];
            else if (s.expr in w.flat) o[s.outName] = w.flat[s.expr];
            else {
              const bare = s.expr.split('.').pop();
              if (bare in w.flat) o[s.outName] = w.flat[bare];
              else throw { code: 1054, sqlState: '42S22', message: `Unknown column '${s.expr}' in 'field list'` };
            }
          }
          return o;
        });
      }

      if (isDistinct) {
        const seen = new Set();
        projectedRows = projectedRows.filter((r) => {
          const key = JSON.stringify(r);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      }

      if (orderClause) {
        const parts = orderClause.split(/\s+/);
        const orderCol = parts[0].replace(/`/g, '').split('.').pop();
        const desc = parts[1] && parts[1].toUpperCase() === 'DESC';
        projectedRows = [...projectedRows].sort((a, b) => {
          const va = a[orderCol];
          const vb = b[orderCol];
          if (va === vb) return 0;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          return (va < vb ? -1 : 1) * (desc ? -1 : 1);
        });
      }

      if (limit !== null) {
        projectedRows = projectedRows.slice(0, limit);
      }

      return {
        ok: true,
        type: 'table',
        table: baseName,
        hasJoin: joins.length > 0,
        columns: outCols,
        rowCount: projectedRows.length,
        rows: projectedRows,
        output: formatAsciiTable(projectedRows, outCols)
      };
    }

    execInsert(sql) {
      const m = /^insert\s+into\s+([`a-zA-Z0-9_]+)\s*(?:\(([^)]*)\))?\s*values\s*([\s\S]+)$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }

      const tbl = m[1].replace(/`/g, '').toLowerCase();
      if (!this.tables[tbl]) {
        throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
      }

      const allCols = this.getTableColumns(tbl);
      const targetCols = m[2]
        ? splitTopLevel(m[2], ',').map((c) => c.replace(/`/g, '').trim())
        : allCols;

      for (const c of targetCols) {
        if (!allCols.includes(c)) {
          throw { code: 1054, sqlState: '42S22', message: `Unknown column '${c}' in 'field list'` };
        }
      }

      const tupleStrings = splitTopLevel(m[3], ',');
      const stagedTable = clone(this.tables[tbl]);
      let nextTxn = this.nextTransactionId;

      for (let i = 0; i < tupleStrings.length; i++) {
        let tup = tupleStrings[i].trim();
        if (!tup.startsWith('(') || !tup.endsWith(')')) {
          throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${tup}'` };
        }
        tup = tup.slice(1, -1);
        const vals = splitTopLevel(tup, ',');
        if (vals.length !== targetCols.length) {
          throw { code: 1136, sqlState: '21S01', message: `Column count doesn't match value count at row ${i + 1}` };
        }

        const rowObj = {};
        for (let j = 0; j < targetCols.length; j++) {
          const lit = parseLiteral(vals[j]);
          rowObj[targetCols[j]] = lit.value;
        }

        const validated = this.validateAndCoerceRow(tbl, rowObj, i + 1, stagedTable);
        if (tbl === 'transactions') {
          if (validated.transaction_id === undefined || validated.transaction_id === null) {
            validated.transaction_id = nextTxn++;
          } else if (validated.transaction_id >= nextTxn) {
            nextTxn = validated.transaction_id + 1;
          }
        }
        stagedTable.push(validated);
      }

      this.tables[tbl] = stagedTable;
      this.nextTransactionId = nextTxn;

      const count = tupleStrings.length;
      const noun = count === 1 ? 'row' : 'rows';
      return {
        ok: true,
        type: 'ok',
        table: tbl,
        affectedRows: count,
        output: `Query OK, ${count} ${noun} affected (0.00 sec)`
      };
    }

    execUpdate(sql) {
      const m = /^update\s+([`a-zA-Z0-9_]+)\s+set\s+([\s\S]+?)(?:\s+where\s+([\s\S]+))?$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }

      const tbl = m[1].replace(/`/g, '').toLowerCase();
      if (!this.tables[tbl]) {
        throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
      }

      const allCols = this.getTableColumns(tbl);
      const assignments = splitTopLevel(m[2], ',').map((pair) => {
        const eqIdx = pair.indexOf('=');
        if (eqIdx === -1) {
          throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${pair}'` };
        }
        const col = pair.slice(0, eqIdx).replace(/`/g, '').trim();
        if (!allCols.includes(col)) {
          throw { code: 1054, sqlState: '42S22', message: `Unknown column '${col}' in 'field list'` };
        }
        const lit = parseLiteral(pair.slice(eqIdx + 1));
        return { col, value: lit.value };
      });

      const whereClause = m[3] ? m[3].trim() : null;
      const matchedIndices = [];
      for (let i = 0; i < this.tables[tbl].length; i++) {
        if (this.evalCondition(this.tables[tbl][i], whereClause, tbl)) {
          matchedIndices.push(i);
        }
      }

      if (matchedIndices.length === 0) {
        return {
          ok: true,
          type: 'ok',
          table: tbl,
          affectedRows: 0,
          matchedRows: 0,
          output: `Query OK, 0 rows affected (0.00 sec)\nRows matched: 0  Changed: 0  Warnings: 0`
        };
      }

      const staged = clone(this.tables[tbl]);
      let changedCount = 0;

      for (let k = 0; k < matchedIndices.length; k++) {
        const idx = matchedIndices[k];
        const original = staged[idx];
        const updated = { ...original };
        let rowChanged = false;

        for (const { col, value } of assignments) {
          if (updated[col] !== value) rowChanged = true;
          updated[col] = value;
        }

        const otherRows = staged.filter((_, i) => i !== idx);
        const validated = this.validateAndCoerceRow(tbl, updated, k + 1, otherRows);
        staged[idx] = validated;
        if (rowChanged) changedCount++;
      }

      // ON UPDATE CASCADE if parent PK changed
      if (tbl === 'books' || tbl === 'members') {
        const pk = tbl === 'books' ? 'book_id' : 'member_id';
        for (const idx of matchedIndices) {
          const oldId = this.tables[tbl][idx][pk];
          const newId = staged[idx][pk];
          if (oldId !== newId) {
            this.tables.transactions.forEach((t) => {
              if (t[pk] === oldId) t[pk] = newId;
            });
          }
        }
      }

      this.tables[tbl] = staged;
      return {
        ok: true,
        type: 'ok',
        table: tbl,
        affectedRows: changedCount,
        matchedRows: matchedIndices.length,
        output: `Query OK, ${changedCount} ${changedCount === 1 ? 'row' : 'rows'} affected (0.00 sec)\nRows matched: ${matchedIndices.length}  Changed: ${changedCount}  Warnings: 0`
      };
    }

    execDelete(sql) {
      const m = /^delete\s+from\s+([`a-zA-Z0-9_]+)(?:\s+where\s+([\s\S]+))?$/i.exec(sql);
      if (!m) {
        throw { code: 1064, sqlState: '42000', message: `You have an error in your SQL syntax near '${sql.slice(0, 35)}'` };
      }

      const tbl = m[1].replace(/`/g, '').toLowerCase();
      if (!this.tables[tbl]) {
        throw { code: 1146, sqlState: '42S02', message: `Table 'library_db.${tbl}' doesn't exist` };
      }

      const whereClause = m[2] ? m[2].trim() : null;
      const toDelete = [];
      const remaining = [];

      for (const row of this.tables[tbl]) {
        if (this.evalCondition(row, whereClause, tbl)) {
          toDelete.push(row);
        } else {
          remaining.push(row);
        }
      }

      if (toDelete.length === 0) {
        return {
          ok: true,
          type: 'ok',
          table: tbl,
          affectedRows: 0,
          output: `Query OK, 0 rows affected (0.00 sec)`
        };
      }

      // Check ON DELETE RESTRICT for books and members
      if (tbl === 'books') {
        for (const row of toDelete) {
          if (this.tables.transactions.some((t) => t.book_id === row.book_id)) {
            throw {
              code: 1451,
              sqlState: '23000',
              message: "Cannot delete or update a parent row: a foreign key constraint fails (`library_db`.`transactions`, CONSTRAINT `fk_transactions_book` FOREIGN KEY (`book_id`) REFERENCES `books` (`book_id`) ON DELETE RESTRICT ON UPDATE CASCADE)"
            };
          }
        }
      } else if (tbl === 'members') {
        for (const row of toDelete) {
          if (this.tables.transactions.some((t) => t.member_id === row.member_id)) {
            throw {
              code: 1451,
              sqlState: '23000',
              message: "Cannot delete or update a parent row: a foreign key constraint fails (`library_db`.`transactions`, CONSTRAINT `fk_transactions_member` FOREIGN KEY (`member_id`) REFERENCES `members` (`member_id`) ON DELETE RESTRICT ON UPDATE CASCADE)"
            };
          }
        }
      }

      this.tables[tbl] = remaining;
      const count = toDelete.length;
      return {
        ok: true,
        type: 'ok',
        table: tbl,
        affectedRows: count,
        output: `Query OK, ${count} ${count === 1 ? 'row' : 'rows'} affected (0.00 sec)`
      };
    }
  }

  global.LibraryDbEngine = LibraryDbEngine;
  global.LIBRARY_SCHEMA_INFO = {
    books: [
      { name: 'book_id', type: 'CHAR(4) PK', rule: "4 digits ('0001'-'9999'), not '0000'" },
      { name: 'title', type: 'VARCHAR(255)', rule: 'NOT NULL, non-empty after TRIM' },
      { name: 'author', type: 'VARCHAR(255)', rule: 'NOT NULL, non-empty after TRIM' },
      { name: 'isbn', type: 'CHAR(13) UNIQUE', rule: 'Exactly 13 digits, no duplicates' },
      { name: 'genre', type: 'ENUM', rule: 'Web Development & Java | Mathematics | Software Programming | Theoretical Computer Science | Database Management | Algorithms & Data Structures | Others' },
      { name: 'format_type', type: 'ENUM', rule: 'Print | Digital' },
      { name: 'publication_date', type: 'DATE', rule: 'Valid calendar date YYYY-MM-DD' },
      { name: 'available_copies', type: 'INT', rule: 'Whole integer >= 0' }
    ],
    members: [
      { name: 'member_id', type: 'CHAR(6) PK', rule: "Prefix S/F/L/G + '-' + 4 digits (not 0000); prefix must match membership_type" },
      { name: 'name', type: 'VARCHAR(150)', rule: 'NOT NULL, non-empty after TRIM' },
      { name: 'contact_info', type: 'VARCHAR(11) UNIQUE', rule: '11 digits starting with 09, no duplicates' },
      { name: 'membership_type', type: 'ENUM', rule: 'Student | Faculty | Librarian | Guest' }
    ],
    transactions: [
      { name: 'transaction_id', type: 'INT PK AI', rule: 'Auto-increment integer >= 1' },
      { name: 'book_id', type: 'CHAR(4) FK', rule: 'Must exist in books(book_id), ON DELETE RESTRICT' },
      { name: 'member_id', type: 'CHAR(6) FK', rule: 'Must exist in members(member_id), ON DELETE RESTRICT' },
      { name: 'loan_date', type: 'DATE', rule: 'YYYY-MM-DD; (book_id, member_id, loan_date) is UNIQUE' },
      { name: 'due_date', type: 'DATE', rule: 'due_date >= loan_date' },
      { name: 'return_date', type: 'DATE NULL', rule: 'NULL or return_date >= loan_date' }
    ]
  };
})(window);
