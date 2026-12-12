import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('renders the active route through RouterView', () => {
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterView: { template: '<div data-test="route">route content</div>' },
        },
      },
    })

    expect(wrapper.find('[data-test="route"]').exists()).toBe(true)
  })
})
