import express from 'express';
const router = express.Router();
import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

router.get('/', async (req, res) =>{
  try {
    const books = await prisma.book.findMany();
    if (books.length === 0){
      res.send({ message: "Aucun livre en stock"});
    } else {
      res.json(books);
    }
  } catch (error) {
    res.send({ message_error: "no_books_in_store", full_error: error})
  }
})

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id: Number(id)}
    })
    if (!book){
      res.send({ message: "Aucun livre en stock"});
    } else {
      res.json(book);
    }
  } catch (error) {
    res.send({ message_error: "no_book_found", full_error: error})
  }
})

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newBook = await prisma.book.create({
      data: data
    });
    res.json({message_success: "book_created", status:201, book: newBook});
  } catch (error) {
    res.send({ message_error: "book_not_created", full_error: error})
  }
})

export default router;
