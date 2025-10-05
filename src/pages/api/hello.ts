// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  name: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  res.status(200).json({ name: "John Doe" });
}

export default async function handler(req, res) {
  if (req.status !== 'POST') {
      res.status(405).send({ error: true, message: 'Only POST' })
  }

  const { email, password } = req.body;
  // функция для валидации
  const validatedInfo = validate(email, password);

  if (validatedInfo.error) {
      res.status(400).send({ error: true, message: 'Email or password are incorrect' });
  } else {
      res.status(200).send({ success: true, token: 'testToken' });
  }
}