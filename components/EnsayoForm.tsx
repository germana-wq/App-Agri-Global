
import React, { useState, useEffect } from 'react';
import { Ensayo } from '../types';
import { useEnsayos } from '../hooks/useEnsayos';
import Modal from './Modal';

interface EnsayoFormProps {
  ensayoToEdit?: Ensayo | null;
  onClose: () => void;
}

const EnsayoForm: React.FC<EnsayoFormProps> = ({ ensayoToEdit, onClose }) => {
  const { addEnsayo, updateEnsayo } = useEnsayos();

  const [formData, setFormData] = useState({
    campaign: '',
    region: '',
    country: '',
    crop: '',
    name: '',
  });

  useEffect(() => {
    if (ensayoToEdit) {
      setFormData({
        campaign: ensayoToEdit.campaign,
        region: ensayoToEdit.region,
        country: ensayoToEdit.country,
        crop: ensayoToEdit.crop,
        name: ensayoToEdit.name,
      });
    }
  }, [ensayoToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.campaign || !formData.region || !formData.country || !formData.crop || !formData.name) {
      alert('Por favor, complete todos los campos obligatorios.');
      return;
    }
    
    if (ensayoToEdit) {
      await updateEnsayo(ensayoToEdit.id, formData);
    } else {
      await addEnsayo(formData);
    }
    onClose();
  };

  const renderField = (label: string, name: keyof typeof formData, type: string, required = false) => (
      <div>
          <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label} {required && '*'}</label>
          <input type={type} id={name} name={name} value={String(formData[name] || '')} onChange={handleChange} required={required} className="mt-1 focus:ring-[#53a65e] focus:border-[#53a65e] block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
      </div>
  );

  return (
    <Modal title={ensayoToEdit ? 'Editar Ensayo' : 'Nuevo Ensayo'} onClose={onClose}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                {renderField('Campaña', 'campaign', 'text', true)}
                {renderField('Región', 'region', 'text', true)}
                {renderField('País', 'country', 'text', true)}
                {renderField('Cultivo', 'crop', 'text', true)}
                <div className="sm:col-span-2">{renderField('Nombre', 'name', 'text', true)}</div>
            </div>

             <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse -mx-6 -mb-4 sticky bottom-0">
                <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-[#53a65e] text-base font-medium text-white hover:bg-[#43884d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e] sm:ml-3 sm:w-auto sm:text-sm">
                    Guardar
                </button>
                <button type="button" onClick={onClose} className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                    Cancelar
                </button>
            </div>
        </form>
    </Modal>
  );
};

export default EnsayoForm;
