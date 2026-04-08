import path from "path";
import fs from "fs";

const OUTPUT_DIR = path.resolve("public");

const files = [
  {
url: "https://raw.githubusercontent.com/Kengxxiao/ArknightsGameData/refs/heads/master/zh_CN/gamedata/excel/character_table.json",
filename: "character_table.json",
},
{
url: "https://raw.githubusercontent.com/Kengxxiao/ArknightsGameData/refs/heads/master/zh_CN/gamedata/excel/handbook_info_table.json",
filename: "handbook_info_table.json",
}
]; 

async function fetch_assets(url: string, dest: string) {
  const res = await fetch(url); 
  if (!res) {
    throw new Error(`Failed to download ${url}\n`);
}
  const buffer = await res.arrayBuffer();
  fs.writeFileSync(dest, Buffer.from(buffer));
}

files.forEach((file) => fetch_assets(file.url, path.resolve(OUTPUT_DIR, file.filename)));
