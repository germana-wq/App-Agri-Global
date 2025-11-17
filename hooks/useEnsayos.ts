
import { useState, useEffect, useCallback } from 'react';
import { Ensayo } from '../types';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export const useEnsayos = () => {
    const [ensayos, setEnsayos] = useState<Ensayo[]>([]);
    const { user } = useAuth();

    const fetchEnsayos = useCallback(async () => {
        if (user) {
            const response = await api.get('/ensayos');
            setEnsayos(response.data);
        }
    }, [user]);

    useEffect(() => {
        fetchEnsayos();
    }, [fetchEnsayos]);

    const getEnsayoById = useCallback((id: string) => {
        return ensayos.find(e => e.id === id);
    }, [ensayos]);
    
    const addEnsayo = useCallback(async (ensayoData: Pick<Ensayo, 'campaign' | 'region' | 'country' | 'crop' | 'name'>) => {
        const response = await api.post('/ensayos', ensayoData);
        setEnsayos(prev => [...prev, response.data]);
    }, []);

    const updateEnsayo = useCallback(async (ensayoId: string, updatedData: Partial<Pick<Ensayo, 'campaign' | 'region' | 'country' | 'crop' | 'name'>>) => {
        const response = await api.put(`/ensayos/${ensayoId}`, updatedData);
        setEnsayos(prev => prev.map(e => e.id === ensayoId ? response.data : e));
    }, []);

    const deleteEnsayo = useCallback(async (ensayoId: string) => {
        await api.delete(`/ensayos/${ensayoId}`);
        setEnsayos(prev => prev.filter(e => e.id !== ensayoId));
    }, []);

    return {
        ensayos,
        getEnsayoById,
        addEnsayo,
        updateEnsayo,
        deleteEnsayo,
        fetchEnsayos
    };
};
