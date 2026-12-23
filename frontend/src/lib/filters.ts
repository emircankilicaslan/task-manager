import type { TaskFilters } from '@/types';

/**
 * Süzgeç değişikliğini, o anki (en güncel) süzgeçlerin üzerine uygular ve ilk sayfaya döner.
 * setFilters(prev => mergeFilters(prev, ...)) biçiminde kullanılır; böylece gecikmeli (debounce) arama,
 * arada seçilen durum/öncelik süzgecini eski değerlerle ezmez.
 */
export function mergeFilters(prev: TaskFilters, patch: Partial<TaskFilters>): TaskFilters {
  return { ...prev, ...patch, page: 1 };
}
