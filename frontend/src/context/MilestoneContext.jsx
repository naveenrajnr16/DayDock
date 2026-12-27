import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const MilestoneContext = createContext();

export function MilestoneProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const toast = useToast();

  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMilestones = useCallback(async () => {
    if (!isAuthenticated) {
      setMilestones([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await api.getMilestones();
      setMilestones(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchMilestones();
  }, [fetchMilestones]);

  const addMilestone = useCallback(
    async (milestonePayload) => {
      const created = await api.createMilestone(milestonePayload);
      setMilestones((prev) => [...prev, created]);
      toast.success('Milestone created');
      return created;
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const updateMilestone = useCallback(
    async (id, milestonePayload) => {
      const updated = await api.updateMilestone(id, milestonePayload);
      setMilestones((prev) => prev.map((m) => (m.id === id ? updated : m)));
      toast.success('Milestone updated');
      return updated;
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const deleteMilestone = useCallback(
    async (id) => {
      await api.deleteMilestone(id);
      setMilestones((prev) => prev.filter((m) => m.id !== id));
      toast.success('Milestone deleted');
    },
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  return (
    <MilestoneContext.Provider
      value={{
        milestones,
        loading,
        error,
        fetchMilestones,
        addMilestone,
        updateMilestone,
        deleteMilestone,
      }}
    >
      {children}
    </MilestoneContext.Provider>
  );
}

export function useMilestones() {
  const context = useContext(MilestoneContext);
  if (!context) {
    throw new Error('useMilestones must be used within a MilestoneProvider');
  }
  return context;
}
