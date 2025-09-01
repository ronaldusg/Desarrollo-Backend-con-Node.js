import { ROOMS_FILE } from "../config.js";
import { readJson, send } from "../utils.js";

export async function listRooms(res) {
    const rooms = await readJson(ROOMS_FILE);
    return send(res, 200, rooms);
}