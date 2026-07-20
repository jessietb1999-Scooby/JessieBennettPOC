const request = require("supertest");
const app = require("../server/server");

describe("GET /foods", () => {

    test("should return all foods", async () => {

        const response = await request(app).get("/foods");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBe(5);
        expect(response.body[0].name).toBe("Pizza");

    });

});