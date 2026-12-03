<script setup>
import StatusBadge from '@/components/base/StatusBadge.vue'

// Sementara memakai data tetap
const user = {
  name: 'Admin Laboratorium',
  role: 'admin',
}
</script>

<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Profil Pengguna</h1>
        <p>Informasi akun dan peran pengguna pada sistem SIPINLAB.</p>
      </div>
    </div>

    <div class="card profil-card">
      <div class="profil-header">
        <div class="avatar" aria-hidden="true">
          {{ user.name.charAt(0) }}
        </div>
        <div>
          <h2>{{ user.name }}</h2>
          <StatusBadge :value="user.role" />
        </div>
      </div>

      <dl class="profil-detail">
        <div>
          <dt>Nama Lengkap</dt>
          <dd>{{ user.name }}</dd>
        </div>
        <div>
          <dt>Peran (Role)</dt>
          <dd>{{ user.role }}</dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.profil-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.profil-header {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.profil-header h2 {
  margin-bottom: var(--space-1);
  font-size: var(--font-size-lg);
}

.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
  font-size: var(--font-size-lg);
  font-weight: 700;
}

.profil-detail {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-4);
  margin: 0;
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.profil-detail dt {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.profil-detail dd {
  margin: 0;
  font-weight: 500;
}
</style>