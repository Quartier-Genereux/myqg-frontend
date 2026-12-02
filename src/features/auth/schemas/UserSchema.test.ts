import { describe, expect, test } from "vitest";
import { UserWithVolunteerSchema } from "./User";

const userData = {
  id: 1,
  documentId: "njplkc7h7xgjdj4knqf8l60p",
  username: "Arthur L",
  email: "lenoir.arthur+bg@gmail.com",
  provider: "local",
  confirmed: true,
  blocked: false,
  createdAt: "2026-11-20T10:00:09.623Z",
  updatedAt: "2026-11-24T09:52:31.602Z",
  publishedAt: "2026-11-24T09:52:31.593Z",
  volunteer: {
    id: 1,
    documentId: "kcgovz2r74177t8x3ih41obv",
    createdAt: "2026-11-20T13:19:56.428Z",
    updatedAt: "2026-11-24T09:49:47.563Z",
    publishedAt: null,
    locale: null,
    birthday: null,
    roles: [
      {
        id: 3,
        documentId: "b0pwjen7b5sff5ef39xvkqud",
        name: "BG",
        createdAt: "2026-11-20T13:00:38.848Z",
        updatedAt: "2026-11-20T13:00:38.848Z",
        publishedAt: null,
        locale: null,
      },
    ],
  },
};

describe("User API shema", () => {
  test("should successfully parse user incoming data", () => {
    const parseResult = UserWithVolunteerSchema.safeParse(userData);
    expect(parseResult.success).toBeTruthy();
  });
});
