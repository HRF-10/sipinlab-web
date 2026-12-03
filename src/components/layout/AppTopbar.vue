<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/base/AppIcon.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'

defineProps({
  title: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['toggle-menu'])
const route = useRoute()
const router = useRouter()

// Sementara memakai data tetap. Pada Modul 6 diganti data dari store Pinia.
const user = { name: 'Admin Laboratorium', role: 'admin' }

const breadcrumbs = computed(() => {
  const items = route.matched
    .filter((record) => Boolean(record.meta?.title))
    .map((record) => ({
      title: record.meta.title,
      path: record.path || '/',
    }))

  // Hindari duplikasi jika rute anak kosong ('') memiliki meta.title sama dengan induknya
  return items.filter(
    (item, index, arr) =>
      index === 0 || item.title !== arr[index - 1].title,
  )
})

function keluar() {
  router.push({ name: 'login' })
}
</script>

<template>
  <header class="topbar">
    <button
      class="menu-btn"
      aria-label="Buka menu"
      @click="emit('toggle-menu')"
    >
      <AppIcon name="menu" />
    </button>

    <div class="heading">
      <h2 class="title">{{ title }}</h2>
      <nav v-if="breadcrumbs.length" class="breadcrumb" aria-label="Breadcrumb">
        <template v-for="(crumb, index) in breadcrumbs" :key="crumb.path">
          <RouterLink
            v-if="index < breadcrumbs.length - 1"
            :to="crumb.path"
            class="crumb-link"
          >
            {{ crumb.title }}
          </RouterLink>
          <span v-else class="crumb-current" aria-current="page">
            {{ crumb.title }}
          </span>
          <span
            v-if="index < breadcrumbs.length - 1"
            class="crumb-sep"
            aria-hidden="true"
          >
            /
          </span>
        </template>
      </nav>
    </div>

    <div class="user">
      <div class="user-info">
        <strong>{{ user.name }}</strong>
        <StatusBadge :value="user.role" />
      </div>

      <div class="avatar" aria-hidden="true">
        {{ user.name.charAt(0) }}
      </div>

      <button class="logout" title="Keluar" @click="keluar">
        <AppIcon name="logout" />
        <span>Keluar</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  min-height: var(--topbar-height);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-5);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.menu-btn {
  display: none;
  border: 0;
  background: none;
  cursor: pointer;
  color: var(--color-text);
}

.heading {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--color-text-muted);
  line-height: 1.2;
}

.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.crumb-link {
  color: var(--color-text-muted);
  text-decoration: none;
}

.crumb-link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.crumb-current {
  color: var(--color-text);
  font-weight: 500;
}

.crumb-sep {
  opacity: 0.6;
}

.user {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1.3;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
  font-weight: 700;
}

.logout {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 6px 10px;
  cursor: pointer;
  color: var(--color-text-muted);
}

.logout:hover {
  color: var(--color-danger);
  border-color: var(--color-danger);
}

@media (max-width: 960px) {
  .menu-btn {
    display: block;
  }
}

@media (max-width: 600px) {
  .user-info,
  .logout span {
    display: none;
  }

  .topbar {
    padding: var(--space-2) var(--space-4);
  }
}
</style>