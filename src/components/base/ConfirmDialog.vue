<script setup>
import BaseButton from './BaseButton.vue'

defineProps({
    open: { type: Boolean, default: false },
    title: { type: String, default: 'Konfirmasi' },
    message: { type: String, required: true },
    confirmText: { type: String, default: 'Hapus' },
    cancelText: { type: String, default: 'Batal' },
    variant: { type: String, default: 'danger' },
    loading: { type: Boolean, default: false },
})

const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
    <Teleport to="body">
        <div v-if="open" class="dialog-backdrop" role="dialog" aria-modal="true"
            @click.self="!loading && emit('cancel')">
            <div class="dialog-card card">
                <h3 class="dialog-title">{{ title }}</h3>
                <p class="dialog-message">{{ message }}</p>
                <div class="dialog-actions">
                    <BaseButton variant="secondary" :disabled="loading" @click="emit('cancel')">
                        {{ cancelText }}
                    </BaseButton>
                    <BaseButton :variant="variant" :loading="loading" @click="emit('confirm')">
                        {{ confirmText }}
                    </BaseButton>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.dialog-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: var(--space-4);
    background: rgb(15 23 42 / 45%);
}

.dialog-card {
    width: 100%;
    max-width: 420px;
}

.dialog-title {
    font-size: var(--font-size-md);
    font-weight: 700;
    margin-bottom: var(--space-2);
}

.dialog-message {
    margin: 0;
    color: var(--color-text-muted);
}

.dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-3);
    margin-top: var(--space-5);
}
</style>