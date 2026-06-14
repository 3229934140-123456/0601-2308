export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString('zh-CN');
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    '待受理': 'bg-amber-100 text-amber-700',
    '办理中': 'bg-blue-100 text-blue-700',
    '已完成': 'bg-green-100 text-green-700',
    '已驳回': 'bg-red-100 text-red-700',
    '进行中': 'bg-blue-100 text-blue-700',
  };
  return colorMap[status] || 'bg-gray-100 text-gray-700';
};

export const getPriorityColor = (priority: string): string => {
  const colorMap: Record<string, string> = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-amber-100 text-amber-700',
    low: 'bg-green-100 text-green-700',
  };
  return colorMap[priority] || 'bg-gray-100 text-gray-700';
};

export const getPriorityText = (priority: string): string => {
  const textMap: Record<string, string> = {
    high: '高',
    medium: '中',
    low: '低',
  };
  return textMap[priority] || priority;
};

export const exportToCSV = (data: Record<string, unknown>[], filename: string) => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((header) => {
        const value = row[header];
        const str = value?.toString() || '';
        return `"${str.replace(/"/g, '""')}"`;
      }).join(',')
    ),
  ].join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};
