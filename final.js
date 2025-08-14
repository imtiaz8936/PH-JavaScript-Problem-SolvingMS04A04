
function totalFine(fare) {
    // You have to write your code here
    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }
    const fine = fare + fare * (20 / 100) + 30;
    return fine;
}


function onlyCharacter(str) {
    // You have to write your code here
    if (typeof str !== "string") {
        return "Invalid";
    }
    let finalStr = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            continue;
        }
        finalStr = finalStr + str[i];
    }
    return finalStr.toUpperCase();
}


function bestTeam(player1, player2) {
    // You have to write your code here
    if (typeof player1 !== "object" ||
        Array.isArray(player1) === true ||
        typeof player2 !== "object" ||
        Array.isArray(player2) === true) {
        return "Invalid";
    }
    let team1Count = 0;
    for (const team1 in player1) {
        if (team1 === "name") {
            continue;
        }
        team1Count += player1[team1];
    }
    let team2Count = 0;
    for (const team2 in player2) {
        if (team2 === "name") {
            continue;
        }
        team2Count += player2[team2];
    }

    if (team1Count === team2Count) {
        return "Tie";
    }
    else if (team1Count > team2Count) {
        return player1.name;
    }
    else {
        return player2.name;
    }
}


function isSame(arr1, arr2) {
    // You have to write your code here
    if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
        return "Invalid";
    }
    else if (arr1.length !== arr2.length) {
        return false;
    }
    else {
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i]) {
                return false;
            }
        }
        return true;
    }
}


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

