<template>
  <div class="flex-1 bg-gray-100 min-h-screen p-5">
    <h1>Liste des livres</h1>

    <div v-if="loading">Chargement...</div>

    <div v-else>
      <ul>
        <li v-for="book in books" :key="book.id">
          <div>
            <p>{{ book.title }} — {{ book.author }} — {{ book.price }}€ — Quantité: {{ book.quantity }}</p>
          </div>
          <button @click="addBookToChart(book)">Ajouter au panier</button>
        </li>
      </ul>

      <h2>Ajouter un livre</h2>
      <form @submit.prevent="addBook">
        <input v-model="newBook.title" placeholder="Titre" />
        <input v-model="newBook.author" placeholder="Auteur" />
        <input v-model="newBook.price" placeholder="Auteur" />
        <input v-model="newBook.quantity" placeholder="Auteur" />

        <button type="submit">Ajouter</button>
      </form>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { bookService } from "../services/bookService";
import type { GetBook, CreateBook } from "@/types/BookType";
import { userChartStore } from "@/stores/chart";

const chartStore = userChartStore();

// Liste des livres
const books = ref<GetBook[]>([]);
const loading = ref(true);

// Formulaire
const newBook = ref<CreateBook>({ title: "", author: "", price: 0, quantity: 0 });

const fetchBooks = async () => {
  loading.value = true;
  books.value = await bookService.getBooks();
  loading.value = false;
};

const addBook = async () => {
  if (!newBook.value.title || !newBook.value.author || newBook.value.price <= 0 || !newBook.value.quantity <= 0) {
    alert("Veuillez remplir tous les champs correctement.");
    return;
  }

  await bookService.createBook({
    title: newBook.value.title,
    author: newBook.value.author,
    price: newBook.value.price,
    quantity: newBook.value.quantity,
  });

  newBook.value = {title: "", author: "", price: 0, quantity: 0};
  fetchBooks();
};

const addBookToChart = (book: GetBook) => {
  console.log("Ajout du livre au panier :", book);
  chartStore.addToChart(book)
  console.log(chartStore.chart);
};

onMounted(fetchBooks);
</script>


<style scoped>
ul {
  margin-bottom: 20px;
}

input {
  margin-right: 10px;
  padding: 5px;
}
</style>
