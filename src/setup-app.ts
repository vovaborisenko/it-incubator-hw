import express, { Express } from 'express';

export function setupApp(app: Express): Express {
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.status(200).send('Hello world!');
  });

  return app;
}
