function resultReport(marks) {
    // You have to write your code here
    if (Array.isArray(marks) !== true) {
        return "Invalid";
    }
    let result = {};
    let scoreCount = 0;
    let passCount = 0;
    let failCount = 0;
    for (let i = 0; i < marks.length; i++) {
        scoreCount += marks[i];
        if (marks[i] >= 40) {
            passCount++;
        }
        else {
            failCount++;
        }
    }
    avgScore = Math.round(scoreCount / marks.length);
    result.finalScore = avgScore;
    result.pass = passCount;
    result.fail = failCount;
    if (marks.length === 0) {
        result.finalScore = 0;
    }

    return result;
}

console.log(resultReport([100,12]));



