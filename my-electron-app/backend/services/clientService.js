import Client from "../models/Client.js";

export const getAllClients = async (query = {}) => {
  const { search, page = 1, limit = 10 } = query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (search) {
    filter = {
      $or: [
        { fullName: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
    };
  }

  const clients = await Client.find(filter)
    .populate("eyePrescription")
    .populate("history")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Client.countDocuments(filter);

  return {
    clients,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

export const getClientById = async (id) => {
  const client = await Client.findById(id)
    .populate("eyePrescription")
    .populate("history");
  if (!client) {
    throw new Error("Client not found");
  }
  return client;
};

export const createClient = async (data) => {
  const client = new Client(data);
  return await client.save();
};

export const updateClient = async (id, data) => {
  const client = await Client.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!client) {
    throw new Error("Client not found");
  }
  return client;
};

export const deleteClient = async (id) => {
  const client = await Client.findByIdAndDelete(id);
  if (!client) {
    throw new Error("Client not found");
  }
  return client;
};
