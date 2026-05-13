# Solução de Cache - Doe+ PWA

## 🎯 Problema Identificado

Você tinha **3 problemas críticos de caching**:

1. **Service Worker com nome estático** (`doe-plus-v1`) - nunca limpava caches antigos
2. **Vercel sem headers de cache** para HTML e JS - navegadores e Vercel cacheavam indefinidamente
3. **Sem versionamento de assets** - não havia forma de invalidar cache quando código mudava

## ✅ Solução Implementada

### 1. **Versionamento Dinâmico** (`scripts/generate-version.cjs`)
Cada build agora gera um arquivo `_version.json` com:
- **Timestamp único** (em milissegundos)
- **Hash do commit Git** (garante que cada push gera versão nova)
- **Timestamp ISO** para logging

```json
{
  "version": "1778716115918-d9b966f",
  "timestamp": "2026-05-13T23:48:35.918Z",
  "commit": "d9b966f"
}
```

### 2. **Headers de Cache Corretos** (vercel.json)

| Arquivo | Estratégia | Motivo |
|---------|-----------|--------|
| `index.html` | `max-age=0, must-revalidate` | Sempre busca versão nova |
| `sw.js` | `max-age=0, must-revalidate` | SW sempre atualizado |
| `_version.json` | `max-age=0, must-revalidate` | Detecta novas versões |
| `/assets/*` | `max-age=31536000, immutable` | Vite versiona automaticamente (safe) |

### 3. **Service Worker Inteligente** (public/sw.js)

```javascript
// Busca versão do servidor
const version = await getVersionFromServer();
const cacheName = `doe-plus-${version}`;

// Limpa caches antigos automaticamente
cacheNames.map((cacheName) => {
  if (cacheName !== currentCacheName && cacheName.startsWith('doe-plus-')) {
    return caches.delete(cacheName);  // ✅ Delete!
  }
});
```

**Comportamento por tipo de requisição:**
- **`_version.json`** → Network-first (sempre verifica)
- **HTML/JS** → Network-first (tenta rede, cai para cache)
- **Assets (CSS, imagens, fontes)** → Cache-first (otimizado)

### 4. **Monitoramento no Browser** (index.html)

```javascript
// Verifica por atualizações a cada 30 segundos
setInterval(() => {
  reg.update();
}, 30000);

// Notifica e oferece reload quando há nova versão
reg.addEventListener('updatefound', () => {
  if (newWorker.state === 'activated') {
    if (confirm('Uma nova versão do Doe+ está disponível. Deseja atualizar agora?')) {
      window.location.reload();
    }
  }
});
```

### 5. **Scripts de Build** (package.json)

```json
"dev": "node scripts/generate-version.cjs && vite",
"build": "node scripts/generate-version.cjs && tsc -b && vite build"
```

Agora a versão é gerada **antes** de compilar!

## 🚀 Como Usar

### Desenvolvimento Local
```bash
npm run dev
```
Cada vez que roda, gera novo `_version.json` com hash do commit atual.

### Deploy na Vercel
```bash
git commit -m "alguma mudança"
git push
```
Vercel roda `npm run build` → gera nova versão → publica

**Resultado:**
- ✅ `_version.json` muda (hash do commit novo)
- ✅ Navegador detecta e limpa cache antigo
- ✅ Novo código é servido imediatamente

## 📱 Comportamento no Celular

### Antes (❌ Problema)
1. Usuário abre app → vê versão v1.0
2. Você faz deploy v1.1
3. Usuário abre app de novo → **vê v1.0** (cache antigo)
4. Usuário precisa limpar cache manualmente

### Depois (✅ Solução)
1. Usuário abre app → vê versão v1.0
2. Você faz deploy v1.1
3. Service Worker busca `_version.json` → vê versão nova
4. Deleta cache antigo automaticamente
5. Próxima requisição carrega v1.1
6. **Ou**: Notifica usuário para recarregar (mais agressivo)

## 🔧 Arquivos Modificados

| Arquivo | Mudança |
|---------|---------|
| `vercel.json` | Headers de cache por rota |
| `public/sw.js` | Versionamento dinâmico + limpeza de cache |
| `scripts/generate-version.cjs` | ✨ Novo - gera versão |
| `index.html` | Script de monitoramento |
| `package.json` | Scripts rodam `generate-version.cjs` antes |
| `.gitignore` | Ignora `_version.json` |
| `public/_version.json` | ✨ Novo - inicializado (será sobrescrito) |

## 📊 Fluxo Completo

```
┌─────────────────────────────────────┐
│ npm run dev / npm run build         │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ generate-version.cjs                │
│ (get commit hash + timestamp)        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ public/_version.json (novo!)        │
│ "version": "1778716115918-d9b966f"  │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Vite compila + bundle com hash      │
│ (js: abc123.js, css: def456.css)    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Deploy Vercel                       │
│ → Headers corretos servidos         │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Navegador/App                       │
│ 1. Carrega index.html (no-cache)    │
│ 2. Registra sw.js (no-cache)        │
│ 3. SW busca _version.json           │
│ 4. Se versão mudou:                 │
│    → Deleta cache antigo            │
│    → Carrega novo código            │
└─────────────────────────────────────┘
```

## ⚠️ Notas Importantes

### Git é REQUIRED
O script usa `git rev-parse --short HEAD` para gerar versão.
Se não for um repo Git, usa só timestamp (ainda funciona, mas menos confiável).

### Arquivo `_version.json`
- **Gerado automaticamente** a cada build
- **Não commitar** (está em `.gitignore`)
- **Serve dinamicamente** pelo Vercel

### Service Worker em Browser
Se quiser **força reload automático** (mais agressivo):
Descomente/mude a lógica em `index.html`:
```javascript
// Ao invés de confirm, força reload direto
window.location.reload();
```

## 🐛 Testando Localmente

1. **Abra DevTools** (F12)
2. **Application** → **Cache Storage**
3. Veja `doe-plus-TIMESTAMP-HASH` sendo criado
4. Mude algo no código
5. `npm run dev` gera nova `_version.json`
6. Service Worker limpa cache antigo automaticamente

## ✨ Resultado Final

✅ Sem cache indefinido
✅ Atualizações chegam imediatamente na Vercel
✅ Celular pega versão nova automaticamente
✅ Usuários não precisam limpar cache
✅ Assets estáticos ainda são cacheados (performance)
