/* Study plan data. Built from the exam dates, topic counts and banked marks.
   Edit here and the plan page follows. */

window.PLAN = {
  "title": "Six finals, 22 days",
  "start": "2026-12-28",
  "end": "2027-01-18",
  "built": "2026-12-27",
  "exam_time": "4:30-6:30 PM",
  "total_hours": 160,
  "day_count": 22,
  "hours_by_subject": {
    "DS211": 42,
    "MA214": 28,
    "CS215": 28,
    "IT240": 15,
    "ST222": 22,
    "IT231": 25
  },
  "subjects": [
    {
      "code": "DS211",
      "name": "Introduction to Database systems",
      "short": "Databases",
      "exam_date": "2027-01-03",
      "exam_weekday": "Sunday",
      "exam_day": "3 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 56,
      "banked": 39,
      "banked_note": "",
      "final_hours": 42,
      "content_days": "28 Dec - 1 Jan",
      "revision_day": "Sat 2 Jan",
      "pace": "14 topics on 28 Dec, 13 on 29 Dec, then 9 to 11 a day across the last three days. About 11 a day overall, the fastest pace in the plan.",
      "exam_note": "Chapters 1, 2, 3, 4 and 6 only."
    },
    {
      "code": "MA214",
      "name": "Mathematics 3",
      "short": "Maths 3",
      "exam_date": "2027-01-05",
      "exam_weekday": "Tuesday",
      "exam_day": "5 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 44,
      "banked": 43,
      "banked_note": "",
      "final_hours": 28,
      "content_days": "28 Dec - 1 Jan",
      "revision_day": "Mon 4 Jan",
      "pace": "8 to 10 topics a day in 3 to 4 hours, then a full revision day.",
      "exam_note": ""
    },
    {
      "code": "CS215",
      "name": "Object Oriented Programming",
      "short": "OOP",
      "exam_date": "2027-01-10",
      "exam_weekday": "Sunday",
      "exam_day": "10 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 34,
      "banked": 34,
      "banked_note": "",
      "final_hours": 28,
      "content_days": "6 to 8 Jan",
      "revision_day": "Sat 9 Jan",
      "pace": "11 topics a day for three days: 14, 13, then 7.",
      "exam_note": ""
    },
    {
      "code": "IT240",
      "name": "Introduction to Software Engineering",
      "short": "Software Engineering",
      "exam_date": "2027-01-13",
      "exam_weekday": "Wednesday",
      "exam_day": "13 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 37,
      "banked": 46,
      "banked_note": "",
      "final_hours": 15,
      "content_days": "11 Jan",
      "revision_day": "Tue 12 Jan",
      "pace": "All 37 topics in one 5-hour pass, then a full day drawing diagrams.",
      "exam_note": "Two drawing questions from one scenario: use case, activity and sequence diagrams. Week 10 is not included."
    },
    {
      "code": "ST222",
      "name": "Probability and Statistics-2",
      "short": "Probability",
      "exam_date": "2027-01-16",
      "exam_weekday": "Saturday",
      "exam_day": "16 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 22,
      "banked": 23,
      "banked_note": "",
      "final_hours": 22,
      "content_days": "7, 11 and 14 Jan",
      "revision_day": "Fri 15 Jan",
      "pace": "About 7 topics a day across three blocks. Chi-square and correlation are in the final, but no lecture file is posted for them: that is a gap in the subject, and the file has to come from the doctor.",
      "exam_note": "10 true/false, 8 MCQ, then chi-square (15 marks) and correlation (10 marks) as essays."
    },
    {
      "code": "IT231",
      "name": "Computer Networks Technology",
      "short": "Networks",
      "exam_date": "2027-01-18",
      "exam_weekday": "Monday",
      "exam_day": "18 Jan",
      "exam_time": "4:30-6:30 PM",
      "topics": 49,
      "banked": 29,
      "banked_note": "",
      "final_hours": 25,
      "content_days": "6, 8, 11 and 14 Jan",
      "revision_day": "Sun 17 Jan",
      "pace": "14 topics on 6 Jan, 11 on 8 Jan, 7 on 11 Jan and 17 on 14 Jan, then a full problem day.",
      "exam_note": "Terminology plus problems: time, propagation and transmission, client-server and file distribution, TCP, ports, UDP, longest prefix match."
    }
  ],
  "grouping": [
    {
      "title": "Databases + Maths 3",
      "codes": [
        "DS211",
        "MA214"
      ],
      "window": "28 Dec - 5 Jan",
      "reason": "The first two exams. Databases has 39 of 50 banked and Maths 43 of 50. These are the two you have studied least for, and both are pen-and-paper problem work: SQL and relational algebra, elimination and matrices. Same practice loop, so they share one block."
    },
    {
      "title": "OOP + Software Engineering",
      "codes": [
        "CS215",
        "IT240"
      ],
      "window": "6 - 13 Jan",
      "reason": "One modelling skill twice: classes and inheritance in Java, then the same shapes drawn as class, use case and sequence diagrams. Exams three days apart. SE gets little time because 46 of 50 is already banked."
    },
    {
      "title": "Probability + Networks",
      "codes": [
        "ST222",
        "IT231"
      ],
      "window": "Background from 6 Jan, full block 14 - 18 Jan",
      "reason": "The last two exams, and both are memorise-then-compute: formulas and tables in Probability, terminology plus delay, TCP and prefix problems in Networks. Both are too big to start late, so they run in the background from 6 Jan and take the whole tail."
    }
  ],
  "days": [
    {
      "date": "2026-12-28",
      "weekday": "Mon",
      "weekday_long": "Monday",
      "label": "28 Dec",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 7,
          "what": "Topics 1 to 14, Database applications to transaction management: read the chapter and write each definition in your own words. Chapter 1 is mostly short definitions, so it moves fast."
        },
        {
          "subject": "MA214",
          "hours": 3,
          "what": "Topics 1 to 7, linear equations: one variable first, then two and three variables by substitution and elimination, and the real-problem modelling from lecture 1. Do three systems by hand."
        }
      ]
    },
    {
      "date": "2026-12-29",
      "weekday": "Tue",
      "weekday_long": "Tuesday",
      "label": "29 Dec",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 7,
          "what": "Topics 15 to 27, database architecture to relational calculus: two-tier vs three-tier, then keys (superkey, candidate, primary, foreign). Finish on relational algebra: select, project, Cartesian product, join, union, intersection, difference, then relational calculus (DRC) from the section task."
        },
        {
          "subject": "MA214",
          "hours": 3,
          "what": "Topics 8 to 14, the elimination machinery: systems in n variables, augmented matrices, elementary row operations, row echelon form, then Gaussian and Gauss-Jordan elimination including four unknowns."
        }
      ]
    },
    {
      "date": "2026-12-30",
      "weekday": "Wed",
      "weekday_long": "Wednesday",
      "label": "30 Dec",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 6,
          "what": "Topics 28 to 36, SQL data definition to having: create table with constraints, select-from-where, rename and self join, string operations and ordering, SQL single-row functions from Section 4, set operations, nulls, aggregates and having. Write every query against a real table."
        },
        {
          "subject": "MA214",
          "hours": 4,
          "what": "Topics 15 to 24, solution sets then matrix algebra: unique, none and infinitely many solutions, free variables, homogeneous systems, then matrix equality, addition, scalar multiplication, multiplication, transpose and the inverse by row operations."
        }
      ]
    },
    {
      "date": "2026-12-31",
      "weekday": "Thu",
      "weekday_long": "Thursday",
      "label": "31 Dec",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 6,
          "what": "Topics 37 to 47, nested subqueries to index: some/all/exists, natural and outer joins, views and materialized views, transactions in SQL, not null/unique/check, referential integrity and cascading, GRANT and REVOKE, index. The heaviest SQL day: do the exercises, do not just read."
        },
        {
          "subject": "MA214",
          "hours": 4,
          "what": "Topics 25 to 34, determinants and what they are for: minors and cofactors, 2x2 and 3x3 determinants, properties, row reduction to triangular form, composite problems, then the adjoint and the inverse by adjoint from lecture 11, matrix form Ax = b, inversion and Cramer's rule. Drill each method once on paper."
        }
      ]
    },
    {
      "date": "2027-01-01",
      "weekday": "Fri",
      "weekday_long": "Friday",
      "label": "1 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 6,
          "what": "Topics 48 to 56, database design and the ER model: entity sets, relationship sets, roles and degree, composite attributes, cardinality, participation, weak entities. Then reduce two ER diagrams to relational schemas by hand."
        },
        {
          "subject": "MA214",
          "hours": 4,
          "what": "Topics 35 to 44, vectors and the spaces they build: R^n operations and their properties, linear combinations, subspaces, independence, spanning sets, basis and dimension, then linear and matrix transformations and eigenvalues. Course finished today."
        }
      ]
    },
    {
      "date": "2027-01-02",
      "weekday": "Sat",
      "weekday_long": "Saturday",
      "label": "2 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 8,
          "what": "Revision only, nothing new. Past questions, then the three things this exam keeps asking: write SQL for a given set of tables, reduce an ER diagram to a schema, and answer the definitions from chapters 1, 2, 3, 4 and 6."
        }
      ]
    },
    {
      "date": "2027-01-03",
      "weekday": "Sun",
      "weekday_long": "Sunday",
      "label": "3 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "DS211",
          "hours": 2,
          "what": "Morning skim of your own notes and definitions list. Nothing new. Exam 4:30-6:30 PM, then rest."
        }
      ]
    },
    {
      "date": "2027-01-04",
      "weekday": "Mon",
      "weekday_long": "Monday",
      "label": "4 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "MA214",
          "hours": 8,
          "what": "Revision only. Past papers and the midterm solutions lecture (lecture 15), then redo one problem of each type: Gaussian elimination, inverse by adjoint, Cramer's rule, eigenvalues."
        }
      ]
    },
    {
      "date": "2027-01-05",
      "weekday": "Tue",
      "weekday_long": "Tuesday",
      "label": "5 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "MA214",
          "hours": 2,
          "what": "Morning skim of the method sheet. Nothing new. Exam 4:30-6:30 PM, then rest."
        }
      ]
    },
    {
      "date": "2027-01-06",
      "weekday": "Wed",
      "weekday_long": "Wednesday",
      "label": "6 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "CS215",
          "hours": 6,
          "what": "Topics 1 to 14, Java program structure to encapsulation: JVM/JRE/JDK, types, operators, if/switch, loops, methods, arrays, packages, classes and objects, constructors, access modifiers, getters and setters, this. Classes carry weight in the paper, so write a complete class for each of the last five: fields, constructor, getters and setters, and a main that runs it."
        },
        {
          "subject": "IT231",
          "hours": 4,
          "what": "Topics 1 to 14, what a network is to networks under attack: components, topologies, PAN/LAN/MAN/WAN, point-to-point vs broadcast, transmission modes, the Internet, protocols, edge and core, packet vs circuit switching, delay/loss/throughput, layers."
        }
      ]
    },
    {
      "date": "2027-01-07",
      "weekday": "Thu",
      "weekday_long": "Thursday",
      "label": "7 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "CS215",
          "hours": 6,
          "what": "Topics 15 to 27, inheritance to interfaces: overriding vs overloading, ad hoc vs universal polymorphism, inclusion and parametric, abstract classes, final and static, initializer blocks, try/catch/finally, throw and throws, custom exceptions, interfaces vs abstract classes. Code one example per topic, and write the whole class by hand for each of encapsulation, inheritance, polymorphism, abstraction and interfaces."
        },
        {
          "subject": "ST222",
          "hours": 4,
          "what": "Topics 1 to 8, population to the difference between two sample means: sampling distributions and the central limit theorem. Learn the z and t formulas and what every symbol means."
        }
      ]
    },
    {
      "date": "2027-01-08",
      "weekday": "Fri",
      "weekday_long": "Friday",
      "label": "8 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "CS215",
          "hours": 6,
          "what": "Topics 28 to 34, GUI to JDBC: AWT, Swing, event handling with listeners, JOptionPane dialogs for input and output, collections (List, Set, Queue, Map), streams, file handling, database connectivity. GUI and database are the MCQ-heavy part of the paper, so run every example and predict its output before you run it."
        },
        {
          "subject": "IT231",
          "hours": 4,
          "what": "Topics 15 to 25, application layer: client-server vs P2P, processes and sockets, HTTP persistent vs non-persistent, request and response messages, status codes, cookies, caching and proxies, SMTP and IMAP, DNS, content distribution."
        }
      ]
    },
    {
      "date": "2027-01-09",
      "weekday": "Sat",
      "weekday_long": "Saturday",
      "label": "9 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "CS215",
          "hours": 8,
          "what": "Revision only. Hand-write code for the areas the paper leans on: classes, interfaces, inheritance, polymorphism and abstraction. Then 25 MCQ-style questions, one mark each, drawn from the whole curriculum and mixing theory and output, watching for the trick questions. One event handling question, one JOptionPane question, and one complete program written on paper."
        }
      ]
    },
    {
      "date": "2027-01-10",
      "weekday": "Sun",
      "weekday_long": "Sunday",
      "label": "10 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "CS215",
          "hours": 2,
          "what": "Morning skim of your own notes. Nothing new. Exam 4:30-6:30 PM, then rest."
        }
      ]
    },
    {
      "date": "2027-01-11",
      "weekday": "Mon",
      "weekday_long": "Monday",
      "label": "11 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "IT240",
          "hours": 5,
          "what": "Topics 24 to 32, UML and the diagrams: use case, activity, sequence, class, statechart, component and deployment. Then skim topics 1 to 23 and 33 to 37 for the vocabulary theory questions use (waterfall, V-model, verification vs validation, CASE tools, evolutionary, RUP, agile, Scrum, XP, requirements). Week 10 is out of scope."
        },
        {
          "subject": "ST222",
          "hours": 2,
          "what": "Topics 9 to 15, estimators to confidence intervals: method of moments, CI for a mean with variance known and unknown, for a difference of means, and for proportions. One worked example each."
        },
        {
          "subject": "IT231",
          "hours": 3,
          "what": "Topics 26 to 32, transport layer: multiplexing and demultiplexing, UDP, reliable data transfer, TCP, flow control, congestion control. Learn the port numbers and which protocol each application uses."
        }
      ]
    },
    {
      "date": "2027-01-12",
      "weekday": "Tue",
      "weekday_long": "Tuesday",
      "label": "12 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "IT240",
          "hours": 8,
          "what": "Revision only. Take four past scenarios and draw use case, activity and sequence diagrams for each, on paper, timed. Two drawing questions come from one scenario, so practise reading one scenario and drawing all three diagrams from it."
        }
      ]
    },
    {
      "date": "2027-01-13",
      "weekday": "Wed",
      "weekday_long": "Wednesday",
      "label": "13 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "IT240",
          "hours": 2,
          "what": "Morning skim of the diagram rules: notation, actors, lifelines. Nothing new. Exam 4:30-6:30 PM, then rest."
        }
      ]
    },
    {
      "date": "2027-01-14",
      "weekday": "Thu",
      "weekday_long": "Thursday",
      "label": "14 Jan",
      "kind": "study",
      "total_hours": 10,
      "blocks": [
        {
          "subject": "ST222",
          "hours": 6,
          "what": "Topics 16 to 22, hypothesis testing to paired comparison, then the two essay questions: chi-square tests (15 marks) and correlation (10 marks). No lecture file is posted for those two, so that is a gap in the subject and the file has to come from the doctor. Solve one chi-square and one correlation question end to end."
        },
        {
          "subject": "IT231",
          "hours": 4,
          "what": "Topics 33 to 49, network layer to the labs: forwarding, longest prefix matching, IPv4 format, NAT and DHCP, IPv6, SDN, then IP classes, subnet masks, VLSM, route aggregation and supernetting. Firewalls and wireless access points, and the switch vs router comparison, come from Section 1. Practise longest-prefix and subnetting problems. The Cisco IOS and Packet Tracer topics are lab material and the lowest priority for a written exam."
        }
      ]
    },
    {
      "date": "2027-01-15",
      "weekday": "Fri",
      "weekday_long": "Friday",
      "label": "15 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "ST222",
          "hours": 8,
          "what": "Revision only. One chi-square question and one correlation question under time, then the true/false and MCQ style questions from past papers."
        }
      ]
    },
    {
      "date": "2027-01-16",
      "weekday": "Sat",
      "weekday_long": "Saturday",
      "label": "16 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "ST222",
          "hours": 2,
          "what": "Morning skim of the formula sheet and the two essay methods. Nothing new. Exam 4:30-6:30 PM, then rest."
        }
      ]
    },
    {
      "date": "2027-01-17",
      "weekday": "Sun",
      "weekday_long": "Sunday",
      "label": "17 Jan",
      "kind": "light",
      "total_hours": 8,
      "blocks": [
        {
          "subject": "IT231",
          "hours": 8,
          "what": "Revision only. Past problems on delay, propagation and transmission time, client-server and file distribution, TCP and ports, and longest prefix match. Subnetting drills last."
        }
      ]
    },
    {
      "date": "2027-01-18",
      "weekday": "Mon",
      "weekday_long": "Monday",
      "label": "18 Jan",
      "kind": "exam",
      "total_hours": 2,
      "blocks": [
        {
          "subject": "IT231",
          "hours": 2,
          "what": "Morning skim of port numbers, the protocol-to-layer table and your formula sheet. Nothing new. Exam 4:30-6:30 PM."
        }
      ]
    }
  ]
};
