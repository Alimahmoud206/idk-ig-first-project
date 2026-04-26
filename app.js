const fs = require("fs");
const os = require("os");
const chalk = require("chalk");

console.log(chalk.blue("1. platform: " + process.platform));

const data = fs.readFileSync("config.json", "utf-8");
const config = JSON.parse(data);

console.log(chalk.yellow("2. config loaded: " + config.appName));

const saveReport = new Promise((resolve, reject) => {
    const ram = os.totalmem();

    fs.writeFile("report.txt", "RAM: " + ram, (err) => {
        if (err) reject(err);
        else resolve("Report saved with RAM: " + ram);
    });
});

saveReport
    .then((msg) => console.log(chalk.green("3. Success: " + msg)))
    .catch((err) => console.log(chalk.red("3. Failed: " + err.message)));

console.log(chalk.gray("4. i run without no report"));
