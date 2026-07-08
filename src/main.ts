import { startREPL } from "./repl.js";
import { cleanInput } from "./repl.js";
import { initState } from "./state.js";
function main() {
  const state = initState();

  state.r1.on("line", async (input) => {
    const cleanedInput = cleanInput(input);
    if (cleanedInput.length === 0) {
      state.r1.prompt();
      return;
    }

    const commandName = cleanedInput[0];
    const commandArgs = cleanedInput.slice(1);
    const command = state.commands[commandName];

    try {
      if (command === undefined) {
        console.log("Unknown command.");
      } else {
        await command.callback(state, ...commandArgs);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }

    state.r1.prompt();
  });
}
main();
