"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "@/data/users";

export async function login(formData: FormData) {
    const username = formData.get("username") as string | null;
    const password = formData.get("password") as string | null;

    if (!username || !password) {
        return { error: "Por favor, introduce tu usuario y contraseña." };
    }

    const user = users.find(
        (u) => u.username === username && u.password === password
    );

    if (!user) {
        return { error: "Credenciales incorrectas. Inténtalo de nuevo." };
    }

    // Crear cookie de sesión
    const session = JSON.stringify({ username: user.username, name: user.name });
    (await cookies()).set("session", session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24, // 1 día
        path: "/",
    });

    redirect("/invite");
}

export async function logout() {
    (await cookies()).delete("session");
    redirect("/");
}
