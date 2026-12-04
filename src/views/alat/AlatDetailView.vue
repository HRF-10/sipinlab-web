<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import { getAlatById } from '@/services/alatService'
import { pesanGalat } from '@/utils/errors'
import { formatTanggal } from '@/utils/format'
import AppIcon from '@/components/base/AppIcon.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import StatusBadge from '@/components/base/StatusBadge.vue'
import AlertMessage from '@/components/base/AlertMessage.vue'
import EmptyState from '@/components/base/EmptyState.vue'

const props = defineProps({
    id: { type: [String, Number], required: true },
})

const router = useRouter()

const alat = ref(null)
const riwayat = ref([])
const loading = ref(true)
const galat = ref('')

async function muatDetail() {
    loading.value = true
    galat.value = ''

    try {
        const detail = await getAlatById(props.id)
        alat.value = detail

        if (detail?.kode) {
            try {
                const { data } = await api.get('/peminjaman', {
                    params: { search: detail.kode, per_page: 50 },
                })
                riwayat.value = data?.data ?? []
            } catch {
                riwayat.value = []
            }
        } else {
            riwayat.value = []
        }
    } catch (error) {
        galat.value = pesanGalat(error)
    } finally {
        loading.value = false
    }
}

onMounted(muatDetail)
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>{{ alat?.nama || 'Detail Alat' }}</h1>
                <p>Informasi lengkap alat dan riwayat peminjamannya.</p>
            </div>
            <div class="header-actions">
                <BaseButton variant="secondary" @click="router.push('/alat')">
                    Kembali
                </BaseButton>
                <BaseButton v-if="alat" @click="router.push(`/alat/${alat.id}/ubah`)">
                    <AppIcon name="edit" :size="16" /> Ubah Alat
                </BaseButton>
            </div>
        </div>

        <AlertMessage :message="galat" />
        <p v-if="loading" class="text-muted">Memuat data…</p>

        <template v-if="alat">
            <section class="card detail-card">
                <h3 class="card-title">Informasi Alat</h3>
                <dl class="detail-grid">
                    <div class="detail-item">
                        <dt>Kode</dt>
                        <dd><code>{{ alat.kode }}</code></dd>
                    </div>
                    <div class="detail-item">
                        <dt>Nama alat</dt>
                        <dd><strong>{{ alat.nama }}</strong></dd>
                    </div>
                    <div class="detail-item">
                        <dt>Kategori</dt>
                        <dd>{{ alat.kategori?.nama || '-' }}</dd>
                    </div>
                    <div class="detail-item">
                        <dt>Kondisi</dt>
                        <dd>
                            <StatusBadge :value="alat.kondisi" />
                        </dd>
                    </div>
                    <div class="detail-item">
                        <dt>Merek</dt>
                        <dd>{{ alat.merek || '-' }}</dd>
                    </div>
                    <div class="detail-item">
                        <dt>Lokasi penyimpanan</dt>
                        <dd>{{ alat.lokasi || '-' }}</dd>
                    </div>
                    <div class="detail-item">
                        <dt>Jumlah tersedia</dt>
                        <dd>
                            <strong :class="{ habis: alat.jumlah_tersedia === 0 }">
                                {{ alat.jumlah_tersedia }}
                            </strong>
                        </dd>
                    </div>
                    <div class="detail-item">
                        <dt>Jumlah total</dt>
                        <dd>{{ alat.jumlah_total }} unit</dd>
                    </div>
                    <div class="detail-item full">
                        <dt>Keterangan</dt>
                        <dd>{{ alat.keterangan || '-' }}</dd>
                    </div>
                </dl>
            </section>

            <section class="card riwayat-card">
                <h3 class="card-title">Riwayat Peminjaman</h3>

                <div v-if="riwayat.length" class="table-wrap">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Kode</th>
                                <th>Peminjam</th>
                                <th class="text-right">Jumlah</th>
                                <th>Tgl pinjam</th>
                                <th>Rencana kembali</th>
                                <th>Tgl kembali</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="p in riwayat" :key="p.id">
                                <td><code>{{ p.kode }}</code></td>
                                <td>
                                    <strong>{{ p.nama_peminjam }}</strong>
                                    <div class="text-muted">{{ p.nim }}</div>
                                </td>
                                <td class="text-right">{{ p.jumlah }}</td>
                                <td class="nowrap">{{ formatTanggal(p.tanggal_pinjam) }}</td>
                                <td class="nowrap">
                                    {{ formatTanggal(p.tanggal_kembali_rencana) }}
                                </td>
                                <td class="nowrap">
                                    {{ p.tanggal_kembali ? formatTanggal(p.tanggal_kembali) : '-' }}
                                </td>
                                <td>
                                    <StatusBadge :value="p.terlambat ? 'terlambat' : p.status" />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <EmptyState v-else title="Belum ada riwayat peminjaman"
                    message="Alat ini belum pernah tercatat dalam transaksi peminjaman." />
            </section>
        </template>
    </div>
</template>

<style scoped>
.header-actions {
    display: flex;
    gap: var(--space-2);
    flex-wrap: wrap;
}

.detail-card {
    margin-bottom: var(--space-4);
}

.detail-grid {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-4);
}

.detail-item dt {
    font-size: var(--font-size-xs);
    color: var(--color-text-muted);
    margin-bottom: 4px;
}

.detail-item dd {
    margin: 0;
}

.detail-item.full {
    grid-column: 1 / -1;
}

.habis {
    color: var(--color-danger);
}

code {
    font-size: var(--font-size-xs);
    background: var(--color-bg);
    padding: 2px 6px;
    border-radius: var(--radius-sm);
}

@media (max-width: 720px) {
    .detail-grid {
        grid-template-columns: 1fr;
    }
}
</style>