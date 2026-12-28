# Landing Page de Fisioterapia (Template)

Template profissional de landing page para fisioterapeutas, feito com **HTML5 e CSS3 puros**.
Pensado para ser **adaptado com facilidade** a qualquer profissional e cidade.

> ⚠️ **Projeto fictício.** A profissional "Dra. Ana Souza", o endereço, o telefone, o CREFITO
> e os depoimentos são dados de exemplo. As fotos foram geradas com Inteligência Artificial.

🔗 **[Ver o site online](https://lp-fisioterapia.samillealves.workers.dev)**

## Visual

| Desktop | Celular |
|---|---|
| <img src="docs/print-desktop.png" alt="Versão desktop da landing page" width="500"> | <img src="docs/print-mobile.png" alt="Versão celular da landing page" width="200"> |

## O que tem na página

- Menu fixo com botão de agendamento e menu hambúrguer no celular
- Hero, Sobre Mim com pilares de atendimento e Tratamentos em grid responsivo
- Banner de chamada para ação e depoimentos (carrossel no celular)
- Perguntas frequentes (FAQ) feitas só com `<details>` e `<summary>`
- Contato e localização com mapa do Google, rodapé com CREFITO e redes sociais
- Botão flutuante do WhatsApp com mensagem pré-definida
- SEO local: título, descrição, dados estruturados (JSON-LD) e Open Graph

## Tecnologias

- **HTML5** semântico
- **CSS3** puro: variáveis CSS, Flexbox, Grid, mobile-first e `prefers-reduced-motion`
- **JavaScript** apenas em uma melhoria pontual (fechar o menu mobile ao tocar num link)
- Fonte **Nunito** (Google Fonts)
- **Git e GitHub** para versionamento

## Estrutura do projeto

```text
lp-fisioterapia/
├── index.html              # Página única (head com SEO + todas as seções)
├── css/
│   ├── variables.css       # Cores, fontes, espaçamentos (design system)
│   ├── base.css            # Reset e estilos globais
│   ├── components.css      # Botões e cards reutilizáveis
│   └── sections/           # Um arquivo por seção (header, hero, sobre, ...)
├── js/
│   └── menu.js             # Fecha o menu mobile ao tocar em um link
├── img/                    # Fotos, logo, favicon e imagem de capa
└── docs/                   # Prints usados neste README
```

## Como rodar

1. Baixe ou clone o repositório
2. Abra a pasta no VS Code
3. Use a extensão **Live Server** (clique em "Go Live") ou abra o `index.html` direto no navegador

Não precisa instalar nada: não há dependências nem etapa de build.

## Como adaptar para uma cliente real

Procure por **`✏️ TROCAR`** no código (Ctrl + Shift + F no VS Code): cada marca indica algo a substituir.

- [ ] **Nome, cidade, bairro e UF** no `<title>`, na `<meta description>`, no `<h1>`, no subtítulo e na seção de contato
- [ ] **Endereço, CEP e mapa** (troque o texto depois de `q=` no `<iframe>`)
- [ ] **Telefone e WhatsApp**: número com DDD e mensagem codificada nos links `wa.me`
- [ ] **CREFITO real** (regional e número) no Sobre e no rodapé
- [ ] **Dados estruturados (JSON-LD)**: nome, endereço, telefone, horários e `areaServed`, **idênticos** ao rodapé e ao Perfil da Empresa no Google
- [ ] **Endereço do site** (`SEU-SITE`) no Open Graph e no JSON-LD, depois da publicação
- [ ] **Logo, cores e fonte** em `css/variables.css` e no `<head>`
- [ ] **Fotos reais**, com autorização por escrito de quem aparece, e `alt` descrevendo cada uma
- [ ] **Tratamentos**: deixe só os que a profissional realmente atende (3, 4 ou 6 cards)
- [ ] **Depoimentos**: publique somente com autorização escrita do paciente e conforme as normas de publicidade do COFFITO/CREFITO
- [ ] **Remover** `<meta name="robots" content="noindex">` (usado apenas na versão fictícia)
- [ ] **Redes sociais** e link do crédito do desenvolvedor
- [ ] **Ano do copyright** no rodapé
- [ ] **Perfil da Empresa no Google** com os mesmos dados do site (nome, endereço e telefone)

## Boas práticas e ética

- Sem promessa ou garantia de cura nos textos
- CREFITO sempre visível
- Imagens leves e animações só com `transform` e `opacity`, respeitando `prefers-reduced-motion`
- Fotos e dados deste template são fictícios; as imagens foram geradas com IA

## Autoria

Desenvolvido por [Samille Alves](https://github.com/samillealves-dev).