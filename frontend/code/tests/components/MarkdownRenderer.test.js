import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import MarkdownRenderer from '@/components/MarkdownRenderer.vue'

describe('MarkdownRenderer', () => {
  it('renders markdown as HTML', () => {
    const wrapper = mount(MarkdownRenderer, {
      props: { markdownText: '**bold** text' },
    })
    expect(wrapper.html()).toContain('<strong>bold</strong>')
  })

  it('does not render executable markup from the markdown source', () => {
    const wrapper = mount(MarkdownRenderer, {
      props: {
        markdownText:
          'Text <img src="x" onerror="alert(1)"> <script>alert(2)</script> ' +
          '[link](javascript:alert(3))',
      },
    })
    const html = wrapper.html()
    expect(html).not.toContain('onerror')
    expect(html).not.toContain('<script')
    expect(html).not.toContain('javascript:')
    expect(html).toContain('Text')
  })

  it('renders nothing once the text is cleared', async () => {
    const wrapper = mount(MarkdownRenderer, {
      props: { markdownText: 'first' },
    })
    await wrapper.setProps({ markdownText: '' })
    expect(wrapper.text()).toBe('')
  })
})
