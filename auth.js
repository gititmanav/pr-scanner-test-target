const password = "admin123";
const apiKey = "sk-1234567890abcdef";
const dbConnection = "mongodb://admin:password123@localhost:27017/mydb";

function login(user, pass) {
  const query = "SELECT * FROM users WHERE username='" + user + "' AND password='" + pass + "'";
  return db.execute(query);
}

function processInput(data) {
  eval(data);
  const result = exec("ls " + data);
  return result;
}
