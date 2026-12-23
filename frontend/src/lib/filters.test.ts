import { describe, expect, it } from 'vitest';
import { mergeFilters } from './filters';

describe('mergeFilters', () => {
  it('yeni değeri uygular ve ilk sayfaya döner', () => {
    expect(mergeFilters({ page: 3, status: 'todo' }, { priority: 'high' })).toEqual({
      page: 1,
      status: 'todo',
      priority: 'high',
    });
  });

  it('gecikmeli arama, arada seçilen durum süzgecini ezmez', () => {
    // Kullanıcı "ab" yazar (400 ms bekleme başlar), bu sırada durumu "done" seçer; zamanlayıcı sonra çalışır.
    let state = mergeFilters({ page: 1 }, {});
    state = mergeFilters(state, { status: 'done' });
    state = mergeFilters(state, { search: 'ab' });
    expect(state).toEqual({ page: 1, status: 'done', search: 'ab' });
  });
});
