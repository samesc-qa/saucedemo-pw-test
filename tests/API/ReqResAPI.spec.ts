import { test, expect } from "@playwright/test";

const BASE_URL = "https://reqres.in/api";
const API_KEY = process.env.API_KEY;

test.describe("Reqres API practice", () => {
    test("GET /users - list users (page 2)", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users?page=2`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.page).toBe(2);
        expect(body.data.length).toBeGreaterThan(0);
        expect(body.data[0]).toHaveProperty("email");
    });

    test("GET /users/:id - single user", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users/2`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.data.id).toBe(2);
        expect(body.data).toHaveProperty("first_name");
    });

    test("GET /users/:id - user not found", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users/23`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(404);
    });

    test("POST /users - create user", async ({ request }) => {
        const response = await request.post(`${BASE_URL}/users`, {
            headers: { "x-api-key": API_KEY! },
            data: { name: "morpheus", job: "leader" },
        });
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body.name).toBe("morpheus");
        expect(body).toHaveProperty("id");
        expect(body).toHaveProperty("createdAt");
    });

    test("PUT /users/:id - update user", async ({ request }) => {
        const response = await request.put(`${BASE_URL}/users/2`, {
            headers: { "x-api-key": API_KEY! },
            data: { name: "morpheus", job: "zion resident" },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.job).toBe("zion resident");
        expect(body).toHaveProperty("updatedAt");
    });

    test("DELETE /users/:id - delete user", async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/users/2`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(204);
    });

    test("GET /users?page=1 - pagination metadata is consistent", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users?page=1`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.page).toBe(1);
        expect(body.per_page).toBe(body.data.length);
        expect(body.total).toBeGreaterThanOrEqual(body.data.length);
    });

    test("GET /unknown - list resources", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/unknown`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.data.length).toBeGreaterThan(0);
        expect(body.data[0]).toHaveProperty("name");
        expect(body.data[0]).toHaveProperty("year");
    });

    test("GET /unknown/:id - single resource", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/unknown/2`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.data.id).toBe(2);
        expect(body.data).toHaveProperty("color");
    });

    test("GET /unknown/:id - resource not found", async ({ request }) => {
        const response = await request.get(`${BASE_URL}/unknown/23`, {
            headers: { "x-api-key": API_KEY! },
        });
        expect(response.status()).toBe(404);
    });

    test("PATCH /users/:id - partial update", async ({ request }) => {
        const response = await request.patch(`${BASE_URL}/users/2`, {
            headers: { "x-api-key": API_KEY! },
            data: { job: "zion resident" },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.job).toBe("zion resident");
        expect(body).toHaveProperty("updatedAt");
    });
});
