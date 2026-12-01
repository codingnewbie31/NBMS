import api from "./api";

const expenseService = {
  getAll: async () => {
    const res = await api.get("/expenses");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/expenses/${id}`);
    return res.data;
  },

  create: async (data) => {
    const res = await api.post("/expenses", data);
    return res.data;
  },

  update: async (id, data) => {
    const res = await api.put(`/expenses/${id}`, data);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/expenses/${id}`);
    return res.data;
  },
};

export default expenseService;