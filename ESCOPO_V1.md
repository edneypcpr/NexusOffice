# Nexus Office — Escopo e fases da primeira versão

Versão 0.2.0-rc.1 — 08/12/2026 — proposta consolidada para revisão.

## Objetivo e fronteira
P1: editor paginado Windows/Linux offline, atalhos Word PT-BR (Ctrl+B salvar, Ctrl+A abrir, Ctrl+O novo), tabelas comuns e colagem, imagens com quadros/numeração opcional/anotações, hierarquia sem teto artificial, remissões e índices, .nexus, PDF e HTML portátil. Mídias como arquivos anexados e indexados, com reprodução sob demanda no HTML conforme codec; sem obrigar reprodução ativa em PDF. P0 é prova de viabilidade, não entrega. P2 evolução funcional (Calc completo, dados, sincronização); P3 módulos especializados; PV alternativa pendente. Nenhuma fase altera classe O/P/V original. As divisões abaixo são planejamento proposto, não autorização para descartar requisitos ou aprovar tecnologias.

## Portões de execução
- P0: baseline, Writer/UNO, imagens/clipboard/drag-drop, hierarquia profunda, tabelas comuns, persistência, exportação e segurança; protótipo descartável se necessário.
- P1a: núcleo, modelo de IDs, persistência mínima e comandos; P1b: imagens e tabelas; P1c: índices/remissões; P1d: PDF/HTML, mídia e integridade; P1e: recuperação, compatibilidade, segurança e homologação. Persistência e segurança começam em P0, não somente ao final.
- P2/P3: manter backlog íntegro; estudar Calc e colaboração antes de assumir arquitetura definitiva para esses módulos. Nenhum dado real sigiloso antes de homologação e autorização.

## Critério de saída
Fluxo ponta a ponta em Windows e Linux com documento misto, numeração opcional e referências estáveis, reabertura .nexus, exportação DOC/DOCX/ODT com avisos, PDF fiel e pacote HTML portátil íntegro. Testes e evidências registradas, incluindo falhas. Recursos P1 que não passarem não são retirados silenciosamente; decisão do proprietário necessária. Metas numéricas de RAM e tempo serão fixadas após baseline. Assinatura, criptografia e compatibilidade judicial dependem de ensaios; não declarar homologação sem execução.

## Matriz de fases (todos os IDs)
| ID | Fase ou divisão proposta |
|---|---|
| REQ-001 | P1 |
| REQ-002 | P1 |
| REQ-003 | P1 |
| REQ-004 | P1 |
| REQ-005 | P1 |
| REQ-006 | P1 |
| REQ-007 | P1 |
| REQ-008 | P1 |
| REQ-009 | P2/P3 |
| REQ-010 | P1 ajuste de tabela comum; P2 planilha funcional |
| REQ-011 | P1 |
| REQ-012 | P1 anexação interna e extração por hash; reprodução ativa em P2, se viável |
| REQ-013 | P1 |
| REQ-014 | P1 local; P2 adaptadores de nuvem |
| REQ-015 | P2/P3 |
| REQ-016 | P1 |
| REQ-017 | PV / P3 — avaliação separada |
| REQ-018 | P2/P3 |
| REQ-019 | P2/P3 |
| REQ-020 | P2/P3 |
| REQ-021 | P0 + P1 |
| REQ-022 | P0 + P1 |
| REQ-023 | P0 Writer/UNO; P2 prova Calc completa |
| REQ-024 | P1 |
| REQ-025 | P1 |
| REQ-026 | P2/P3 |
| REQ-027 | P1 |
| REQ-028 | P2/P3 |
| REQ-029 | P1 tabela comum paginável; P2 planilha funcional |
| REQ-030 | P1 |
| REQ-031 | P1 |
| REQ-032 | P1 |
| REQ-033 | P1 |
| REQ-034 | P1 |
| REQ-035 | P1 |
| REQ-036 | P1 |
| REQ-037 | P1 |
| REQ-038 | P2/P3 |
| REQ-039 | P2/P3 |
| REQ-040 | P2/P3 |
| REQ-041 | P2/P3 |
| REQ-042 | P2/P3 |
| REQ-043 | P1 |
| REQ-044 | P1 |
| REQ-045 | P2/P3 |
| REQ-046 | P2/P3 |
| REQ-047 | P1 |
| REQ-048 | P2/P3 |
| REQ-049 | P1 |
| REQ-050 | P2/P3 |
| REQ-051 | P1 |
| REQ-052 | P1 tipos básicos em tabela; P2 central avançada |
| REQ-053 | P1 colagem segura textual; P2 transformação automática avançada |
| REQ-054 | P1 localizar/substituir básico; P2 regras avançadas |
| REQ-055 | P2/P3 |
| REQ-056 | P2/P3 |
| REQ-057 | P2/P3 |
| REQ-058 | P2/P3 |
| REQ-059 | P2/P3 |
| REQ-060 | P2/P3 |
| REQ-061 | P2/P3 |
| REQ-062 | P2/P3 |
| REQ-063 | P2/P3 |
| REQ-064 | P2/P3 |
| REQ-065 | P1 |
| REQ-066 | P1 |
| REQ-067 | P1 |
| REQ-068 | P1 |
| REQ-069 | P1 |
| REQ-070 | P1 |
| REQ-071 | P1 compatibilidade documental básica; P2 modelos/mala direta/formulários completos |
| REQ-072 | P2/P3 |
| REQ-073 | P2/P3 |
| REQ-074 | P1 |
| REQ-075 | P1 |
| REQ-076 | P1 |
| REQ-077 | P1 |
| REQ-078 | P1 |
| REQ-079 | P2/P3 |
| REQ-080 | P2/P3 |
| REQ-081 | P2/P3 |
| REQ-082 | P1 valores/aparência com aviso; P2 fórmulas e vínculos |
| REQ-083 | P1 ajuste de tabela comum; P2 comportamento completo da planilha |
| REQ-084 | P1 |
| REQ-085 | P1 |
| REQ-086 | P2/P3 |
| REQ-087 | P1 índice e hash; duração quando disponível |
| REQ-088 | P2/P3 |
| REQ-089 | P1 perfis básicos e marcadores; P2 volumes/tamanho avançado |
| REQ-090 | P2/P3 |
| REQ-091 | P2/P3 |
| REQ-092 | P1 prova de assinatura e entrega condicionada; A3 e demais variantes a validar |
| REQ-093 | P1 |
| REQ-094 | P1 proteção local e temporários; algoritmo e KDF a validar |
| REQ-095 | P1 |
| REQ-096 | P1 |
| REQ-097 | P2/P3 |
| REQ-098 | P2/P3 |
| REQ-099 | P2/P3 |
| REQ-100 | P1 instaladores; portátil e atualização assinada conforme prova |
| REQ-101 | P1 |
| REQ-102 | P1 cache e serviços sob demanda; P2 módulos especializados |
| REQ-103 | P2/P3 |
| REQ-104 | P2/P3 |
| REQ-105 | P2/P3 |
| REQ-106 | PV / P3 — avaliação separada |
| REQ-107 | P2/P3 |
| REQ-108 | P2/P3 |
| REQ-109 | P2/P3 |
| REQ-110 | P2/P3 |
| REQ-111 | P2/P3 |
| REQ-112 | P2/P3 |
| REQ-113 | P2/P3 |
| REQ-114 | P2/P3 |
| REQ-115 | P2/P3 |
| REQ-116 | P1 verificação do núcleo; P2 recálculo de módulos futuros |
| REQ-117 | P2/P3 |
| REQ-118 | P1 acessibilidade/atalhos básicos; P2 recursos adicionais |
| REQ-119 | P2/P3 |
| REQ-120 | P1 |
| REQ-121 | P0 + P1 |
| REQ-122 | P2/P3 |
| REQ-123 | P2/P3 |
| REQ-124 | P1 texto/imagens/tabelas; P2 planilha funcional |
| REQ-125 | P1 |
| REQ-126 | P2/P3 |
| REQ-127 | P2/P3 |
| REQ-128 | P2/P3 |
| REQ-129 | P2/P3 |
| REQ-130 | P2/P3 |
| REQ-131 | P2/P3 |
| REQ-132 | P2/P3 |
| REQ-133 | P2/P3 |
| REQ-134 | P2/P3 |
| REQ-135 | P2/P3 |
| REQ-136 | P2/P3 |
| REQ-137 | P2/P3 |
| REQ-138 | P2/P3 |
| REQ-139 | P2/P3 |
| REQ-140 | P2/P3 |
| REQ-141 | P2/P3 |
| REQ-142 | P1 estilo destino e texto seguro; P2 transformação por propriedades |
| REQ-143 | P2/P3 |
| REQ-144 | P2/P3 |
| REQ-145 | P1 largura/altura tabelas; P2 propriedades completas |
| REQ-146 | P2/P3 |
| REQ-147 | P2/P3 |
| REQ-148 | P2/P3 |
| REQ-149 | P2/P3 |
| REQ-150 | P2/P3 |
| REQ-151 | P2/P3 |
| REQ-152 | P2/P3 |
| REQ-153 | P2/P3 |
| REQ-154 | P2/P3 |
| REQ-155 | P2/P3 |
| REQ-156 | P2/P3 |
| REQ-157 | P2/P3 |
| REQ-158 | P2/P3 |
| REQ-159 | P1 |
| REQ-160 | P1 |
| REQ-161 | P1 |
| REQ-162 | P1 |
| REQ-163 | P1 |
| REQ-164 | P1 |
| REQ-165 | P1 |
| REQ-166 | P1 |
| REQ-167 | P0 + P1 |
| REQ-168 | P1 |
| REQ-169 | P1 |
| REQ-170 | P1 |
| REQ-171 | P1 |
| REQ-172 | P0 + P1 |
| REQ-173 | P1 |
| REQ-174 | P1 OCR básico sob demanda e revisão; motor e desempenho a validar |
| REQ-175 | P2/P3 |
| REQ-176 | P1 |
| REQ-177 | P1 |
| REQ-178 | P1 manifesto e validação; assinatura destacada depende de prova |
| REQ-179 | P1 |
| REQ-180 | P1 |
| REQ-181 | P2/P3 |
| REQ-182 | P2/P3 |
| REQ-183 | P2/P3 |
| REQ-184 | PV / P3 — avaliação separada |
| REQ-185 | P1 |
| REQ-186 | P1 snapshot e exportação; assinatura condicionada a POC |
| REQ-187 | P0 + P1 |
| REQ-188 | P0 + P1 |
