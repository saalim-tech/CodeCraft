const checkSolutionButton = document.getElementById("check-solution");
const validationFeedback = document.getElementById("validation-feedback");
const codeEditor = document.getElementById("python-code");
const runButton = document.getElementById("run-code");
const resetButton = document.getElementById("reset-code");
const outputPanel = document.getElementById("python-output");
const executionStatus = document.getElementById("execution-status");

let starterCode = codeEditor.value;

let pyodide = null;


// INITIALIZE PYTHON

async function initializePython() {
    runButton.disabled = true;
    resetButton.disabled = true;

    executionStatus.textContent = "Loading Python...";

    try {
        pyodide = await loadPyodide();

        executionStatus.textContent = "Python Ready";

        runButton.disabled = false;
        resetButton.disabled = false;

    } catch (error) {
        executionStatus.textContent = "Loading Failed";

        outputPanel.textContent =
            "Could not load Python. Please refresh the page.";

        console.error(error);
    }
}


// RUN PYTHON CODE

async function runPythonCode() {
    if (!pyodide || runButton.disabled) {
        return;
    }

    runButton.disabled = true;
    resetButton.disabled = true;
    runButton.textContent = "Running...";

    const code = codeEditor.value;

    outputPanel.textContent = "";
    executionStatus.textContent = "Running...";

    let output = "";

    pyodide.setStdin({
        stdin: () => {
            const value = window.prompt("Enter input for Python:");

            return value === null ? null : value;
        }
    });

    pyodide.setStdout({
        batched: (text) => {
            output += text + "\n";
        }
    });

    pyodide.setStderr({
        batched: (text) => {
            output += text + "\n";
        }
    });

    try {
        await pyodide.runPythonAsync(code);

        outputPanel.textContent =
            output || "Code executed successfully. No output.";

        executionStatus.textContent = "Finished";

    } catch (error) {
        outputPanel.textContent = output + error.message;

        executionStatus.textContent = "Error";

    } finally {
        runButton.disabled = false;
        resetButton.disabled = false;
        runButton.textContent = "Run Code";
    }
}


// RESET EDITOR

function resetEditor() {
    codeEditor.value = starterCode;

    outputPanel.textContent = "Your output will appear here...";
    executionStatus.textContent = "Ready";
}
// CHECK CHALLENGE SOLUTION

function checkSolution() {
    const code = codeEditor.value;

    if (!challenge || !challenge.validation) {
        validationFeedback.textContent =
            "Validation is not available for this challenge yet.";
        return;
    }

    const rules = challenge.validation.requiredPatterns;

    const allRequirementsMet = rules.every((pattern) =>
        pattern.test(code)
    );
    if (allRequirementsMet) {
        validationFeedback.textContent =
            challenge.validation.successMessage;

        validationFeedback.className =
            "validation-feedback success";

        markChallengeComplete(stage);
    }
    else {
        validationFeedback.textContent =
            "Not quite! Review the challenge requirements and try again.";

        validationFeedback.className =
            "validation-feedback error";
    }
}
// BUTTON EVENTS

runButton.addEventListener("click", runPythonCode);
resetButton.addEventListener("click", resetEditor);
checkSolutionButton.addEventListener("click", checkSolution);


// START PYTHON

initializePython();
