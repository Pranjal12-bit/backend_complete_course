import path from "path";
//join 2 or more file
const fullPath = path.join("/path", "index.py", "file.java");
// console.log("files join =", fullPath);
//absolute path
const absolutePath = path.resolve();
// console.log(absolutePath);
//check extension
const extName = path.extname("resume.pdf");
console.log(extName);
