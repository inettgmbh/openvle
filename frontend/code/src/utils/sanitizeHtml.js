import DOMPurify from 'dompurify'

// Besides scripts and event handlers, <style>, inline styles and forms would
// still let user-authored markdown restyle the page or send input to another
// host. rn-wrapper carries md-editor-v3's code line numbers.
const CONFIG = {
  FORBID_TAGS: ['style', 'form'],
  FORBID_ATTR: ['style'],
  ADD_ATTR: ['rn-wrapper'],
}

export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html ?? '', CONFIG)
}
