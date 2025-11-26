<template>
  <div id="current-tabulator" class="w-full block"></div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Tabulator } from 'tabulator-tables';
import { tabulatorService } from '@/services/tabulatorService';

const props = defineProps<{
  currentTableView: string | undefined
}>();

const columns = ref<any[]>([]); // colonnes récupérées
let table: Tabulator | null = null;

// watcher sur la table courante
watch(
  () => props.currentTableView,
  async (newTable) => {
    console.log('Mise à jour de la table Tabulator pour:', newTable);
    if (!newTable) return;

    // 1️⃣ Récupérer les colonnes depuis l'API
    const columnsResponse = await tabulatorService.getColumnsForTable(newTable);
    console.log('Colonnes reçues:', columnsResponse.data.columns);
    columns.value = columnsResponse.data.columns.map((c: any) => ({
      title: c.title,
      field: c.field
    }));

    const dataResponse = await tabulatorService.getDataForTable(newTable);
    console.log('datas reçues:', dataResponse.data.data);

    const tableData = dataResponse.data.data;

    // 2️⃣ Créer ou mettre à jour Tabulator
    if (!table) {
      table = new Tabulator("#current-tabulator", {
        height: "100%",
        layout: 'fitDataTable',
        reactiveData: true,
        columns: columns.value,
        data: tableData,
        pagination: true,
        paginationSize: 10
      });
    } else if (table) {
      table.setColumns(columns.value);
      table.replaceData(tableData);
    }
  },
  { immediate: true } // déclenche au montage pour la première table
);
</script>

<style>

.tabulator {
  width: 100%;
}

.tabulator-headers{
  display: flex;
  text-align: center;
}

.tabulator-col {
  padding: 8px;
  margin: 6px;
  border: solid 2 px #0000;
  width: 150px;

}

.tabulator-row {
  display: flex;
  padding: 8px;
  margin: 6px;
  text-align: center;
}

</style>
