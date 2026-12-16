# Otimizador de Plano de Corte

Ferramenta simples, em uma página só, para planejar cortes em barras
(perfis, canaletas, trilhos e afins) aproveitando cada barra ao máximo.

## Como usar

1. Abra o arquivo `index.html` no navegador do celular ou do computador.
   Não precisa instalar nada nem de internet depois de baixar.
2. Informe o comprimento da barra em mm (padrão: 3000), o desconto da
   ponta danificada (padrão: 40 mm) e, se quiser, a espessura do corte
   da serra.
3. Adicione as peças com medida (mm) e quantidade, cole uma lista no
   formato `995x6` (ou uma medida por linha), ou toque em
   **Carregar exemplo** para ver funcionando.
4. Toque em **Calcular plano de corte**.

## O que ele faz

- Calcula quantas barras são necessárias, enchendo as primeiras barras
  ao máximo e concentrando a sobra grande na última barra, para guardar
  e aproveitar depois.
- Mostra cada barra desenhada, com os pedaços e a sobra em mm.
- Mostra o aproveitamento total em porcentagem.
- Gera um checklist de corte, uma peça por linha: ao marcar, o item
  trava (não dá para desmarcar) e continua visível para conferência,
  com contador de progresso.
- Tem botão para copiar o resultado em texto e colar onde quiser.

Todas as medidas são em milímetros (mm).
