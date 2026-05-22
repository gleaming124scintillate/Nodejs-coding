const { Utf8Stream } = require("fs");
const fs = require("fs/promises");
const path = require("path");

async function usingPromisesInFs() {
  const dirName = path.join(__dirname, "data");
  const fileName = path.join(dirName, "example.text");

  try {
    // recursive: true prevents an error if the folder already exists
    await fs.mkdir(dirName, { recursive: true });
    console.log("folder created successfully");
    const secretMessage =
      "Hello from Node.js! The fs module is running perfectly.";
    await fs.writeFile(fileName, secretMessage, "utf8");
    console.log("file successfully created");
    const content = await fs.readFile(fileName, "utf8");
    console.log(content);
    await fs.appendFile(fileName, "\n good work ram");
    const updatedContent = await fs.readFile(fileName, "utf8");
    console.log(updatedContent);
  } catch (error) {
    console.error(
      "❌ An error occurred during the file operations:",
      error.message,
    );
  }
}
usingPromisesInFs();
