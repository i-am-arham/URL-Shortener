import { nanoid } from "nanoid";
import { prisma } from "../../lib/prisma.js";
import type { Request, Response } from "express";

export async function generateShortUrl(req: Request, res: Response) {
  const url = req.body.url;
  if (!url) return;
  const shortID = nanoid(8);
  console.log(shortID);
  await prisma.url.create({
    data: {
      shortID: shortID,
      original: url,
    },
  });

  res.json({
    message: shortID,
  });
}
