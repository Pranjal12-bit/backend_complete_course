import { readFile, writeFile, appendFile, mkdir } from "fs/promises";
const read_file = async (fileName) => {
  const data = await readFile(fileName, "utf-8");
  console.log(data);
};
//read_file("sample.txt");
//Create File
const create_file = async (fileName, content) => {
  await writeFile(fileName, content);
  console.log("File Created Successfully");
};
// create_file("ai.txt", "File Created python file created");
//Add Content to file
const append_file = async (fileName, content) => {
  await appendFile(fileName, content);
  console.log("Extra content added successfully");
};
// append_file("ai.txt", " Very good Python file");
//Create Folder or directory
const create_folder = async (dir) => {
  await mkdir(dir);
};
// create_folder("components");
//src/components/java
const create_dir = async (dir) => {
  await mkdir(dir, { recursive: true });
};
// create_dir("src/componen/java");
