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
  else if (team1Count < team2Count) {
    return player1.name;
  }
  else {
    return player2.name;
  }
}

console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 }));
