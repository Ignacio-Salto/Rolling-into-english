import jsPDF from "jspdf";

export default function CertificateButton({ studentName, courseName }) {
  const generateCertificate = () => {
    const doc = new jsPDF();

    doc.setFontSize(26);
    doc.text("Certificado de Finalización", 105, 40, { align: "center" });

    doc.setFontSize(16);
    doc.text("Academia de Inglés", 105, 60, { align: "center" });

    doc.setFontSize(14);
    doc.text("Otorgado a:", 105, 90, { align: "center" });

    doc.setFontSize(20);
    doc.text(studentName, 105, 105, { align: "center" });

    doc.setFontSize(14);
    doc.text("Por completar el curso:", 105, 125, { align: "center" });

    doc.setFontSize(18);
    doc.text(courseName, 105, 140, { align: "center" });

    doc.setFontSize(12);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 105, 170, {
      align: "center",
    });

    doc.save("certificado.pdf");
  };

  return (
    <button
      onClick={generateCertificate}
      className="bg-green-600 text-white px-4 py-2 rounded mt-6"
    >
      Descargar certificado
    </button>
  );
}
