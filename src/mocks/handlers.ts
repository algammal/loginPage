import { http, HttpResponse } from "msw";

import { users } from "./data/users";
import {
    generateAccessToken,
    generateRefreshToken,
} from "./utils/jwt";

export const handlers = [
    http.post("/api/login", async ({ request }) => {
        const body = (await request.json()) as {
            email: string;
            password: string;
        };

        const user = users.find(
            (u) =>
                u.email === body.email &&
                u.password === body.password
        );

        if (!user) {
            return HttpResponse.json(
                {
                    message: "Invalid credentials",
                },
                {
                    status: 401,
                }
            );
        }

        return HttpResponse.json({
            accessToken: generateAccessToken(
                user.id,
                user.role
            ),
            refreshToken: generateRefreshToken(
                user.id
            ),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    }),
];