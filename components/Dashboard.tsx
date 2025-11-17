
import React, { useState, useMemo, useCallback } from 'react';
import { useEnsayos } from '../hooks/useEnsayos';
import { Ensayo } from '../types';
import EnsayoList from './EnsayoList';
import { PlusIcon, SearchIcon, ExportIcon } from './Icons';
import { useNavigate } from 'react-router-dom';

import EnsayoForm from './EnsayoForm';

const Dashboard: React.FC = () => {
  const { ensayos } = useEnsayos();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const [isEnsayoFormOpen, setIsEnsayoFormOpen] = useState(false);
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [cropFilter, setCropFilter] = useState('all');

  const uniqueCampaigns = useMemo(() => {
    const campaigns = new Set(ensayos.map(e => e.campaign));
    return Array.from(campaigns).sort((a, b) => b.localeCompare(a));
  }, [ensayos]);

  const uniqueRegions = useMemo(() => {
    const regions = new Set(ensayos.map(e => e.region));
    return Array.from(regions).sort();
  }, [ensayos]);

  const uniqueCrops = useMemo(() => {
    const crops = new Set(ensayos.map(e => e.crop));
    return Array.from(crops).sort();
  }, [ensayos]);

  const filteredEnsayos = useMemo(() => {
    return ensayos
      .filter(ensayo => campaignFilter === 'all' || ensayo.campaign === campaignFilter)
      .filter(ensayo => regionFilter === 'all' || ensayo.region === regionFilter)
      .filter(ensayo => cropFilter === 'all' || ensayo.crop === cropFilter)
      .filter(ensayo => {
        if (!searchTerm) return true;
        const lowercasedFilter = searchTerm.toLowerCase();
        return (
          ensayo.name.toLowerCase().includes(lowercasedFilter) ||
          ensayo.campaign.toLowerCase().includes(lowercasedFilter) ||
          ensayo.region.toLowerCase().includes(lowercasedFilter) ||
          ensayo.country.toLowerCase().includes(lowercasedFilter) ||
          ensayo.crop.toLowerCase().includes(lowercasedFilter)
        );
      });
  }, [ensayos, searchTerm, campaignFilter, regionFilter, cropFilter]);

  const handleExportCSV = useCallback(() => {
    if (filteredEnsayos.length === 0) {
      alert("No hay ensayos para exportar.");
      return;
    }

    const headers = ["id", "campaign", "region", "country", "crop", "name"];
    
    const escapeCSV = (value: any): string => {
        if (value === null || value === undefined) {
            return '';
        }
        const stringValue = String(value);
        if (stringValue.includes(',')) {
            return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
    };

    const csvRows = [
      headers.join(','),
      ...filteredEnsayos.map(ensayo => 
        headers.map(header => escapeCSV(ensayo[header as keyof Ensayo])).join(',')
      )
    ];

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    const date = new Date().toISOString().slice(0, 10);
    link.setAttribute("download", `ensayos_${date}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [filteredEnsayos]);

  const handleSelectEnsayo = (ensayo: Ensayo) => {
    navigate(`/ensayo/${ensayo.id}`);
  };

  const StatCard: React.FC<{ title: string; value: string | number; color: string }> = ({ title, value, color }) => (
    <div className={`bg-white p-4 rounded-lg shadow`}>
        <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
        <p className={`mt-1 text-3xl font-semibold ${color}`}>{value}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="md:flex md:items-center md:justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Panel de Control
          </h2>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4 space-x-2">
            <button
                onClick={handleExportCSV}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e]"
            >
                <ExportIcon className="w-5 h-5 mr-2"/>
                Exportar a CSV
            </button>
          <button
            onClick={() => setIsEnsayoFormOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#53a65e] hover:bg-[#43884d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#53a65e]"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Nuevo Ensayo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <StatCard title="Total Ensayos" value={ensayos.length} color="text-[#153f38]" />
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium leading-6 text-gray-900">Todos los Ensayos</h3>
        <div className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label htmlFor="campaign-filter" className="block text-sm font-medium text-gray-700">Campaña</label>
              <select
                id="campaign-filter"
                name="campaign-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-[#53a65e] focus:border-[#53a65e] sm:text-sm rounded-md"
                value={campaignFilter}
                onChange={e => setCampaignFilter(e.target.value)}
              >
                <option value="all">Todas</option>
                {uniqueCampaigns.map(campaign => <option key={campaign} value={campaign}>{campaign}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="region-filter" className="block text-sm font-medium text-gray-700">Región</label>
              <select
                id="region-filter"
                name="region-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-[#53a65e] focus:border-[#53a65e] sm:text-sm rounded-md"
                value={regionFilter}
                onChange={e => setRegionFilter(e.target.value)}
              >
                <option value="all">Todas</option>
                {uniqueRegions.map(region => <option key={region} value={region}>{region}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="crop-filter" className="block text-sm font-medium text-gray-700">Cultivo</label>
              <select
                id="crop-filter"
                name="crop-filter"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-[#53a65e] focus:border-[#53a65e] sm:text-sm rounded-md"
                value={cropFilter}
                onChange={e => setCropFilter(e.target.value)}
              >
                <option value="all">Todos</option>
                {uniqueCrops.map(crop => <option key={crop} value={crop}>{crop}</option>)}
              </select>
            </div>
          </div>
          <div className="relative rounded-md shadow-sm mb-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar por nombre, campaña, región, país o cultivo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="focus:ring-[#53a65e] focus:border-[#53a65e] block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
            />
          </div>
          <EnsayoList ensayos={filteredEnsayos} onSelectEnsayo={handleSelectEnsayo} />
        </div>
      </div>
      {isEnsayoFormOpen && <EnsayoForm onClose={() => setIsEnsayoFormOpen(false)} />}
    </div>
  );
};

export default Dashboard;
