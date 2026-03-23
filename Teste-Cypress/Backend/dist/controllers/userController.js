"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.getUser = getUser;
exports.postUser = postUser;
exports.putUser = putUser;
exports.removeUser = removeUser;
const userModel_1 = require("../models/userModel");
function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
}
function getRouteId(req) {
    const id = req.params.id;
    if (typeof id !== "string" || id.trim().length === 0) {
        return undefined;
    }
    const parsed = Number(id);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}
async function getUsers(_req, res) {
    const users = await (0, userModel_1.listUsers)();
    res.status(200).json(users);
}
async function getUser(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const user = await (0, userModel_1.getUserById)(id);
    if (!user) {
        res.status(404).json({ message: "Usuario nao encontrado." });
        return;
    }
    res.status(200).json(user);
}
async function postUser(req, res) {
    const { name, email } = req.body;
    if (!isNonEmptyString(name) || !isNonEmptyString(email)) {
        res
            .status(400)
            .json({ message: "Campos obrigatorios: name e email (texto)." });
        return;
    }
    const user = await (0, userModel_1.createUser)({ name: name.trim(), email: email.trim() });
    res.status(201).json(user);
}
async function putUser(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const { name, email } = req.body;
    if (name !== undefined && !isNonEmptyString(name)) {
        res.status(400).json({ message: "Campo name invalido." });
        return;
    }
    if (email !== undefined && !isNonEmptyString(email)) {
        res.status(400).json({ message: "Campo email invalido." });
        return;
    }
    const updated = await (0, userModel_1.updateUser)(id, {
        name: typeof name === "string" ? name.trim() : undefined,
        email: typeof email === "string" ? email.trim() : undefined,
    });
    if (!updated) {
        res.status(404).json({ message: "Usuario nao encontrado." });
        return;
    }
    res.status(200).json(updated);
}
async function removeUser(req, res) {
    const id = getRouteId(req);
    if (!id) {
        res.status(400).json({ message: "Parametro id invalido." });
        return;
    }
    const removed = await (0, userModel_1.deleteUser)(id);
    if (!removed) {
        res.status(404).json({ message: "Usuario nao encontrado." });
        return;
    }
    res.status(204).send();
}
//# sourceMappingURL=userController.js.map