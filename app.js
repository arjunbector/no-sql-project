import dotenv from "dotenv";
import readline from "readline/promises";
import { addUser, deleteAllUsers, deleteUser, readUsers, seed, updateUser } from "./utils.js";

dotenv.config();

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  while (true) {
    console.log("\n=== MENU ===");
    console.log("1. Seed Sample Data");
    console.log("2. Add a New User");
    console.log("3. Read all the Users");
    console.log("4. Update a User");
    console.log("5. Delete a User");
    console.log("6. Delete all Users");
    console.log("7. Exit");

    const choice = await rl.question("Your choice: ");

    switch (choice.trim()) {
      case "1":
        await seed();
        break;
      case "2":
        await addUser();
        break;
      case "3":
        await readUsers();
        break;
      case "4":
        await updateUser();
        break;
      case "5":
        await deleteUser();
        break;
      case "6":
        await deleteAllUsers();
        break;
      case "7":
        console.log("Exiting...");
        rl.close();
        process.exit(0);
      default:
        console.log("Invalid choice. Try again.");
    }
  }
}

main().catch(console.error);
