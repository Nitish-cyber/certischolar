// src/services/reportService.js
// Service for generating printable institutional dossiers, audit reports, and CSV downloads

import { storageService } from './storageService';

export const reportService = {
  getReports() {
    return storageService.get('REPORTS') || [];
  },

  getReportById(id) {
    const reports = this.getReports();
    return reports.find(r => r.id === id) || reports[0];
  },

  exportCSV(reportId) {
    const report = this.getReportById(reportId);
    const rows = [
      ['Metric', 'Value'],
      ['Report Title', report.title],
      ['Report Type', report.type],
      ['Generated Date', new Date().toLocaleDateString()],
      ['Student / Scope', report.studentName || report.period || 'Institutional Cohort'],
      ...Object.entries(report.metrics || {}).map(([k, v]) => [k, String(v)])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${report.id}_${report.type.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
