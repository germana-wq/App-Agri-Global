
import React, { useState } from 'react';
import { Tratamiento } from '../types';
import { useTratamientos } from '../hooks/useTratamientos';
import Modal from './Modal';

interface TratamientoFormProps {
  ensayoId: string;
  tratamientoToEdit?: Tratamiento | null;
  onClose: () => void;
}

const TratamientoForm: React.FC<TratamientoFormProps> = ({ ensayoId, tratamientoToEdit, onClose }) => {
  const { addTratamiento, updateTratamiento } = useTratamientos(ensayoId);
  const [formData, setFormData] = useState({
    name: tratamientoToEdit?.name || '',
    dose: tratamientoToEdit?.dose || '',
    application_moment: tratamientoToEdit?.application_moment || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.dose || !formData.application_moment) {
      alert('Por favor, complete todos los campos.');
      return;
    }

    if (tratamientoToEdit) {
      await updateTratamiento(tratamientoToEdit.id, formData);
    } else {
      await addTratamiento(formData);
    }
    onClose();
  };

  const renderField = (label: string, name: keyof typeof formData, type: string) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} id={name} name={name} value={formData[name]} onChange={handleChange} className="mt-1 focus:ring-[#53a65e] focus:border-[#53a65e] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
    </div>
  );

  return (
    <Modal title={tratamientoToEdit ? 'Editar Tratamiento' : 'Añadir Tratamiento'} onClose={onClose}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div className="sm:col-span-2">{renderField('Nombre', 'name', 'text')}</div>
                {renderField('Dosis', 'dose', 'text')}
                {renderField('Momento de Aplicación', 'application_moment', 'text')}
            </div>
             <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse -mx-6 -mb-4">
                <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#53a65e] text-base font-medium text-white hover:bg-[#43884d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e] sm:ml-3 sm:w-auto sm:text-sm">
                    Guardar Tratamiento
                </button>
                <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                    Cancelar
                </button>
            </div>
        </form>
    </Modal>
  );
};

export default TratamientoForm;
