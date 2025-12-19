<script lang="ts" setup>
</script>

<template>
  <div class="flex flex-col gap-4">
    <h1 class="text-3xl font-bold">Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <template #title>Total Users</template>
        <template #content>500</template>
      </Card>
      <Card>
        <template #title>Revenue</template>
        <template #content>$12,000</template>
      </Card>
    </div>
  </div>
</template>
