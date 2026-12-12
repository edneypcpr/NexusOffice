# Nexus Office — Registro consolidado de decisões

Versão 0.2.0-rc.1 — 08/12/2026 — revisão para aprovação; nenhuma homologação.
A = direção expressa; AP = preliminar; P = proposta; V = validação; S = adiada/suspensa. A aprovação de uma direção não aprova automaticamente detalhes técnicos. Os registros históricos abaixo são literais e os novos qualificam seu escopo. Em conflito de fase, aplicar DEC-039 e ESCOPO_V1.md; em conflito técnico ou normativo, registrar pendência e solicitar decisão. Nenhuma exclusão nem alteração da classe dos 158 requisitos anteriores. A matriz normativa única é REQUISITOS.md rc.4; cópias antigas são históricas.

## 1. Novas decisões e qualificações
| ID | Estado | Decisão | Relação e condição |
|---|---|---|---|
| DEC-039 | A | Primeira versão editor/imagens/PDF/HTML, módulos futuros preservados | REQ-159–165; DEC-005/006/019 não revogados, apenas fase futura |
| DEC-040 | A | Numeração opcional de imagens e hierarquia/remissões/índices sem teto artificial no núcleo | REQ-160–163; DEC-009 detalhada |
| DEC-041 | A | Colagem rápida e distribuição gráfica permanente | REQ-164–165; DEC-008 detalhada |
| DEC-042 | AP | Modularidade transparente e cache/processamento por demanda | REQ-166–167; DEC-018/021/022 |
| DEC-043 | AP | Tabela comum colada separada de Calc funcional e vínculo externo | REQ-168–170; DEC-005/019/029 condicionadas |
| DEC-044 | A | Nexus padrão; DOC/DOCX/ODT como formatos interoperáveis; PDF prioritário | REQ-171; DEC-028 formato escolhido, implementação V |
| DEC-045 | AP | Salvamento incremental e representação portátil aberta | REQ-172; DEC-020/028/032 |
| DEC-046 | A | Preservação de originais e compressão seletiva; OCR e vetores independentes | REQ-173–175; DEC-010; vetorização derivada opcional |
| DEC-047 | A | HTML relativo e pacote indexado como saída complementar | REQ-176–177; DEC-010 complementada |
| DEC-048 | P | Manifesto assinado, validador independente, ZIP64 e HTML seguro offline | REQ-178–180; detalhes de assinatura e formato a validar |
| DEC-049 | AP | Perfis progressivos de dados por estrutura e instituição | REQ-181–183; DEC-006/030/034; etapa futura |
| DEC-050 | V | Collabora Online/WOPI em aberto para validação posterior | REQ-184; DEC-033; não dependência |
| DEC-051 | P | Comandos transacionais e finalização consistente | REQ-185–186; critérios técnicos a validar |
| DEC-052 | P | Contratos extensíveis versionados e segurança do núcleo | REQ-187–188; DEC-018/023 |
| DEC-053 | V | Metas de RAM e desempenho após baseline; sem homologação presumida | REQ-021/167; DEC-021 preservada |
| DEC-054 | P | Prioridades de entrega em matriz separada, sem reclassificar O/P/V | ESCOPO_V1.md; todos os IDs |
| DEC-055 | S | Biometria e colaboração completa fora da primeira versão | DEC-015/038/033; REQ-017/106/184 preservados |

## 2. Registros históricos (inalterados)
| ID | Estado | Decisão | Justificativa e condição | Requisitos relacionados |
|---|---|---|---|---|
| DEC-001 | A | Uso próprio inicialmente, possível comercialização futura | Escolha expressa; não implica modelo comercial definitivo nem licença proprietária de componentes de terceiros. | REQ-022,120 |
| DEC-002 | A | Windows e Linux prioritários; operação local offline | Mesmo documento entre sistemas; nuvem não obrigatória. | REQ-001,002,014 |
| DEC-003 | A | Experiência familiar ao Word PT-BR e Excel PT-BR | Atalhos por contexto, personalizáveis; comparar com versões de referência. | REQ-003,065,122,127,134,135 |
| DEC-004 | A | Retrocompatibilidade documental e de planilhas | DOC/DOCX/ODT/TXT, XLS/XLSX/CSV; demais formatos conforme classe original. Avisar perdas. | REQ-004,005,038–044,071,081 |
| DEC-005 | A | Planilha funcional dentro do texto, sem Calc externo obrigatório | Edição direta, intervalos completos, fórmulas, alça de preenchimento e séries, estilos de destino; margens e paginação. | REQ-009–011,026–029,037,080,083,126–138 |
| DEC-006 | A | Propriedades avançadas e normalização de células | Configuração por célula/intervalo/coluna, origem decimal, substituição de caracteres, colagem automática, preservação de identificadores e dados brutos. | REQ-043,044,051–054,061,062,123,139–150 |
| DEC-007 | A | Layout limpo de planilha no relatório | Referência visual enviada pelo usuário; controles de edição ocultos na apresentação/PDF, sem mudar dados. | REQ-151–158 |
| DEC-008 | A | Imagens precisas e edição direta inspirada no Google Docs | Quadros dimensionados, modos rígido/flexível/livre, disposição do texto, ancoragem, anotações e legenda vinculadas, original preservado. | REQ-006–008,030–037,074–078,124 |
| DEC-009 | A | Índices e subíndices sem limite artificial no modelo nativo | Hierarquia, renumeração e sumários; formatos externos podem limitar a representação. | REQ-024,025,069 |
| DEC-010 | A | PDF como saída principal, qualidade original e arquivos internos | Áudios/vídeos efetivamente incorporados, não links externos; reprodução depende do leitor. | REQ-008,012,047,084,085,087 |
| DEC-011 | A | Senha de abertura no documento e PDF convencional | Proteção efetiva; PDF/A não admite criptografia. Implementação e testes pendentes. | REQ-013,094 |
| DEC-012 | A | Armazenamento local/nuvem à escolha e edição compartilhada online | Coedição é requisito; provedor e protocolo não definidos. | REQ-014,015,097,098 |
| DEC-013 | A | Baixo consumo de memória como objetivo obrigatório | Sem prometer valores antes de medir; referência LibreOffice original. | REQ-021,045,102 |
| DEC-014 | A | Documentação e rastreabilidade permanentes | Prevenir perda de contexto; nenhuma alegação de teste sem execução, nem exclusão silenciosa. | REQ-121 |
| DEC-015 | A/S | Adiar integração biométrica externa | Usuário aceitou avaliação técnica, jurídica e contratual posterior; eventual API não autorizada agora. Manter REQ-017/106, sem envio de imagens ou chamadas reais nesta fase. | REQ-017,103,106 |
| DEC-016 | AP | Priorizar LibreOffice com extensão UNO e perfil próprio, Writer/Calc/Draw | POC-01 a 08; verificar limites da API e licenciamento. |
| DEC-017 | S | Suspender Electron como arquitetura prioritária | Preservar Alpha e código histórico; não reintroduzir sem decisão justificada. |
| DEC-018 | AP | Separar interface, domínio, adaptadores e serviços sob demanda | Validar contratos, isolamento e consumo real. |
| DEC-019 | AP | Calc como candidato a motor funcional interno; Writer como candidato a projeção paginável | Demonstrar edição na página, sem Calc externo; transação e desfazer coerentes; POC-03. |
| DEC-020 | AP | Preservar original binário e distinguir apresentação de conteúdo | Testar imagem, planilha, PDF e persistência; POC-04/05/07. |
| DEC-021 | AP | Medir antes de fixar orçamento de RAM | POC-01/08; comparar mesmas condições e árvore de processos. |
| DEC-022 | AP | Separar módulos opcionais do núcleo | Carregar conforme demanda; evitar serviços desnecessários. |
| DEC-023 | AP | Validar arquitetura antes de implementação definitiva | Falha em requisito essencial exige alternativa ou aprovação explícita de mudança. |
| DEC-024 | V | Binding Python/UNO ou outro; C++ se necessário | Testar APIs, interação, desempenho e distribuição. |
| DEC-025 | V | Aplicação nativa com LibreOfficeKit/UNO | Segunda alternativa se extensão não satisfizer POCs. |
| DEC-026 | V | Modificação direta do LibreOffice | Última alternativa baseada no motor; analisar manutenção e licenças. |
| DEC-027 | V | Motor próprio/híbrido | Contingência, somente mediante decisão posterior. |
| DEC-028 | V | Modelo de hierarquia Nexus e formato nativo de armazenamento | Testar 20 níveis, referências, sincronização, recuperação e interoperabilidade. |
| DEC-029 | V | Projeção Writer de células Calc, editor sobreposto ou integração nativa | Comparar edição, seleção, paginação, recálculo e desfazer. |
| DEC-030 | V | SQLite, leitura em fluxo e aritmética decimal complementar | Medir CSV extenso, conferir valores e evitar perda silenciosa. |
| DEC-031 | V | QPDF/PDFBox/pikepdf/veraPDF e assinatura digital | Testar anexos, hashes, senha, PDF/A, fidelidade e licenças. |
| DEC-032 | V | Criptografia autenticada, KDF, chaves e temporários | Revisão de segurança; AES-256 é candidato conforme rc.3. |
| DEC-033 | V | Nuvem, coedição, versão web e protocolo de sincronização | Não assumir que Drive ou CRDT resolvem integração; validar separadamente. |
| DEC-034 | P | Módulos financeiros, cartográficos, vínculos, mídia, IA, OCR, leitor PDF, automações | Manter classes e prioridades da rc.3; aprovar e testar individualmente. |
| DEC-035 | P | Estilos, expansões internas e recursos complementares | Manter distinções O/P do apêndice; requisitos explícitos não dependem de aprovação desta proposta. |
| DEC-036 | V | Modelo de distribuição, licenças e identidade comercial | Inventário e auditoria antes de distribuir; nome Nexus Office provisório. |
| DEC-037 | P | Git local/privado e política de releases | Definir em REGRAS_DESENVOLVIMENTO.md; nenhum repositório criado nesta etapa. |
| DEC-038 | S | Biometria por API ou local | Avaliação posterior, separada, sem seleção de fornecedor ou implementação operacional agora. |

## 3. Pendências antes da programação definitiva
- Validar motor nativo, interceptação clipboard/drag-drop, hierarquia própria e referências profundas, exportação e armazenamento.
- Definir política de salvamento de pacote único versus workspace, recuperação e criptografia; validar assinatura e codecs.
- Metas quantitativas de memória após baseline; não confundir módulo instalado com processo ativo.
- Aritmética decimal, Calc direto, perfis e coedição ficam em fases futuras; manter requisitos, sem alegar equivalência.
- Regras de desenvolvimento, testes, roadmap, licenças e continuidade serão próximos documentos; não há aprovação individual das propostas P/V.
