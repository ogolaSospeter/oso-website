"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var better_sqlite3_1 = __importDefault(require("better-sqlite3"));
var path_1 = __importDefault(require("path"));
var dbPath = process.env.DATABASE_PATH || path_1.default.join(process.cwd(), 'db', 'database.db');
var db = new better_sqlite3_1.default(dbPath);
exports.default = db;
