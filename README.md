# Bloco & Mina

Loja demonstrativa de blocos de Minecraft, com catálogo, carrinho e fluxo de pedido responsivo.

## Executar

Abra `index.html` usando o Live Server do VS Code. O catálogo importa um arquivo JSON como módulo e precisa ser servido por HTTP; abrir o HTML diretamente como `file://` não funciona.

## Fluxo

- Pesquise produtos, escolha unidades ou packs e ajuste quantidades no carrinho.
- Em `frete.html`, informe o endereço e escolha uma das opções de entrega demonstrativas.
- Em `compra.html`, revise o pedido e selecione Pix, cartão ou boleto de demonstração.
- Após confirmar, use o código gerado para consultar `acompanhar.html`.

Carrinho, endereço temporário e pedidos ficam no `localStorage` do navegador. Não existe backend: pagamento, preço de frete, status e prazo são simulados e não consultam uma transportadora.

## Tecnologias

HTML, CSS, JavaScript ES modules, Bootstrap 5.3 e `localStorage`.
O projeto foi desenvolvido utilizando as seguintes tecnologias:
