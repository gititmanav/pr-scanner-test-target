const crypto = require('crypto');
const serverIP = "192.168.1.100";

function hashPassword(pwd) {
  return crypto.createHash('md5').update(pwd).digest('hex');
}

function generateToken() {
  return Math.random().toString(36);
}

function logUser(user) {
  console.log("User login: " + user.email + " password: " + user.password);
}

function renderPage(userInput) {
  document.innerHTML = "<div>" + userInput + "</div>";
}

function readFile(filename) {
  const path = "/data/" + filename;
  return fs.readFileSync(path);
}
