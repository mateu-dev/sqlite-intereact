import Database from "better-sqlite3";
import process from "process";

const DATABASE_PATH = process.env.DATABASE_PATH || 'C:\\Users\\mateu\\Desktop\\Projects\\GraphColoring\\GraphColoring\\export\\results.db';
const db = new Database(DATABASE_PATH);

export function getDatabaseTables() {
    return db.prepare("SELECT name FROM sqlite_master WHERE type='table';")
        .all()
        .map((row: any) => row.name);
}

export function getTableColumns(tableName: string) {
    return db.prepare(`PRAGMA table_info(${tableName});`)
        .all()
        .map((row: any) => row.name);
}

export function getData(tableName: string, columnName?: string, value?: string) {
    let query = `SELECT * FROM ${tableName}`;
    let params: any[] = [];

    if (columnName && value !== undefined) {
        query += ` WHERE ${columnName} = ?`;
        params.push(value);
    }

    return db.prepare(query)
        .all(...params);
}