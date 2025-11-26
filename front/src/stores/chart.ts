import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { GetBook } from '@/types/BookType';
import { commandService } from '@/services/commandService';

export const userChartStore = defineStore('chart', () => {
  const customer_id = 2;

  const chart = ref<Array<{book: GetBook, command_quantity: number}>>([]);

  const chartTotal = computed(() => {
    return chart.value.reduce((total, item) =>
      total + (item.book.price * item.command_quantity),
    0);
  });

  const addToChart = (book: GetBook, quantity: number = 1) => {
    const existingItem = chart.value.find(item => item.book.id === book.id);
    if (existingItem) {
      existingItem.command_quantity += quantity;
    } else {
      chart.value.push({ book, command_quantity: quantity });
    }
  };

  const clearChart = () => {
    chart.value = [];
  };

  const createCommand = async () => {
    const payload = {
      customer_id: customer_id,
      lignes: chart.value.map(item => ({
        book_id: item.book.id,
        command_quantity: item.command_quantity
      }))
    };

    const response = await commandService.createCommand(payload);
    console.log(response);
    if (response.status !== 201) {
      return response.data.message_error;
    } else {
      clearChart();
      return response.data;
    }
  };

  // 🔥 IMPORTANT : exposer les méthodes et états !
  return {
    chart,
    chartTotal,
    addToChart,
    clearChart,
    createCommand,
  };
});
