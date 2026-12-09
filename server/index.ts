import { serve } from '@hono/node-server'
import { Hono } from "hono";
import { getData, getDatabaseTables, getTableColumns } from "../database";

export function startServer() {
    const app = new Hono();

    app.get("/", (c) => c.json({ tables: getDatabaseTables() }));
    app.get("/:table", (c) => {
        const table = c.req.param("table");
        const columns = getTableColumns(table);
        return c.json({ table, columns });
    });

    app.get("/:table/data", (c) => {
        const table = c.req.param("table");
        const data = getData(table);
        return c.json({ table, data });
    });

    app.get("/:table/:column/:value", (c) => {
        const table = c.req.param("table");
        const column = c.req.param("column");
        const value = c.req.param("value");
        const data = getData(table, column, value);
        return c.json({ table, column, value, data });
    });

    serve(app);
}