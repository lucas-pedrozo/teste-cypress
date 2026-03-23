"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listUsers = listUsers;
exports.getUserById = getUserById;
exports.createUser = createUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
const path_1 = __importDefault(require("path"));
const jsonFileStore_1 = require("./jsonFileStore");
const usersFilePath = path_1.default.resolve(process.cwd(), "storage", "users.json");
const userStore = new jsonFileStore_1.JsonFileStore(usersFilePath);
async function listUsers() {
    return userStore.readAll();
}
function getNextUserId(users) {
    const maxId = users.reduce((max, user) => {
        const currentId = Number(user.id);
        return Number.isInteger(currentId) && currentId > max ? currentId : max;
    }, 0);
    return maxId + 1;
}
async function getUserById(id) {
    const users = await userStore.readAll();
    return users.find((user) => user.id === id);
}
async function createUser(payload) {
    const users = await userStore.readAll();
    const newUser = {
        id: getNextUserId(users),
        name: payload.name,
        email: payload.email,
        createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    await userStore.writeAll(users);
    return newUser;
}
async function updateUser(id, payload) {
    const users = await userStore.readAll();
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) {
        return undefined;
    }
    const current = users[index];
    const updated = {
        ...current,
        name: payload.name ?? current.name,
        email: payload.email ?? current.email,
    };
    users[index] = updated;
    await userStore.writeAll(users);
    return updated;
}
async function deleteUser(id) {
    const users = await userStore.readAll();
    const filtered = users.filter((user) => user.id !== id);
    if (filtered.length === users.length) {
        return false;
    }
    await userStore.writeAll(filtered);
    return true;
}
//# sourceMappingURL=userModel.js.map