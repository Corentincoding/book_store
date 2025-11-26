import api from "./api";

export const bookService = {

  async getBooks() {
    const response = await api.get("/books");
    return response.data;
  },

  // GET /books/:id
  async getBook(id: number) {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },

  // POST /books
  async createBook(book: { title: string; author: string, price: number; quantity: number }) {
    const response = await api.post("/books", book);
    return response.data;
  }

}
