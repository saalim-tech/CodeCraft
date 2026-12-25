
const PROGRESS_KEY = "codecraft_progress";

function getProgress() {
    const savedProgress = localStorage.getItem(PROGRESS_KEY);

    if (!savedProgress) {
        return {
            lessons: [],
            challenges: []
        };
    }

    try {
        return JSON.parse(savedProgress);
    } catch (error) {
        return {
            lessons: [],
            challenges: []
        };
    }
}

function saveProgress(progress) {
    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
    );
}

function markChallengeComplete(challengeId) {
    const progress = getProgress();

    if (!progress.challenges.includes(challengeId)) {
        progress.challenges.push(challengeId);
        saveProgress(progress);
    }
}

function markLessonComplete(lessonId) {
    const progress = getProgress();

    if (!progress.lessons.includes(lessonId)) {
        progress.lessons.push(lessonId);
        saveProgress(progress);
    }
}

function updateProgressDashboard() {
    const dashboard = document.querySelector(
        ".learning-progress-dashboard"
    );

    if (!dashboard) return;

    const progress = getProgress();

    const lessonCount = progress.lessons.length;
    const challengeCount = progress.challenges.length;

    const totalCompleted = lessonCount + challengeCount;
    const percentage = Math.round((totalCompleted / 16) * 100);

    document.getElementById("overall-progress").textContent =
        `${percentage}%`;

    document.getElementById("overall-progress-bar").style.width =
        `${percentage}%`;

    document.getElementById("completed-lessons").textContent =
        `${lessonCount} / 8`;

    document.getElementById("completed-challenges").textContent =
        `${challengeCount} / 8`;

    document.getElementById("completed-tasks").textContent =
        `${totalCompleted} / 16`;
}

updateProgressDashboard();
