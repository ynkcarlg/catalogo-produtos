<script setup>
import { ref } from 'vue'

defineProps({
  produto: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['adicionar'])
const adicionado = ref(false)

function handleAdicionar(produto) {
  emit('adicionar', produto)
  adicionado.value = true
  setTimeout(() => {
    adicionado.value = false
  }, 900)
}
</script>

<template>
  <div class="card">
    <span class="categoria">{{ produto.categoria }}</span>
    <img :src="produto.imagem" :alt="produto.nome" />
    <h3>{{ produto.nome }}</h3>
    <p class="preco">R$ {{ produto.preco.toFixed(2).replace('.', ',') }}</p>
    <button 
      :class="{ 'btn-sucesso': adicionado }" 
      @click="handleAdicionar(produto)"
    >
      {{ adicionado ? '✓ Adicionado!' : 'Adicionar ao Carrinho' }}
    </button>
  </div>
</template>

<style scoped>
.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.2s, border-color 0.2s;
  position: relative;
}

.card:hover {
  transform: translateY(-5px);
  border-color: #38bdf8;
}

.categoria {
  align-self: flex-start;
  background: #0f172a;
  color: #38bdf8;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.card img {
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 14px;
}

.card h3 {
  font-size: 1.05rem;
  color: #f1f5f9;
  margin-bottom: 8px;
  min-height: 44px;
  display: flex;
  align-items: center;
}

.preco {
  font-weight: 700;
  color: #10b981;
  font-size: 1.25rem;
  margin-bottom: 16px;
}

button {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  width: 100%;
  transition: background-color 0.2s, transform 0.1s;
}

button:hover {
  background-color: #1d4ed8;
}

button:active {
  transform: scale(0.98);
}

.btn-sucesso {
  background-color: #10b981 !important;
}
</style>