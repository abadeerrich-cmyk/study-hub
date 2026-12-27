/* ============================================================
   Site data
   Everything here is edited in this one file.
   Empty dates and grades show as "not set yet" on the page,
   and appear on their own as soon as you fill them in.

   exam.date  write it like this: "2027-01-11"
   exam.time  optional: "09:00"
   grades     numbers, or leave empty ""

   topics     the course's own topic list, in teaching order. A tick is
              stored against the topic text, so renaming a topic loses its
              tick; k keeps the old text as the key when the course renamed
              a topic you had already ticked.

   paper      the shape of the final paper, as the doctor described it.
              parts[].label / count / marks / note / items[].label+marks+note
              total     the paper total, when it is known
              scope     chapter numbers: { in: [...], out: [...] }
              Any part of it can be left out; the block hides what it does
              not have. A subject with no paper block shows no block.
   ============================================================ */

window.STUDY = {
  student: "Abadeer",
  term: "First term 2026/2027",
  updated: "",

  subjects: [
    {
      id: "se",
      code: "IT240",
      en: "Introduction to Software Engineering",
      short: "Software Engineering",
      instructor: "Dr. Asmaa Gad",
      accent: "#7f9dff", accent2: "#b78cff",
      exam: { date: "2027-01-13", time: "16:30", end: "18:30", place: "" },
      topics: [
        { t: "Nature of software and defining software" },
        { t: "Software application domains" },
        { t: "Legacy software" },
        { t: "Defining software engineering (IEEE definition)" },
        { t: "Software engineering layers and umbrella activities" },
        { t: "Process framework activities" },
        { t: "Essence of software engineering practice" },
        { t: "The software process and process activities" },
        { t: "Waterfall model and its problems" },
        { t: "Evolutionary development" },
        { t: "Prototyping process model" },
        { t: "Incremental and spiral models" },
        { t: "The V-model" },
        { t: "Rational Unified Process (RUP)" },
        { t: "Process iteration" },
        { t: "What is agility and the cost of change" },
        { t: "What is an agile process" },
        { t: "Agility principles" },
        { t: "Scrum framework" },
        { t: "Extreme Programming (XP)" },
        { t: "Software requirements: functional and non-functional" },
        { t: "Requirements engineering process" },
        { t: "Verification vs validation" },
        { t: "System Development Life Cycle (SDLC)" },
        { t: "System modeling and visual modeling" },
        { t: "What is UML and its benefits" },
        { t: "UML diagram types overview" },
        { t: "Business use case diagram", k: "Business Use Case Diagram" },
        { t: "Use case diagram", tag: "focus", k: "Use Case Diagram" },
        { t: "Activity diagram", tag: "focus", k: "Activity Diagram" },
        { t: "Class diagram", k: "Class Diagram" },
        { t: "Sequence and collaboration diagram", tag: "focus" },
        { t: "Statechart diagram" },
        { t: "Component and deployment diagram" },
        { t: "Data flow diagrams (DFD) and context model" },
        { t: "Analysis model and object-oriented modelling" }
        ,
        { t: "CASE tools" }
      ],
      paper: {
        parts: [
          { label: "Essay", count: 2, note: "One scenario, and you draw two diagrams from it, chosen from anywhere in the curriculum." },
          { label: "Focus on", items: [
            { label: "Use Case Diagram" },
            { label: "Activity Diagram" },
            { label: "Sequence Diagram" }
          ] }
        ],
        note: "Week 10 is reading only and not in the final."
      },
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "28.9", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "53 / 55",
            scaled: "28.9 / 30",
            items: [
              "Attendance 5/5",
              "Assignment 5/5",
              "Quiz 1 4.5/5",
              "Quiz 2 5/5",
              "Quiz 3 4.5/5",
              "Project 9.5/10",
              "Final quiz 9.5/10",
              "Attendance + assignment 10/10"
            ]
          }
        },
        midterm: { value: "16", max: "20" },
        final: { value: "", max: "50" }
      }
    },
    {
      id: "db",
      code: "DS211",
      en: "Introduction to Database systems",
      short: "Databases",
      instructor: "Eng. Omnia",
      accent: "#45d9a6", accent2: "#4cc9f0",
      exam: { date: "2027-01-03", time: "16:30", end: "18:30", place: "" },
      paper: {
        scope: { in: ["1", "2", "3", "4", "6"], out: ["7"] }
      },
      topics: [
        { t: "Database applications and examples" },
        { t: "Purpose of database systems (file-system problems)" },
        { t: "Data models (relational, ER, object, semi-structured)" },
        { t: "Relational model basics: tables, rows, columns" },
        { t: "View of data: schemas and instances" },
        { t: "Physical data independence" },
        { t: "DDL and the data dictionary" },
        { t: "DML: procedural vs declarative" },
        { t: "SQL as a query language" },
        { t: "Database design: logical and physical" },
        { t: "Database engine components" },
        { t: "Storage manager" },
        { t: "Query processor and query processing steps" },
        { t: "Transaction management and concurrency control" },
        { t: "Database architecture: centralized, client-server, parallel, distributed" },
        { t: "Two-tier and three-tier applications" },
        { t: "Database users and the DBA" },
        { t: "History of database systems" },
        { t: "Structure of relational databases: attributes, tuples, domains" },
        { t: "Database schema and keys (superkey, candidate, primary, foreign)" },
        { t: "Schema diagrams" },
        { t: "Relational algebra: select and project" },
        { t: "Relational algebra: Cartesian product and join" },
        { t: "Union, intersection and set difference" },
        { t: "Assignment and rename" },
        { t: "Relational calculus (DRC)" },
        { t: "Aggregate functions and group by" },
        { t: "SQL data definition and domain types" },
        { t: "Integrity constraints in create table" },
        { t: "Basic SQL query structure: select, from, where" },
        { t: "Rename operation and self join" },
        { t: "String operations and ordering" },
        { t: "SQL single-row functions (character, number, date, conversion)" },
        { t: "SQL set operations" },
        { t: "Null values" },
        { t: "SQL aggregate functions and having" },
        { t: "Nested subqueries and set membership" },
        { t: "Set comparison (some, all, exists)" },
        { t: "Join expressions: natural and outer joins" },
        { t: "Views and view definition" },
        { t: "Materialized views and view updates" },
        { t: "Transactions in SQL" },
        { t: "Constraints: not null, unique, check" },
        { t: "Referential integrity and cascading actions" },
        { t: "Data control language: GRANT and REVOKE" },
        { t: "SQL data types and schemas" },
        { t: "Index definition" },
        { t: "Database design phases and design pitfalls" },
        { t: "ER model: entity sets" },
        { t: "Relationship sets, roles and degree" },
        { t: "Complex and composite attributes" },
        { t: "Mapping cardinality constraints" },
        { t: "Total and partial participation" },
        { t: "Primary keys for entity and relationship sets" },
        { t: "Weak entity sets" },
        { t: "Reducing ER diagrams to relational schemas" }
      ],
      notes: [
        "Covered in the course project: ERD, mapping to tables, and queries."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "26.7", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "40 / 45",
            scaled: "26.7 / 30",
            items: [
              "Quiz 1 2/10, dropped",
              "Quiz 2 7.5/10, doubled to 15/20",
              "Project 10/10",
              "Attendance 10/10",
              "Participation 5/5"
            ]
          }
        },
        midterm: { value: "9", max: "20" },
        final: { value: "", max: "50" }
      }
    },
    {
      id: "net",
      code: "IT231",
      en: "Computer Networks Technology",
      short: "Computer Networks",
      instructor: "Course instructor",
      accent: "#ffb454", accent2: "#ff7a59",
      exam: { date: "2027-01-18", time: "16:30", end: "18:30", place: "" },
      paper: {
        parts: [
          { label: "Terminology", note: "Complete-the-term questions." },
          { label: "Problems", note: "Other questions as well. Nothing that needs memorising." },
          { label: "Problems to focus on", items: [
            { label: "Time, propagation and transmission" },
            { label: "Client-server and file distribution" },
            { label: "TCP, ports and UDP", note: "Chapter 3" },
            { label: "Longest prefix match", note: "Chapter 4" }
          ] }
        ]
      },
      topics: [
        { t: "What is a computer network" },
        { t: "Network components: NIC, switch, router, server and client" },
        { t: "Firewalls and wireless access points (switch vs router comparison)" },
        { t: "Client-server network examples" },
        { t: "Network categories: PAN, LAN, MAN, WAN" },
        { t: "Connection types: point-to-point and broadcast" },
        { t: "Transmission modes: simplex, half-duplex, full-duplex" },
        { t: "What is the Internet: nuts and bolts view" },
        { t: "What is a protocol" },
        { t: "Network edge: hosts, access networks, physical media" },
        { t: "Network core: packet switching and circuit switching" },
        { t: "Delay, loss and throughput in networks" },
        { t: "Protocol layers and service models" },
        { t: "Networks under attack" },
        { t: "Application layer principles: client-server and P2P" },
        { t: "Processes, sockets and addressing" },
        { t: "Transport service requirements of applications" },
        { t: "Web and HTTP: non-persistent vs persistent" },
        { t: "HTTP request and response messages" },
        { t: "HTTP status codes" },
        { t: "Cookies and user/server state" },
        { t: "Web caching and proxy servers" },
        { t: "E-mail: SMTP, IMAP" },
        { t: "DNS" },
        { t: "Peer-to-peer and content distribution" },
        { t: "Transport layer services" },
        { t: "Multiplexing and demultiplexing" },
        { t: "Connectionless transport: UDP" },
        { t: "Principles of reliable data transfer" },
        { t: "Connection-oriented transport: TCP" },
        { t: "TCP flow control" },
        { t: "TCP congestion control" },
        { t: "Network layer: data plane and control plane" },
        { t: "Network-layer services and forwarding" },
        { t: "Router architecture and input ports" },
        { t: "Destination-based forwarding and longest prefix matching" },
        { t: "IPv4 datagram format and addressing" },
        { t: "NAT and DHCP" },
        { t: "IPv6" },
        { t: "Generalized forwarding and SDN data plane" },
        { t: "IP addressing and subnetting (section)" },
        { t: "IP address classes and 32-bit addressing" },
        { t: "Subnet masks and subnetting" },
        { t: "VLSM and subnet design (section)" },
        { t: "Route aggregation and supernetting" },
        { t: "Cisco IOS access and basic device configuration (section)" },
        { t: "Packet Tracer: switch and router configuration (lab)" }
      ],
      notes: [
        "Questions give the definitions in English and ask you to write the definition as it is."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "22", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "22 / 30",
            items: [
              "Attendance 5/5",
              "Quiz 1 2/5",
              "Quiz 2 0/5",
              "Section quiz 5/5",
              "Activities 10/10"
            ]
          }
        },
        midterm: { value: "9", max: "20" },
        final: { value: "", max: "50" }
      }
    },
    {
      id: "oop",
      code: "CS215",
      en: "Object Oriented Programming",
      short: "OOP",
      instructor: "",
      accent: "#ff7a90", accent2: "#ff6fae",
      exam: { date: "2027-01-10", time: "16:30", end: "18:30", place: "" },
      topics: [
        { t: "Java program structure and compiling" },
        { t: "JVM, JRE and JDK" },
        { t: "Variables, data types and naming rules" },
        { t: "Operators and expressions" },
        { t: "Control flow: if/switch" },
        { t: "Loops: for, while, do-while" },
        { t: "Methods" },
        { t: "Arrays" },
        { t: "Packages and imports" },
        { t: "Classes and objects" },
        { t: "Constructors" },
        { t: "Access modifiers" },
        { t: "Encapsulation: private attributes, getters and setters" },
        { t: "this keyword" },
        { t: "Inheritance and its types" },
        { t: "Access modifiers and inheritance" },
        { t: "Method overriding" },
        { t: "Method overloading" },
        { t: "Polymorphism: ad hoc vs universal" },
        { t: "Inclusion and parametric polymorphism" },
        { t: "Abstraction and abstract classes" },
        { t: "final keyword and static members" },
        { t: "Static and instance initializer blocks" },
        { t: "Exception handling: try, catch, finally" },
        { t: "throw, throws and custom exceptions" },
        { t: "Interfaces and multiple inheritance" },
        { t: "Interfaces vs abstract classes" },
        { t: "GUI: Java AWT" },
        { t: "GUI: Java Swing" },
        { t: "Events and event handling" },
        { t: "Collections framework: List, Set, Queue, Map" },
        { t: "Streams in Java (java.io)" },
        { t: "File handling" },
        { t: "Database connectivity (JDBC)" }
      ],
      notes: [
        "The course is in Java."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "17", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "17 / 30",
            items: [
              "Quiz 1 3/10",
              "Quiz 2 4/10",
              "Activity 10/10"
            ]
          }
        },
        midterm: { value: "15", max: "20" },
        final: { value: "", max: "50" }
      }
    },
    {
      id: "prob",
      code: "ST222",
      en: "Probability and Statistics-2",
      short: "Probability & Statistics",
      instructor: "",
      accent: "#b892ff", accent2: "#7f9dff",
      exam: { date: "2027-01-16", time: "16:30", end: "18:30", place: "" },
      paper: {
        total: 50,
        parts: [
          { label: "True or False", count: 10, marks: 10 },
          { label: "Multiple choice", count: 8, marks: 15 },
          { label: "Essay", count: 2, marks: 25, items: [
            { label: "Chi-square", marks: 15 },
            { label: "Correlation", marks: 10 }
          ] }
        ]
      },
      topics: [
        { t: "Population, sample and statistical inference" },
        { t: "Random sampling" },
        { t: "Statistics: sample mean and sample variance" },
        { t: "Sampling distributions" },
        { t: "Distribution of the sample mean" },
        { t: "Central limit theorem" },
        { t: "Distribution of the difference between two sample means (non-normal populations)" },
        { t: "Distribution of the difference between two sample means (normal populations)" },
        { t: "Point estimation and estimators" },
        { t: "Method of moments" },
        { t: "Confidence interval for a population mean (variance known)" },
        { t: "Confidence interval for a population mean (variance unknown)" },
        { t: "Confidence interval for the difference between two population means" },
        { t: "Confidence interval for a population proportion" },
        { t: "Confidence interval for the difference between two population proportions" },
        { t: "Introduction to hypothesis testing: null and alternative hypotheses" },
        { t: "Type I and type II errors and significance level" },
        { t: "Test statistic, acceptance and rejection regions" },
        { t: "Hypothesis testing: single population mean (variance known)" },
        { t: "Hypothesis testing: single population mean (variance unknown)" },
        { t: "Hypothesis testing: difference between two population means" },
        { t: "Paired comparison" }
      ],
      notes: [],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "17", max: "30",
          partial: "Assignments (10 marks) are not released yet.",
          breakdown: {
            label: "Coursework so far",
            total: "17 / 30",
            scaled: "",
            items: [
              "Class test 101 8/10",
              "Class test 102 9/10"
            ]
          }
        },
        midterm: { value: "6", max: "20" },
        final: { value: "", max: "50" }
      }
    },
    {
      id: "math",
      code: "MA214",
      en: "Mathematics 3",
      short: "Mathematics 3",
      instructor: "",
      accent: "#5fd0ff", accent2: "#4d9bff",
      exam: { date: "2027-01-05", time: "16:30", end: "18:30", place: "" },
      topics: [
        { t: "Linear equations and linear systems" },
        { t: "Modeling real problems with linear systems" },
        { t: "Linear equations in two and three variables" },
        { t: "Systems in n variables" },
        { t: "Substitution method" },
        { t: "Elimination method" },
        { t: "Augmented matrices" },
        { t: "Gaussian elimination" },
        { t: "Gauss-Jordan elimination and reduced row echelon form" },
        { t: "Consistent and inconsistent systems" },
        { t: "Homogeneous linear systems" },
        { t: "Operations on matrices: addition, transpose" },
        { t: "Matrix multiplication" },
        { t: "Inverse of a matrix" },
        { t: "Minors and cofactors" },
        { t: "Determinants and their properties" },
        { t: "Adjoint matrix" },
        { t: "Inverse using the adjoint" },
        { t: "Matrix form of a linear system" },
        { t: "Cramer's rule" },
        { t: "Vectors in R^n" },
        { t: "Vectors and linear combinations" },
        { t: "Vector spaces and subspaces" },
        { t: "Linear independence" },
        { t: "Spanning sets and basis" },
        { t: "Linear transformations" },
        { t: "Matrix transformations" },
        { t: "Eigenvalues and eigenvectors" }
      ],
      notes: [
        "Online course."
      ],
      prefinalMax: 50,
      grades: {
        coursework: { value: "", max: "30" },
        midterm: { value: "13", max: "20" },
        final: { value: "", max: "50" }
      }
    }
  ]
};
