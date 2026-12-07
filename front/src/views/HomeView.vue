<script setup>
import { ref } from 'vue'

const loading = ref(false)

function handleClick() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1000)
}
</script>

<template>
  <div class="home">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>欢迎使用 Vue 3 + Element Plus</span>
          <el-button type="primary" :loading="loading" @click="handleClick">
            示例按钮
          </el-button>
        </div>
      </template>
      <el-empty description="暂无数据" />
    </el-card>
  </div>
</template>

<style scoped>
.home {
  max-width: 960px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
