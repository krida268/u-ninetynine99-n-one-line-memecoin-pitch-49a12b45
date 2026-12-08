import { mkdirSync as laundryMk, writeFileSync as laundryWr } from "node:fs";
// LeftSock treats each vanished laundry partner as a formal custody case.
// The survivor gets a coin and a solemn request for scheduled visits.
const orphanClaim = "LeftSock ($SOCK) mints 1 coin per sock your dryer eats, so 40,000 single socks now demand visitation rights.";
const dropFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
laundryMk(dropFolder, { recursive: true });
laundryWr(dropFolder + "/entry.txt", orphanClaim + "\n", "utf8");
