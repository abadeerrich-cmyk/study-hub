/* ============================================================
   Site data
   Everything here is edited in this one file.
   Empty dates and grades show as "not set yet" on the page,
   and appear on their own as soon as you fill them in.

   exam.date  write it like this: "2027-01-11"
   exam.time  optional: "09:00"
   grades     numbers, or leave empty ""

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
        { t: "Introduction to software engineering and the software life cycle" },
        { t: "Requirements" },
        { t: "Business Use Case Diagram" },
        { t: "Use Case Diagram", tag: "focus" },
        { t: "Use Case Description (tables)" },
        { t: "Activity Diagram", tag: "focus" },
        { t: "Sequence Diagram", tag: "focus" },
        { t: "Class Diagram" },
        { t: "Data Flow Diagram (DFD)" },
        { t: "State Chart Diagram" },
        { t: "Component & Deployment Diagram" },
        { t: "Development methodology (Waterfall)" },
        { t: "Week 10: reading only, not in the final", tag: "reading" }
      ],
      paper: {
        parts: [
          { label: "Essay", count: 2, note: "One scenario, and you draw two diagrams from it, chosen from anywhere in the curriculum." },
          { label: "Focus on", items: [
            { label: "Use Case Diagram" },
            { label: "Activity Diagram" },
            { label: "Sequence Diagram" }
          ] }
        ]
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
        { t: "ERD: entities and relationships" },
        { t: "Relationship Types (1:1, 1:N, M:N)" },
        { t: "Weak Entity" },
        { t: "Multivalued Attribute" },
        { t: "Composite Key" },
        { t: "Mapping the ERD to tables" },
        { t: "Keys & Constraints (PK / FK / UNIQUE / CHECK)" },
        { t: "SQL: SELECT & WHERE" },
        { t: "SQL: JOINs" },
        { t: "SQL: Aggregate, GROUP BY, HAVING" },
        { t: "SQL: Subqueries" },
        { t: "SQL Server & SSMS" }
      ],
      notes: [
        "Covered in the course project: ERD, mapping to tables, and queries."
      ],
      prefinalMax: 50,
      grades: {
        coursework: { value: "", max: "30" },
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
        { t: "Application Layer" },
        { t: "Transport Layer (TCP / UDP)" },
        { t: "Subnetting" }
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
      topics: [],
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
      topics: [],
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
      topics: [],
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
