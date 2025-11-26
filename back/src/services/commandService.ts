import express from 'express';
const router = express.Router();
import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const commandes = await prisma.command.findMany({
    include: {
      customer: true,
      lignes: {
        include: { book: true }
      }
    }
  });
  res.json(commandes);
});

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newCommand = await prisma.command.create({
      data: {
        customer_id: data.customer_id,
        status: "en cours",
        total_price: 0,
        lignes:{
          create: data.lignes
        }
      }, include: {lignes: true}
    })

    let total = 0;
    for (const ligne of data.lignes) {
      const book = await prisma.book.findUnique({ where: { id: ligne.book_id } });
      if (book) total += book.price * ligne.command_quantity;
    }

    const updatedCommand = await prisma.command.update({
      where: { id: newCommand.id },
      data: { total_price: total },
      include: { lignes: true }
    });
    res.json({ message_success: "command_created", status: 201, command: updatedCommand})
  } catch (error) {
    res.send({ message_error: "command_not_created", full_error: error, status: 500 })
  }
})

export default router;
