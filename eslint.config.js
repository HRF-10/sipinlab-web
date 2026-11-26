import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'

export default [
    js.configs.recommended,
    ...pluginVue.configs['flat/essential'],
    {
        rules: {
            // Sesuaikan aturan tambahan bila perlu
        },
    },
]