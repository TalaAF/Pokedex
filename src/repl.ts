import * as readline from "node:readline";

export function cleanInput(input: string): string[] {
  // logic goes here
  const trimmedInput = input.trim().toLowerCase();
  if (trimmedInput === "") {
    return [];
  }

  return trimmedInput.split(/\s+/);
}

interface REPL {
  input: NodeJS.ReadableStream;
  output: NodeJS.WritableStream;
  prompt: string;
}

export function startREPL(): readline.Interface {
  const repl: REPL = {
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  };

  const interfaceInstance = readline.createInterface(repl);
  interfaceInstance.prompt();
  return interfaceInstance;
}
