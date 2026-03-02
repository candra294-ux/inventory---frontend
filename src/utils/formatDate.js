import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (dateString, pattern = 'dd MMMM yyyy') => {
  if (!dateString) return '-';
  return format(new Date(dateString), pattern, { locale: id });
};