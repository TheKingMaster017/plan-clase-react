jsx
import React from 'react';
const Selectores = ({ plan, setPlan, opciones }) => {
 const handleSelectorChange = (campo, valor) => {
 setPlan(prev => ({ ...prev, [campo]: valor }));
 };
 return (
 <div className="selectores-container">
 <div className="form-group">
 <label>Curso:</label>
 <select
 value={plan.curso}
 onChange={(e) => handleSelectorChange('curso', e.target.value)}
 >
 <option value="">Seleccionar curso</option>
 {opciones.cursos.map((curso, index) => (
 <option key={index} value={curso}>{curso}</option>
 ))}
 </select>
 </div>
 <div className="form-group">
 <label>Tema:</label>
 <select
 value={plan.tema}
 onChange={(e) => handleSelectorChange('tema', e.target.value)}
 >
 <option value="">Seleccionar tema</option>
 {opciones.temas.map((tema, index) => (
 <option key={index} value={tema}>{tema}</option>
 ))}
 </select>
 </div>
 </div>
 );
};
export default Selectores; 