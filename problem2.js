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

console.log(onlyCharacter("hgh dh  hyd"));
