import { test, expect } from "@playwright/test";

const BASE_URL = "https://reqres.in/api";
const API_KEY = process.env.API_KEY;

// Fixed fixture account that reqres.in accepts for register/login. These are
// the API's documented mock values (not real secrets), analogous to the public
// saucedemo usernames used in the UI specs.
const REGISTERED_EMAIL = "eve.holt@reqres.in";
const REGISTER_PASSWORD = "pistol";
const LOGIN_PASSWORD = "cityslicka";

test.describe("Reqres API - authentication", () => {

    test("POST /register - successful registration returns a token", async ({ request }) => {
        const response = await request.post(`${BASE_URL}/register`, {
            headers: { "x-api-key": API_KEY! },
            data: { email: REGISTERED_EMAIL, password: REGISTER_PASSWORD },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body).toHaveProperty("id");
        expect(body).toHaveProperty("token");
    });

    test("POST /register - missing password is rejected", async ({ request }) => {
        const response = await request.post(`${BASE_URL}/register`, {
            headers: { "x-api-key": API_KEY! },
            data: { email: REGISTERED_EMAIL },
        });
        expect(response.status()).toBe(400);

        const body = await response.json();
        expect(body.error).toBe("Missing password");
    });

    test("POST /login - successful login returns a token", async ({ request }) => {
        const response = await request.post(`${BASE_URL}/login`, {
            headers: { "x-api-key": API_KEY! },
            data: { email: REGISTERED_EMAIL, password: LOGIN_PASSWORD },
        });
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body).toHaveProperty("token");
    });

    test("POST /login - missing password is rejected", async ({ request }) => {
        const response = await request.post(`${BASE_URL}/login`, {
            headers: { "x-api-key": API_KEY! },
            data: { email: REGISTERED_EMAIL },
        });
        expect(response.status()).toBe(400);

        const body = await response.json();
        expect(body.error).toBe("Missing password");
    });

});
