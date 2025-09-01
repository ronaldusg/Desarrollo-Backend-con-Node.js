import url from 'node:url';
import { listRooms } from './handlers/rooms.js';
import { listReserv, postReserv, cancelReserv } from './handlers/reservations.js';
import { send } from './utils.js';

export async function router(req, res) {
    const { method, url } = req;
    // 1. Listar salas
    if (method === "GET" && url === "/rooms")
        return listRooms(res);
    // 2. Listar reservas
    if (method === "GET" && url === "/reservations")
        return listReserv(res);
    // 3. Crear reserva
    if (method === "POST" && url === "/reservations") {
        return postReserv(req, res);
    }
    // 4. Cancelar reserva (extra)
    if (method === "DELETE" && url.startsWith("/reservations/")) {
        return cancelReserv(req, res);
    }
    
    return send(res, 404, { error: "Endpoint not found" });

}