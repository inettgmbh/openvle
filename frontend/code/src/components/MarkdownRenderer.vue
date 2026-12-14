<script setup>
import { marked } from 'marked'
import { computed } from 'vue'

import { sanitizeHtml } from '@/utils/sanitizeHtml'

const props = defineProps({
  markdownText: {
    type: String,
    required: false,
    default: null,
  },
})

const compiledMarkdown = computed(() =>
  props.markdownText ? sanitizeHtml(marked(props.markdownText)) : '',
)
</script>

<template>
  <div v-if="compiledMarkdown" :innerHTML="compiledMarkdown"></div>
</template>
