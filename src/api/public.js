import express from 'express'

export const publicApi = new express.Router()

publicApi.get('/hello', async (req, res) => {
  return res.status(200)
      .send('Hello world!')
})