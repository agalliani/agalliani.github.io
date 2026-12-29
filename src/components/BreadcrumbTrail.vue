<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

// The visible half of the BreadcrumbList emitted in JSON-LD (see
// composables/useStructuredData). Google asks that the two agree: markup
// describing a hierarchy the page doesn't actually show is a structured-data
// violation, not a shortcut. Both are fed from the same `trail` array in the
// view, so they can't drift.
//
// Semantics matter as much as the pixels here: an ordered list inside a
// labelled <nav> is what tells a screen reader (and a parser) that these links
// are a path, and the last item is the current page — a link to itself, so it
// is rendered as text with aria-current instead. The shadcn-vue primitives
// keep that contract (<nav> / <ol> / aria-current="page"); what they add is the
// separator as its own <li role="presentation">, which is the correct place for
// it. The classes below restore this site's look on top of the defaults.

defineProps<{ items: { name: string; path: string }[] }>()
</script>

<template>
  <Breadcrumb aria-label="Breadcrumb">
    <BreadcrumbList class="m-0 gap-2 p-0 text-[14px] text-ink-faint">
      <template v-for="(item, i) in items" :key="item.path">
        <BreadcrumbSeparator v-if="i > 0" class="text-line-strong"> / </BreadcrumbSeparator>
        <BreadcrumbItem class="min-w-0 gap-2">
          <BreadcrumbLink
            v-if="i < items.length - 1"
            as-child
            class="font-medium no-underline transition-colors hover:text-ink"
          >
            <RouterLink :to="item.path">{{ item.name }}</RouterLink>
          </BreadcrumbLink>
          <!-- Current page: truncated because a post title is a full sentence. -->
          <BreadcrumbPage v-else class="max-w-[min(42ch,60vw)] truncate text-ink-soft">
            {{ item.name }}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </template>
    </BreadcrumbList>
  </Breadcrumb>
</template>
