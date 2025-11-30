import Prescription from "../models/Prescription.js";
import Client from "../models/Client.js";

export const getAllPrescriptions = async (query = {}) => {
  const { clientId, page = 1, limit = 10 } = query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (clientId) {
    filter.clientId = clientId;
  }

  const prescriptions = await Prescription.find(filter)
    .populate("clientId")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ dateIssued: -1 });

  const total = await Prescription.countDocuments(filter);

  return {
    prescriptions,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

export const getPrescriptionById = async (id) => {
  const prescription = await Prescription.findById(id).populate("clientId");
  if (!prescription) {
    throw new Error("Prescription not found");
  }
  return prescription;
};

export const createPrescription = async (data) => {
  const prescription = new Prescription(data);
  const savedPrescription = await prescription.save();

  // Update client's prescription history
  const client = await Client.findById(data.clientId);
  if (client) {
    client.history.push(savedPrescription._id);
    if (!client.eyePrescription) {
      client.eyePrescription = savedPrescription._id;
    }
    await client.save();
  }

  return savedPrescription;
};

export const updatePrescription = async (id, data) => {
  const prescription = await Prescription.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!prescription) {
    throw new Error("Prescription not found");
  }
  return prescription;
};

export const deletePrescription = async (id) => {
  const prescription = await Prescription.findByIdAndDelete(id);
  if (!prescription) {
    throw new Error("Prescription not found");
  }

  // Remove from client history
  await Client.updateMany({ history: id }, { $pull: { history: id } });

  await Client.updateMany(
    { eyePrescription: id },
    { $unset: { eyePrescription: 1 } }
  );

  return prescription;
};
