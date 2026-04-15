var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var todos = [];
function menu() {
    console.log("\n1. Add");
    console.log("2. View");
    console.log("3. Exit");
    rl.question("Choose: ", function (choice) {
        if (choice == "1") {
            rl.question("Enter task: ", function (task) {
                todos.push(task);
                console.log("Added!");
                menu();
            });
        }
        else if (choice == "2") {
            console.log("\nTasks:");
            for (var i = 0; i < todos.length; i++) {
                console.log((i + 1) + ". " + todos[i]);
            }
            menu();
        }
        else if (choice == "3") {
            rl.close();
        }
        else {
            console.log("Wrong option");
            menu();
        }
    });
}
menu();
