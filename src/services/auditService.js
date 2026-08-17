// src/services/auditService.js
// Service for querying and appending immutable audit events

import { storageService } from './storageService';

export const auditService = {
  getLogs(filter = {}) {
    const logs = storageService.get('AUDIT_LOGS') || [];
    return logs.filter(log => {
      if (filter.targetId && log.targetId !== filter.targetId) return false;
      if (filter.targetType && log.targetType !== filter.targetType) return false;
      if (filter.role && log.role !== filter.role) return false;
      if (filter.action && !log.action.toLowerCase().includes(filter.action.toLowerCase())) return false;
      if (filter.search) {
        const q = filter.search.toLowerCase();
        return (
          log.actor.toLowerCase().includes(q) ||
          log.action.toLowerCase().includes(q) ||
          log.details.toLowerCase().includes(q) ||
          (log.targetId && log.targetId.toLowerCase().includes(q))
        );
      }
      return true;
    });
  },

  addLog({ actor, role, action, targetType, targetId, details, diff = null, status = 'Success' }) {
    const logs = storageService.get('AUDIT_LOGS') || [];
    const newLog = {
      id: `AUD-2026-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString(),
      actor: actor || 'Current User',
      role: role || storageService.getCurrentRole(),
      action,
      targetType,
      targetId,
      details,
      diff,
      status,
      hash: 'sha256:' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    };

    const updated = [newLog, ...logs];
    storageService.set('AUDIT_LOGS', updated);

    // Also dispatch custom event for instant UI reactivity
    window.dispatchEvent(new CustomEvent('certischolar:audit_updated', { detail: newLog }));
    return newLog;
  }
};
