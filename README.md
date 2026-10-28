# Agente de Atendimento para E-commerce

API de atendimento ao cliente com Inteligência Artificial, pensada para ser integrada a e-commerces já existentes de pequenos e médios empreendedores. O Agente responde dúvidas frequentes e consulta a disponibilidade de produtos em tempo real, 24 horas por dia, 7 dias por semana.

> Projeto PIME — Engenharia da Computação — UNICEP São Carlos
> **Status:** MVP em desenvolvimento

## Autores

| Nome | RA |
|---|---|
| Danielly Milanez Moro | 4201117 |
| João Jorge de Sousa Gomes | 4201102 |

## Sobre o projeto

### Problema

Pequenos empreendedores acumulam funções operacionais, administrativas e comerciais ao mesmo tempo. Isso dificulta um atendimento rápido e de qualidade, gera atrasos e causa perda de oportunidades de venda. Grande parte dos atendimentos é motivada por dúvidas recorrentes, como status do pedido, prazos de entrega, política de trocas e disponibilidade de itens, que um Agente de IA pode resolver com rapidez e precisão.

### Solução

Uma API que combina Inteligência Artificial e consulta direta a um banco de dados. O Agente:

- Consulta a disponibilidade de um produto no estoque em tempo real.
- Sugere alternativas de compra quando o produto solicitado está em falta.
- Registra as conversas, para que o empreendedor possa levantar os produtos mais procurados e preferidos pelos clientes.
- Redireciona o cliente para o WhatsApp da loja quando a pergunta foge do que ele sabe responder.

### Público-alvo

Empreendedores brasileiros de pequeno e médio porte que possuem e-commerce com banco de dados (ou estrutura equivalente de catálogo) disponível para integração.

## Como funciona

```
Cliente  →  Site do e-commerce  →  API do Agente (Railway)
                                        │
                        ┌───────────────┼────────────────┐
                        ▼               ▼                ▼
                   Claude API     Google Sheets     WhatsApp da loja
                (linguagem natural)  Aba "Estoque"   (quando o Agente
                                     Aba "Mensagens"  não souber responder)
```

1. O cliente envia uma mensagem pelo chat do site.
2. A API envia o texto à Claude API para interpretar a intenção.
3. Se a pergunta for sobre um produto, a API consulta a aba **Estoque** no Google Sheets.
4. O Agente responde com disponibilidade, preço e, se necessário, alternativas.
5. A mensagem do usuário e a resposta do Agente são salvas na aba **Mensagens**.
6. Se o Agente não tiver conhecimento suficiente, o cliente é direcionado ao link de WhatsApp cadastrado da loja.

## Tecnologias

| Conhecimento | Tecnologia | Uso no projeto |
|---|---|---|
| Inteligência Artificial | Claude API | Atendimento personalizado e análise de sentimentos |
| Banco de Dados | Google Sheets | Banco de dados básico para consulta de estoque e armazenamento das conversas |
| Desenvolvimento Web | JavaScript | Linguagem do Agente e da API |
| Desenvolvimento Web | Railway | Hospedagem para execução contínua da API |

## Estrutura da planilha

O MVP usa uma única planilha do Google Sheets com duas abas. Essa escolha simplifica o projeto e permite, em versões futuras, trocar o banco de dados do estoque e o das conversas de forma independente.

### Aba `Estoque`

| Coluna | Descrição |
|---|---|
| SKU | Código único do produto (ex.: `NIK-0001`) |
| Marca | Marca do tênis |
| Modelo | Modelo do tênis |
| Categoria | Corrida, Casual ou Skate |
| Cor | Cor do produto |
| Público | Masculino, Feminino ou Infantil |
| Número | Tamanho do calçado |
| Preço (R$) | Preço de venda |
| Quantidade | Unidades disponíveis em estoque |
| Valor em Estoque (R$) | Preço × Quantidade (fórmula) |

Os dados incluídos são **fictícios**: 800 itens de 10 marcas, gerados apenas para simular o estoque de um e-commerce de tênis.

### Aba `Mensagens`

| Coluna | Descrição |
|---|---|
| ID_Mensagem | Identificador único da mensagem |
| ID_Conversa | Agrupa as mensagens de uma mesma sessão de atendimento |
| Data_Hora | Momento da mensagem (`dd/mm/aaaa hh:mm:ss`) |
| ID_Usuario | Identificação do cliente |
| Remetente | `Usuário` ou `Chatbot` |
| Mensagem | Texto enviado |

## Configuração

> Esta seção deve ser completada conforme o código for desenvolvido.

### Pré-requisitos

- Node.js (versão a definir)
- Chave de acesso à Claude API
- Planilha do Google Sheets com as abas `Estoque` e `Mensagens`
- Conta na Railway para hospedagem

### Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `ANTHROPIC_API_KEY` | Chave da Claude API |
| `SHEETS_ID` | Identificador da planilha do Google Sheets |
| `WHATSAPP_LINK` | Link de WhatsApp da loja, para redirecionamento |
| `PORT` | Porta em que a API será executada |

Os nomes acima são sugestões e podem ser ajustados no código.

### Instalação e execução

```bash
# clonar o repositório
git clone <url-do-repositorio>
cd <nome-da-pasta>

# instalar dependências
npm install

# executar
npm start
```

## Roadmap

- [x] Definição do tema, problema e proposta de solução
- [x] Planilha de estoque simulada e aba de mensagens
- [ ] API em JavaScript com integração à Claude API
- [ ] Consulta de estoque via Google Sheets
- [ ] Registro das conversas na aba `Mensagens`
- [ ] Redirecionamento para WhatsApp em perguntas fora do escopo
- [ ] Deploy na Railway
- [ ] Futuro: migrar o estoque e as conversas para um banco de dados dedicado

## Referências

- BASELINKER BRASIL. *Tendências de Crescimento do E-commerce no Brasil e no Mundo em 2024*. 2025. Disponível em: https://base.com/pt-BR/blog/ecommerce-crescimento-no-brasil-e-no-mundo/.
- ESTOCA. *Como a inteligência artificial pode ajudar e-commerces*. 2025. Disponível em: https://estoca.com.br/blog/como-a-inteligencia-artificial-pode-ajudar-e-commerces.
- FUNDAÇÃO GETULIO VARGAS (FGV). *O uso de inteligência artificial por meio de chatbots no processo de atendimento ao cliente: um estudo sobre seus benefícios*. Repositório Digital FGV, 2023.
- LUGLI, V. A.; LUCCA FILHO, J. de. O uso do chatbot para a excelência em atendimento. *Revista Interface Tecnológica*, v. 17, n. 1, p. 205–218, 2020.
- PACHECO, Fabrício Carvalho. *Estudo e desenvolvimento de um chatbot para atendimento ao cliente no e-commerce*. Trabalho de Conclusão de Curso (Engenharia de Controle e Automação) — Universidade Federal de Uberlândia, Uberlândia, 2021.
