<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const usuario = ref({ nome: 'Visitante' })
const busca = ref('')
const carrinho = ref([])

onMounted(() => {
  const dadosSalvos = localStorage.getItem('usuarioLogado')
  if (dadosSalvos) {
    usuario.value = JSON.parse(dadosSalvos)
  }
})

function sair() {
  localStorage.removeItem('usuarioLogado')
  router.push('/login')
}

const produtos = ref([
  {
    id: 1,
    nome: 'Mouse Logitech MX Master 3S',
    categoria: 'Periféricos',
    preco: 549.90,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=Mouse+MX+Master'
  },
  {
    id: 2,
    nome: 'Teclado Mecânico Keychron K2',
    categoria: 'Periféricos',
    preco: 689.00,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=Keychron+K2'
  },
  {
    id: 3,
    nome: 'Monitor Ultrawide 29" LG IPS',
    categoria: 'Monitores',
    preco: 1299.90,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=Monitor+Ultrawide'
  },
  {
    id: 4,
    nome: 'Headset HyperX Cloud II Wireless',
    categoria: 'Áudio',
    preco: 649.50,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=HyperX+Cloud+II'
  },
  {
    id: 5,
    nome: 'Suporte Articulado Pistão a Gás',
    categoria: 'Setup',
    preco: 189.90,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=Suporte+Monitor'
  },
  {
    id: 6,
    nome: 'Desk Mat Couro Sintético 90x40cm',
    categoria: 'Setup',
    preco: 89.90,
    imagem: 'https://placehold.co/300x300/0f172a/38bdf8?text=Desk+Mat'
  }
])

const produtosFiltrados = computed(() => {
  const termo = busca.value.toLowerCase().trim()
  if (!termo) return produtos.value
  return produtos.value.filter(produto =>
    produto.nome.toLowerCase().includes(termo) ||
    produto.categoria.toLowerCase().includes(termo)
  )
})

function adicionarAoCarrinho(produto) {
  carrinho.value.push(produto)
}
</script>

<template>
  <div class="container">
    <header>
      <div>
        <h1>DevGear Store</h1>
        <p class="subtitulo">Olá, <strong>{{ usuario.nome }}</strong>! Equipamentos para o seu setup</p>
      </div>

      <div class="topo-direita">
        <div class="carrinho-badge">
          🛒 Carrinho: <strong>{{ carrinho.length }}</strong> {{ carrinho.length === 1 ? 'item' : 'itens' }}
        </div>
        <button class="btn-sair" @click="sair">Sair</button>
      </div>
    </header>

    <div class="busca-container">
      <input
        v-model="busca"
        type="text"
        placeholder="Buscar por nome ou categoria (ex: mouse, teclado, setup)..."
      />
    </div>

    <main v-if="produtosFiltrados.length > 0" class="grid-produtos">
      <ProductCard
        v-for="item in produtosFiltrados"
        :key="item.id"
        :produto="item"
        @adicionar="adicionarAoCarrinho"
      />
    </main>

    <p v-else class="sem-resultados">
      Nenhum produto encontrado para "{{ busca }}".
    </p>
  </div>
</template>

<style scoped>
.container {
  max-width: 1120px;
  margin: 0 auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #1e293b;
  border: 1px solid #334155;
  padding: 22px 26px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

header h1 {
  font-size: 1.6rem;
  color: #f8fafc;
}

.subtitulo {
  color: #94a3b8;
  font-size: 0.9rem;
  margin-top: 4px;
}

.subtitulo strong {
  color: #38bdf8;
}

.topo-direita {
  display: flex;
  align-items: center;
  gap: 12px;
}

.carrinho-badge {
  background: #0f172a;
  border: 1px solid #38bdf8;
  color: #38bdf8;
  padding: 10px 18px;
  border-radius: 24px;
  font-size: 1rem;
}

.btn-sair {
  background: transparent;
  border: 1px solid #ef4444;
  color: #ef4444;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn-sair:hover {
  background: #ef4444;
  color: #fff;
}

.busca-container {
  margin-bottom: 26px;
}

.busca-container input {
  width: 100%;
  padding: 14px 18px;
  font-size: 1rem;
  background-color: #1e293b;
  color: #f8fafc;
  border: 1px solid #334155;
  border-radius: 10px;
  outline: none;
}

.busca-container input::placeholder {
  color: #64748b;
}

.busca-container input:focus {
  border-color: #38bdf8;
}

.grid-produtos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 22px;
}

.sem-resultados {
  text-align: center;
  color: #94a3b8;
  margin-top: 48px;
  font-size: 1.1rem;
}
</style>