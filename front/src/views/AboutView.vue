<script setup>
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>

<template>
  <div class="about">
    <el-card shadow="never">
      <template #header>
        <span>Pinia 状态管理示例</span>
      </template>
      <p>计数：{{ counter.count }}</p>
      <el-button type="primary" @click="counter.increment()">+1</el-button>
    </el-card>
  </div>
</template>

<style scoped>
.about {
  max-width: 960px;
  margin: 0 auto;
}
</style>
