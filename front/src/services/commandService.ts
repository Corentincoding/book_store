import api from "./api";

export const commandService = {

  async createCommand(command: { customer_id: number; lignes: Array<{ book_id: number; command_quantity: number }> }) {
    const response = await api.post("/commands", command);
    console.log("réponse du service", response);
    if (response.data.status !== 201) {
      return response.data.message_error
    } else {
      return response.data;
    }
  }
}
