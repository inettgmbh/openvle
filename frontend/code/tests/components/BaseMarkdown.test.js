import { flushPromises, mount } from '@vue/test-utils'
import { beforeAll, describe, expect, it } from 'vitest'

import BaseMarkdown from '@/components/BaseMarkdown.vue'

// jsdom has no layout; CodeMirror in edit mode measures text ranges
beforeAll(() => {
  Range.prototype.getClientRects ??= () => []
  Range.prototype.getBoundingClientRect ??= () => new DOMRect()
})

const HOSTILE_MARKDOWN = [
  'Description <img src="x" onerror="alert(1)">',
  '',
  '```x"><details/open/ontoggle=alert(2)>',
  'SAFE',
  '```',
].join('\n')

describe('BaseMarkdown', () => {
  it.each(['view', 'edit'])(
    'renders no event handler from the markdown source in %s mode',
    async (action) => {
      const wrapper = mount(BaseMarkdown, {
        props: { modelValue: HOSTILE_MARKDOWN, action },
        attachTo: document.body,
      })
      await flushPromises()

      const preview = document.body.querySelector('.md-editor-preview')
      expect(preview?.textContent).toContain('Description')
      expect(preview.querySelectorAll('[onerror], [ontoggle]')).toHaveLength(0)
      expect(preview.querySelector('[rn-wrapper]')).not.toBeNull()
      wrapper.unmount()
    },
  )
})
