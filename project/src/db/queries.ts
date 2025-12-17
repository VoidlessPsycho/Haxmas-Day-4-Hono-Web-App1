import { db } from "./index"
import { wishes } from "./schema"
import { eq, desc } from "drizzle-orm"

export function listWishes() {
    return db.select().from(wishes).orderBy(desc(wishes.id)).all()
}

export function createWish(item: string) {
    const createdAt = Math.floor(Date.now() / 1000)

    // FIX: Add 'as any' so TypeScript lets us access .lastInsertRowid
    const res = db.insert(wishes).values({
        item,
        fulfilled: 0,
        createdAt,
    }).run() as any

    return { id: Number(res.lastInsertRowid) }
}

export function fulfillWish(id: number) {
    // FIX: Add 'as any'
    const res = db.update(wishes)
        .set({ fulfilled: 1 })
        .where(eq(wishes.id, id))
        .run() as any

    return { changes: res.changes }
}

export function deleteWish(id: number) {
    // FIX: Add 'as any'
    const res = db.delete(wishes).where(eq(wishes.id, id)).run() as any
    return { changes: res.changes }
}