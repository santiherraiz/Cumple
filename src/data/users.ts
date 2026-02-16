export interface User {
    username: string;
    password: string;
    name: string;
}

export const users: User[] = [
    { username: "invitado1", password: "1234", name: "Carlos" },
    { username: "invitado2", password: "5678", name: "María" },
    { username: "invitado3", password: "abcd", name: "Lucía" },
];
