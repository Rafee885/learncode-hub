// To add a course, copy one block below and change the values.
const COURSES = [
  // Python
  { title: "Python for Everybody", creator: "Dr. Charles Severance", lang: "Python", level: "Beginner", format: "Video + book",
    desc: "A gentle, complete start to Python with no prior experience needed.", url: "https://www.py4e.com/" },
  { title: "CS50's Introduction to Programming with Python", creator: "Harvard University", lang: "Python", level: "Beginner", format: "Video + exercises",
    desc: "Harvard's lecture-based Python course with weekly problem sets.", url: "https://cs50.harvard.edu/python/" },
  { title: "The Python Tutorial", creator: "Python Software Foundation", lang: "Python", level: "Beginner", format: "Reading",
    desc: "The official tutorial, written by the people who make Python.", url: "https://docs.python.org/3/tutorial/" },
  { title: "Automate the Boring Stuff with Python", creator: "Al Sweigart", lang: "Python", level: "Beginner", format: "Book (free online)",
    desc: "Learn Python by writing scripts that do real everyday tasks.", url: "https://automatetheboringstuff.com/" },
  { title: "Scientific Computing with Python", creator: "freeCodeCamp", lang: "Python", level: "Intermediate", format: "Interactive",
    desc: "Hands-on projects that earn a free certification.", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/" },

  // C
  { title: "CS50x: Introduction to Computer Science", creator: "Harvard University", lang: "C", level: "Beginner", format: "Video + exercises",
    desc: "The famous intro to computer science. Most of the first half is taught in C.", url: "https://cs50.harvard.edu/x/" },
  { title: "Learn C", creator: "Learn-C.org", lang: "C", level: "Beginner", format: "Interactive",
    desc: "Short lessons with a code editor right in the browser.", url: "https://www.learn-c.org/" },
  { title: "C Programming Tutorial", creator: "Programiz", lang: "C", level: "Beginner", format: "Reading",
    desc: "Clear step-by-step pages with many small examples.", url: "https://www.programiz.com/c-programming" },
  { title: "Beej's Guide to C Programming", creator: "Brian \"Beej\" Hall", lang: "C", level: "Intermediate", format: "Book (free online)",
    desc: "A friendly, detailed guide that goes deep into pointers and memory.", url: "https://beej.us/guide/bgc/" },

  // C++
  { title: "LearnCpp.com", creator: "LearnCpp", lang: "C++", level: "Beginner", format: "Reading",
    desc: "The most complete free C++ tutorial, from first program to modern C++.", url: "https://www.learncpp.com/" },

  // JavaScript
  { title: "The Modern JavaScript Tutorial", creator: "javascript.info", lang: "JavaScript", level: "Beginner", format: "Reading",
    desc: "From the basics to advanced topics, with tasks after each chapter.", url: "https://javascript.info/" },
  { title: "JavaScript Guide", creator: "MDN (Mozilla)", lang: "JavaScript", level: "Beginner", format: "Reading",
    desc: "The trusted reference that web developers use every day.", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
  { title: "Eloquent JavaScript", creator: "Marijn Haverbeke", lang: "JavaScript", level: "Intermediate", format: "Book (free online)",
    desc: "A classic book about programming, using JavaScript.", url: "https://eloquentjavascript.net/" },

  // Web
  { title: "The Odin Project", creator: "The Odin Project", lang: "Web (HTML/CSS)", level: "Beginner", format: "Project-based",
    desc: "A full path to becoming a web developer, built around projects.", url: "https://www.theodinproject.com/" },
  { title: "Learn Web Development", creator: "MDN (Mozilla)", lang: "Web (HTML/CSS)", level: "Beginner", format: "Reading",
    desc: "HTML, CSS and JavaScript explained from zero.", url: "https://developer.mozilla.org/en-US/docs/Learn" },

  // Java
  { title: "Java Programming MOOC", creator: "University of Helsinki", lang: "Java", level: "Beginner", format: "Interactive",
    desc: "A highly rated university course with hundreds of exercises.", url: "https://java-programming.mooc.fi/" },
  { title: "Learn Java", creator: "Oracle (dev.java)", lang: "Java", level: "Beginner", format: "Reading",
    desc: "The official learning path from the makers of Java.", url: "https://dev.java/learn/" },

  // Others
  { title: "A Tour of Go", creator: "The Go Team", lang: "Go", level: "Beginner", format: "Interactive",
    desc: "Learn Go step by step with code you run in the browser.", url: "https://go.dev/tour/" },
  { title: "The Rust Programming Language", creator: "The Rust Team", lang: "Rust", level: "Intermediate", format: "Book (free online)",
    desc: "\"The Book\": the official and best way to learn Rust.", url: "https://doc.rust-lang.org/book/" },
  { title: "SQLBolt", creator: "SQLBolt", lang: "SQL", level: "Beginner", format: "Interactive",
    desc: "Learn database queries with quick interactive lessons.", url: "https://sqlbolt.com/" },
];

// Basics shown in the "Language basics" section.
const BASICS = {
  Python: {
    intro: "Python reads almost like English. Indentation (spaces) decides which lines belong together.",
    lessons: [
      { title: "1. Print output", text: "Show text on the screen.", code: 'print("Hello, world!")' },
      { title: "2. Variables", text: "Store values with a name. No type needed.", code: 'name = "Asha"\nage = 20\nprint(name, "is", age)' },
      { title: "3. Loops", text: "Repeat work with for.", code: 'for i in range(1, 6):\n    print("Count:", i)' },
      { title: "4. Functions", text: "Reuse code by giving it a name.", code: 'def square(n):\n    return n * n\n\nprint(square(4))  # 16' },
    ],
  },
  C: {
    intro: "C is compiled before it runs. Every variable has a type, and every statement ends with a semicolon.",
    lessons: [
      { title: "1. Print output", text: "printf prints text. main is where the program starts.", code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}' },
      { title: "2. Variables", text: "Declare the type first: int, float, char.", code: 'int age = 20;\nfloat height = 1.65;\nprintf("Age: %d\\n", age);' },
      { title: "3. Loops", text: "A for loop has start; condition; step.", code: 'for (int i = 1; i <= 5; i++) {\n    printf("Count: %d\\n", i);\n}' },
      { title: "4. Functions", text: "Say the return type and the parameter types.", code: 'int square(int n) {\n    return n * n;\n}\n\n// square(4) gives 16' },
    ],
  },
  "C++": {
    intro: "C++ builds on C and adds classes, safer strings and a large standard library.",
    lessons: [
      { title: "1. Print output", text: "std::cout sends text to the screen.", code: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, world!\\n";\n}' },
      { title: "2. Variables", text: "std::string makes text easy.", code: 'std::string name = "Asha";\nint age = 20;\nstd::cout << name << " is " << age;' },
      { title: "3. Loops", text: "Same for loop style as C.", code: 'for (int i = 1; i <= 5; i++) {\n    std::cout << "Count: " << i << "\\n";\n}' },
    ],
  },
  JavaScript: {
    intro: "JavaScript runs in every web browser. Press F12 and open the Console to try it now.",
    lessons: [
      { title: "1. Print output", text: "console.log prints to the console.", code: 'console.log("Hello, world!");' },
      { title: "2. Variables", text: "Use let for values that change, const for ones that don't.", code: 'const name = "Asha";\nlet age = 20;\nconsole.log(`${name} is ${age}`);' },
      { title: "3. Loops", text: "A for loop, like in C.", code: 'for (let i = 1; i <= 5; i++) {\n  console.log("Count:", i);\n}' },
      { title: "4. Functions", text: "Arrow functions are a short way to write them.", code: 'const square = (n) => n * n;\nconsole.log(square(4)); // 16' },
    ],
  },
  Java: {
    intro: "In Java, all code lives inside a class. It is used for Android apps and large systems.",
    lessons: [
      { title: "1. Print output", text: "System.out.println prints a line.", code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}' },
      { title: "2. Variables", text: "Types come first, like in C.", code: 'String name = "Asha";\nint age = 20;\nSystem.out.println(name + " is " + age);' },
      { title: "3. Loops", text: "Same for loop shape again.", code: 'for (int i = 1; i <= 5; i++) {\n    System.out.println("Count: " + i);\n}' },
    ],
  },
};
