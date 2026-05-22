const fs = require("fs");
const path = require("path");

// using fs module creating dir(folder)
const dataFolder = path.join(__dirname, "data");
console.log(dataFolder);
if (!fs.existsSync(dataFolder)) {
  fs.mkdirSync(dataFolder);
}

// Sync way to creating the file

// using fs module creating file

const filePath = path.join(dataFolder, "example.text");
console.log(filePath);

fs.writeFileSync(filePath, "hello this is ram");
console.log("file created successfully");

// reading the file

const readingFile = fs.readFileSync(filePath, "utf8");
console.log("file content :", readingFile);

// adding new line in that file using fs.append

fs.appendFileSync(filePath, "\n hi ram how are you");
console.log("added the new line successfully");

const readTheNewLine = fs.readFileSync(filePath, "utf8");
console.log(readTheNewLine);

//Async way to create file

const asyncFilePath = path.join(dataFolder, "async.text");
fs.writeFile(asyncFilePath, "hello Mr Ram", (err) => {
  if (err) throw err;
  console.log("Async file created Succssfully");
  fs.readFile(asyncFilePath, "utf8", (err, data) => {
    if (err) throw err;
    console.log("Reading content :", data);
    fs.appendFile(asyncFilePath, "\n how are you", (err) => {
      if (err) throw err;
      fs.readFile(asyncFilePath, "utf8", (err, updateddata) => {
        if (err) throw err;
        console.log("Reading content :", updateddata);
      });
    });
  });
});



// using Promisess

const 