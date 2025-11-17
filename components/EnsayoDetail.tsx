
import React, { useState, useEffect } from 'react';
import { Ensayo, Tratamiento } from '../types';
import { useTratamientos } from '../hooks/useTratamientos';
import TratamientoList from './TratamientoList';
import TratamientoForm from './TratamientoForm';
import { BackIcon, EditIcon, PlusIcon, TrashIcon } from './Icons';
import Modal from './Modal';
import { useEnsayos } from '../hooks/useEnsayos';
import { useParams, useNavigate } from 'react-router-dom';

const EnsayoDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEnsayoById, deleteEnsayo } = useEnsayos();

  const [ensayo, setEnsayo] = useState<Ensayo | null>(null);
  const { tratamientos, fetchTratamientos } = useTratamientos(id!);

  const [isTratamientoFormOpen, setIsTratamientoFormOpen] = useState(false);
  const [tratamientoToEdit, setTratamientoToEdit] = useState<Tratamiento | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    const foundEnsayo = getEnsayoById(id!);
    if (foundEnsayo) {
      setEnsayo(foundEnsayo);
      fetchTratamientos();
    }
  }, [id, getEnsayoById, fetchTratamientos]);

  const handleEditTratamiento = (tratamiento: Tratamiento) => {
    setTratamientoToEdit(tratamiento);
    setIsTratamientoFormOpen(true);
  };

  const handleCloseTratamientoForm = () => {
    setIsTratamientoFormOpen(false);
    setTratamientoToEdit(null);
  };

  const handleDelete = async () => {
    if (ensayo) {
      await deleteEnsayo(ensayo.id);
      navigate('/');
    }
  };

  const DetailItem: React.FC<{ label: string, value?: React.ReactNode }> = ({ label, value }) => (
    <div>
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900">{value || '-'}</dd>
    </div>
  );

  if (!ensayo) {
    return <div>Loading ensayo...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <button onClick={() => navigate('/')} className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 mb-4">
          <BackIcon className="w-5 h-5 mr-2" />
          Volver al Panel
        </button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
              Detalle del Ensayo
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">{ensayo.name}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => {}} // This should open an edit modal
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e]"
            >
              <EditIcon className="w-5 h-5 mr-2"/>
              Editar Ensayo
            </button>
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <TrashIcon className="w-5 h-5 mr-2"/>
              Eliminar
            </button>
          </div>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-1 p-4 sm:py-5 sm:px-6"><DetailItem label="Campaña" value={ensayo.campaign} /></div>
            <div className="sm:col-span-1 p-4 sm:py-5 sm:px-6"><DetailItem label="Región" value={ensayo.region} /></div>
            <div className="sm:col-span-1 p-4 sm:py-5 sm:px-6"><DetailItem label="País" value={ensayo.country} /></div>
            <div className="sm:col-span-1 p-4 sm:py-5 sm:px-6"><DetailItem label="Cultivo" value={ensayo.crop} /></div>
          </dl>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Tratamientos y Resultados</h3>
            <button
                onClick={() => setIsTratamientoFormOpen(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#53a65e] hover:bg-[#43884d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e]"
            >
                <PlusIcon className="w-5 h-5 mr-2" />
                Añadir Tratamiento
            </button>
        </div>
        <div className="border-t border-gray-200">
          <TratamientoList tratamientos={tratamientos} onEdit={handleEditTratamiento} />
        </div>
      </div>
      {isTratamientoFormOpen && <TratamientoForm ensayoId={ensayo.id} tratamientoToEdit={tratamientoToEdit} onClose={handleCloseTratamientoForm} />}
      {isDeleteModalOpen && (
        <Modal
          title="Eliminar Ensayo"
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
        >
          <p>¿Estás seguro de que quieres eliminar este ensayo? Esta acción no se puede deshacer.</p>
        </Modal>
      )}
    </div>
  );
};

export default EnsayoDetail;
