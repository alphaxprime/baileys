import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#00c2ff")(`  __   __    ____  _  _   __     _  _    ____  ____  __  _  _  ____ 
 / _\ (  )  (  _ \/ )( \ / _\   ( \/ )  (  _ \(  _ \(  )( \/ )(  __)
/    \/ (_/\ ) __/) __ (/    \   )  (    ) __/ )   / )( / \/ \ ) _) 
\_/\_/\____/(__)  \_)(_/\_/\_/  (_/\_)  (__)  (__\_)(__)\_)(_/(____) `));
console.log(chalk.hex("#00c2ff")("AlphaxPrime — a Baileys-based WhatsApp Web library\n"));
console.log(chalk.gray("Stay updated with the latest Alpha x Code & Baileys news:"));
console.log(chalk.cyan("https://t.me/alphaxmain\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;