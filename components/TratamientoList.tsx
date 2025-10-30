
import React from 'react';
import { Tratamiento } from '../types';

interface TratamientoListProps {
  tratamientos: Tratamiento[];
}

const TratamientoList: React.FC<TratamientoListProps> = ({ tratamientos }) => {
  if (tratamientos.length === 0) {
    return <div className="text-center py-8 text-gray-500">No hay tratamientos registrados para este ensayo.</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Dosis</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Momento de Aplicación</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tratamientos.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {t.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                {t.dose}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">{t.application_moment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TratamientoList;
