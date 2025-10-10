// PlanDeClases.jsx (Con lógica PDF integrada)

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf'; 

function PlanDeClases() {
  const [clases, setClases] = useState([
    {
      id: 1,
      docente: "Rony Barahona",
      curso: "TIC II",
      tema: "Introducción a React",
      fecha: "09/10/2025",
      logros: "Comprender los conceptos básicos de React",
      recursos: "Computadora, proyector, conexión a Internet",
      estrategiasDidacticas: "Demostraciones, ejemplos prácticos",
      estrategiasAprendizaje: "Trabajo en equipo, resolución de problemas",
      estrategiasEvaluacion: "Cuestionario y práctica guiada",
      duracion: "2 horas",
    },
  ]);

  const [nuevaClase, setNuevaClase] = useState({
    docente: "",
    curso: "",
    tema: "",
    fecha: "",
    logros: "",
    recursos: "",
    estrategiasDidacticas: "",
    estrategiasAprendizaje: "",
    estrategiasEvaluacion: "",
    duracion: "",
  });

  // Referencia para capturar el contenedor de la lista de clases para el PDF
  const listaRef = useRef(null); 

  const agregarClase = () => {
    const camposLlenos = Object.values(nuevaClase).every((v) => v.trim() !== "");
    if (camposLlenos) {
      setClases([...clases, { ...nuevaClase, id: Date.now() }]);
      setNuevaClase({
        docente: "",
        curso: "",
        tema: "",
        fecha: "",
        logros: "",
        recursos: "",
        estrategiasDidacticas: "",
        estrategiasAprendizaje: "",
        estrategiasEvaluacion: "",
        duracion: "",
      });
    } else {
      alert("Por favor llena todos los campos antes de agregar la clase.");
    }
  };

  const eliminarClase = (id) => {
    setClases(clases.filter((clase) => clase.id !== id));
  };
  
  // Función para generar el PDF de toda la lista
  const generarPDFDeLaLista = async () => {
    if (!listaRef.current) return;
    
    const element = listaRef.current;
    
    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width; 

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`lista-clases-completa.pdf`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const formVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  const classItemVariants = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: 100, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      className="plan-clases"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="titulo"
        style={{
          textAlign: "center",
          color: "#1f3c88",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Planificador de Clases
      </motion.h2>

      <motion.div
        className="formulario"
        variants={formVariants}
        style={{
          background: "#f9f9f9",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "30px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ color: "#1f3c88", marginBottom: "10px" }}>Agregar Nueva Clase</h3>

        <div className="celda-datos" style={{ marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Nombre del docente"
            value={nuevaClase.docente}
            onChange={(e) => setNuevaClase({ ...nuevaClase, docente: e.target.value })}
          />
          <input
            type="text"
            placeholder="Curso"
            value={nuevaClase.curso}
            onChange={(e) => setNuevaClase({ ...nuevaClase, curso: e.target.value })}
          />
          <input
            type="text"
            placeholder="Tema"
            value={nuevaClase.tema}
            onChange={(e) => setNuevaClase({ ...nuevaClase, tema: e.target.value })}
          />
          <input
            type="date"
            placeholder="Fecha"
            value={nuevaClase.fecha}
            onChange={(e) => setNuevaClase({ ...nuevaClase, fecha: e.target.value })}
          />
        </div>

        <div className="celda" style={{ marginBottom: "10px" }}>
          <textarea
            placeholder="Logros a alcanzar"
            value={nuevaClase.logros}
            onChange={(e) => setNuevaClase({ ...nuevaClase, logros: e.target.value })}
          />
        </div>

        <div className="celda" style={{ marginBottom: "10px" }}>
          <textarea
            placeholder="Recursos"
            value={nuevaClase.recursos}
            onChange={(e) => setNuevaClase({ ...nuevaClase, recursos: e.target.value })}
          />
        </div>

        <div className="celda" style={{ marginBottom: "10px" }}>
          <textarea
            placeholder="Estrategias Didácticas"
            value={nuevaClase.estrategiasDidacticas}
            onChange={(e) => setNuevaClase({ ...nuevaClase, estrategiasDidacticas: e.target.value })}
          />
          <textarea
            placeholder="Estrategias de Aprendizaje"
            value={nuevaClase.estrategiasAprendizaje}
            onChange={(e) => setNuevaClase({ ...nuevaClase, estrategiasAprendizaje: e.target.value })}
          />
          <textarea
            placeholder="Estrategias de Evaluación"
            value={nuevaClase.estrategiasEvaluacion}
            onChange={(e) => setNuevaClase({ ...nuevaClase, estrategiasEvaluacion: e.target.value })}
          />
        </div>

        <div className="celda" style={{ marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Duración de la clase"
            value={nuevaClase.duracion}
            onChange={(e) => setNuevaClase({ ...nuevaClase, duracion: e.target.value })}
          />
        </div>

        <motion.button
          onClick={agregarClase}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            backgroundColor: "#1f3c88",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Agregar Clase
        </motion.button>
      </motion.div>

      <div className="lista-clases" ref={listaRef}> 
        <h3 style={{ color: "#1f3c88", marginBottom: "15px" }}>Clases Programadas</h3>
        
        {/* Botón de Descarga PDF de la Lista Completa */}
        <motion.button
            onClick={generarPDFDeLaLista}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ 
                backgroundColor: "#881f3c", 
                color: "white", 
                border: "none", 
                padding: "10px 20px", 
                borderRadius: "8px", 
                cursor: "pointer",
                marginBottom: "20px",
            }}
        >
            Descargar Lista Completa (PDF) 📄
        </motion.button>
        
        <AnimatePresence>
          {clases.map((clase) => (
            <motion.div
              key={clase.id}
              className="clase-item"
              variants={classItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              style={{
                background: "#fff",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
                boxShadow: "0px 2px 10px rgba(0,0,0,0.05)",
              }}
            >
              <h4 style={{ color: "#1f3c88" }}>{clase.tema}</h4>
              <p><strong>Docente:</strong> {clase.docente}</p>
              <p><strong>Curso:</strong> {clase.curso}</p>
              <p><strong>Fecha:</strong> {clase.fecha}</p>
              <p><strong>Logros:</strong> {clase.logros}</p>
              <p><strong>Recursos:</strong> {clase.recursos}</p>
              <p><strong>Estrategias Didácticas:</strong> {clase.estrategiasDidacticas}</p>
              <p><strong>Estrategias de Aprendizaje:</strong> {clase.estrategiasAprendizaje}</p>
              <p><strong>Estrategias de Evaluación:</strong> {clase.estrategiasEvaluacion}</p>
              <p><strong>Duración:</strong> {clase.duracion}</p>
              <motion.button
                onClick={() => eliminarClase(clase.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Eliminar
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {clases.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ textAlign: "center", marginTop: "20px", color: "#777" }}
          >
            No hay clases programadas. ¡Agrega una!
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}

export default PlanDeClases; 