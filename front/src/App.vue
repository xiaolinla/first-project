<script setup>
import { useRouter } from 'vue-router'
import { RouterView, RouterLink } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { logoutApi } from '@/api/auth'

const router = useRouter()
const authStore = useAuthStore()

async function handleLogout() {
  try {
    // 调后端把 token 加入黑名单使其失效；token 本身无效时忽略错误，本地照常退出
    await logoutApi()
  } catch {
    // ignore
  }
  authStore.clearToken()
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<template>
  <!-- 公开路由（如登录页）独立全屏渲染，不套主布局 -->
  <RouterView v-if="$route.meta.public" />

  <el-container v-else class="layout">
    <el-aside width="220px">
      <div class="logo">项目管理系统</div>
      <el-menu router :default-active="$route.path" class="menu">
        <el-menu-item index="/">
          <el-icon><House /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/about">
          <el-icon><InfoFilled /></el-icon>
          <span>关于</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <RouterLink to="/" class="header-title">Vue 3 + Element Plus</RouterLink>
        <el-button link type="danger" @click="handleLogout">
          <el-icon><SwitchButton /></el-icon>
          退出登录
        </el-button>
      </el-header>
      <el-main class="main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout {
  height: 100vh;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background-color: var(--el-menu-bg-color);
}

.menu {
  height: calc(100vh - 60px);
  border-right: none;
}

.el-aside {
  background-color: var(--el-menu-bg-color);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-light);
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  text-decoration: none;
}

.main {
  background-color: var(--el-bg-color-page);
}
</style>
