<script setup>
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import StatCard from '@/components/base/StatCard.vue'

const namaAlat = ref('Mikroskop Binokuler')
const kodeAlat = ref('')
const catatan = ref('')

const swatches = [
  { label: 'Primary', varName: '--color-primary', hex: '#0E7C66' },
  { label: 'Primary Hover', varName: '--color-primary-hover', hex: '#0A6352' },
  { label: 'Primary Soft', varName: '--color-primary-soft', hex: '#E3F2EE' },
  { label: 'Text', varName: '--color-text', hex: '#0F172A' },
  { label: 'Muted', varName: '--color-text-muted', hex: '#64748B' },
  { label: 'Border', varName: '--color-border', hex: '#E2E8F0' },
  { label: 'Bg', varName: '--color-bg', hex: '#F4F6F8' },
  { label: 'Surface', varName: '--color-surface', hex: '#FFFFFF' },
  { label: 'Sidebar', varName: '--color-sidebar', hex: '#0B2A24' },
  { label: 'Sidebar Text', varName: '--color-sidebar-text', hex: '#B8D3CC' },
  { label: 'Success', varName: '--color-success', hex: '#15803D' },
  { label: 'Success Soft', varName: '--color-success-soft', hex: '#DCFCE7' },
  { label: 'Warning', varName: '--color-warning', hex: '#B45309' },
  { label: 'Warning Soft', varName: '--color-warning-soft', hex: '#FEF3C7' },
  { label: 'Danger', varName: '--color-danger', hex: '#B91C1C' },
  { label: 'Danger Soft', varName: '--color-danger-soft', hex: '#FEE2E2' },
  { label: 'Info', varName: '--color-info', hex: '#1D4ED8' },
  { label: 'Info Soft', varName: '--color-info-soft', hex: '#DBEAFE' },
]

const statusList = [
  'baik',
  'rusak_ringan',
  'rusak_berat',
  'dipinjam',
  'dikembalikan',
  'terlambat',
  'admin',
  'petugas',
]
</script>

<template>
  <main class="wadah ds-page">
    <header class="page-header">
      <div>
        <h1>00 — Design System</h1>
        <p>Katalog token warna, tombol, input, badge status, dan kartu statistik SIPINLAB.</p>
      </div>
    </header>

    <section class="card ds-section">
      <h2 class="card-title">Color Tokens</h2>
      <div class="swatch-grid">
        <div v-for="item in swatches" :key="item.varName" class="swatch-item">
          <div class="swatch-box" :style="{ backgroundColor: `var(${item.varName})` }"></div>
          <div class="swatch-meta">
            <strong>{{ item.label }}</strong>
            <code>{{ item.varName }}</code>
            <span class="text-muted">{{ item.hex }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="ds-split">
      <section class="card ds-section">
        <h2 class="card-title">BaseButton</h2>

        <div class="ds-group">
          <p class="ds-label">Varian (md)</p>
          <div class="ds-row">
            <BaseButton variant="primary">Primary</BaseButton>
            <BaseButton variant="secondary">Secondary</BaseButton>
            <BaseButton variant="danger">Danger</BaseButton>
            <BaseButton variant="ghost">Ghost</BaseButton>
          </div>
        </div>

        <div class="ds-group">
          <p class="ds-label">Ukuran &amp; Status</p>
          <div class="ds-row">
            <BaseButton size="sm">Ukuran SM</BaseButton>
            <BaseButton size="md">Ukuran MD</BaseButton>
            <BaseButton :loading="true">Memuat...</BaseButton>
            <BaseButton :disabled="true">Nonaktif</BaseButton>
          </div>
        </div>

        <div class="ds-group">
          <p class="ds-label">Block</p>
          <BaseButton block>Tombol Lebar Penuh</BaseButton>
        </div>
      </section>

      <section class="card ds-section">
        <h2 class="card-title">BaseInput (Normal &amp; Galat)</h2>

        <div class="ds-stack">
          <BaseInput
            v-model="namaAlat"
            label="Nama Alat (Normal)"
            placeholder="Masukkan nama alat"
            hint="Contoh: Mikroskop Binokuler"
            required
          />

          <BaseInput
            v-model="kodeAlat"
            label="Kode Inventaris (Galat)"
            placeholder="OPT-001"
            error="Kode inventaris wajib diisi dan harus unik."
            required
          />

          <BaseInput
            v-model="catatan"
            type="textarea"
            label="Catatan Kondisi"
            placeholder="Tuliskan catatan tambahan..."
          />
        </div>
      </section>
    </div>

    <div class="ds-split">
      <section class="card ds-section">
        <h2 class="card-title">StatusBadge</h2>
        <div class="ds-row">
          <StatusBadge v-for="st in statusList" :key="st" :value="st" />
        </div>
      </section>

      <section class="card ds-section">
        <h2 class="card-title">StatCard</h2>
        <div class="stat-grid">
          <StatCard
            label="Total Alat"
            :value="48"
            icon="box"
            tone="primary"
            note="4 kategori aktif"
          />
          <StatCard
            label="Unit Tersedia"
            :value="26"
            icon="check"
            tone="success"
            note="Siap dipinjam"
          />
          <StatCard
            label="Sedang Dipinjam"
            :value="17"
            icon="clipboard"
            tone="warning"
            note="2 mendekati tenggat"
          />
          <StatCard
            label="Terlambat / Rusak"
            :value="5"
            icon="alert"
            tone="danger"
            note="Perlu tindak lanjut"
          />
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.wadah {
  max-width: 1120px;
  margin: var(--space-6) auto;
  padding: 0 var(--space-4);
}

.ds-page {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.ds-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.ds-split {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);
}

.ds-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ds-label {
  margin: 0;
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.ds-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.ds-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.swatch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: var(--space-3);
}

.swatch-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-2);
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.swatch-box {
  height: 44px;
  border-radius: var(--radius-sm);
  border: 1px solid rgb(15 23 42 / 8%);
}

.swatch-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: var(--font-size-xs);
}

.swatch-meta code {
  color: var(--color-text);
  word-break: break-all;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

@media (max-width: 860px) {
  .ds-split,
  .stat-grid {
    grid-template-columns: 1fr;
  }
}
</style>