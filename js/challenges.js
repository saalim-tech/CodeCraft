
const challenges = {

    // CHALLENGE 01 — INTRODUCTION
    introduction: {
        number: "01",
        topic: "INTRODUCTION",
        title: "Print Your Introduction.",
        description: "Create a Python program that introduces you using variables and the print() function.",

        task: "Write a program that displays your name and a short introduction.",

        requirements: [
            "Create a variable to store your name.",
            "Use print() to display your introduction.",
            "Display a complete introductory sentence."
        ],

        hint: "Remember how variables store information. You can pass a variable inside print() to display its value.",

        starterCode: `# Write your introduction here`,

        validation: {
            requiredPatterns: [
                /name\s*=/,
                /print\s*\(/
            ],
            successMessage: "Great work! Your introduction is ready."
        }
    },

    // CHALLENGE 02 — VARIABLES
    variables: {
        number: "02",
        topic: "VARIABLES",
        title: "Create a Student Profile.",
        description: "Use Python variables to store and display student information.",

        task: "Create a simple student profile using three variables.",

        requirements: [
            "Create a variable for the student's name.",
            "Create a variable for the student's age.",
            "Create a variable for the student's class.",
            "Use print() to display all three details."
        ],

        hint: "Give each variable a meaningful name and assign a value using the = operator.",

        starterCode: `# Create your student profile here`,

        validation: {
            requiredPatterns: [
                /\bname\s*=/,
                /\bage\s*=/,
                /\bclass_name\s*=/,
                /print\s*\(/
            ],

            successMessage: "Excellent! Your student profile is complete."
        }
    },
    // CHALLENGE 03 — OPERATORS
    operators: {
        number: "03",
        topic: "OPERATORS",
        title: "Calculate Student Marks.",
        description: "Use Python arithmetic operators to calculate a student's total and average marks.",

        task: "Create a program that calculates the total and average marks for three subjects.",

        requirements: [
            "Create three variables to store subject marks.",
            "Add the marks to calculate the total.",
            "Divide the total by 3 to calculate the average.",
            "Display both the total and average using print()."
        ],

        hint: "Use + to calculate the total and / to calculate the average. Store each result in a separate variable.",

        starterCode: `# Calculate student marks here`,

        validation: {
            requiredPatterns: [
                /\bphysics\s*=/,
                /\bchemistry\s*=/,
                /\bmaths\s*=/,
                /\btotal\s*=.*\+/,
                /\baverage\s*=.*\//,
                /print\s*\(/
            ],

            successMessage: "Excellent! You've calculated the total and average marks."
        }
    },

    // CHALLENGE 04 — CONDITIONS
    conditions: {
        number: "04",
        topic: "CONDITIONS",
        title: "Check Student Results.",
        description: "Use conditional statements to determine whether a student has passed or failed.",

        task: "Create a program that checks a student's marks and displays the result.",

        requirements: [
            "Create a variable to store the student's marks.",
            "Use an if statement to check whether marks are 33 or above.",
            "Use else to handle marks below 33.",
            "Display an appropriate result using print()."
        ],

        hint: "Use the comparison operator >= to check whether marks are greater than or equal to 33.",

        starterCode: `# Check student results here`,

        validation: {
            requiredPatterns: [
                /\bmarks\s*=/,
                /\bif\b/,
                /\bmarks\s*>=\s*33/,
                /\belse\s*:/,
                /print\s*\(/
            ],

            successMessage: "Great work! Your student result checker is complete."
        }
    },
    // CHALLENGE 05 — COLLECTIONS
    collections: {
        number: "05",
        topic: "COLLECTIONS",
        title: "Create a Student List.",
        description: "Use Python lists and dictionaries to organize student information.",

        task: "Create a list of students and store details about one student in a dictionary.",

        requirements: [
            "Create a list containing at least three student names.",
            "Display the complete list using print().",
            "Create a dictionary for one student.",
            "Store the student's name and marks as dictionary values.",
            "Display the student's details."
        ],

        hint: "Use square brackets [] for a list and curly braces {} for a dictionary. Give dictionary values meaningful keys.",

        starterCode: `# Organize student information here`,

        validation: {
            requiredPatterns: [
                /\bstudents\s*=\s*\[/,
                /\bprint\s*\(\s*students\s*\)/,
                /\bstudent\s*=\s*\{/,
                /["']name["']\s*:/,
                /["']marks["']\s*:/
            ],

            successMessage: "Excellent! You've organized student information using lists and dictionaries."
        }
    },

    // CHALLENGE 06 — LOOPS
    loops: {
        number: "06",
        topic: "LOOPS",
        title: "Display All Students.",
        description: "Use Python loops to repeat actions and work with a list of students.",

        task: "Create a list of student names and use a loop to display each name separately.",

        requirements: [
            "Create a list containing at least three student names.",
            "Use a for loop to go through the list.",
            "Display each student's name using print()."
        ],

        hint: "Use for name in students: to access each name in the list one at a time.",

        starterCode: `# Display all students here`,

        validation: {
            requiredPatterns: [
                /\bstudents\s*=\s*\[/,
                /\bfor\s+\w+\s+in\s+students\s*:/,
                /print\s*\(/
            ],

            successMessage: "Great work! You've successfully used a loop to display students."
        }
    },
    // CHALLENGE 07 — FUNCTIONS
    functions: {
        number: "07",
        topic: "FUNCTIONS",
        title: "Build a Greeting Function.",
        description: "Create a reusable Python function that greets students by name.",

        task: "Write a function that accepts a student's name and displays a greeting.",

        requirements: [
            "Define a function named greet_student().",
            "Accept a student's name as a parameter.",
            "Use print() to display a greeting.",
            "Call the function with at least two different names."
        ],

        hint: "Define your function using def greet_student(name): and call it with a name inside parentheses.",

        starterCode: `# Create your greeting function here`,

        validation: {
            requiredPatterns: [
                /\bdef\s+greet_student\s*\(\s*\w+\s*\)\s*:/,
                /print\s*\(/,
                /\bgreet_student\s*\(\s*["'][^"']+["']\s*\)/,
                /\bgreet_student\s*\(\s*["'][^"']+["']\s*\).*\bgreet_student\s*\(\s*["'][^"']+["']\s*\)/s
            ],

            successMessage: "Excellent! Your greeting function is working."
        }
    },

    // CHALLENGE 08 — FILE HANDLING
    "file-handling": {
        number: "08",
        topic: "FILE HANDLING",
        title: "Save a Student Record.",
        description: "Use Python file handling to save student information and read it back.",

        task: "Create a program that writes a student's name and marks into a text file, then reads the saved information.",

        requirements: [
            "Create variables for a student's name and marks.",
            "Open a file named student.txt in write mode.",
            "Write the student's information into the file.",
            "Open the same file in read mode.",
            "Display the saved information using print()."
        ],

        hint: "Use open() with the modes 'w' and 'r'. The with statement automatically closes the file when you're finished.",

        starterCode: `# Save and read a student record here`,

        validation: {
            requiredPatterns: [
                /\bname\s*=/,
                /\bmarks\s*=/,
                /open\s*\(\s*["']student\.txt["']\s*,\s*["']w["']\s*\)/,
                /\.write\s*\(/,
                /open\s*\(\s*["']student\.txt["']\s*,\s*["']r["']\s*\)/,
                /\.read\s*\(/,
                /print\s*\(/
            ],

            successMessage: "Amazing! You've successfully saved and read a student record."
        }
    },

};


// GET SELECTED CHALLENGE

const params = new URLSearchParams(window.location.search);
const stage = params.get("stage") || "introduction";

const challenge = challenges[stage];


// LOAD CHALLENGE CONTENT

if (challenge) {

    document.getElementById("challenge-topic").textContent =
        `CHALLENGE ${challenge.number} / ${challenge.topic}`;

    document.getElementById("challenge-title").textContent =
        challenge.title;

    document.getElementById("challenge-description").textContent =
        challenge.description;

    document.getElementById("challenge-task").textContent =
        challenge.task;


    // LOAD REQUIREMENTS

    const requirements = document.getElementById("challenge-requirements");

    requirements.innerHTML = "";

    challenge.requirements.forEach((requirement) => {

        const item = document.createElement("li");

        item.textContent = requirement;

        requirements.appendChild(item);

    });


    // LOAD HINT

    document.getElementById("challenge-hint").textContent =
        challenge.hint;


    // LOAD STARTER CODE

    document.getElementById("python-code").value =
        challenge.starterCode;


} else {

    document.querySelector(".challenge-workspace").textContent =
        "Challenge not found.";

}
