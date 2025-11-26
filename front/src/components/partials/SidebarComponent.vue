<template>
  <div
    class="h-screen bg-gray-800 text-white flex flex-col transition-all duration-300"
    :class="isOpen ? 'w-64' : 'w-16'"
  >
    <!-- Bouton toggle -->
    <div class="flex justify-end p-2">
      <button
        @click="toggleSidebar"
        class="p-2 bg-gray-700 rounded hover:bg-gray-600"
      >
        <span v-if="isOpen">◀</span>
        <span v-else>▶</span>
      </button>
    </div>

    <!-- Liens -->
    <div class="flex-1">
      <div class="sidebar-links flex flex-col space-y-2 p-2">
        <RouterLink class="hover:bg-gray-700 p-2 rounded" to="/">
          <span v-if="isOpen">🏠 Home</span>
          <span v-else>🏠</span>
        </RouterLink>

        <RouterLink class="hover:bg-gray-700 p-2 rounded" to="/books">
          <span v-if="isOpen">📚 Mes livres</span>
          <span v-else>📚</span>
        </RouterLink>
      </div>

      <!-- Panier -->
      <div class="sidebar-chart mt-6 p-2">
        <p class="font-bold text-lg" v-if="isOpen">🛒 Mon panier</p>
        <p v-else>🛒</p>

        <ul v-if="isOpen" class="mt-2 space-y-1 text-sm">
          <li v-for="item in chartStore.chart" :key="item.book.id">
            {{ item.book.title }} — x{{ item.command_quantity }}
          </li>
        </ul>
      </div>
      <div class="p-2 mt-auto">
        <button
          @click="sendCommand"
          class="w-full bg-green-600 hover:bg-green-500 p-2 rounded text-white font-bold"
          :disabled="chartStore.chart.length === 0"
        >
          <span v-if="isOpen">Passer la commande</span>
          <span v-else>✅</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { userChartStore } from "@/stores/chart";

const chartStore = userChartStore();
const isOpen = ref(true);

const toggleSidebar = () => {
  isOpen.value = !isOpen.value;
};

const sendCommand = () => {
  chartStore.createCommand();
}

</script>
