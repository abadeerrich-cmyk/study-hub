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

   bands      the grade bands, as a percentage of the whole paper: 50 marks
              before the final plus 50 in the final, out of 100. Every page
              works out the final mark needed from these, so changing a band
              or a banked mark changes the page on its own.

   seedDone   topics to tick on first load, once, when he has already
              studied them before the site existed. Matched by source label,
              merged into whatever is already ticked, never applied twice, and
              a tick he removes afterwards stays removed.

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

  paperTotal: 100,

  bands: [
    { label: "A+", min: 95 },
    { label: "A",  min: 90 },
    { label: "A-", min: 85 },
    { label: "B+", min: 80 },
    { label: "B",  min: 75 },
    { label: "B-", min: 70 },
    { label: "C+", min: 65 },
    { label: "C",  min: 60 },
    { label: "C-", min: 55 },
    { label: "D",  min: 50 }
  ],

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
        { t: "Nature of software and defining software", source: "Lecture 1" },
        { t: "Software application domains", source: "Lecture 1" },
        { t: "Legacy software", source: "Lecture 1" },
        { t: "Defining software engineering (IEEE definition)", source: "Lecture 1" },
        { t: "Software engineering layers and umbrella activities", source: "Lecture 1" },
        { t: "Process framework activities", source: "Lecture 1" },
        { t: "Essence of software engineering practice", source: "Lecture 1" },
        { t: "The software process and process activities", source: "Lecture 2" },
        { t: "Waterfall model and its problems", source: "Lecture 2" },
        { t: "Evolutionary development", source: "Lecture 2" },
        { t: "Prototyping process model", source: "Lecture 2" },
        { t: "Incremental and spiral models", source: "Lecture 2" },
        { t: "Rational Unified Process (RUP)", source: "Lecture 2" },
        { t: "Process iteration", source: "Lecture 2" },
        { t: "What is agility and the cost of change", source: "Lecture 3" },
        { t: "What is an agile process", source: "Lecture 3" },
        { t: "Agility principles", source: "Lecture 3" },
        { t: "Scrum framework", source: "Lecture 3" },
        { t: "Extreme Programming (XP)", source: "Lecture 3" },
        { t: "Software requirements: functional and non-functional", source: "Lecture 3" },
        { t: "Requirements engineering process", source: "Lecture 2" },
        { t: "System Development Life Cycle (SDLC)", source: "Lecture 5" },
        { t: "System modeling and visual modeling", source: "Lecture 5" },
        { t: "What is UML and its benefits", source: "Lecture 5" },
        { t: "UML diagram types overview", source: "Lecture 5" },
        { t: "Business use case diagram", k: "Business Use Case Diagram", source: "Lecture 5" },
        { t: "Use case diagram", tag: "focus", k: "Use Case Diagram", source: "Lecture 5" },
        { t: "Activity diagram", tag: "focus", k: "Activity Diagram", source: "Lab 04" },
        { t: "Class diagram", k: "Class Diagram", source: "Lab 06-07" },
        { t: "Sequence and collaboration diagram", tag: "focus", source: "Lab 08" },
        { t: "Statechart diagram", source: "Lab 05" },
        { t: "Component and deployment diagram", source: "Lab 09" },
        { t: "Data flow diagrams (DFD) and context model", source: "Lecture 4" },
        { t: "Analysis model and object-oriented modelling", source: "Lecture 4" },
        { t: "V-model", k: "The V-model", source: "Lab 01" },
        { t: "Verification and validation", k: "Verification vs validation", source: "Lab 01" },
        { t: "CASE tools", source: "Lecture 1" },
      ],
      paper: {
        parts: [
          { label: "True or False", count: 12 },
          { label: "Multiple choice", count: 13 },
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
          value: "30", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "30 / 30",
            items: [
              "Quiz 1 10/10",
              "Quiz 2 10/10",
              "Activities 10/10"
            ],
            extra: {
              label: "Also released, not counted in the 30",
              items: [
                "Attendance 5/5",
                "Assignment 5/5",
                "Quiz 3 4.5/5",
                "Project 9.5/10",
                "Final quiz 9.5/10",
                "Attendance + assignment 10/10"
              ]
            }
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
      seedDone: [
        {
          id: "db-chapters-1-3",
          label: "Chapters 1 to 3, studied before the site",
          sources: ["Lecture 01", "Lecture 02", "Lecture 03"]
        },
        {
          id: "db-chapter-4",
          label: "Chapter 4, Intermediate SQL",
          sources: ["Lecture 04"]
        }
      ],
      paper: {
        scope: { in: ["1", "2", "3", "4", "6"], out: ["5", "7"] }
      },
      topics: [
        { t: "Database applications and examples", source: "Lecture 01" },
        { t: "Purpose of database systems (file-system problems)", source: "Lecture 01" },
        { t: "Data models (relational, ER, object, semi-structured)", source: "Lecture 01" },
        { t: "Relational model basics: tables, rows, columns", source: "Lecture 02" },
        { t: "View of data: schemas and instances", source: "Lecture 01" },
        { t: "Physical data independence", source: "Lecture 01" },
        { t: "DDL and the data dictionary", source: "Lecture 01" },
        { t: "DML: procedural vs declarative", source: "Lecture 01" },
        { t: "SQL as a query language", source: "Lecture 01" },
        { t: "Database design: logical and physical", source: "Lecture 01" },
        { t: "Database engine components", source: "Lecture 01" },
        { t: "Storage manager", source: "Lecture 01" },
        { t: "Query processor and query processing steps", source: "Lecture 01" },
        { t: "Transaction management and concurrency control", source: "Lecture 01" },
        { t: "Database architecture: centralized, client-server, parallel, distributed", source: "Lecture 01" },
        { t: "Two-tier and three-tier applications", source: "Lecture 01" },
        { t: "Database users and the DBA", source: "Lecture 01" },
        { t: "History of database systems", source: "Lecture 01" },
        { t: "Structure of relational databases: attributes, tuples, domains", source: "Lecture 02" },
        { t: "Database schema and keys (superkey, candidate, primary, foreign)", source: "Lecture 02" },
        { t: "Schema diagrams", source: "Lecture 02" },
        { t: "Relational algebra: select and project", source: "Lecture 02" },
        { t: "Relational algebra: Cartesian product and join", source: "Lecture 02" },
        { t: "Union, intersection and set difference", source: "Lecture 02" },
        { t: "Assignment and rename", source: "Lecture 02" },
        { t: "Aggregate functions and group by", source: "Lecture 02" },
        { t: "Relational calculus (DRC)", source: "Section - DRC task (Lab 05 task sheet)" },
        { t: "SQL data definition and domain types", source: "Lecture 03" },
        { t: "Integrity constraints in create table", source: "Lecture 03" },
        { t: "Basic SQL query structure: select, from, where", source: "Lecture 03" },
        { t: "Rename operation and self join", source: "Lecture 03" },
        { t: "String operations and ordering", source: "Lecture 03" },
        { t: "SQL single-row functions (character, number, date, conversion)", source: "Section 4" },
        { t: "SQL set operations", source: "Lecture 03" },
        { t: "Null values", source: "Lecture 03" },
        { t: "SQL aggregate functions and having", source: "Lecture 03" },
        { t: "Nested subqueries and set membership", source: "Lecture 03" },
        { t: "Set comparison (some, all, exists)", source: "Lecture 03" },
        { t: "Join expressions: natural and outer joins", source: "Lecture 04" },
        { t: "Views and view definition", source: "Lecture 04" },
        { t: "Materialized views and view updates", source: "Lecture 04" },
        { t: "Transactions in SQL", source: "Lecture 04" },
        { t: "Constraints: not null, unique, check", source: "Lecture 04" },
        { t: "Referential integrity and cascading actions", source: "Lecture 04" },
        { t: "SQL data types and schemas", source: "Lecture 04" },
        { t: "Data Control Language (GRANT, REVOKE)", k: "Data control language: GRANT and REVOKE", source: "Lecture 04" },
        { t: "Index definition", source: "Lecture 04" },
        { t: "Database design phases and design pitfalls", source: "Lecture 06" },
        { t: "ER model: entity sets", source: "Lecture 06" },
        { t: "Relationship sets, roles and degree", source: "Lecture 06" },
        { t: "Complex and composite attributes", source: "Lecture 06" },
        { t: "Mapping cardinality constraints", source: "Lecture 06" },
        { t: "Total and partial participation", source: "Lecture 06" },
        { t: "Primary keys for entity and relationship sets", source: "Lecture 06" },
        { t: "Weak entity sets", source: "Lecture 06" },
        { t: "Reducing ER diagrams to relational schemas", source: "Lecture 06" },
      ],
      notes: [
        "Covered in the course project: ERD, mapping to tables, and queries."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "30", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "30 / 30",
            items: [
              "Quiz 1 10/10",
              "Quiz 2 10/10",
              "Activities 10/10"
            ],
            extra: {
              label: "Also released, not counted in the 30",
              items: [
                "Project 10/10",
                "Attendance 10/10",
                "Participation 5/5"
              ]
            }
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
      instructor: "Dr. Safi",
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
        { t: "What is a computer network", source: "Introduction" },
        { t: "Network components: NIC, switch, router, server and client", source: "Introduction" },
        { t: "Client-server network examples", source: "Introduction" },
        { t: "Network categories: PAN, LAN, MAN, WAN", source: "Introduction" },
        { t: "Network topologies (mesh, star, bus, ring, tree, hybrid)", source: "Introduction" },
        { t: "Connection types: point-to-point and broadcast", source: "Introduction" },
        { t: "Transmission modes: simplex, half-duplex, full-duplex", source: "Introduction" },
        { t: "What is the Internet: nuts and bolts view", source: "Chapter 1" },
        { t: "What is a protocol", source: "Chapter 1" },
        { t: "Network edge: hosts, access networks, physical media", source: "Chapter 1" },
        { t: "Network core: packet switching and circuit switching", source: "Chapter 1" },
        { t: "Delay, loss and throughput in networks", source: "Chapter 1" },
        { t: "Protocol layers and service models", source: "Chapter 1" },
        { t: "Networks under attack", source: "Chapter 1" },
        { t: "Application layer principles: client-server and P2P", source: "Chapter 2" },
        { t: "Processes, sockets and addressing", source: "Chapter 2" },
        { t: "Transport service requirements of applications", source: "Chapter 2" },
        { t: "Web and HTTP: non-persistent vs persistent", source: "Chapter 2" },
        { t: "HTTP request and response messages", source: "Chapter 2" },
        { t: "HTTP status codes", source: "Chapter 2" },
        { t: "Cookies and user/server state", source: "Chapter 2" },
        { t: "Web caching and proxy servers", source: "Chapter 2" },
        { t: "E-mail: SMTP, IMAP", source: "Chapter 2" },
        { t: "DNS", source: "Chapter 2" },
        { t: "Peer-to-peer and content distribution", source: "Chapter 2" },
        { t: "Transport layer services", source: "Chapter 3" },
        { t: "Multiplexing and demultiplexing", source: "Chapter 3" },
        { t: "Connectionless transport: UDP", source: "Chapter 3" },
        { t: "Principles of reliable data transfer", source: "not posted" },
        { t: "Connection-oriented transport: TCP", source: "not posted" },
        { t: "TCP flow control", source: "not posted" },
        { t: "TCP congestion control", source: "not posted" },
        { t: "Network layer: data plane and control plane", source: "Chapter 4" },
        { t: "Network-layer services and forwarding", source: "Chapter 4" },
        { t: "Router architecture and input ports", source: "Chapter 4" },
        { t: "Destination-based forwarding and longest prefix matching", source: "Chapter 4" },
        { t: "IPv4 datagram format and addressing", source: "Chapter 4" },
        { t: "NAT and DHCP", source: "Chapter 4" },
        { t: "IPv6", source: "Chapter 4" },
        { t: "Generalized forwarding and SDN data plane", source: "Chapter 4" },
        { t: "IP addressing and subnetting (section)", source: "Section - IP addressing" },
        { t: "IP address classes and 32-bit addressing", source: "Section - IP addressing" },
        { t: "Subnet masks and subnetting", source: "Section - IP addressing" },
        { t: "VLSM and subnet design (section)", source: "Section - VLSM exercise" },
        { t: "Cisco IOS access and basic device configuration (section)", source: "Section 2 - Cisco" },
        { t: "Packet Tracer: switch and router configuration (lab)", source: "Section - Packet Tracer setup" },
        { t: "Firewalls and wireless access points", k: "Firewalls and wireless access points (switch vs router comparison)", source: "Section 1" },
        { t: "Switch vs router", source: "Section 1" },
        { t: "Route aggregation and supernetting", source: "Section - VLSM exercise" },
      ],
      notes: [
        "Questions give the definitions in English and ask you to write the definition as it is."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "20", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "20 / 30",
            items: [
              "Quiz 1 5/10",
              "Quiz 2 5/10",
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
      instructor: "Dr. Asmaa Gad and Dr. Yasser",
      accent: "#ff7a90", accent2: "#ff6fae",
      exam: { date: "2027-01-10", time: "16:30", end: "18:30", place: "" },
      paper: {
        parts: [
          { label: "MCQ", count: 25, marks: 25, note: "From Dr. Asmaa. 25 questions, one mark each. It draws on the whole curriculum you studied, theory and output, and there are trick questions, so it is not recall only. GUI and Database are mostly MCQ." },
          { label: "Essay", count: 2, note: "From Dr. Yasser. Write complete code, focused on these four topics." },
          { label: "Focus on", items: [
            { label: "Encapsulation" },
            { label: "Inheritance" },
            { label: "Polymorphism" },
            { label: "Abstraction" }
          ] }
        ],
        note: "Event handling and JOptionPane: one or a few questions. Interfaces and classes carry the heaviest weight."
      },
      topics: [
        { t: "Java program structure and compiling", source: "Week 1" },
        { t: "JVM, JRE and JDK", source: "Week 1" },
        { t: "Variables, data types and naming rules", source: "Week 1" },
        { t: "Operators and expressions", source: "Week 1" },
        { t: "Control flow: if/switch", source: "Week 1" },
        { t: "Loops: for, while, do-while", source: "Section 2" },
        { t: "Methods", source: "Section 3" },
        { t: "Arrays", source: "Week 1" },
        { t: "Packages and imports", source: "Week 2" },
        { t: "Classes and objects", source: "Week 2" },
        { t: "Constructors", source: "Week 2" },
        { t: "Access modifiers", source: "Week 2" },
        { t: "Encapsulation: private attributes, getters and setters", source: "Week 3 - Encapsulation" },
        { t: "this keyword", source: "Week 3 - Encapsulation" },
        { t: "Inheritance and its types", source: "Week 3 - Inheritance" },
        { t: "Access modifiers and inheritance", source: "Week 3 - Inheritance" },
        { t: "Method overriding", source: "Week 3 - Inheritance" },
        { t: "Method overloading", source: "Week 3 - Inheritance" },
        { t: "Polymorphism: ad hoc vs universal", source: "Week 4 - Polymorphism" },
        { t: "Inclusion and parametric polymorphism", source: "Week 4 - Polymorphism" },
        { t: "Abstraction and abstract classes", source: "Week 5 - Abstraction" },
        { t: "final keyword and static members", source: "Week 5 - review" },
        { t: "Static and instance initializer blocks", source: "Week 5 - review" },
        { t: "Exception handling: try, catch, finally", source: "Week 6 - Exceptions" },
        { t: "throw, throws and custom exceptions", source: "Week 6 - Exceptions" },
        { t: "Interfaces and multiple inheritance", source: "Week 6 - Interfaces" },
        { t: "Interfaces vs abstract classes", source: "Week 6 - Interfaces" },
        { t: "GUI: Java AWT", source: "Week 9 - GUI" },
        { t: "GUI: Java Swing", source: "Week 9 - GUI" },
        { t: "Events and event handling", source: "Week 9 - GUI" },
        { t: "Collections framework: List, Set, Queue, Map", source: "Week 10 - Collections" },
        { t: "Streams in Java (java.io)", source: "Week 12" },
        { t: "File handling", source: "Week 12" },
        { t: "Database connectivity (JDBC)", source: "Week 12" },
      ],
      seedDone: [
        {
          id: "oop-up-to-interfaces",
          topics: [
            "Java program structure and compiling",
            "JVM, JRE and JDK",
            "Variables, data types and naming rules",
            "Operators and expressions",
            "Control flow: if/switch",
            "Loops: for, while, do-while",
            "Methods",
            "Arrays",
            "Packages and imports",
            "Classes and objects",
            "Constructors",
            "Access modifiers",
            "Encapsulation: private attributes, getters and setters",
            "this keyword",
            "Inheritance and its types",
            "Access modifiers and inheritance",
            "Method overriding",
            "Method overloading",
            "Polymorphism: ad hoc vs universal",
            "Inclusion and parametric polymorphism",
            "Abstraction and abstract classes",
            "final keyword and static members",
            "Static and instance initializer blocks",
            "Exception handling: try, catch, finally",
            "throw, throws and custom exceptions",
            "Interfaces and multiple inheritance",
            "Interfaces vs abstract classes"
          ]
        }
      ],
      notes: [
        "The course is in Java."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "19", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "19 / 30",
            items: [
              "Quiz 1 4/10",
              "Quiz 2 5/10",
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
      instructor: "Dr. Abd El-Baset Abdallah",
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
        { t: "Population, sample and statistical inference", source: "Lecture 1" },
        { t: "Random sampling", source: "Lecture 1" },
        { t: "Statistics: sample mean and sample variance", source: "Lecture 1" },
        { t: "Sampling distributions", source: "Lecture 1" },
        { t: "Distribution of the sample mean", source: "Lecture 1" },
        { t: "Central limit theorem", source: "Lecture 1" },
        { t: "Distribution of the difference between two sample means (non-normal populations)", source: "Lecture 2" },
        { t: "Distribution of the difference between two sample means (normal populations)", source: "Lecture 2" },
        { t: "Point estimation and estimators", source: "Lecture 3" },
        { t: "Method of moments", source: "Lecture 3" },
        { t: "Confidence interval for a population mean (variance known)", source: "Lecture 3" },
        { t: "Confidence interval for a population mean (variance unknown)", source: "Lecture 3" },
        { t: "Confidence interval for the difference between two population means", source: "Lecture 4" },
        { t: "Confidence interval for a population proportion", source: "Lecture 5" },
        { t: "Confidence interval for the difference between two population proportions", source: "Lecture 5" },
        { t: "Introduction to hypothesis testing: null and alternative hypotheses", source: "Lecture 6" },
        { t: "Type I and type II errors and significance level", source: "Lecture 6" },
        { t: "Test statistic, acceptance and rejection regions", source: "Lecture 6" },
        { t: "Hypothesis testing: single population mean (variance known)", source: "Lecture 6" },
        { t: "Hypothesis testing: single population mean (variance unknown)", source: "Lecture 7" },
        { t: "Hypothesis testing: difference between two population means", source: "Lecture 7" },
        { t: "Paired comparison", source: "Lecture 7" },
      ],
      notes: [],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "26", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "26 / 30",
            scaled: "",
            items: [
              "Quiz 1 8/10",
              "Quiz 2 9/10",
              "Activities 9/10"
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
      paper: {
        note: "The doctor has not specified this paper. No question counts, no mark split and no chapter list are posted, so nothing is filled in here. It will show up as soon as he says."
      },
      topics: [
        { t: "Linear equations in one variable: general form and solving strategy", source: "Sections", g: "Section 1" },
        { t: "Systems of linear equations in two variables; solutions as ordered pairs", source: "Sections", g: "Section 1" },
        { t: "Substitution method", source: "Sections", g: "Section 1", k: "Substitution method" },
        { t: "Elimination method", source: "Sections", g: "Section 1", k: "Elimination method" },
        { t: "Modeling real problems with linear systems", source: "Lecture 01", g: "Section 1", k: "Modeling real problems with linear systems" },
        { t: "Linear equations in three variables; ordered triples", source: "Sections", g: "Section 2" },
        { t: "Solving a three-variable system by elimination", source: "Sections", g: "Section 2" },
        { t: "Systems in n variables", source: "Lecture 03", g: "Section 2", k: "Systems in n variables" },
        { t: "Augmented matrix", source: "Sections", g: "Section 3", k: "Augmented matrices" },
        { t: "Elementary row operations", source: "Sections", g: "Section 3" },
        { t: "Row echelon form and reduced row echelon form", source: "Sections", g: "Section 3" },
        { t: "Gaussian elimination as its own method", source: "Lecture 04", g: "Section 3", k: "Gaussian elimination" },
        { t: "Gauss-Jordan elimination", source: "Sections", g: "Section 3", k: "Gauss-Jordan elimination and reduced row echelon form" },
        { t: "Gauss-Jordan on systems with four unknowns", source: "Sections", g: "Section 4" },
        { t: "Consistent systems: the unique solution", source: "Sections", g: "Section 4" },
        { t: "Inconsistent systems: no solution", source: "Sections", g: "Section 4" },
        { t: "Free variables: infinitely many solutions", source: "Sections", g: "Section 4" },
        { t: "Homogeneous linear systems", source: "Sections", g: "Section 5", k: "Homogeneous linear systems" },
        { t: "Matrix equality and sizes", source: "Sections", g: "Section 5" },
        { t: "Matrix addition and subtraction", source: "Sections", g: "Section 5" },
        { t: "Scalar multiplication of a matrix", source: "Sections", g: "Section 5" },
        { t: "Matrix multiplication", source: "Sections", g: "Section 5", k: "Matrix multiplication" },
        { t: "Transpose and its properties", source: "Sections", g: "Section 5" },
        { t: "Inverse of a matrix by elementary row operations", source: "Sections", g: "Section 6", k: "Inverse of a matrix" },
        { t: "Minors and cofactors", source: "Sections", g: "Section 6", k: "Minors and cofactors" },
        { t: "Determinants of 2x2 and 3x3 matrices; singular matrices", source: "Sections", g: "Section 6" },
        { t: "Properties of determinants", source: "Sections", g: "Section 7" },
        { t: "Determinants by row reduction to triangular form", source: "Sections", g: "Section 7" },
        { t: "Composite determinant problems", source: "Sections", g: "Section 7" },
        { t: "Adjoint matrix", source: "Lecture 11", g: "lecture", k: "Adjoint matrix" },
        { t: "Inverse using the adjoint", source: "Lecture 11", g: "lecture", k: "Inverse using the adjoint" },
        { t: "Matrix form of a linear system Ax = b", source: "Sections", g: "Section 8", k: "Matrix form of a linear system" },
        { t: "Solving a system by matrix inversion x = A^-1 b", source: "Sections", g: "Section 8" },
        { t: "Cramer's rule", source: "Sections", g: "Section 8", k: "Cramer's rule" },
        { t: "Operations on vectors in R^n", source: "Sections", g: "Section 9", k: "Vectors in R^n" },
        { t: "Properties of vector operations", source: "Sections", g: "Section 9" },
        { t: "Linear combinations and the three possible outcomes", source: "Sections", g: "Section 9", k: "Vectors and linear combinations" },
        { t: "Subspaces", source: "Sections", g: "Section 10", k: "Vector spaces and subspaces" },
        { t: "Linear independence", source: "Sections", g: "Section 10", k: "Linear independence" },
        { t: "Spanning sets", source: "Sections", g: "Section 10" },
        { t: "Basis and dimension", source: "Sections", g: "Section 10" },
        { t: "Linear transformations", source: "Lecture 21", g: "lecture", k: "Linear transformations" },
        { t: "Matrix transformations", source: "Lecture 22", g: "lecture", k: "Matrix transformations" },
        { t: "Eigenvalues and eigenvectors", source: "Lecture 22", g: "lecture", k: "Eigenvalues and eigenvectors" },
      ],
      seedDone: [
        {
          id: "math-section-1-first-four",
          topics: [
            "Linear equations in one variable: general form and solving strategy",
            "Systems of linear equations in two variables; solutions as ordered pairs",
            "Substitution method",
            "Elimination method"
          ]
        },
        {
          id: "math-section-2",
          topics: [
            "Linear equations in three variables; ordered triples",
            "Solving a three-variable system by elimination"
          ]
        },
        {
          id: "math-section-3-first-three",
          topics: [
            "Augmented matrix",
            "Elementary row operations",
            "Row echelon form and reduced row echelon form"
          ]
        },
        {
          id: "math-gauss-jordan",
          topics: [
            "Gauss-Jordan elimination"
          ]
        },
        {
          id: "math-section-4-solutions",
          topics: [
            "Consistent systems: the unique solution",
            "Inconsistent systems: no solution",
            "Free variables: infinitely many solutions"
          ]
        }
      ],
      notes: [
        "Online course."
      ],
      prefinalMax: 50,
      grades: {
        coursework: {
          value: "30", max: "30",
          breakdown: {
            label: "Coursework sheet",
            total: "30 / 30",
            items: [
              "Quiz 1 10/10",
              "Quiz 2 10/10",
              "Activities 10/10"
            ]
          }
        },
        midterm: { value: "13", max: "20" },
        final: { value: "", max: "50" }
      }
    }
  ]
};
