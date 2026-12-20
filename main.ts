const fs = require("node:fs");

// Mom's first text: caps lock stuck, soup boiling over, and a private
// detail already sent to the wrong group chat.
const line = "SWEETIE HOW DO I STOP SHOUTING?? SOUP IS BOILING OVER AND I JUST TOLD THE CHURCH GROUP CHAT ABOUT YOUR HEMORRHOIDS";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
