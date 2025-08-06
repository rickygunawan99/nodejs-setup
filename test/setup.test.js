import supertest from "supertest";
import {web} from "../src/app/web.js";
import {prismaClient} from "../src/app/database.js";
import e from "express";

test('Basic route : /hello', async () => {
  const response = await supertest(web).get('/hello')

  expect(response.text).toBe('Hello world!')
})

test('count current user', async () => {
  const count = await prismaClient.user.count()

  expect(count).toBe(0);
})