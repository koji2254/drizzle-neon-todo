// "use server"

// import { eq, not } from "drizzle-orm";
// import { revalidatePath } from "next/cache";
// import { db } from "@/app/db/drizzle";
// import { todo } from "@/app/db/schema";


// // # Get TODO
// export const getData = async () => {
//     const data = await db.select().from(todo);
//     return data;
// };

// // Add todo
// export const addTodo = async (text:string) => {
//        await db.insert(todo).values({
//         text: text,
//     })
// }

// // Delete Todo
// export const deleteTodo = async (id:string) => {
//     await db.delete(todo).where(eq(todo.id, id));

//     revalidatePath("/")
// }

// // Toggle Todo [done and !done]
// export const toggleTodo = async (id: string) => {
//     await db   
//         .update(todo)
//         .set({
//             done: not(todo.done),
//         })
//         .where(eq(todo.id, id));

//     revalidatePath("/");
// }

// // Edit Todo
// export const editTodo = async (id:string, text: string) => {
//     await db
//         .update(todo)
//         .set({
//             text: text,
//         })
//         .where(eq(todo.id, id))
    
//         revalidatePath("/");
// }