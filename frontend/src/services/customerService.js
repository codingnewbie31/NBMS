import api from "./api";

const customerService = {
  getAll: async () => {
    const res = await api.get("/customers");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/customers/${id}`);
    return res.data;
  },

  create: async (data) => {
    const res = await api.post("/customers", data);
    return res.data;
  },

  update: async (id, data) => {
    const res = await api.put(`/customers/${id}`, data);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/customers/${id}`);
    return res.data;
  },
};

export default customerService;