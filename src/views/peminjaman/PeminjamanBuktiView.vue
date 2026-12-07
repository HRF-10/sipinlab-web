<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { formatTanggal } from '@/utils/format'

const route = useRoute()
const data = route.query

function cetak() {
    window.print()
}

function tutup() {
    window.close()
}

onMounted(() => {
    setTimeout(() => {
        window.print()
    }, 500)
})
</script>

<template>
    <main class="receipt-page">
        <div class="receipt-actions">
            <button @click="cetak">Cetak bukti</button>
            <button class="secondary" @click="tutup">Tutup</button>
        </div>

        <article class="receipt">
            <header class="receipt-header">
                <div>
                    <h1>Bukti Transaksi Peminjaman</h1>
                    <p>SIPINLAB - Sistem Informasi Peminjaman Laboratorium</p>
                </div>

                <strong>{{ data.kode || `PMJ-${route.params.id}` }}</strong>
            </header>

            <section>
                <h2>Informasi Peminjam</h2>

                <dl>
                    <div>
                        <dt>Nama peminjam</dt>
                        <dd>{{ data.nama || '-' }}</dd>
                    </div>

                    <div>
                        <dt>NIM</dt>
                        <dd>{{ data.nim || '-' }}</dd>
                    </div>
                </dl>
            </section>

            <section>
                <h2>Detail Peminjaman</h2>

                <dl>
                    <div>
                        <dt>Nama alat</dt>
                        <dd>{{ data.alat || '-' }}</dd>
                    </div>

                    <div>
                        <dt>Jumlah unit</dt>
                        <dd>{{ data.jumlah || '-' }}</dd>
                    </div>

                    <div>
                        <dt>Tanggal pinjam</dt>
                        <dd>{{ formatTanggal(data.pinjam) }}</dd>
                    </div>

                    <div>
                        <dt>Rencana kembali</dt>
                        <dd>{{ formatTanggal(data.rencana) }}</dd>
                    </div>

                    <div>
                        <dt>Tanggal dikembalikan</dt>
                        <dd>{{ formatTanggal(data.kembali) }}</dd>
                    </div>

                    <div>
                        <dt>Status</dt>
                        <dd>{{ data.status || '-' }}</dd>
                    </div>
                </dl>
            </section>

            <section v-if="data.catatan">
                <h2>Catatan</h2>
                <p>{{ data.catatan }}</p>
            </section>

            <footer>
                <p>
                    Dokumen ini merupakan ringkasan transaksi
                    peminjaman yang tercatat pada SIPINLAB.
                </p>

                <p>
                    Dicetak pada {{ new Date().toLocaleString('id-ID') }}
                </p>
            </footer>
        </article>
    </main>
</template>

<style>
.receipt-page {
    min-height: 100vh;
    padding: 32px 16px;
    background: #f1f5f9;
    color: #172033;
    font-family: Arial, sans-serif;
}

.receipt {
    max-width: 760px;
    margin: auto;
    padding: 40px;
    background: white;
    border: 1px solid #dbe2ea;
}

.receipt-header {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    padding-bottom: 24px;
    border-bottom: 2px solid #1e3a8a;
}

.receipt-header h1 {
    font-size: 24px;
}

.receipt-header p,
.receipt footer {
    color: #64748b;
}

.receipt section {
    margin-top: 28px;
}

.receipt h2 {
    margin-bottom: 12px;
    font-size: 15px;
    text-transform: uppercase;
}

.receipt dl {
    margin: 0;
}

.receipt dl div {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 16px;
    padding: 9px 0;
    border-bottom: 1px solid #e2e8f0;
}

.receipt dt {
    color: #64748b;
}

.receipt dd {
    margin: 0;
    font-weight: 600;
}

.receipt footer {
    margin-top: 40px;
    padding-top: 16px;
    border-top: 1px solid #e2e8f0;
    font-size: 12px;
}

.receipt-actions {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin: 0 auto 16px;
}

.receipt-actions button {
    padding: 9px 16px;
    border: 1px solid #1e3a8a;
    border-radius: 6px;
    background: #1e3a8a;
    color: white;
    cursor: pointer;
}

.receipt-actions .secondary {
    background: white;
    color: #1e3a8a;
}

@media print {
    @page {
        size: A4;
        margin: 16mm;
    }

    html,
    body {
        background: white !important;
    }

    .receipt-page {
        min-height: 0;
        padding: 0;
        background: white;
    }

    .receipt {
        max-width: none;
        padding: 0;
        border: 0;
    }

    .receipt-actions {
        display: none !important;
    }

    .receipt section,
    .receipt-header,
    .receipt footer {
        break-inside: avoid;
    }
}
</style>