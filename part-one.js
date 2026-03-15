const ps = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("node:events");
const os = require("node:os");
const { log } = require("node:console");

//one
function fileAndDir() {
    const info = {
        file: __filename,
        dir: __dirname
    }
    console.log(`file:${info.file},dir:${info.dir}`);

}
fileAndDir();
//two 
function fileName() {
    console.log(ps.basename("./part-one.js"));

}
fileName();
//three
function buildPath() {
    const pth = {
        dir: "folder",
        name: "app",
        ext: "js"
    }
    console.log(ps.join(`/${pth.dir}/${pth.name}./${pth.ext}`));

}
buildPath();
//four
function getExt() {
    console.log(ps.extname("./partone.js"))

}
getExt();
// five 
function parse() {
    const data = ps.parse("./part-one.js");
    console.log(`{Name:${data.name},Ext:${data.ext}}`);

}
parse();

// six
function isAbs() {
    console.log(ps.isAbsolute("/home/user/file.txt"));

}
isAbs();
//seven
function join(...seg) {
    console.log((ps.join(...seg)))

}
join("src", "components", "App.js");

//eight
function resolve() {
    console.log(ps.resolve("./part-one.js"));
}
resolve();
// nine 
function joinTwoPath(p1, p2) {
    console.log(ps.join(p1, p2));
}
joinTwoPath("f1", "f2")
//ten
function delFile(...p) {
    console.log(fs.rm(...p, (err, data) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log("The file.txt is deleted.");

    }));
}
delFile("part-two.txt")
//eleven
function createFolder() {
    try {
        fs.mkdirSync("./f2");
        console.log("Success");

    }
    catch (err) {
        console.log(err);
    }
}
createFolder();

//twelve 
const emitter = new EventEmitter();
emitter.on("start", () => {
    console.log("Welcome event triggered!");

})
emitter.emit("start");
//13
emitter.on("login", (d) => {
    console.log(`User logged in:${d}`);

})
emitter.emit("login", d = "Ahmed");
//14
const x = fs.readFileSync("./p1.txt", "utf-8")
console.log(x);

// 15 

fs.writeFile("./p1.txt", "data to write", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("the file is written successfully ")

})
//16
console.log(fs.existsSync("./p1.txt"));
//17
function status() {
    console.log(` {Platform: ${os.platform()}”, Arch: ${os.arch()}}`);

}
status();
