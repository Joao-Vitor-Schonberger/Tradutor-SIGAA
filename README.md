# Tradutor de Horários SIGAA/UFG

Uma aplicação estática simples e direta para converter os códigos de horário de matrícula da UFG (SIGAA) em uma grade de horários visual.

## Como usar
Abra o arquivo [index.html](file:///c:/Users/joaos/OneDrive/Documentos/2026/01_Academico_e_UFG/UFG/1º%20Período/Leitura%20e%20Produção%20de%20Textos/Trabalho-final/SAAS/index.html) diretamente no seu navegador.

## Como funciona a codificação
O formato esperado é `[dias][turno][horários]` (ex: `2M45` ou múltiplos separados por espaço: `2M45 6M23`):
*   **Dias (Antes da letra):** `2` a `7` (Segunda a Sábado).
*   **Turno (Letra):** `M` (Matutino), `T` (Vespertino) ou `N` (Noturno).
*   **Horários (Depois da letra):** Períodos de aula (1 a 6).

## Estrutura do projeto
*   [index.html](file:///c:/Users/joaos/OneDrive/Documentos/2026/01_Academico_e_UFG/UFG/1º%20Período/Leitura%20e%20Produção%20de%20Textos/Trabalho-final/SAAS/index.html): Interface estrutural e grade de horários.
*   [style.css](file:///c:/Users/joaos/OneDrive/Documentos/2026/01_Academico_e_UFG/UFG/1º%20Período/Leitura%20e%20Produção%20de%20Textos/Trabalho-final/SAAS/style.css): Estilização moderna baseada na proporção 60:30:10.
*   [app.js](file:///c:/Users/joaos/OneDrive/Documentos/2026/01_Academico_e_UFG/UFG/1º%20Período/Leitura%20e%20Produção%20de%20Textos/Trabalho-final/SAAS/app.js): Lógica de tradução e manipulação do DOM (sem dependências).
*   `guia.jpeg`: Imagem de referência para os horários oficiais.

---
*ponytail: Desenvolvido sob a premissa YAGNI (You Aren't Gonna Need It), sem empacotadores, frameworks ou dependências externas desnecessárias.*
