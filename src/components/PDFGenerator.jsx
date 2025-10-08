import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
const PDFGenerator = ({ plan }) => {
 const planRef = useRef();
 const generarPDF = async () => {
 const element = planRef.current;
 const canvas = await html2canvas(element, { scale: 2 });
 const imgData = canvas.toDataURL('image/png');

 const pdf = new jsPDF('p', 'mm', 'a4');
 const pdfWidth = pdf.internal.pageSize.getWidth();
 const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

 pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
 pdf.save(`plan-clase-${plan.docente || 'docente'}.pdf`);
 };
 return (
 <div className="pdf-section">
 <button onClick={generarPDF} className="pdf-button">
 Descargar PDF
 </button>

 <div ref={planRef} className="plan-pdf">
 <div className="plan-header">
 <h2>NOMBRE DEL COLEGIO</h2>
 <h3>PLAN DE CLASE</h3>
 </div>

 <table className="plan-table">
 <tbody>
 <tr>
 <td><strong>DOCENTE</strong></td>
 <td><strong>CURSO</strong></td>
 <td><strong>TEMA</strong></td>
 <td><strong>FECHA</strong></td>
 </tr>
 <tr>
 <td>{plan.docente || "Nombre y apellido"}</td>
 <td>{plan.curso || "X nivel"}</td>
 <td>{plan.tema || "Tema de la clase"}</td>
 <td>{plan.fecha || "dd/mm/aa"}</td>
 </tr>
 </tbody>
 </table>

 <div className="plan-section">
 <h4>LOGROS</h4>
 <p>{plan.logros || `Son los conocimientos, habilidades, o aptitudes que el
docente espera de los estudiantes, después de haber terminado la clase. Básicamente,
es la enunciación de lo que se desea que aprendan.`}</p>
 </div>

 <div className="plan-section">
 <h4>CONTENIDO</h4>
 <ul>
 {plan.contenidos.map((contenido, index) => (
 <li key={index}>{contenido || "Texto"}</li>
 ))}
 </ul>
 </div>

 <div className="plan-section">
 <h4>ESTRATEGIAS DIDÁCTICAS</h4>
<p>{plan.estrategiasDidacticas || `Se refiere a la metodología que se
empleará para alcanzar los objetivos del plan. Específicamente, es la manera en que el
docente tiene pensado dictar la clase.`}</p>
 </div>

 <div className="plan-section">
 <h4>ESTRATEGIAS DE APRENDIZAJE</h4>
<p>{plan.estrategiasAprendizaje || "Son las actividades que el docente le asignará a sus alumnos para hacer más óptimo y dinámico el proceso de enseñanza."}</p>
 </div>

 <div className="plan-section">
 <h4>ESTRATEGIAS DE EVALUACIÓN</h4>
 <p>{plan.estrategiasEvaluacion || `Son las formas en que se medirá el
rendimiento del estudiante, para saber si ha adquirido o no los conocimientos
compartidos en clase.`}</p>
 </div>

 <div className="plan-section">
 <h4>TIEMPO</h4>
 <p>{plan.tiempo || "X"} horas.</p>
 </div>
 </div>
 </div>
 );
};
export default PDFGenerator;