# Interface Google — Nova Guia

Clone da página de nova guia do Chrome, feito do zero em HTML, CSS e JavaScript puro.

## O que faz

- Barra de pesquisa que cresce conforme o texto, com limite de altura e scroll
- Overlay ao focar a barra, igual ao original
- Criação de atalhos por modal, com validação dos campos
- Edição e remoção de atalhos pelo menu de três pontos
- Limite de 10 atalhos — o botão de criar some ao atingir
- Ícone de cada site puxado automaticamente pelo domínio
- Atalhos salvos no navegador: continuam lá depois de fechar a aba
- Atalho por teclado: `Enter` confirma, `Esc` fecha

## Tecnologias

HTML · CSS · JavaScript (sem bibliotecas)

## O que aprendi construindo

**CSS**

- `mask-image` para colorir ícone PNG pelo CSS, sem editar a imagem
- `inset` e a regra de que `z-index` só funciona com `position`
- Combinadores `+` e `~` para ligar elementos irmãos
- Overlay precisa ser irmão do conteúdo, nunca pai — o fundo do pai sempre fica atrás dos filhos

**JavaScript**

- `createElement` e `innerHTML` para montar elementos na hora
- Elemento criado por JS nasce sem listener: cada atalho recebe os seus na criação
- `stopPropagation()` para o menu não fechar no mesmo clique que abriu
- Escopo: valor que muda com o uso precisa ser lido dentro da função, não fora
- `localStorage` com `JSON.stringify` e `JSON.parse` para guardar lista de objetos

## Como rodar

Clona o repositório e abre o `index.html` no navegador.
Com VS Code, a extensão Live Server facilita.

```bash
git clone https://github.com/SEU-USUARIO/interface-google.git
```

## Próximos passos

- [ ] Arrastar atalhos para reordenar
- [ ] Refazer em React para comparar as duas abordagens
