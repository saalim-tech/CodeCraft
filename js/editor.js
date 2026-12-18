
const codeEditor = document.getElementById("python-code");
const runButton = document.getElementById("run-code");
const resetButton = document.getElementById("reset-code");
const outputPanel = document.getElementById("python-output");
const executionStatus = document.getElementById("execution-status");

const starterCode = codeEditor.value;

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


// BUTTON EVENTS

runButton.addEventListener("click", runPythonCode);
resetButton.addEventListener("click", resetEditor);


// START PYTHON

initializePython();
