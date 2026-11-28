<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const senha = ref('')
const erro = ref('')

const usuarioPadrao = {
  nome: 'Carleon',
  email: 'admin@teste.com',
  senha: '123456'
}

function fazerLogin() {
  if (email.value === usuarioPadrao.email && senha.value === usuarioPadrao.senha) {
    localStorage.setItem('usuarioLogado', JSON.stringify({
      nome: usuarioPadrao.nome,
      email: usuarioPadrao.email
    }))
    erro.value = ''
    router.push('/')
  } else {
    erro.value = 'E-mail ou senha incorretos.'
  }
}
</script>

<template>
  <div class="tela-login">
    <div class="box-login">
      <h1>DevGear Store</h1>
      <p class="descricao">Entre para acessar o catálogo</p>

      <form @submit.prevent="fazerLogin">
        <div class="grupo-input">
          <label>E-mail</label>
          <input 
            v-model="email" 
            type="email" 
            placeholder="admin@teste.com" 
            required 
          />
        </div>

        <div class="grupo-input">
          <label>Senha</label>
          <input 
            v-model="senha" 
            type="password" 
            placeholder="123456" 
            required 
          />
        </div>

        <p v-if="erro" class="msg-erro">{{ erro }}</p>

        <button type="submit">Entrar</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.tela-login {
  min-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.box-login {
  background: #1e293b;
  border: 1px solid #334155;
  padding: 32px;
  border-radius: 12px;
  width: 100%;
  max-width: 380px;
}

h1 {
  color: #f8fafc;
  font-size: 1.6rem;
  text-align: center;
  margin-bottom: 4px;
}

.descricao {
  color: #94a3b8;
  font-size: 0.9rem;
  text-align: center;
  margin-bottom: 24px;
}

.grupo-input {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

label {
  color: #cbd5e1;
  font-size: 0.9rem;
  margin-bottom: 6px;
}

input {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #f8fafc;
  font-size: 1rem;
  outline: none;
}

input:focus {
  border-color: #38bdf8;
}

.msg-erro {
  color: #f87171;
  font-size: 0.85rem;
  margin-bottom: 14px;
  text-align: center;
}

button {
  width: 100%;
  padding: 12px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 4px;
}

button:hover {
  background: #1d4ed8;
}
</style>