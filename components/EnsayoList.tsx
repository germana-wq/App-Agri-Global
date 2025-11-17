
import React from 'react';
import { Ensayo } from '../types';

interface EnsayoListProps {
  ensayos: Ensayo[];
  onSelectEnsayo: (ensayo: Ensayo) => void;
}

const EnsayoList: React.FC<EnsayoListProps> = ({ ensayos, onSelectEnsayo }) => {

  if (ensayos.length === 0) {
    return <div className="text-center py-8 text-gray-500">No se encontraron ensayos.</div>
  }

  return (
    <div className="flex flex-col">
      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Campaña</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Cultivo</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">País</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Región</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {ensayos.map((ensayo) => (
                  <tr key={ensayo.id} onClick={() => onSelectEnsayo(ensayo)} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {ensayo.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">{ensayo.campaign}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">{ensayo.crop}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">{ensayo.country}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{ensayo.region}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnsayoList;
