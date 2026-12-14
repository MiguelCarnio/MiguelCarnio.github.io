# Bloco & Mina

<p align="center">
	<img src="src/fonts/redstone_block.png" alt="Ícone de bloco de redstone" width="96">
</p>

<p align="center">
	<strong>Uma loja em pixel art para montar seu próximo mundo.</strong><br>
	Catálogo de blocos, carrinho e uma jornada de compra demonstrativa.
</p>

<p align="center">
	<a href="https://miguelcarnio.github.io/"><strong>ABRIR A LOJA HOSPEDADA</strong></a>
</p>

<p align="center">
	<img alt="HTML5" src="https://img.shields.io/badge/HTML5-markup-E34F26?logo=html5&logoColor=white">
	<img alt="CSS3" src="https://img.shields.io/badge/CSS3-estilos-1572B6?logo=css3&logoColor=white">
	<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-módulos-F7DF1E?logo=javascript&logoColor=111">
	<img alt="Bootstrap 5" src="https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white">
	<img alt="GitHub Pages" src="https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github&logoColor=white">
</p>

<p align="center">
	<img src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.20/assets/minecraft/textures/block/diamond_block.png" alt="Bloco de diamante do catálogo" width="72">
	&nbsp;&nbsp;
	<img src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.20/assets/minecraft/textures/block/emerald_block.png" alt="Bloco de esmeralda do catálogo" width="72">
	&nbsp;&nbsp;
	<img src="https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.20/assets/minecraft/textures/block/redstone_block.png" alt="Bloco de redstone do catálogo" width="72">
</p>

## Sobre o projeto

A **Bloco & Mina** é uma loja virtual fictícia inspirada no universo de Minecraft. A interface combina elementos de pixel art, tema escuro e detalhes em vermelho com um layout responsivo para celular e desktop.

O catálogo é separado por categorias e carregado de um arquivo JSON. A pessoa pode pesquisar itens, escolher unidades ou packs de 64 e seguir por etapas de entrega, pagamento demonstrativo e acompanhamento.

## Funcionalidades

- Pesquisa de produtos por nome, descrição e categoria.
- Catálogo organizado em categorias com imagem, descrição e preço.
- Adição de unidades ou packs de 64 ao carrinho.
- Ajuste de quantidades e cálculo automático do subtotal.
- Formulário de endereço e três modalidades de entrega simuladas.
- Revisão do pedido e seleção entre Pix, cartão e boleto demonstrativos.
- Geração de código de pedido e consulta de status na página de acompanhamento.
- Layout responsivo com navegação entre as etapas da loja.

## Jornada de compra

```mermaid
flowchart LR
		A[Catálogo] --> B[Carrinho]
		B --> C[Endereço e entrega]
		C --> D[Revisão e pagamento demonstrativo]
		D --> E[Código do pedido]
		E --> F[Acompanhamento]
```

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 | Estrutura das páginas da loja, entrega, pagamento e acompanhamento. |
| CSS3 | Tema pixel art, componentes visuais e ajustes responsivos. |
| JavaScript ES modules | Pesquisa, carrinho, checkout e acompanhamento de pedidos. |
| JSON | Dados do catálogo em `src/js/blocos.json`. |
| Bootstrap 5.3 | Grid responsivo, formulários e componentes de interface. |
| `localStorage` | Persistência local de carrinho, endereço temporário e pedidos. |
| GitHub Pages | Hospedagem estática da demonstração. |

## Como executar localmente

O catálogo é carregado com `fetch` e os scripts usam módulos JavaScript. Por isso, abra o projeto através de um servidor HTTP; abrir `index.html` diretamente como `file://` não carrega corretamente os recursos.

1. Abra a pasta do projeto no VS Code.
2. Inicie um servidor local, por exemplo com a extensão **Live Server**.
3. Abra `index.html` pelo servidor.

Não é necessário instalar dependências com npm para executar o projeto.

## Estrutura

```text
.
├── index.html              # Catálogo e carrinho
├── frete.html              # Endereço e opções de entrega
├── compra.html             # Revisão e pagamento demonstrativo
├── acompanhar.html         # Consulta de pedido
└── src/
		├── css/
		│   └── style.css       # Estilos e layout responsivo
		├── fonts/              # Fonte e ícone do site
		└── js/
				├── blocos.json     # Dados dos produtos
				├── checkout.js     # Entrega, pagamento e acompanhamento
				└── script.js       # Catálogo e carrinho
```

## Importante

Este projeto é uma **demonstração de interface**. Não há servidor ou banco de dados: carrinho, endereço e pedidos ficam no `localStorage` do navegador em uso. Os dados não são compartilhados entre dispositivos e podem ser apagados ao limpar os dados do navegador.

Pagamentos, valores e prazos de entrega e etapas de rastreamento são simulados. Nenhuma cobrança ou solicitação real é feita a transportadoras.

## Créditos das texturas

As texturas de blocos são carregadas do repositório [InventivetalentDev/minecraft-assets](https://github.com/InventivetalentDev/minecraft-assets). Minecraft e seus elementos são marcas e propriedades de seus respectivos titulares; este projeto é uma demonstração independente, sem afiliação oficial.
