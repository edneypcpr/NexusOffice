# Nexus Office — Especificação de requisitos de software

**Versão:** 1.0.0-rc.4 | **Data:** 08/12/2026 | **Estado:** consolidação para revisão; não homologado

## 1. Finalidade e controle

**Complementação rc.4 (prevalece em caso de conflito de escopo):** primeira versão centrada em editor, imagens, hierarquia/remissões/índices, tabelas convencionais, PDF e HTML indexado. `.nexus` é formato nativo padrão; DOC/DOCX/ODT continuam interoperáveis mediante validação. Os 158 requisitos históricos são mantidos literalmente; a prioridade histórica não equivale à fase de entrega. A matriz de fases em `ESCOPO_V1.md` governa o planejamento, sem reclassificar O/P/V. Planilha funcional completa, sincronização, importadores especializados e colaboração ficam para evolução; não são descartados. Collabora Online permanece V. Nenhuma proposta técnica adicional se presume aprovada só por constar desta consolidação.

Editor documental de uso geral, inicialmente pessoal/profissional, com possibilidade de comercialização futura. Prioridades: Windows e Linux, funcionamento offline, familiaridade com Word PT-BR, planilhas dentro do documento, imagens precisas, PDF fiel e baixo consumo de memória. Nome provisório: Nexus Office.

Esta especificação consolida as conversas disponíveis. Não representa software implementado. Depois de aprovada, será a fonte de referência versionada; nenhum requisito poderá ser removido ou substancialmente alterado sem autorização. Identificadores são permanentes. A versão Electron 0.1 Alpha permanece protótipo histórico, sem homologação completa; não é a arquitetura definitiva.

### Legenda da matriz
- **O:** exigência expressa do usuário ou objetivo diretamente decorrente dela; redação sujeita à aprovação desta minuta.
- **P:** proposta anterior do assistente, ainda sujeita à confirmação; não constitui compromisso de implementação.
- **V:** alternativa técnica a validar, não decisão definitiva.
- Prioridade **1**: núcleo e diferenciais essenciais; **2**: evolução importante; **3**: módulo opcional/posterior. Prioridades propostas, não aprovadas individualmente.
- Estado comum a todos os requisitos: **não homologado**. Implementação definitiva pendente; funcionalidades experimentais do Alpha não equivalem a cumprimento. Os critérios de aceitação abaixo são planejados, não resultados executados.

## 2. Matriz histórica — REQ-001 a REQ-064

| ID | Requisito e regra de funcionamento | Classe/prioridade | Critério de aceitação |
|---|---|---|---|
| REQ-001 | Windows e Linux; mesmo formato de documento | O/1 | Abrir, editar e salvar o mesmo arquivo em ambos, sem perda de conteúdo; comparar paginação. |
| REQ-002 | Operação local offline sem login obrigatório | O/1 | Desconectar a rede e criar, editar, salvar, reabrir e exportar PDF. |
| REQ-003 | Atalhos Word PT-BR, personalizáveis | O/1 | Validar perfil contra Word PT-BR de referência, inclusive Ctrl+B salvar, Ctrl+A abrir, Ctrl+O novo, Ctrl+N negrito, Ctrl+I itálico, Ctrl+S sublinhado, Ctrl+T selecionar tudo; resolver conflitos. |
| REQ-004 | Retrocompatibilidade DOC e DOCX | O/1 | Abrir e exportar amostras antigas e modernas, comparar conteúdo, estilos, paginação e avisar perdas. |
| REQ-005 | ODT, TXT e RTF | O/1 | Abrir e salvar amostras com acentos; distinguir limitações inerentes ao TXT. |
| REQ-006 | Quadros inteligentes de imagens | O/1 | Colar várias imagens em quadros dimensionados em cm, avançar automaticamente, paginar e preservar proporções. |
| REQ-007 | Manipulação gráfica inspirada no Google Docs | O/1 | Arrastar, redimensionar, recortar e anotar visualmente, sem deslocamentos inesperados. |
| REQ-008 | Preservar imagens originais | O/1 | Comparar dimensões em pixels e, quando incorporados como arquivos, SHA-256 dos originais; não reamostrar por padrão. |
| REQ-009 | Planilhas integradas com fórmulas | O/1 | Editar células e recalcular referências e funções sem abrir aplicativo externo. |
| REQ-010 | Planilhas respeitam margens | O/1 | Importar tabela larga em A4 e verificar ajuste sem corte ou perda silenciosa de legibilidade. |
| REQ-011 | Retrato e paisagem por seção | O/1 | Alternar orientações no mesmo documento e exportar PDF com dimensões corretas. |
| REQ-012 | PDF único com mídias incorporadas | O/1 | Remover arquivos externos e extrair áudio/vídeo do PDF; comparar hashes. Reprodução depende do leitor. |
| REQ-013 | Senha para abertura | O/1 | Documento editável e PDF convencional rejeitam abertura sem senha correta; testar criptografia e temporários. |
| REQ-014 | Armazenamento local ou nuvem à escolha | O/2 | Salvar e recuperar localmente e em provedor autorizado; local não depende de conta. |
| REQ-015 | Edição online compartilhada | O/2 | Dois usuários editam documento com permissões distintas; testar sincronização e conflitos. |
| REQ-016 | Integridade SHA-256 | P/2 | Gerar manifesto e verificar hashes após extração; alteração deve ser detectada. |
| REQ-017 | Análise biométrica opcional | P/3 | Avaliar legalidade, autorização, condições do provedor, qualidade e limites; não considerar similaridade prova de identidade; sem envio externo automático. |
| REQ-018 | Análise financeira | P/2 | Importar dados, agrupar contrapartes, reconciliar totais e gerar fluxo rastreável. |
| REQ-019 | Análise cartográfica | P/3 | Importar coordenadas e camadas, distinguir trajetos documentados e inferidos. |
| REQ-020 | Análise audiovisual | P/3 | Sincronizar mídias, extrair quadros e registrar ajustes temporais sem alterar originais. |
| REQ-021 | Baixo consumo de RAM | O/1 | Medir memória e desempenho contra LibreOffice original em condições equivalentes; fixar metas após baseline. |
| REQ-022 | Possibilidade de comercialização | O/1 | Inventário de dependências, licenças, obrigações de distribuição e marcas; revisão antes de distribuir. |
| REQ-023 | Aproveitamento do LibreOffice | V/1 | Prova de conceito Writer/Calc/UNO para atalhos, imagens, planilhas paginadas e PDF; medir RAM. |
| REQ-024 | Hierarquia de capítulos sem limite artificial | O/1 | Criar, mover e reabrir estrutura com pelo menos 20 níveis; registrar limitações DOCX/ODT e do motor. |
| REQ-025 | Índices e subíndices independentes | O/1 | Gerar sumário geral e por capítulo, atualizar numeração e páginas após reorganização. |
| REQ-026 | Planilha editável diretamente no documento | O/1 | Digitar e alterar fórmulas na página, sem janela externa do Calc. |
| REQ-027 | Colagem de intervalos completos | O/1 | Copiar bloco retangular de Excel/Calc e colar de uma vez com linhas e colunas corretas. |
| REQ-028 | Preservar fórmulas, estilos e mesclagens | O/1 | Comparar amostra importada com original; referências ausentes devem ser sinalizadas. |
| REQ-029 | Planilhas distribuídas entre páginas | O/1 | Tabela longa continua em páginas seguintes automaticamente, com cabeçalho repetido configurável. |
| REQ-030 | Disposição precisa do texto ao redor de imagens | O/1 | Testar esquerda, direita, ambos os lados, acima/abaixo, em linha, frente/atrás e afastamentos, sem sobreposição involuntária. |
| REQ-031 | Ancoragem e bloqueio independentes | O/1 | Fixar posição/tamanho/proporção e alterar texto adjacente; verificar comportamento previsto. |
| REQ-032 | Guias magnéticas e precisão milimétrica | P/1 | Posicionar por coordenadas e alinhar bordas/centros, espaçar uniformemente; desligar encaixe. |
| REQ-033 | Quadros rígidos, flexíveis e composição livre | O/1 | Usar os três modos no mesmo arquivo; mudar modo sem perder original. |
| REQ-034 | Edição gráfica diretamente na imagem | O/1 | Criar setas, linhas, retângulos, círculos e textos editáveis sem janela externa. |
| REQ-035 | Vínculo imagem, legenda e anotações | O/1 | Mover/redimensionar imagem e confirmar alinhamento das anotações e legenda. |
| REQ-036 | Substituição de imagens preservando formatação | P/1 | Trocar imagem sem mudar quadro, alinhamento ou legenda; definir tratamento das anotações. |
| REQ-037 | Ajuste automático às margens | O/1 | Alterar margem e orientação; imagens e planilhas ajustam-se conforme regra selecionada. |
| REQ-038 | XLS e XLSX | O/1 | Abrir, editar, importar e exportar amostras com fórmulas e formatação; relatar incompatibilidades. |
| REQ-039 | CSV, TSV e ODS | O/1 (CSV); P/2 (TSV/ODS) | Importar/exportar com configuração de formato e conferir dados; CSV/TSV não preservam estilos nem múltiplas abas. |
| REQ-040 | Retrocompatibilidade de planilhas | O/1 | Validar arquivos XLS antigos e resultados de fórmulas, sem conversão destrutiva silenciosa. |
| REQ-041 | Importação seletiva de abas, linhas e colunas | P/1 | Selecionar intervalo/abas e importar exatamente o conjunto escolhido. |
| REQ-042 | Detecção de delimitadores e codificação | P/1 | Testar vírgula, ponto e vírgula, tabulação, barra vertical, UTF-8, UTF-16, CP1252 e ISO-8859-1; permitir correção. |
| REQ-043 | Preservação integral de identificadores | O/1 | CPF, IMEI, ICCID, contas e identificadores longos mantêm todos os dígitos e zeros iniciais. |
| REQ-044 | Controle de conversão automática | O/1 | Colunas texto não convertem datas, notação científica ou códigos em números. |
| REQ-045 | Grandes bases com baixo consumo de memória | O/1 | Importar e filtrar CSV de 500 mil registros com medição de RAM e sem renderizar todo o conjunto; meta a definir. |
| REQ-046 | Vinculação dinâmica planilha-relatório | P/2 | Alterar célula vinculada e atualizar tabela, gráfico e campo textual correspondente. |
| REQ-047 | Preservação e incorporação do arquivo original | O/1 | Incorporar arquivo original opcionalmente ao documento/PDF e verificar identidade binária. |
| REQ-048 | Exportação independente de planilhas integradas | P/2 | Exportar tabela selecionada para XLSX/ODS/CSV, explicitando perdas inerentes ao formato. |
| REQ-049 | Bloquear execução automática de macros | P/1 | Abrir arquivo com macro e comprovar que não foi executada. |
| REQ-050 | Importação/exportação seletiva de registros filtrados | P/2 | Aplicar filtro e conferir que apenas registros selecionados foram transferidos. |
| REQ-051 | Normalização numérica internacional | O/1 | Interpretar 1,250.75 e 1.250,75 conforme origem e apresentar 1.250,75 em pt-BR. |
| REQ-052 | Tipos por célula, coluna, tabela e documento | O/1 | Configurar tipos distintos e confirmar comportamento persistente ao reabrir. |
| REQ-053 | Conversão automática ao colar | O/1 | Colar lote em coluna pré-configurada, converter conforme regra e sinalizar exceções. |
| REQ-054 | Substituição avançada de caracteres | O/1 | Substituir ou remover caracteres/textos na seleção, inclusive ponto, vírgula, x e espaços; conferir prévia. |
| REQ-055 | Expressões regulares | P/2 | Aplicar expressão em intervalo selecionado, com prévia, cancelamento e desfazer. |
| REQ-056 | Perfis reutilizáveis de importação | P/2 | Salvar regras de origem, tipos, delimitadores e aplicar novamente a outro extrato. |
| REQ-057 | Separação automática de créditos e débitos | P/2 | Interpretar C/D, sinal negativo e parênteses apenas conforme perfil; conferir totais. |
| REQ-058 | Tipos especializados de células | P/2 | Testar CPF/CNPJ, telefone, placa, IMEI/IMSI/ICCID, conta, PIX, data/hora, IP, coordenadas, hash e texto. |
| REQ-059 | Precisão monetária decimal | P/1 | Conferir cálculos monetários com referência decimal exata; documentar diferenças do motor Calc/Excel. |
| REQ-060 | Histórico reversível de transformação | P/2 | Reordenar, desativar e reaplicar etapas sem modificar a fonte. |
| REQ-061 | Detecção de ambiguidades numéricas | O/1 | Sinalizar 1.234 quando origem não determinada; não adivinhar silenciosamente. |
| REQ-062 | Preservar valores originais importados | O/1 | Consultar valor bruto e normalizado; confirmar distinção entre vazio e zero. |
| REQ-063 | Prévia antes de alterações em massa | P/1 | Mostrar amostras, quantidade de alterações e erros; cancelar sem mudanças. |
| REQ-064 | Conciliação de movimentações e saldos | P/2 | Comparar saldo inicial + créditos - débitos com saldo final; evidenciar diferença. |

## 3. Requisitos complementares recuperados das conversas

A numeração abaixo é nova; não substitui os IDs históricos.

| ID | Requisito | Classe/prioridade | Critério de aceitação |
|---|---|---|---|
| REQ-065 | Interface familiar ao Word, abas, menus contextuais, painel de propriedades | O/1 | Editar documento com comandos acessíveis sem alternar aplicativo; testar usabilidade. |
| REQ-066 | A4 e outros tamanhos, réguas, margens, zoom, visualização paginada e impressão | O/1 | Comparar medidas e página impressa/exportada. |
| REQ-067 | Estilos, fontes, parágrafos, listas, tabulações, recuos, entrelinhas, pincel, desfazer/refazer | O/1 | Executar operações básicas e reabrir sem perda. |
| REQ-068 | Cabeçalhos/rodapés por seção, numeração, quebras, órfãs/viúvas, notas de rodapé/fim | P/1 | Testar seções e continuidade de notas e páginas. |
| REQ-069 | Referências cruzadas e índices de figuras, tabelas, gráficos, mídias, mapas e anexos | P/1 | Renumerar após inserções e remoções; conferir referências e marcadores PDF. |
| REQ-070 | Ortografia pt-BR, autocorreção, dicionário jurídico, localizar/substituir | P/2 | Revisar amostra, cadastrar termos e testar substituições. |
| REQ-071 | Modelos DOT/DOTX/ODT, HTML, DOCM (parcial), mala direta, formulários | P/2 | Importar modelos, preencher campos, sinalizar perdas e não executar macros. |
| REQ-072 | Controle de alterações, comentários, comparação de versões e documentos | P/2 | Inserir, aceitar/rejeitar alterações, comparar texto, imagens e fórmulas. |
| REQ-073 | Equações/LaTeX, citações e bibliografia | P/2 | Editar e exportar exemplos sem perder símbolos e referências. |
| REQ-074 | Imagens: ajustar, preencher/recortar, original e esticar explicitamente | P/1 | Testar diferentes proporções; modo ajustar não deforma; recorte reversível. |
| REQ-075 | Colagem convencional, especial, sequencial, lote/pasta e com legenda | P/1 | Preencher quadros e criar novas linhas/páginas sem operação célula a célula. |
| REQ-076 | Presets fotográficos, bordas, espaçamentos, legendas e numeração | P/1 | Salvar modelo de 2/3 colunas e reaplicar com geometria idêntica. |
| REQ-077 | Camadas, cor, espessura, opacidade, rotação, agrupamento, ordem, bloqueio | P/1 | Anotações permanecem vetoriais/editáveis e acompanham transformações. |
| REQ-078 | Original de imagem acessível, recorte não destrutivo, restauração e exportação | O/1 | Recuperar original após edições; distinguir arquivo importado de conteúdo da área de transferência. |
| REQ-079 | Prancheta múltipla interna opcional | P/2 | Copiar/reordenar/colar itens, limpar em documento sigiloso. |
| REQ-080 | Fórmulas, referências, filtros, validação, formatação condicional, gráficos e tabelas dinâmicas | O/1 (fórmulas); P/2 (demais) | Comparar SOMA, MÉDIA, SE, SOMASE, PROCV e PROCX e demais recursos com amostras; registrar divergências. |
| REQ-081 | Importação XLSM/XLSB, OFX e TXT delimitado | P/2 | Avaliar filtros e limitações; não prometer preservação de macros VBA. |
| REQ-082 | Modos de colagem: fórmulas, valores, aparência estática, vínculo externo opcional | P/1 | Verificar cada modo e informar referências quebradas; padrão autossuficiente. |
| REQ-083 | Colunas ajustadas proporcionalmente, por conteúdo, fonte mínima ou seção paisagem | O/1 | Planilha não ultrapassa margens; usuário aprova redução de legibilidade ou divisão horizontal. |
| REQ-084 | PDF como saída principal com fidelidade visual e fontes incorporadas quando licenciadas | O/1 | Comparar PDF com visualização de edição, páginas, margens, textos e imagens. |
| REQ-085 | Exportação sem redução de resolução por padrão; perfis original, 600/300/150/96 DPI | O/1 | Inspecionar imagens do PDF; opções de compressão explícitas; original anexado quando necessário. |
| REQ-086 | PDF/A-3 e PDF/A-4f com anexos, validação | P/2 | Validar conformidade com ferramenta apropriada; impedir criptografia e multimídia ativa nesses perfis. |
| REQ-087 | Índice de mídias internas: ID, nome, tamanho, duração, origem, página e hash | O/1 | Navegar pelo índice e extrair arquivos sem caminho externo. |
| REQ-088 | Reprodução de mídias no leitor próprio e opcionalmente no PDF convencional | P/2 | Reproduzir formatos testados; informar leitores que não suportam reprodução. |
| REQ-089 | Exportação PDF por páginas, volumes, tamanho máximo, marcas-d'água, links, marcadores | P/2 | Conferir opções e avisar quando limite de tamanho conflitar com qualidade original. |
| REQ-090 | OCR pesquisável, união/divisão, reordenação, extração, rotação e inserção de páginas PDF | P/2 | Executar operações e verificar resultado; preservar original. |
| REQ-091 | Tarjamento real e perfis integral/restrito/público | P/2 | Verificar ausência dos dados removidos em texto, OCR, imagens, metadados e anexos. |
| REQ-092 | Assinatura digital PAdES/ICP-Brasil, A1/A3 a validar | P/2 | Assinar e validar em leitores independentes; testar certificados por SO. |
| REQ-093 | Permissões PDF de edição/cópia/impressão; senha de proprietário | P/2 | Aplicar e verificar em leitor compatível; não prometer DRM inviolável. |
| REQ-094 | Criptografia AES-256 candidata, arquivos temporários protegidos, bloqueio por inatividade | P/1 | Testar abertura, recuperação, temporários e ausência de conteúdo em claro indevido. |
| REQ-095 | Modo sigiloso local, sem telemetria/sincronização externa, controle de acesso e auditoria | P/1 | Monitorar conexões e arquivos locais em testes com dados sintéticos. |
| REQ-096 | Formato nativo aberto/documentado, autossuficiente e retrocompatível | P/1 | Reabrir versões antigas e preservar originais, planilhas, anotações e histórico. |
| REQ-097 | Google Drive, OneDrive, Dropbox, Nextcloud, NAS, S3, servidor próprio (opcionais) | O/2 (escolha local/nuvem); P/2 (provedores adicionais) | Testar provedores selecionados, permissões, falha de rede e armazenamento local. |
| REQ-098 | Colaboração: papéis, convites, comentários, cursores, histórico, bloqueio final, sincronização | P/2 | Testar concorrência, revogação de acesso e conflitos offline; Drive sozinho não resolve coedição. |
| REQ-099 | macOS, Web/PWA e servidor institucional opcional | P/3 | Validar plataformas separadamente; esclarecer limites de recursos web/offline. |
| REQ-100 | Instaladores Windows/Linux e portátil, atualizações assinadas | P/2 | Instalar, atualizar e desinstalar em ambientes limpos; respeitar políticas institucionais. |
| REQ-101 | Salvamento incremental/automático, backup, recuperação e deduplicação | P/1 | Simular falha, recuperar última versão válida e confirmar integridade. |
| REQ-102 | Carregamento sob demanda, miniaturas, mídia em fluxo, módulos opcionais | P/1 | Medir RAM e tempo em documentos extensos; fechar arquivo e verificar liberação de recursos. |
| REQ-103 | Comparação visual de imagens, sobreposição, zoom sincronizado, régua e ângulos | P/3 | Comparar exemplos sintéticos, documentar calibração e não inferir identidade automaticamente. |
| REQ-104 | Tratamento de imagens: brilho, contraste, gama, níveis, RGB, ruído, nitidez, perspectiva, interpolação | P/3 | Processar cópia, registrar parâmetros e reproduzir resultado; não inventar detalhes probatórios. |
| REQ-105 | Metadados EXIF, duplicidade e similaridade visual, OCR | P/3 | Extrair metadados e testar com arquivos conhecidos; distinguir similaridade de igualdade binária. |
| REQ-106 | Módulo opcional de análise facial e avaliação de integração biométrica externa (Amazon Rekognition, referência funcional CompareFaces) | P/3 | Documentar viabilidade, condições de uso, autorização institucional, proteção de dados e limitações; validar interface e documentação com dados sintéticos e respostas simuladas; nenhuma identificação automática, envio externo automático ou conclusão de identidade a partir de pontuação. Ver seção 4.6. |
| REQ-107 | Vínculos e fluxogramas vetoriais com conectores e dados vinculados | P/3 | Atualizar dados de exemplo e exportar diagrama legível. |
| REQ-108 | Cadastro de entidades e variáveis reutilizáveis, referências dinâmicas | P/2 | Atualizar campo único e propagar referências; não mesclar entidades incertas. |
| REQ-109 | Linha do tempo com fontes, fusos horários e mídias | P/3 | Importar registros, ordenar cronologia e conferir origem de eventos. |
| REQ-110 | Cartografia KML/KMZ, GPX, GeoJSON, mapas offline, ERBs e LPR | P/3 | Plotar dados de teste e distinguir área estimada de localização comprovada. |
| REQ-111 | Vídeo: múltiplas câmeras, sincronização, quadro a quadro e extração de quadros | P/3 | Ajustar diferença de relógios mantendo timestamps originais e log. |
| REQ-112 | Transcrição local/opcional, segmentos temporais, interlocutores e revisão | P/3 | Vincular trechos ao áudio, sinalizar inaudíveis e permitir revisão manual. |
| REQ-113 | IA opcional, OCR, tradução, revisão, extração, pesquisa semântica e análise | P/3 | Desabilitar IA externa por padrão em modo sigiloso, distinguir dados de inferências. |
| REQ-114 | Projetos com múltiplos documentos, anexos e pesquisa global local | P/3 | Indexar texto/OCR/metadados/transcrições com respeito a permissões. |
| REQ-115 | Importação HTML de relatórios com mídias locais | P/2 | Importar HTML e anexos existentes sem executar scripts nem depender de caminhos externos; sinalizar faltantes. |
| REQ-116 | Verificação pré-exportação | P/1 | Detectar tabelas fora das margens, imagens deformadas, fontes ausentes, legendas separadas, links e fórmulas inválidos. |
| REQ-117 | Extensões e automações isoladas, scripts opcionais com permissões | P/3 | Extensão sem permissão não acessa arquivos/rede; macros não confiáveis bloqueadas. |
| REQ-118 | Acessibilidade, modo escuro, atalhos configuráveis, navegação e divisão de tela | P/2 | Testar teclado, leitores de tela e visualização em duas áreas. |
| REQ-119 | Leitor PDF integrado com anexos, verificação e busca | P/2 | Abrir PDF gerado, extrair anexos, conferir hashes e navegar por índice. |
| REQ-120 | Sem assinatura obrigatória para funcionalidades essenciais, independência de nuvem | P/1 | Instalação local e uso básico sem contratação; custos externos opcionais informados. |
| REQ-121 | Código e documentação versionados, testes de regressão e manutenção independente | O/1 | Cada entrega tem versão, mudanças, requisitos afetados, testes reais, pendências e dependências. |
| REQ-122 | Perfil de atalhos Excel PT-BR na planilha integrada | P/1 | Testar atalhos de navegação, edição e seleção contra referência; não conflitar com editor textual. |
| REQ-123 | Validação de tipos e moeda: apresentação não é câmbio | O/1 | Formatar valor sem alterar sua moeda real; bloquear relabelagem incorreta, distinguir precisão, arredondamento e conversão cambial explícita. |
| REQ-124 | Paginação, imagens e planilhas com comportamento previsível ao editar conteúdo anterior | O/1 | Inserir/remover parágrafos e conferir ancoragem, margens, quebra de página e legenda; desfazer retorna ao estado anterior. |
| REQ-125 | Sandbox, importação segura e bloqueio de conteúdo ativo não confiável | P/1 | Testar arquivos malformados, macros, HTML e anexos; limitar acessos e evitar execução automática. |


## 3A. Complementação — REQ-126 a REQ-158

| ID | Requisito e regra de funcionamento | Classe/prioridade | Critério de aceitação |
|---|---|---|---|
| REQ-126 | Aproveitamento funcional do Calc como motor interno, sem janela externa obrigatória | V/1 | Validar edição, cálculo e operações de intervalos no documento; registrar limites da integração. |
| REQ-127 | Atalhos Excel PT-BR personalizáveis | O/1 | Comparar perfil com Excel PT-BR de referência, incluindo navegação, edição, seleção e preenchimento. |
| REQ-128 | Alça de preenchimento automático | O/1 | Selecionar 1 e 2 e arrastar para gerar 3 a 10; testar também cópia de valor único. |
| REQ-129 | Reconhecimento de sequências e progressões | O/1 | Testar números, datas, horários, meses, dias da semana e códigos alfanuméricos; permitir escolher copiar ou continuar série. |
| REQ-130 | Preenchimento por duplo clique | P/1 | Preencher até o limite da região adjacente, com desfazer e sem sobrescrita inesperada. |
| REQ-131 | Referências relativas, absolutas e mistas | O/1 | Copiar fórmulas A1, $A$1, A$1 e $A1 e comparar resultados com Excel. |
| REQ-132 | Barra de fórmulas integrada e endereço da célula | O/1 | Selecionar célula, visualizar e editar fórmula, confirmar ou cancelar. |
| REQ-133 | Compatibilidade ampla de funções Excel | O/1 | Comparar funções matemáticas, lógicas, financeiras, estatísticas, texto, datas, pesquisa, matrizes dinâmicas e referências entre abas; informar incompatibilidades, sem prometer equivalência integral. |
| REQ-134 | Atalhos contextuais entre texto e planilha | O/1 | Alternar foco sem executar comando do contexto errado; validar perfis Word e Excel PT-BR. |
| REQ-135 | Ferramentas contextuais de planilha | O/1 | Exibir ferramentas de células, filtros, classificação, mesclagem, linhas, colunas, ajuste automático, validação e formatação condicional quando selecionada; gráficos e tabelas dinâmicas conforme viabilidade. |
| REQ-136 | Preenchimento relâmpago por exemplos | P/2 | Testar extração e combinação de textos por padrões, com prévia e confirmação; distinguir da alça de preenchimento. |
| REQ-137 | Congelamento de linhas e colunas | P/1 | Fixar cabeçalho e colunas durante rolagem na edição; não confundir com repetição de cabeçalho na impressão. |
| REQ-138 | Operações sobre intervalos completos | O/1 | Selecionar, copiar, colar, mover, preencher, formatar e excluir intervalos sem operar célula por célula. |
| REQ-139 | Central avançada de formatação de células | O/1 | Abrir painel com número, alinhamento, fonte, bordas, preenchimento, transformação, validação e proteção; aplicar e cancelar mudanças. |
| REQ-140 | Equivalência funcional com Formatar Células do Excel | O/1 | Validar Ctrl+1 no perfil correspondente, categorias numéricas, data/hora, percentual, contábil, texto, alinhamento horizontal/vertical, quebra de texto e estilos. |
| REQ-141 | Máscaras e formatos personalizados | O/1 | Aplicar prefixos, sufixos, casas decimais, máscaras e arredondamento configurável; preservar valor subjacente e moeda real. |
| REQ-142 | Colagem obedecendo propriedades de destino | O/1 | Colar valores internacionais em coluna previamente configurada; manter estilo de destino e converter segundo regra explícita, com aviso de ambiguidades. |
| REQ-143 | Bloqueio independente de formatação e conteúdo | P/1 | Proteger estilo sem bloquear entrada de dados e vice-versa; validar proteção e permissões. |
| REQ-144 | Perfis reutilizáveis de propriedades de células | O/1 | Salvar e reutilizar estilo inteligente com aparência, tipo, origem numérica e regras de transformação em outro documento. |
| REQ-145 | Limites de largura e altura | P/1 | Definir dimensões mínimas/máximas e altura automática; sinalizar conteúdo que não caiba sem perda de legibilidade. |
| REQ-146 | Colagem especial avançada | O/1 | Testar valores, fórmulas, formatos, estilo de destino, transposição, regras de transformação, ignorar vazios e operações de adição/subtração. |
| REQ-147 | Validação personalizada de conteúdo | O/1 | Testar listas suspensas, limites, datas, CPF/CNPJ, identificadores e duplicidades; sinalizar dados inválidos sem correção silenciosa. |
| REQ-148 | Propriedades aplicáveis individualmente ou em massa | O/1 | Aplicar a célula, intervalo, linha, coluna ou planilha inteira com prévia e desfazer. |
| REQ-149 | Proteção individual de fórmulas | P/1 | Bloquear alterações acidentais nas fórmulas mantendo células de entrada editáveis. |
| REQ-150 | Transformação vinculada às propriedades da célula | O/1 | Aplicar substituições literais (inclusive ponto, vírgula e x) ou regras configuradas antes da interpretação numérica; preservar bruto e registrar alterações. |
| REQ-151 | Layout moderno de planilhas integradas | O/1 | Reproduzir referência visual do usuário: tabela limpa no fluxo do texto, cabeçalhos, valores alinhados, totais e referências textuais vinculadas. |
| REQ-152 | Alternância entre edição e apresentação | O/1 | Alternar ao selecionar/sair da planilha, sem modificar dados, fórmulas, estilos ou dimensões de apresentação. |
| REQ-153 | Estilos visuais reutilizáveis | O/2 | Disponibilizar estilos clássico, minimalista, jurídico, financeiro, linhas alternadas e sem bordas; permitir salvar estilo próprio. |
| REQ-154 | Ocultação de controles de edição no PDF | O/1 | Exportar sem barra de fórmulas, alça, seleção ou campos de edição; mostrar resultados calculados, mantendo a formatação. |
| REQ-155 | Expansão temporária da planilha no próprio editor | P/2 | Expandir área de trabalho para muitas colunas e retornar ao documento sem abrir Calc externo nem perder alterações. |
| REQ-156 | Independência entre aparência e funcionalidade | O/1 | Trocar estilo sem alterar fórmulas, tipos de dados, filtros ou operações de seleção e preenchimento. |
| REQ-157 | Preservação do layout na exportação | O/1 | Comparar modo apresentação e PDF, inclusive margens, paginação, alinhamento, bordas e totais; testar tabela em retrato e paisagem. |
| REQ-158 | Configuração individual de elementos visíveis na impressão | P/2 | Selecionar exibição de cabeçalhos de linha/coluna, bordas e outros elementos imprimíveis; conferir prévia e PDF. |

## 4. Regras específicas de projeto

### 4.1 Imagens
Três modalidades independentes: quadro rígido de tamanho predefinido, quadro flexível com texto ao redor, composição livre. Tamanho em cm/mm ou proporção da área útil; não reduzir resolução digital ao redimensionar. Afastamentos do texto configuráveis; ancoragem ao fluxo, parágrafo, página ou quadro conforme viabilidade. Bloqueios independentes; guias magnéticas opcionais. Anotações editáveis em camada própria, sem alteração do original. Se imagem veio da área de transferência, não presumir recuperação dos bytes anteriores à cópia.

### 4.2 Planilhas
Interface na própria página do documento, sem exigir janela separada do Calc. Selecionar e colar intervalos completos de uma vez. Motor de cálculo interno é alternativa a testar. Renderizar tabela paginável, preservar fórmulas e referências, repetir cabeçalho e respeitar orientação/margens. Importar formatos com diagnóstico de perdas. A base grande pode permanecer separada logicamente da tabela apresentada, mas incorporada ao projeto se desejado. Não converter planilha em imagem como modo padrão.

**Complementação rc.2:** a preferência é aproveitar as funcionalidades do Calc, não apenas o cálculo, com experiência de edição semelhante ao Excel PT-BR. A arquitetura permanece condicionada à prova de conceito. Alça de preenchimento, séries, referências, filtros, seleção de intervalos e barra de fórmulas são requisitos. O modo de edição e o modo documental compartilham os mesmos dados. A apresentação limpa, conforme a imagem enviada pelo usuário, é referência visual, não obrigação de reproduzir campos arredondados da demonstração. A expansão interna é proposta, sem janela externa obrigatória. A impressão oculta controles de edição; totais vinculados ao texto devem atualizar e ser conferidos antes de exportar.

### 4.3 Dados bancários
Separar valor bruto, interpretação numérica, moeda real e apresentação. Por padrão, preservar original; conversão automática só mediante regra estabelecida. Exemplos: 1,250.75 (en-US) → 1.250,75 (pt-BR); 1.234 sem padrão é ambíguo; 1250,75D só é débito quando o perfil assim determina. Substituição literal (inclusive x) é operação distinta de interpretação de números; permitir escopo e prévia. Identificadores são texto. Não reconstituir dígitos já perdidos no arquivo de origem. Calcular moeda com precisão apropriada; verificar limitações de números binários do motor e usar tratamento decimal especializado quando necessário.

**Complementação rc.2:** propriedades configuráveis por célula, intervalo, linha, coluna ou planilha; perfis reutilizáveis incluem regras de colagem, formatos, máscaras, validação e transformação. A colagem pode respeitar o estilo de destino. A conversão numérica não deve transformar erros em zero, nem trocar a moeda real por mera formatação. Preservar o bruto, sinalizar falhas, permitir prévia e desfazer. A precisão monetária requer validação específica, inclusive se o Calc for utilizado.

### 4.4 PDF e segurança
PDF é saída principal. Arquivos anexados internamente, não somente links externos; hashes verificáveis. Reprodução embutida é opcional e depende do leitor. PDF/A não pode ser criptografado nem conter reprodução multimídia ativa. Oferecer perfis convencional para juntada e multimídia completo, sem garantir aceitação por sistemas judiciais. Senha efetiva de abertura é diferente de permissões de cópia/impressão. Em nuvem, confidencialidade depende do desenho da criptografia e colaboração; não prometer criptografia ponta a ponta antes de validar. Hash não substitui documentação de cadeia de custódia. Nenhum dado real sigiloso deve ser usado antes da homologação de segurança e das autorizações institucionais.

### 4.5 Compatibilidade e hierarquias
Sem limite artificial de níveis no modelo nativo, sujeito a recursos finitos; compatibilidade com Word/ODT pode exigir mapeamento ou extensão própria, com aviso de perdas. Importar/exportar DOC/DOCX/ODT/RTF/TXT e formatos de planilha conforme capacidades verificadas; não prometer equivalência total com Office, VBA ou OLE. Preservar fontes, layout e referências quando possível.

### 4.6 Análise facial — detalhamento do REQ-106
- Referência funcional solicitada: Amazon Rekognition, especialmente a modalidade de comparação facial (CompareFaces). A menção não constitui aprovação de fornecedor, integração operacional ou autorização para tratamento biométrico.
- Módulo separado do editor convencional, opcional e carregado sob demanda; avaliar custo, consumo de memória e possibilidade de processamento local sem assumir equivalência técnica.
- Interface prevista: visualização lado a lado, ampliação sincronizada, sobreposição regulável, documentação de qualidade, regiões anatômicas observáveis e limitações de perspectiva, iluminação e oclusão. Não transformar comparação visual em confirmação de identidade.
- Preservar imagens originais e registrar origem, SHA-256, data, parâmetros e tratamentos não destrutivos. Permitir documentar resultados técnicos legitimamente obtidos de serviços autorizados, com indicação de procedência, versão quando disponível e resposta original, observadas as regras de acesso e retenção.
- Eventual índice de similaridade não equivale a probabilidade de identidade nem constitui confirmação isolada. Não emitir identificação automática ou conclusão pericial baseada exclusivamente em pontuação.
- Integração externa permanece condicionada à avaliação jurídica, institucional, contratual, de segurança e privacidade. Nenhuma transmissão automática de imagens; nenhum dado real sigiloso em testes. Modo sigiloso permanece sem processamento externo por padrão.
- Aceitação nesta fase: especificação e estudo de viabilidade; protótipos de interface e testes com imagens sintéticas e respostas simuladas, verificação de preservação de originais, registro de procedência e ausência de conexões externas não autorizadas. Não considerar a funcionalidade implementada ou homologada.

## 5. Dependências e decisões pendentes

| Componente | Requisitos relacionados | Decisão pendente |
|---|---|---|
| Motor Writer/Calc | 003–011, 024–037, 065–083, 124, 126–138, 151–158 | Prova de conceito com extensões/UNO; avaliar LibreOfficeKit ou modificação direta se necessário. |
| Memória e distribuição | 001–002, 021–023, 099–102, 120–121 | Medir LibreOffice original e protótipos; não presumir que framework menor significa consumo menor. Electron não obrigatório; preservar Alpha. |
| PDF e segurança | 012–013, 016, 084–096, 116, 119, 125 | Avaliar exportador nativo e ferramentas complementares (QPDF, PDFBox/pikepdf, veraPDF, PAdES); licenças e testes necessários. |
| Importação e cálculo | 038–064, 080–083, 123, 139–150 | Verificar filtros, precisão monetária, dependências de fórmulas e importação em fluxo. |
| Colaboração | 014–015, 097–099 | Escolher infraestrutura de sincronização e regras de acesso; integração Drive não basta. |
| Módulos técnicos | 017–020, 103–115, 117 | Carregamento opcional, análise de autorização, privacidade e licenças. |

Tecnologias anteriormente citadas (Electron, Tauri, Qt/C++, Avalonia, React/TypeScript, Rust, Python, SQLite, Yjs, WebAssembly, OpenCV, FFmpeg, LibreOffice, HyperFormula, Tesseract, Whisper, Ollama, Fabric/Konva, ProseMirror/Tiptap e outras) são candidatas históricas, não dependências aprovadas. Auditar licenças e marcas antes de distribuição comercial. Não confundir código próprio com direitos sobre componentes de terceiros.

## 6. Homologação planejada

Testar em Windows e Linux (versões e distribuições a definir); cenários com 4/8/16/32 GB RAM conforme disponibilidade, documentos de 10/100/500 páginas, 100–200 imagens de alta resolução, mídias de grande volume, bases CSV extensas, documentos DOC/DOCX/ODT, XLS/XLSX e arquivos corrompidos/sintéticos. Medir RAM total dos processos e pico de exportação, tempo de abertura, resposta de edição e estabilidade. Não estabelecer números de desempenho antes da medição inicial. Registrar ambiente, versão, entrada, resultado esperado, resultado obtido e evidência. Marcar teste como aprovado somente após execução. Não utilizar dados sigilosos para os testes iniciais.

## 7. Processo e próxima etapa

1. Aprovar ou corrigir esta matriz; manter IDs inclusive se requisitos forem adiados ou rejeitados.
2. Criar ARQUITETURA.md, DECISOES.md, REGRAS_DESENVOLVIMENTO.md, TESTES.md, ROADMAP.md, CHANGELOG.md, PENDENCIAS.md, LICENCAS.md e CONTINUIDADE.md, um por etapa conforme acordado.
3. Criar repositório Git e preservar o Alpha anterior.
4. Prova de conceito LibreOffice: atalhos Word, imagens, planilha integrada paginável, qualidade PDF e hierarquia; medir consumo de memória.
5. Somente após resultados, decidir arquitetura e iniciar implementação definitiva.

**Histórico desta revisão:** rc.2 acrescenta REQ-126 a REQ-158, preserva as linhas REQ-001 a REQ-125 e complementa regras e dependências. Ainda requer aprovação do proprietário. Nenhum teste funcional foi executado nesta revisão.

**Histórico rc.3:** detalhamento do REQ-106 e inclusão da seção 4.6; os demais 157 requisitos permanecem textualmente inalterados. Nenhuma integração ou teste funcional realizado.

**Limitações desta minuta:** consolidação baseada no histórico disponível; pode haver requisitos omitidos ou interpretações que precisem de ajuste. Classificação e prioridades são propostas. Não houve alteração de código, auditoria de licenças nem execução de testes nesta entrega. A arquitetura permanece em avaliação.


## 5. Complementação rc.4 — REQ-159 a REQ-188

| ID | Requisito e regra de funcionamento | Classe/prioridade | Critério de aceitação |
|---|---|---|---|
| REQ-159 | Primeira versão especializada em texto, imagens, PDF e HTML; demais módulos preservados para evolução | O/1 | Homologar fluxo completo sem depender de Calc funcional, IA, nuvem ou módulos investigativos. |
| REQ-160 | Numeração automática de imagens opcional por seleção, grupo ou documento | O/1 | Selecionar conjunto, habilitar/desabilitar números, inserir, mover e excluir; imagens excluídas da sequência permanecem sem número; testar legenda manual. |
| REQ-161 | Itens e subitens com profundidade e quantidade sem teto artificial; remissões e índices no núcleo | O/1 | Criar 20 e 50 níveis e múltiplos índices; inserir/mover/excluir itens; salvar, reabrir e verificar remissões; 50 é cenário de teste, não limite. |
| REQ-162 | Remissões dinâmicas por identidade permanente, não por número exibido | O/1 | Referenciar item, subitem e imagem; inserir conteúdo anterior, atualizar número/página, excluir alvo e sinalizar referência órfã; PDF/HTML mantêm links válidos. |
| REQ-163 | Índices gerais e específicos independentes, sem teto artificial de quantidade | O/1 | Gerar sumário geral, sumário por capítulo e índices de imagens/tabelas/anexos; atualizar após reorganização, persistir configurações; HTML usa âncoras, PDF usa páginas e links. |
| REQ-164 | Inserção gráfica imediata por Ctrl+V e arrastar/soltar, sem diálogo obrigatório | O/1 | Colar captura em texto ou quadro vazio; arrastar arquivo ao local escolhido; colar sequência e avançar; verificar desfazer e ausência de ativação manual. |
| REQ-165 | Distribuição fotográfica parametrizável sempre disponível | O/1 | Criar quadros por linhas/colunas ou dimensões físicas, aplicar presets, espaçar, ajustar à área útil, expandir páginas sem invadir conteúdo alheio; preservar proporções. |
| REQ-166 | Modularidade transparente em documento misto | O/1 | Combinar texto, imagens, tabelas e mídias sem escolher tipo de documento; módulos opcionais não impedem edição básica nem visualização de objetos persistidos. |
| REQ-167 | Gerenciador de recursos com cache limitado e processamento pesado sob demanda | P/1 | Medir árvore de processos, abertura, inserção, zoom, exportação e fechamento com 100/500/1000 imagens; comprovar liberação ou registrar retenção; metas após baseline. |
| REQ-168 | Separar tabela convencional colada, planilha funcional incorporada e vínculo externo | O/1 | Colagem estática funciona sem inicialização adicional intencional do Calc; planilha funcional e atualização externa são operações explícitas, sem conversão silenciosa. |
| REQ-169 | Colagem inteligente em tabelas existentes ou novas | O/1 | Colar células, linhas, colunas e blocos; distinguir inserir/substituir; expandir e ajustar larguras às margens, preservando conteúdo fora da seleção; testar mesclagens e múltiplas páginas. |
| REQ-170 | Política de dimensionamento de colunas e colagem de fórmulas como valores na tabela comum | P/1 | Testar largura fixa, proporcional, igual, por conteúdo e mínimo legível; sinalizar fórmulas descartadas; oferecer expansão ou paisagem sem corte silencioso. |
| REQ-171 | Formato .nexus padrão, aberto, documentado e recuperável; interoperabilidade por exportação | O/1 | Criar, salvar e reabrir pacote; extrair componentes com ferramentas documentadas; DOC/DOCX/ODT exportados sem alterar fonte; registrar perdas. |
| REQ-172 | Separar representação portátil e área de trabalho incremental | P/1 | Alterar uma palavra em projeto com mídias grandes; medir bytes regravados; testar falha antes/depois do commit, recuperação, bloqueios e migração; não declarar ZIP como criptografia. |
| REQ-173 | Preservação gráfica e compressão seletiva, sem redução silenciosa | O/1 | Comparar pixels, dimensões, perfil de cor e hash de original anexado; usar compressão sem perdas ou JPEG direto quando possível; redução só autorizada, por imagem ou perfil. |
| REQ-174 | PDF com captura original, OCR pesquisável e anotações vetoriais | O/1 | Exportar captura PNG sem alteração visual não autorizada, pesquisar texto OCR, revisar erros; manter original e marcações independentes; OCR não é transcrição certificada. |
| REQ-175 | Vetorização ou reconstrução de capturas somente como derivação identificada | P/2 | Comparar saída com fonte, rotular reconstrução e preservar original; não substituir captura probatória nem inferir caracteres ausentes. |
| REQ-176 | HTML portátil indexado com arquivos incorporados ou caminhos relativos internos | O/1 | Mover pasta/ZIP extraído entre Windows/Linux, abrir index.html offline e navegar/reproduzir arquivos suportados; testar ./, ../ e ../../ sem escapar da raiz. |
| REQ-177 | Exportação de pacote probatório com HTML, evidências, índice, hashes e relatório formal | O/1 | Gerar conjunto com arquivos originais, metadados e manifesto; verificar referências e hashes, detectar arquivo alterado/ausente; PDF e assinatura conforme perfil e capacidade homologada. |
| REQ-178 | Manifesto assinado e verificação independente do pacote | P/1 | Assinar bytes definitivos do manifesto, incluir HTML/CSS/JS/índices/PDF e evidências na cobertura; verificar assinatura e hashes com utilitário independente; detectar extras; hash ZIP externo. |
| REQ-179 | Compactação seletiva ZIP/ZIP64 e mídia sob demanda | P/1 | Testar pacote acima de 4 GiB, nomes Unicode, duplicatas, traversal, links simbólicos e limites de descompressão; comparar hashes após extração; não recomprimir mídias com perda. |
| REQ-180 | HTML offline seguro e consulta sem instalação do Nexus | P/1 | Testar HTML estático com links relativos em navegadores Windows/Linux, sem CDN/rede; não executar HTML de evidência; fallback de download para codecs indisponíveis; busca avançada opcional. |
| REQ-181 | Biblioteca progressiva de perfis de bancos, operadoras e outras fontes | O/2 | Adicionar novo perfil a partir de amostra autorizada, sem exigir cobertura universal inicial; instituição pode ter múltiplos formatos; identificar estrutura e versão. |
| REQ-182 | Criador visual de perfis declarativos independentes do aplicativo | P/2 | Mapear campos, pré-visualizar transformações, salvar/importar/exportar versão; não executar código arbitrário; perfil alterado não muda resultados históricos. |
| REQ-183 | Modelo de procedência de telecomunicações sem presumir equivalência entre prestadoras | P/2 | Distinguir fornecedor dos dados, operadora comercial, rede, período e identificadores; validar fuso, IP e porta; campos desconhecidos permanecem desconhecidos. |
| REQ-184 | Collabora Online/WOPI como alternativa futura, não dependência do núcleo | V/2 | POC separada de coedição, conflitos, preservação de objetos Nexus, segurança, licenças e sincronização; nenhuma integração assumida. |
| REQ-185 | Histórico de comandos e desfazer/refazer coerente entre objetos do núcleo | P/1 | Inserir/mover/excluir imagem com legenda, índice e remissões; desfazer/refazer atomicamente; testar falha durante commit; futura integração Calc mantém requisito próprio. |
| REQ-186 | Finalização de versão consistente com PDF/HTML e controle de integridade | P/1 | Congelar snapshot, atualizar índices/remissões, exportar e validar; assinatura opcional antes do hash final; alterações posteriores não sobrescrevem exportação anterior sem autorização. |
| REQ-187 | Contratos de extensão versionados e preservação de objetos desconhecidos | P/1 | Abrir documento com objeto de módulo ausente, mostrar representação segura e preservar dados opacos; salvar sem descarte; testar versão incompatível e migração. |
| REQ-188 | Segurança de importação e exportação do núcleo desde primeira versão | P/1 | Bloquear macros, links externos automáticos, scripts importados, traversal e vazamento por temporários; testar offline com dados sintéticos; não confundir permissão PDF com imutabilidade. |
