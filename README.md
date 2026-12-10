# Medidor de área

App de celular (PWA) para medir a área de terrenos e campos.

- **GPS ponto a ponto**: para em cada canto, o app coleta leituras por 5 a 60 s, descarta as ruins e as fora da média e grava a média ponderada, com a precisão estimada de cada ponto e a incerteza da área.
- **Desenho no mapa** de satélite (Esri) ou ruas (OpenStreetMap).
- **Medidas digitadas**: retângulo, triângulo, quatro lados com diagonal, trapézio ou pontos X;Y.
- **Áreas verdes** circuladas e descontadas da área total (bruta, verde e líquida).
- Resultado em m², hectares e alqueires (paulista, mineiro/goiano, baiano, do norte) e perímetro.
- Nome do campo, medições salvas no aparelho, mapa do campo em escala, exportação KML e imagem PNG.
- Funciona offline (service worker) e pode ser instalado na tela inicial.

Precisa ser servido por HTTPS para o GPS, a instalação e o modo offline funcionarem.
