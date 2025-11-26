import api from "./api";

export const tabulatorService = {

  async getTablesNamesAndColums() {
    const response = await api.get("/tabulator/tables")
    return response;
  },

  async getColumnsForTable(table: string){
    const response = await api.get(`/tabulator/columns/${table}`)
    return response;
  },

  async getDataForTable(table: string) {
    const response = await api.get(`/tabulator/data/${table}`)
    return response;
  }
}
