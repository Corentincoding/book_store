<template>
  <div class="flex flex-col w-full space-y-4">   <!-- 🔥 wrapper vertical -->

    <h1>Page tabulator</h1>

    <TabulatorTabs
      v-if="tables.length"
      :tables="tables"
      v-model="currentTable"
      class="w-full"
    />

    <TabulatorTable
      v-if="currentTable"
      :currentTableView="currentTable"
      class="w-full"
    />

  </div>
</template>

<script setup lang="ts">
import { tabulatorService } from '@/services/tabulatorService';
import TabulatorTabs from '@/components/tabulator/tabulatorTabs.vue';
import TabulatorTable from '@/components/tabulator/tabulatorTable.vue';
import { ref, onMounted, watch } from 'vue';

const tables = ref<string[]>([]);
const columns = ref<Record<string, object[]>>({});
const currentTable = ref<string | undefined>(undefined);


onMounted(async () => {
  const tablesResponse = await tabulatorService.getTablesNamesAndColums();
  tables.value = tablesResponse.data.tables;
  currentTable.value = tables.value[0];
  const columnsResponse = await tabulatorService.getColumnsForTable(currentTable.value!);
  columns.value[currentTable.value!] = columnsResponse.data.columns;
  console.log(typeof columns.value);
});

watch(currentTable, (newTable, oldTable) => {
  console.log('nouvelle table', newTable)
});

</script>

<style scoped></style>
