# 🐾 PawLuxe — Pet Shop Premium
 
> Landing Page de pet shop de alto padrão, desenvolvida como atividade prática de **Engenharia de Prompt** e **Teste Comparativo de IAs**.
 
![Dark Mode](https://img.shields.io/badge/Dark%20Mode-Neon-00f5d4?style=flat-square)
![HTML](https://img.shields.io/badge/HTML5-Semântico-orange?style=flat-square)
![CSS](https://img.shields.io/badge/CSS3-Vanilla-blue?style=flat-square)
![JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow?style=flat-square)
 
---
 
## 🌐 Demo
 
> Acesse em: https://github.com/davi5043/PetshopClaude.git
 
---
 
## 📁 Estrutura do Projeto
 
```
petshop-luxe/
├── index.html   ← estrutura semântica HTML5
├── style.css    ← todos os estilos, variáveis e animações
├── script.js    ← toda a lógica de interação
└── README.md    ← este arquivo
```
 
---
 
## ✨ Funcionalidades
 
- **Dark Mode Neon** com paleta ciano + roxo + fundo `#080b12`
- **Navbar fixo** com scroll spy e menu hamburger no mobile
- **Hero animado** com anéis giratórios, card flutuante e contador de estatísticas
- **6 cards de serviços** com tempo estimado e badge "⭐ Mais Vendido"
- **Dashboard mockup** simulando acompanhamento em tempo real
- **Galeria** de pets com hover overlay
- **Formulário de agendamento** com validação inline e estado de sucesso
- **Botão WhatsApp** flutuante com pulsação
- **Cursor glow** que segue o mouse
- **Scroll reveal** com `IntersectionObserver`
- Totalmente **responsivo** (desktop, tablet, mobile)
---
 
## 🔒 Regras de Segurança e UX (JS)
 
### Máscara de Telefone
Campo de telefone formata automaticamente enquanto o usuário digita:
```
(11) 99999-9999
```
 
### Restrição de Data Passada
O campo de data recebe o atributo `min` com a data de hoje ao carregar a página. Uma validação extra no evento `change` rejeita qualquer data anterior ao dia atual, mesmo que inserida via teclado.
 
```js
input.setAttribute('min', todayStr);
 
input.addEventListener('change', () => {
  if (input.value && input.value < todayStr) {
    input.value = todayStr;
    // exibe mensagem de erro inline
  }
});
```
 
---
 
## 🎨 Prompt Utilizado
 
### [CONTEXTO]
Desenvolver a landing page do pet shop **PawLuxe**, especialista em Banho e Tosa de alto padrão. Foco em UX: cards de serviços com tempo estimado de atendimento e badge "Mais Vendido" no serviço principal para ancoragem de escolha.
 
### [IDENTIDADE VISUAL]
Dark mode com background `#080b12`. Paleta neon: ciano `#00f5d4` + roxo `#a855f7`. Tipografia Inter (corpo) + Syne (headings). Visual SaaS/Tech aplicado a serviços de pets.
 
### [RESTRIÇÕES DE CSS]
- Zero frameworks (sem Bootstrap, Tailwind, etc.)
- CSS Custom Properties para todo o sistema de tokens
- Tipografia sem serifa com `clamp()` para responsividade fluida
- Botões CTA com `@keyframes` de pulsação suave (`box-shadow` expandindo em loop)
- `prefers-reduced-motion` respeitado
### [RESTRIÇÕES DE JS]
- Zero frameworks (sem React, Vue, jQuery)
- `'use strict'` no topo
- Máscara de telefone em tempo real no evento `input`
- Restrição de data passada via atributo `min` + validação no evento `change`
- Contador animado com easing disparado por `IntersectionObserver`
- Validação inline com feedback visual nos campos
- Estado de sucesso ao submeter o formulário
---
 
## 🛠️ Como rodar localmente
 
1. Clone o repositório:
```bash
https://github.com/davi5043/PetshopClaude.git
```
 
2. Abra o arquivo `index.html` direto no navegador — sem servidor necessário.
---
 
## 🚀 Deploy no GitHub Pages
 
1. Suba os arquivos na raiz do repositório
2. Vá em **Settings → Pages**
3. Em **Branch**, selecione `main` e pasta `/ (root)`
4. Clique em **Save** — o site estará disponível em minutos
---
 
## 📝 Atividade — Teste A/B de IAs
 
Este projeto foi gerado com o mesmo prompt enviado para duas IAs diferentes para comparação de:
 
| Critério | IA A (Claude) | IA B |
|---|---|---|
| Resultado visual geral | | |
| Dark Mode / Neon | | |
| Organização do código | | |
| JS sem frameworks | | |
| Bugs na primeira geração | | |
 
> Preencha a tabela com a análise do seu grupo após testar ambas as versões.
 
---
 
*Atividade prática de Engenharia de Prompt — Curso de Desenvolvimento Web*
