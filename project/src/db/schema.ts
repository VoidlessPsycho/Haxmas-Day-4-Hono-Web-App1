import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const wishes = sqliteTable("wishes", {
    id: integer("id").primaryKey({ autoIncrement: true }), // Unique ID for every wish
    item: text("item").notNull(),                          // The name of the wish (e.g., "Lego")
    fulfilled: integer("fulfilled").notNull().default(0),  // 0 means not bought, 1 means bought
    createdAt: integer("created_at").notNull(),            // When the wish was made
})