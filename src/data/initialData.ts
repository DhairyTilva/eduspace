/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Subject, Practical } from '../types';

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: 'c-programming',
    name: 'C Programming',
    icon: 'Code',
    description: 'Introduction to procedural programming, data types, structures, and memory management in C.',
    semester: 1,
    teacherName: 'Prof. Vibhuti Rakholiya',
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    icon: 'Network',
    description: 'Implementation and analysis of stacks, queues, linked lists, trees, and graphs.',
    semester: 2,
    teacherName: 'Prof. Vibhuti Rakholiya',
  },
  {
    id: 'dbms',
    name: 'Database Management Systems',
    icon: 'Database',
    description: 'Relational database designs, normalization, advanced SQL queries, and transaction management.',
    semester: 3,
    teacherName: 'Prof. Dhairy Tilva',
  },
  {
    id: 'python-programming',
    name: 'Python Programming',
    icon: 'FileCode',
    description: 'Rapid application development, data analysis, script writing, and object-oriented paradigms in Python.',
    semester: 3,
    teacherName: 'Prof. Vibhuti Rakholiya',
  },
  {
    id: 'java-programming',
    name: 'Java Programming',
    icon: 'Coffee',
    description: 'Object-Oriented Programming, multithreading, exception handling, and GUI development using Java.',
    semester: 4,
    teacherName: 'Prof. Vibhuti Rakholiya',
  },
  {
    id: 'web-programming',
    name: 'Web Programming',
    icon: 'Globe',
    description: 'Full-stack development utilizing HTML5, CSS3, modern JavaScript, PHP, and MySQL integrations.',
    semester: 4,
    teacherName: 'Prof. Vibhuti Rakholiya',
  }
];

export const INITIAL_PRACTICALS: Practical[] = [
  {
    id: 'c-quad-eq',
    subjectId: 'c-programming',
    number: 1,
    title: 'Roots of a Quadratic Equation',
    shortDescription: 'Write a program in C to find the roots of a quadratic equation using the determinant approach.',
    aim: 'To write, compile, and execute a C program to compute the real and complex roots of a quadratic equation (ax² + bx + c = 0) based on input coefficients.',
    theory: 'A quadratic equation has the general form ax² + bx + c = 0. Its roots are given by the formula x = (-b ± √(b² - 4ac)) / 2a. The term (b² - 4ac) is the discriminant (D):\n\n1. If D > 0: The roots are real and distinct: r1 = (-b + √D)/2a, r2 = (-b - √D)/2a.\n2. If D = 0: The roots are real and equal: r1 = r2 = -b / 2a.\n3. If D < 0: The roots are complex/imaginary: Real part = -b/2a, Imaginary part = √(-D)/2a.',
    algorithm: '1. Start\n2. Read coefficients a, b, and c.\n3. Compute Discriminant D = b*b - 4*a*c.\n4. If D > 0, compute r1 = (-b + sqrt(D)) / (2*a) and r2 = (-b - sqrt(D)) / (2*a). Print the real and distinct roots.\n5. If D == 0, compute r1 = -b / (2*a). Print roots are equal: r1 = r2.\n6. If D < 0, compute realPart = -b / (2*a) and imagPart = sqrt(-D) / (2*a). Print roots are complex: r1 = realPart + i*imagPart and r2 = realPart - i*imagPart.\n7. Stop',
    language: 'C',
    code: `#include <stdio.h>\n#include <math.h>\n\nint main() {\n    double a, b, c, discriminant, root1, root2, realPart, imagPart;\n\n    printf("Enter coefficients a, b and c: ");\n    if (scanf("%lf %lf %lf", &a, &b, &c) != 3) {\n        printf("Invalid input! Please enter numbers only.\\n");\n        return 1;\n    }\n\n    if (a == 0) {\n        printf("Coefficient \'a\' cannot be zero for a quadratic equation.\\n");\n        return 1;\n    }\n\n    discriminant = b * b - 4 * a * c;\n\n    // Condition for real and different roots\n    if (discriminant > 0) {\n        root1 = (-b + sqrt(discriminant)) / (2 * a);\n        root2 = (-b - sqrt(discriminant)) / (2 * a);\n        printf("Roots are real and distinct:\\n");\n        printf("Root 1 = %.2f\\n", root1);\n        printf("Root 2 = %.2f\\n", root2);\n    }\n    // Condition for real and equal roots\n    else if (discriminant == 0) {\n        root1 = root2 = -b / (2 * a);\n        printf("Roots are real and equal:\\n");\n        printf("Root 1 = Root 2 = %.2f\\n", root1);\n    }\n    // If roots are not real\n    else {\n        realPart = -b / (2 * a);\n        imagPart = sqrt(-discriminant) / (2 * a);\n        printf("Roots are complex and distinct:\\n");\n        printf("Root 1 = %.2f + %.2fi\\n", realPart, imagPart);\n        printf("Root 2 = %.2f - %.2fi\\n", realPart, imagPart);\n    }\n\n    return 0;\n}`,
    explanation: 'Lines 1-2: Import standard input-output and mathematical library to use functions like printf/scanf and sqrt.\nLine 4: Define the main entry point of the program returning an integer.\nLines 7-11: Read user input coefficients using scanf and perform input validation. Checks if the user entered exactly 3 values.\nLines 13-16: Guard against the mathematical edge case where a = 0. If a is 0, the equation reduces to a linear one, so we terminate the program early.\nLine 18: Calculate the discriminant D as b² - 4ac.\nLines 21-27: Execute roots calculation when D > 0. Two distinct double roots are extracted and printed using 2-decimal formatting (`%.2f`).\nLines 29-33: Handles when D is equal to 0, indicating twin equal roots.\nLines 35-40: Realizes the imaginary math. The negative discriminant is multiplied by -1 to yield a positive real value before utilizing the sqrt() math library function.',
    outputType: 'text',
    outputContent: `Enter coefficients a, b and c: 1 -5 6\nRoots are real and distinct:\nRoot 1 = 3.00\nRoot 2 = 2.00\n\n------------------------\n\nEnter coefficients a, b and c: 1 2 5\nRoots are complex and distinct:\nRoot 1 = -1.00 + 2.00i\nRoot 2 = -1.00 - 2.00i`,
    keyPoints: 'Always validate that coefficient "a" is non-zero, otherwise division by zero will occur.\nCompile with math link flag (-lm) on linux systems: gcc prog.c -o prog -lm.\nThe double precision float `%lf` is required in scanf whereas `%.2f` is used in printf.',
    vivaQuestions: [
      {
        id: 'v1',
        question: 'Why do we need to include <math.h> in this program?',
        answer: 'We need to include <math.h> because we are using the `sqrt()` function to compute the square root of the discriminant. Without it, the compiler will not recognize the function prototype, resulting in compiler warnings or errors.'
      },
      {
        id: 'v2',
        question: 'What happens if the coefficient "a" is entered as zero?',
        answer: 'If "a" is zero, the equation becomes a linear equation (bx + c = 0) instead of quadratic. Moreover, dividing by 2*a in the formula would cause a runtime "Division by Zero" error. The program guards against this and exits with an error.'
      }
    ],
    commonErrors: [
      {
        id: 'e1',
        error: 'Compilation error: undefined reference to "sqrt"',
        solution: 'This happens because the math library is not automatically linked by some C compilers (like gcc). You need to explicitly link it using the `-lm` option at compilation: `gcc p1.c -o p1 -lm`.'
      },
      {
        id: 'e2',
        error: 'Calculating negative sqrt directly: sqrt(discriminant) when discriminant < 0',
        solution: 'This results in NaN (Not a Number) because square root is not mathematically defined for negative numbers in standard real float arithmetic. Make sure to flip the sign: `sqrt(-discriminant)` for the imaginary part.'
      }
    ],
    estimatedReadingTime: '5 mins',
    lastUpdated: 'July 05, 2026'
  },
  {
    id: 'python-dict',
    subjectId: 'python-programming',
    number: 1,
    title: 'Dictionary Manipulation & Frequency Counter',
    shortDescription: 'Write a Python program to perform various dictionary operations and count word frequencies in a given string.',
    aim: 'To understand dictionary operations, dictionary methods, and develop an efficient word frequency counter program in Python.',
    theory: 'A dictionary in Python is an unordered, mutable, and indexed collection of key-value pairs. It is written with curly brackets `{}` and has keys mapping to specific values. Dictionaries are optimized for rapid lookup operations. The `dict.get(key, default)` method retrieves the value for a key if it exists, otherwise it returns a default value, which is extremely useful for generating tallies.',
    algorithm: '1. Start\n2. Retrieve text input from the user.\n3. Clean the text (convert to lowercase, strip punctuation).\n4. Split the text into a list of individual words using `split()`.\n5. Initialize an empty dictionary `freq_dict`.\n6. For each word in the list:\n   a. Retrieve current count using `freq_dict.get(word, 0)`.\n   b. Increment the count by 1.\n   c. Store updated count back in `freq_dict` under the word key.\n7. Print the resulting dictionary containing raw frequencies.\n8. Sort and display the top words by frequency.\n9. Stop',
    language: 'Python',
    code: `import string\n\ndef clean_text(text):\n    # Convert to lowercase and remove punctuation\n    text = text.lower()\n    translator = str.maketrans('', '', string.punctuation)\n    return text.translate(translator)\n\ndef word_frequency_counter():\n    print("--- Word Frequency Counter in Python ---")\n    user_input = input("Enter a sentence or paragraph:\\n")\n    \n    if not user_input.strip():\n        print("Input cannot be empty!")\n        return\n\n    cleaned = clean_text(user_input)\n    words = cleaned.split()\n    \n    # Use dictionary to tally word frequencies\n    freq_map = {}\n    for word in words:\n        freq_map[word] = freq_map.get(word, 0) + 1\n        \n    print("\\nRaw Frequency Dictionary:")\n    print(freq_map)\n    \n    print("\\nSorted Word Frequencies:")\n    # Sort by value (frequency) in descending order\n    sorted_words = sorted(freq_map.items(), key=lambda item: item[1], reverse=True)\n    \n    for word, freq in sorted_words:\n        print(f"'{word}': {freq} time(s)")\n\nif __name__ == '__main__':\n    word_frequency_counter()`,
    explanation: 'Line 1: Imports the built-in `string` module to gain access to string.punctuation constants.\nLines 3-7: Implements a text cleaning function. `str.maketrans` maps punctuation to None, allowing fast purging of dots and commas using `.translate()`.\nLine 11: Prompt user for paragraph input using `input()`.\nLine 18: Split strings on any whitespace characters (spaces, tabs, newlines) which produces a lists of strings.\nLine 21-23: Tallies words. The dictionary `.get(word, 0)` is highly pythonic; it fetches the current word count or returns 0 if the word is new, avoiding `KeyError` crashes.\nLine 29: Use the built-in `sorted()` function on `freq_map.items()` (key-value tuples). The `key=lambda item: item[1]` extracts the count for sorting, and `reverse=True` outputs highest frequencies first.',
    outputType: 'text',
    outputContent: `--- Word Frequency Counter in Python ---\nEnter a sentence or paragraph:\nPython is awesome! Coding in Python is fun, and Python is easy.\n\nRaw Frequency Dictionary:\n{'python': 3, 'is': 3, 'awesome': 1, 'coding': 1, 'in': 1, 'fun': 1, 'and': 1, 'easy': 1}\n\nSorted Word Frequencies:\n'python': 3 time(s)\n'is': 3 time(s)\n'awesome': 1 time(s)\n'coding': 1 time(s)\n'in': 1 time(s)\n'fun': 1 time(s)\n'and': 1 time(s)\n'easy': 1 time(s)`,
    keyPoints: 'Python dictionaries are highly optimized and based on hash tables under the hood, yielding O(1) average lookup times.\nThe key in a dictionary must be an immutable type (strings, integers, tuples), whereas values can be any type.\nUse `collections.Counter` for standard production tallies, but manual loop with `get()` demonstrates foundational knowledge.',
    vivaQuestions: [
      {
        id: 'pv1',
        question: 'What is a KeyError in Python and how does get() prevent it?',
        answer: 'A KeyError occurs when you try to access a dictionary key that does not exist. Using `dictionary[key]` directly raises this error. The `.get(key, default)` method prevents it by safely returning the specified default value (e.g. 0 or None) if the key is missing.'
      },
      {
        id: 'pv2',
        question: 'Are keys in Python dictionaries ordered?',
        answer: 'Starting from Python 3.7+, dictionaries maintain insertion order as a standard language feature. Prior to that, they were completely unordered.'
      }
    ],
    commonErrors: [
      {
        id: 'pe1',
        error: 'SyntaxError or TypeError: unhashable type: "list" when adding a key',
        solution: 'Keys must be immutable. You cannot use lists or other dictionaries as keys. If you need a collection of items as a key, convert it to a tuple first.'
      }
    ],
    estimatedReadingTime: '4 mins',
    lastUpdated: 'June 28, 2026'
  },
  {
    id: 'dbms-joins',
    subjectId: 'dbms',
    number: 1,
    title: 'SQL Join Queries & Relational Algebra',
    shortDescription: 'Write and analyze SQL queries implementing INNER, LEFT, RIGHT, and FULL joins on standard student tables.',
    aim: 'To understand database relationships, primary and foreign keys, and write SQL join queries to fetch associated records from multiple tables.',
    theory: 'In a Relational Database, tables are linked to each other using Primary Keys and Foreign Keys. Standard joins allow retrieving composite data across tables:\n\n1. **INNER JOIN**: Returns records that have matching values in both tables.\n2. **LEFT JOIN** (or LEFT OUTER JOIN): Returns all records from the left table, and matching records from the right table. If no match, NULL values are returned for right-side columns.\n3. **RIGHT JOIN**: Returns all records from the right table, and matching records from the left table. If no match, NULLs populate the left-side columns.\n4. **FULL JOIN**: Returns all records when there is a match in either left or right table records.',
    algorithm: '1. Create "Students" table with columns: student_id (PK), first_name, email, and department_id.\n2. Create "Departments" table with columns: department_id (PK), department_name, and HOD.\n3. Insert seed data into both tables, making sure some students have no department, and some departments have no students to demonstrate outer join nulls.\n4. Write an INNER JOIN query to show only matched students & departments.\n5. Write a LEFT JOIN query to list all students, including those without assigned departments.\n6. Write a RIGHT JOIN query to list all departments, including those with zero student enrollment.\n7. Execute and record table outputs.',
    language: 'SQL',
    code: `-- Setup the schema\nCREATE TABLE Departments (\n    department_id INT PRIMARY KEY,\n    department_name VARCHAR(50) NOT NULL,\n    hod_name VARCHAR(50)\n);\n\nCREATE TABLE Students (\n    student_id INT PRIMARY KEY,\n    first_name VARCHAR(50) NOT NULL,\n    email VARCHAR(100) UNIQUE,\n    department_id INT,\n    FOREIGN KEY (department_id) REFERENCES Departments(department_id)\n);\n\n-- Populate Departments\nINSERT INTO Departments VALUES (10, 'Information Technology', 'Prof. Vibhuti Rakholiya');\nINSERT INTO Departments VALUES (20, 'Computer Science', 'Prof. Vibhuti Rakholiya');\nINSERT INTO Departments VALUES (30, 'Data Science', 'Prof. Vibhuti Rakholiya');\nINSERT INTO Departments VALUES (40, 'Biotechnology', 'Prof. Vibhuti Rakholiya'); -- Has no students yet\n\n-- Populate Students\nINSERT INTO Students VALUES (101, 'Rahul', 'rahul@gmail.com', 10);\nINSERT INTO Students VALUES (102, 'Priya', 'priya@yahoo.com', 20);\nINSERT INTO Students VALUES (103, 'Amit', 'amit@outlook.com', 10);\nINSERT INTO Students VALUES (104, 'Sneha', 'sneha@gmail.com', NULL); -- Student with no department assigned\n\n-- 1. INNER JOIN (Only matched rows)\nSELECT s.student_id, s.first_name, d.department_name\nFROM Students s\nINNER JOIN Departments d ON s.department_id = d.department_id;\n\n-- 2. LEFT JOIN (All students, unmatched get NULL department)\nSELECT s.student_id, s.first_name, COALESCE(d.department_name, 'No Department Assigned') as department\nFROM Students s\nLEFT JOIN Departments d ON s.department_id = d.department_id;\n\n-- 3. RIGHT JOIN (All departments, unmatched get NULL student)\nSELECT d.department_id, d.department_name, s.first_name as student_name\nFROM Students s\nRIGHT JOIN Departments d ON s.department_id = d.department_id;`,
    explanation: 'Lines 2-6: Creates the parent entity "Departments" which has department_id as Primary Key.\nLines 8-14: Creates the child entity "Students" which refers to "Departments" via a Foreign Key constraint. Note that student 104 is created with `NULL` department_id, which is allowed unless the column has a NOT NULL constraint.\nLines 30-33: The `INNER JOIN` query selects only rows that have matching values in both tables. Student Sneha (department_id is NULL) and Department Biotechnology (no matching student records) will be omitted.\nLines 35-38: The `LEFT JOIN` returns all students. The SQL `COALESCE` function is used to output a clean fallback string "No Department Assigned" if `d.department_name` is null.\nLines 40-43: The `RIGHT JOIN` returns all departments, showing Biotechnology with student_name as NULL since no students are registered under ID 40.',
    outputType: 'text',
    outputContent: `-- Output for 1. INNER JOIN\nSTUDENT_ID | FIRST_NAME | DEPARTMENT_NAME\n-----------+------------+------------------------\n101        | Rahul      | Information Technology\n102        | Priya      | Computer Science\n103        | Amit       | Information Technology\n\n-- Output for 2. LEFT JOIN\nSTUDENT_ID | FIRST_NAME | DEPARTMENT\n-----------+------------+------------------------\n101        | Rahul      | Information Technology\n102        | Priya      | Computer Science\n103        | Amit       | Information Technology\n104        | Sneha      | No Department Assigned\n\n-- Output for 3. RIGHT JOIN\nDEPARTMENT_ID | DEPARTMENT_NAME        | STUDENT_NAME\n--------------+------------------------+-------------\n10            | Information Technology | Rahul\n10            | Information Technology | Amit\n20            | Computer Science       | Priya\n30            | Data Science           | NULL\n40            | Biotechnology          | NULL`,
    keyPoints: 'Use table aliases (e.g., "Students s") to write cleaner and more concise JOIN queries.\nEnsure correct foreign key indexes are created for fast join performance in large databases.\nThe order of tables matters in LEFT/RIGHT joins but does not matter in INNER/FULL joins.',
    vivaQuestions: [
      {
        id: 'dv1',
        question: 'What is the main difference between LEFT JOIN and INNER JOIN?',
        answer: 'An `INNER JOIN` returns only those rows that have matching values in both tables. A `LEFT JOIN` returns all rows from the left table, plus matched rows from the right table. For rows in the left table with no match on the right, columns of the right table are filled with NULL values.'
      },
      {
        id: 'dv2',
        question: 'What does the SQL COALESCE() function do?',
        answer: 'The `COALESCE(val1, val2, ...)` function evaluates arguments in order and returns the first non-NULL value. It is commonly used to replace NULL values with a default user-friendly string in query outputs.'
      }
    ],
    commonErrors: [
      {
        id: 'de1',
        error: 'Ambiguous Column Name error',
        solution: 'This occurs when you select a column that exists in both tables without prefixing it with the table name or alias (e.g. choosing "department_id" instead of "d.department_id" in the SELECT clause). Always use table aliases to specify columns.'
      }
    ],
    estimatedReadingTime: '6 mins',
    lastUpdated: 'July 01, 2026'
  },
  {
    id: 'java-multithreading',
    subjectId: 'java-programming',
    number: 1,
    title: 'Multithreading and Thread Synchronization',
    shortDescription: 'Write a Java program to implement thread synchronization using synchronized blocks to prevent data race conditions.',
    aim: 'To understand the lifecycle of threads in Java, implement multithreading by extending the Thread class or implementing Runnable, and apply thread synchronization.',
    theory: 'In Java, a thread is a lightweight subprocess. Multithreading allows concurrent execution of parts of a program. When multiple threads try to access shared mutable resources simultaneously, a "race condition" occurs, leading to inconsistent data. Java provides "Thread Synchronization" using the `synchronized` keyword to ensure that only one thread can access a critical block of code at a time, protecting data integrity.',
    algorithm: '1. Create a class `SharedAccount` representing a bank account with a `balance` field and a `deposit()` method.\n2. Make the `deposit()` method synchronized to ensure thread safety.\n3. Create a thread class `TransactionWorker` implementing the `Runnable` interface. Inside its `run()` method, call `deposit()` on a shared `SharedAccount` instance multiple times.\n4. In the `main()` class, create a single `SharedAccount` instance.\n5. Spawn two threads, `thread1` and `thread2`, pointing to the same bank account.\n6. Start both threads and use `join()` to wait for their termination.\n7. Print the final account balance and verify that it matches the expected mathematical sum without race conditions.',
    language: 'Java',
    code: `class SharedAccount {\n    private int balance = 0;\n\n    // Synchronized method prevents concurrent access by multiple threads\n    public synchronized void deposit(int amount) {\n        int currentBalance = balance;\n        // Simulate work delay to trigger race conditions if not synchronized\n        try {\n            Thread.sleep(2);\n        } catch (InterruptedException e) {\n            System.err.println(e.getMessage());\n        }\n        balance = currentBalance + amount;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n}\n\nclass TransactionWorker implements Runnable {\n    private final SharedAccount account;\n\n    public TransactionWorker(SharedAccount account) {\n        this.account = account;\n    }\n\n    @Override\n    public void run() {\n        for (int i = 0; i < 100; i++) {\n            account.deposit(10);\n        }\n    }\n}\n\npublic class ThreadSyncDemo {\n    public static void main(String[] args) {\n        SharedAccount myAccount = new SharedAccount();\n        \n        // Create two threads working on the same account instance\n        Thread t1 = new Thread(new TransactionWorker(myAccount), "Thread-A");\n        Thread t2 = new Thread(new TransactionWorker(myAccount), "Thread-B");\n        \n        System.out.println("Starting transaction workers...");\n        t1.start();\n        t2.start();\n        \n        try {\n            // Wait for both threads to finish execution\n            t1.join();\n            t2.join();\n        } catch (InterruptedException e) {\n            System.out.println("Main thread interrupted!");\n        }\n        \n        // Expected balance: 2 threads * 100 iterations * 10 dollars = 2000\n        System.out.println("Final Account Balance: $" + myAccount.getBalance());\n    }\n}`,
    explanation: 'Lines 1-17: Defines the critical shared resource `SharedAccount`. The keyword `synchronized` on `deposit` secures the object lock. Only one thread can enter this method at any time.\nLine 8: Introduces a short 2ms artificial sleep. Without thread synchronization, this sleep would guarantee that the second thread reads the old balance value while the first is sleeping, resulting in lost updates.\nLines 21-34: Implements the `Runnable` worker that increments the account balance. Implementing Runnable is preferred over extending Thread because it leaves the class free to extend other classes if needed.\nLines 44-45: Starts both threads. The OS scheduler now decides their interleaving execution.\nLines 47-52: Invokes `join()` which halts the execution of the main parent thread until the child threads complete, ensuring the final print statement displays the final result.',
    outputType: 'text',
    outputContent: `Starting transaction workers...\nFinal Account Balance: $2000`,
    keyPoints: 'Synchronized methods block other threads until the current thread yields the lock.\nAlways use the `join()` method when you need the final output of concurrent threads in your parent thread.\nUsing `Runnable` is highly modular compared to extending the `Thread` class.',
    vivaQuestions: [
      {
        id: 'jv1',
        question: 'What is thread synchronization and why is it important?',
        answer: 'Thread synchronization is a mechanism that controls access to a shared resource by multiple threads. It ensures that only one thread can access a shared resource at any given time, preventing race conditions and ensuring data consistency.'
      },
      {
        id: 'jv2',
        question: 'What is the purpose of the join() method in Java?',
        answer: 'The `join()` method is used to pause the execution of the calling thread (usually the main thread) until the thread on which it is called completes its execution. This ensures sequential execution dependencies when needed.'
      }
    ],
    commonErrors: [
      {
        id: 'je1',
        error: 'Inconsistent results / Balance lower than 2000 when synchronized is omitted',
        solution: 'If the `synchronized` keyword is removed from the `deposit()` method, both threads will read the same stale value of `balance` during the artificial sleep delay, and overwrite each other\'s increments. Always synchronize code blocks affecting shared state.'
      }
    ],
    estimatedReadingTime: '5 mins',
    lastUpdated: 'June 15, 2026'
  }
];
