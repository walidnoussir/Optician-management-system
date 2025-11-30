import { useState, useEffect } from "react";
import { prescriptionAPI, clientAPI } from "../services/api";

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingPrescription, setEditingPrescription] = useState(null);
  const [formData, setFormData] = useState({
    clientId: "",
    rightEyeSphere: "",
    rightEyeCylinder: "0",
    rightEyeAxis: "0",
    leftEyeSphere: "",
    leftEyeCylinder: "0",
    leftEyeAxis: "0",
    pupillaryDistance: "",
    doctorName: "",
    dateIssued: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    fetchClients();
    fetchPrescriptions();
  }, [page]);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll({ limit: 1000 });
      setClients(response.data.clients || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  const fetchPrescriptions = async () => {
    setLoading(true);
    try {
      const response = await prescriptionAPI.getAll({ page, limit: 10 });
      setPrescriptions(response.data.prescriptions || []);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
      alert("Error fetching prescriptions");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        rightEyeSphere: parseFloat(formData.rightEyeSphere),
        rightEyeCylinder: parseFloat(formData.rightEyeCylinder),
        rightEyeAxis: parseFloat(formData.rightEyeAxis),
        leftEyeSphere: parseFloat(formData.leftEyeSphere),
        leftEyeCylinder: parseFloat(formData.leftEyeCylinder),
        leftEyeAxis: parseFloat(formData.leftEyeAxis),
        pupillaryDistance: parseFloat(formData.pupillaryDistance),
      };
      if (editingPrescription) {
        await prescriptionAPI.update(editingPrescription._id, data);
      } else {
        await prescriptionAPI.create(data);
      }
      setShowModal(false);
      setEditingPrescription(null);
      fetchPrescriptions();
    } catch (error) {
      alert("Error saving prescription");
    }
  };

  const handleEdit = (prescription) => {
    setEditingPrescription(prescription);
    setFormData({
      clientId: prescription.clientId._id || prescription.clientId,
      rightEyeSphere: prescription.rightEyeSphere,
      rightEyeCylinder: prescription.rightEyeCylinder,
      rightEyeAxis: prescription.rightEyeAxis,
      leftEyeSphere: prescription.leftEyeSphere,
      leftEyeCylinder: prescription.leftEyeCylinder,
      leftEyeAxis: prescription.leftEyeAxis,
      pupillaryDistance: prescription.pupillaryDistance,
      doctorName: prescription.doctorName,
      dateIssued: new Date(prescription.dateIssued).toISOString().split("T")[0],
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this prescription?")) {
      try {
        await prescriptionAPI.delete(id);
        fetchPrescriptions();
      } catch (error) {
        alert("Error deleting prescription");
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Prescriptions</h1>
        <button
          onClick={() => {
            setEditingPrescription(null);
            setFormData({
              clientId: "",
              rightEyeSphere: "",
              rightEyeCylinder: "0",
              rightEyeAxis: "0",
              leftEyeSphere: "",
              leftEyeCylinder: "0",
              leftEyeAxis: "0",
              pupillaryDistance: "",
              doctorName: "",
              dateIssued: new Date().toISOString().split("T")[0],
            });
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Prescription
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Doctor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {prescriptions.map((prescription) => (
                  <tr key={prescription._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {prescription.clientId?.fullName || "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {prescription.doctorName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(prescription.dateIssued).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button
                        onClick={() => handleEdit(prescription)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(prescription._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <p className="text-gray-600">
              Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of{" "}
              {total} prescriptions
            </p>
            <div className="space-x-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page * 10 >= total}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl my-8">
            <h2 className="text-2xl font-bold mb-4">
              {editingPrescription ? "Edit Prescription" : "Add Prescription"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Client</label>
                <select
                  required
                  value={formData.clientId}
                  onChange={(e) =>
                    setFormData({ ...formData, clientId: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client._id} value={client._id}>
                      {client.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Right Eye</h3>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Sphere
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        required
                        value={formData.rightEyeSphere}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            rightEyeSphere: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Cylinder
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        value={formData.rightEyeCylinder}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            rightEyeCylinder: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Axis
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="180"
                        value={formData.rightEyeAxis}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            rightEyeAxis: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Left Eye</h3>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Sphere
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        required
                        value={formData.leftEyeSphere}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            leftEyeSphere: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Cylinder
                      </label>
                      <input
                        type="number"
                        step="0.25"
                        value={formData.leftEyeCylinder}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            leftEyeCylinder: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Axis
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="180"
                        value={formData.leftEyeAxis}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            leftEyeAxis: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Pupillary Distance (mm)
                </label>
                <input
                  type="number"
                  step="0.5"
                  required
                  value={formData.pupillaryDistance}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      pupillaryDistance: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Doctor Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.doctorName}
                  onChange={(e) =>
                    setFormData({ ...formData, doctorName: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Date Issued
                </label>
                <input
                  type="date"
                  required
                  value={formData.dateIssued}
                  onChange={(e) =>
                    setFormData({ ...formData, dateIssued: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingPrescription(null);
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
