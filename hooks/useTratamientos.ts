
import { useState, useCallback } from 'react';
import { Tratamiento } from '../types';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export const useTratamientos = (ensayoId: string) => {
    const [tratamientos, setTratamientos] = useState<Tratamiento[]>([]);
    const { user } = useAuth();

    const fetchTratamientos = useCallback(async () => {
        if (user && ensayoId) {
            const response = await api.get(`/tratamientos/ensayo/${ensayoId}`);
            setTratamientos(response.data);
        }
    }, [user, ensayoId]);

    const addTratamiento = useCallback(async (tratamientoData: Pick<Tratamiento, 'name' | 'dose' | 'application_moment'>) => {
        const response = await api.post(`/tratamientos/ensayo/${ensayoId}`, tratamientoData);
        setTratamientos(prev => [...prev, response.data]);
        return response.data;
    }, [ensayoId]);

    const updateTratamiento = useCallback(async (tratamientoId: string, updatedData: Partial<Pick<Tratamiento, 'name' | 'dose' | 'application_moment'>>) => {
        const response = await api.put(`/tratamientos/${tratamientoId}`, updatedData);
        setTratamientos(prev => prev.map(t => (t.id === tratamientoId ? response.data : t)));
        return response.data;
    }, []);

    const deleteTratamiento = useCallback(async (tratamientoId: string) => {
        await api.delete(`/tratamientos/${tratamientoId}`);
        setTratamientos(prev => prev.filter(t => t.id !== tratamientoId));
    }, []);

    return {
        tratamientos,
        fetchTratamientos,
        addTratamiento,
        updateTratamiento,
        deleteTratamiento
    };
};
