function generateResultCard(score, totalQuestions) {
    const percentage = (score / totalQuestions) * 100;
    let cardTheme = "standard-card";
    let message = "Keep practicing!";
    let status = "Bronze";

    if (percentage >= 90) {
        cardTheme = "gold-card"; // Apply a CSS class with a gold gradient
        message = "EXCEPTIONAL! You are in the Top 1% of EAPCET aspirants.";
        status = "GOLD MEDALIST";
    } else if (percentage >= 75) {
        cardTheme = "silver-card";
        message = "Great job! You have a solid grasp of the core concepts.";
        status = "SILVER";
    }

    // Update your HTML UI with these values
    document.getElementById('result-display').className = cardTheme;
    document.getElementById('status-text').innerText = status;
    document.getElementById('feedback-text').innerText = message;
}