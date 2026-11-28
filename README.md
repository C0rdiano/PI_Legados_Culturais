# Legados Culturais

Website institucional desenvolvido como Projeto Integrador na FATEC para divulgação de serviços e iniciativas relacionadas ao patrimônio cultural.

O projeto apresenta informações sobre pesquisa, consultoria e projetos culturais, além de um canal de contato e links para uma biblioteca externa.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- VLibras

## Páginas

- `index.html`: página inicial, com apresentação do projeto, carrossel, biblioteca, sobre, áreas de atuação e contato.
- `solucoes.html`: página com os serviços de pesquisa, consultoria e projetos culturais.
- `contato.html`: página com formulário para contato.

## Funcionalidades

- Cabeçalho responsivo com menu móvel.
- Carrossel automático e manual na página inicial.
- Seções com informações sobre o projeto e áreas de atuação.
- Apresentação dos serviços oferecidos.
- Formulário de contato com campos obrigatórios.
- Integração visual com o VLibras.
- Layout adaptado para computadores e dispositivos móveis.

## Estrutura do projeto

```text
PI_Legados_Culturais/
├── index.html
├── solucoes.html
├── contato.html
├── css/
│   ├── style.css
│   ├── base.css
│   ├── header.css
│   ├── hero.css
│   ├── portal.css
│   ├── bibliotecaSobre.css
│   ├── atuacao.css
│   ├── contato.css
│   ├── paginaContato.css
│   ├── paginaSolucoes.css
│   ├── footer.css
│   └── variaveis.css
├── js/
│   └── carrossel.js
└── img/
    ├── carrossel/
    ├── atuacao/
    ├── solucoes/
    ├── footer/
    └── icons/
```

## Organização dos estilos

O arquivo `css/style.css` reúne os estilos do projeto por meio de imports.

- `base.css`: estilos gerais e configuração do corpo da página.
- `header.css`: cabeçalho, navegação e menu móvel.
- `hero.css`: seção principal e carrossel.
- `portal.css`: cards da seção “Conheça o Portal”.
- `bibliotecaSobre.css`: seções da biblioteca e sobre o projeto.
- `atuacao.css`: área de atuação e botões.
- `contato.css`: banner e chamadas para contato.
- `paginaContato.css`: formulário da página de contato.
- `paginaSolucoes.css`: cards da página de soluções.
- `footer.css`: rodapé.
- `variaveis.css`: paleta de cores e variáveis reutilizadas no projeto.

## JavaScript

O arquivo `js/carrossel.js` controla o carrossel da página inicial.

Ele permite:

- avançar e voltar entre as imagens;
- selecionar uma imagem pelos indicadores;
- trocar automaticamente de imagem a cada 6,5 segundos;
- atualizar a imagem ativa e o estado visual dos indicadores.

## Observações

- A biblioteca, o login e o cadastro apontam para uma aplicação externa.
- O formulário da página de contato possui validação HTML, mas ainda não está conectado a um sistema de envio.
