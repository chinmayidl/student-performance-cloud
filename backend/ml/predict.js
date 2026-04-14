const { spawn } = require("child_process");
const path = require("path");

const predict = (data) => {

return new Promise((resolve, reject) => {

const python = spawn("python", [
path.join(__dirname, "../../ml-model/predict.py"),
...data
]);

let result = "";

python.stdout.on("data", (data) => {
result += data.toString();
});

python.stderr.on("data", (data) => {
console.error("Python Error:", data.toString());
});

python.on("close", (code) => {

if(code !== 0){
reject("Python process failed");
}else{
resolve(result.trim());
}

});

});

};

module.exports = predict;