import jsPDF from "jspdf";
import { pdfAPI } from "../services/api";

export const generatePDF = async (client, order = null) => {
  try {
    let data;
    if (order) {
      data = await pdfAPI.getClientSheet(client._id, order._id);
    } else {
      data = await pdfAPI.getClientSheet(client._id);
    }

    const { client: clientData, order: orderData, payments } = data.data.data;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPos = 20;

    // Header
    doc.setFontSize(20);
    doc.setFont(undefined, "bold");
    doc.text("OPTIC SHOP MANAGEMENT SYSTEM", pageWidth / 2, yPos, {
      align: "center",
    });
    yPos += 10;

    doc.setFontSize(12);
    doc.setFont(undefined, "normal");
    doc.text("Client Information Sheet", pageWidth / 2, yPos, {
      align: "center",
    });
    yPos += 15;

    // Client Information
    doc.setFontSize(14);
    doc.setFont(undefined, "bold");
    doc.text("CLIENT INFORMATION", 20, yPos);
    yPos += 8;

    doc.setFontSize(10);
    doc.setFont(undefined, "normal");
    doc.text(`Name: ${clientData.fullName}`, 20, yPos);
    yPos += 6;
    doc.text(`Phone: ${clientData.phone}`, 20, yPos);
    yPos += 6;
    if (clientData.email) {
      doc.text(`Email: ${clientData.email}`, 20, yPos);
      yPos += 6;
    }
    doc.text(`Address: ${clientData.address}`, 20, yPos);
    yPos += 6;
    doc.text(`Age: ${clientData.age}`, 20, yPos);
    yPos += 6;
    doc.text(`Gender: ${clientData.gender}`, 20, yPos);
    yPos += 10;

    // Prescription Information
    if (clientData.eyePrescription) {
      const prescription = clientData.eyePrescription;
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("PRESCRIPTION DETAILS", 20, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setFont(undefined, "normal");
      doc.text("Right Eye:", 20, yPos);
      yPos += 6;
      doc.text(`  Sphere: ${prescription.rightEyeSphere}`, 30, yPos);
      yPos += 6;
      doc.text(`  Cylinder: ${prescription.rightEyeCylinder}`, 30, yPos);
      yPos += 6;
      doc.text(`  Axis: ${prescription.rightEyeAxis}°`, 30, yPos);
      yPos += 8;

      doc.text("Left Eye:", 20, yPos);
      yPos += 6;
      doc.text(`  Sphere: ${prescription.leftEyeSphere}`, 30, yPos);
      yPos += 6;
      doc.text(`  Cylinder: ${prescription.leftEyeCylinder}`, 30, yPos);
      yPos += 6;
      doc.text(`  Axis: ${prescription.leftEyeAxis}°`, 30, yPos);
      yPos += 8;

      doc.text(
        `Pupillary Distance: ${prescription.pupillaryDistance}mm`,
        20,
        yPos
      );
      yPos += 6;
      doc.text(`Doctor: ${prescription.doctorName}`, 20, yPos);
      yPos += 6;
      doc.text(
        `Date Issued: ${new Date(
          prescription.dateIssued
        ).toLocaleDateString()}`,
        20,
        yPos
      );
      yPos += 10;
    }

    // Order Information
    if (orderData) {
      if (yPos > pageHeight - 60) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("ORDER DETAILS", 20, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setFont(undefined, "normal");
      doc.text(
        `Order Date: ${new Date(orderData.dateCreated).toLocaleDateString()}`,
        20,
        yPos
      );
      yPos += 8;

      doc.setFont(undefined, "bold");
      doc.text("Products:", 20, yPos);
      yPos += 6;

      doc.setFont(undefined, "normal");
      orderData.products.forEach((item) => {
        const product = item.productId;
        if (yPos > pageHeight - 30) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(
          `- ${product.name} (${product.brand}) - Qty: ${item.quantity} - $${product.price}`,
          25,
          yPos
        );
        yPos += 6;
      });

      yPos += 4;
      doc.setFont(undefined, "bold");
      doc.text(`Total Price: $${orderData.totalPrice.toFixed(2)}`, 20, yPos);
      yPos += 6;
      doc.setFont(undefined, "normal");
      doc.text(
        `Payment Status: ${orderData.paymentStatus.toUpperCase()}`,
        20,
        yPos
      );
      yPos += 10;
    }

    // Payment Information
    if (payments && payments.length > 0) {
      if (yPos > pageHeight - 50) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("PAYMENT HISTORY", 20, yPos);
      yPos += 8;

      doc.setFontSize(10);
      doc.setFont(undefined, "normal");
      payments.forEach((payment) => {
        if (yPos > pageHeight - 30) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(
          `- $${payment.amount.toFixed(2)} (${payment.method}) - ${new Date(
            payment.datePaid
          ).toLocaleDateString()}`,
          20,
          yPos
        );
        yPos += 6;
      });
    }

    // Footer
    const footerY = pageHeight - 10;
    doc.setFontSize(8);
    doc.text(
      `Generated on ${new Date().toLocaleString()}`,
      pageWidth / 2,
      footerY,
      { align: "center" }
    );

    doc.save(`Client_${clientData.fullName}_${Date.now()}.pdf`);
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
};
