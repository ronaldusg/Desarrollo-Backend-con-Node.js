import { ROOMS_FILE, RES_FILE } from "../config.js";
import { readJson, send, parseBody, normalizeSlot, writeJson } from "../utils.js";
import { randomUUID } from "node:crypto";

export async function listReserv(res) {
    const reserv = await readJson(RES_FILE);
    return send(res, 200, reserv);
}

export async function postReserv(req, res) {
    const body = await parseBody(req);

    const { roomId, userName, attendees, slot } = body;

    if (!roomId || !userName || !attendees || !slot) {
        return send(res, 400, { error: "Faltan campos obligatorios" });
    }

    const rooms = await readJson(ROOMS_FILE);
    const room = rooms.find(r => r.id === roomId);
    if (!room) return send(res, 404, { error: "Sala no existe" });
    if (attendees > room.capacity) return send(res, 409, { error: "Capacidad excedida" });

    const reservations = await readJson(RES_FILE);
    const normalizedSlot = normalizeSlot(slot);
    const conflict = reservations.some(r => !r.canceledAt && r.roomId === roomId && normalizeSlot(r.slot) === normalizedSlot);
    if (conflict) return send(res, 409, { error: "La sala ya está reservada en esa franja" });

    const reservation = {
        id: randomUUID(),
        roomId,
        roomName: room.name,
        userName,
        attendees,
        slot: normalizedSlot,
        createdAt: new Date().toISOString()
    };

    await writeJson(RES_FILE, [...reservations, reservation]);
    return send(res, 201, reservation);
    
}
export async function cancelReserv(req, res) {
    const urlParts = req.url.split('/');
    const reservId = urlParts[2];
    if (!reservId) return send(res, 400, { error: "Falta id de la reserva" });

    const reservations = await readJson(RES_FILE);
    const reservation = reservations.find(r => r.id === reservId);
    if (!reservation) return send(res, 404, { error: "Reserva no existe" });
    if (reservation.canceledAt) return send(res, 409, { error: "Reserva ya cancelada" });

    reservation.canceledAt = new Date().toISOString();
    await writeJson(RES_FILE, reservations);
    return send(res, 200, reservation);
}