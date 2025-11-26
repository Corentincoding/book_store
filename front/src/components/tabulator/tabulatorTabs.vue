<template>
  <div class="text-sm font-medium text-center text-body border-b border-default w-full block">
    <ul class="flex flex-nowrap space-x-2 overflow-x-auto">
      <li v-for="table in tables" :key="table">
        <button
          type="button"
          @click="$emit('update:modelValue', table)"
          :class="[
            'inline-block p-4 border-b rounded-t-base transition-colors whitespace-nowrap',
            table === modelValue
              ? 'text-fg-brand border-brand'
              : 'border-transparent hover:text-fg-brand hover:border-brand'
          ]"
        >
          {{ table }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  tables: string[],
  modelValue: string,
}>();

defineEmits(["update:modelValue"]);
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 8px;
}
.tab {
  padding: 6px 12px;
  border: 1px solid #ccc;
  cursor: pointer;
  background-color: #f4f4f4;
  border-radius: 4px;
}
.tab.active {
  background-color: #d0d0ff;
  border-color: #888;
}
</style>
