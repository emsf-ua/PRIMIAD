import { mount } from '@vue/test-utils';
import { describe, expect, test, vi } from 'vitest';

import HomePage from '@/views/HomePage.vue';

describe('HomePage.vue', () => {
  test('renders home with the 3 options', () => {
    const navigate = vi.fn();
    const wrapper = mount(HomePage, {
      global: { provide: { navManager: { canGoBack: vi.fn(), navigate, handleNavigateBack: vi.fn() } } },
    });
    expect(wrapper.text()).toMatch('¿Qué necesitas?');
    expect(wrapper.findAll('button.option')).toHaveLength(3);
  });
});
