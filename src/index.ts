import { MATCHES_DATA } from "./data/matches";
import { EventParser } from "./parser";

const eventParser = new EventParser();
const matches = eventParser.parseMany(MATCHES_DATA);

console.log(matches);
