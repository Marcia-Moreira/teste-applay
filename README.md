<div align="center">
  <h1><strong>Sistema de Cadastro de Candidatos</strong></h1>
</div>

<h3 align="center">

$$\Large \textsf{\textbf{Teste }} {\color{#00E5C3}\textsf{\textbf{Applay}}} \textsf{\textbf{ - Marcia Moreira}}$$

</h3>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=00E5C3&height=6&width=800" alt="" />
</div>

## Sobre o projeto

Todo teste técnico começa com um código que não é seu. Este começou com uma aplicação legada de cadastro de candidatos — funcional, mas com validações incompletas, persistência ausente e a remoção de candidatos quebrada.

O desafio não era reescrever do zero, mas **entender o que existia, preservar o que funcionava e evoluir o que faltava** — exatamente o que se espera ao trabalhar com código legado em um time real.

O que foi feito: separação de responsabilidades em módulos (`validators`, `storage`, `ui`), validação de CPF com algoritmo de dígitos verificadores (não apenas regex), máscaras de formulário, persistência em `localStorage`, correção da remoção com confirmação via SweetAlert2, layout responsivo com Bootstrap 5.3 e deploy no GitHub Pages.

O que foi aprendido: ler código alheio, tomar decisões técnicas com justificativa, documentar o processo e entregar uma aplicação organizada e testada manualmente — pronta para ser avaliada. 🚀

**Demo:** [https://marcia-moreira.github.io/teste-applay/](https://marcia-moreira.github.io/teste-applay/)

**Repositorio:** [https://github.com/Marcia-Moreira/teste-applay](https://github.com/Marcia-Moreira/teste-applay)

<!-- *============================================= -->
## Enunciado Original do Teste Applay (details)

<details><summary><strong>📌 Enunciado original do Teste Applay (clique para expandir)</strong></summary>

>## Teste Applay
>
>Parabéns, você foi selecionado(a) para a próxima fase. Nesta etapa, precisamos que você analise o App e implemente as tarefas que listamos abaixo e que consideramos essenciais. Novas funcionalidades são um grande diferencial.
>
>## Tarefas
>
  >- Melhorar o layout com bootstrap (Ex: https://getbootstrap.com/)
  >- Adicionar máscara nos campos CPF e Celular (Ex: https://igorescobar.github.io/jQuery-Mask-Plugin/docs.html)
  >- Adicionar o checkbox para bootstap nas habilidades
  >- Validar formulário com JS
    >- O CPF deve ser válido e único
    >- Verificar se o nome está completo (Deve conter no mínimo nome e sobrenome)
    >- Verificar se o candidato tem mais de 16 anos de idade
    >- O candidato deve ter no mínimo uma habilidade
    >- Todos os campos são obrigatórios
  >- Persistência de dados (Ex: Armazenamento no local storage)
  >- Ajustar a funcionalidade de remover
  >- Subir o resultado final no seu GitHub (deixar público)
>
>## Diferenciais
>
>- Utilizar ícones nos botões (Ex: https://fontawesome.com/)
>- Utilizar alertas customizados (Ex: https://sweetalert2.github.io/)
>- Utilizar estilos próprios
>
>## Layout de exemplo com bootstrap
>
>![Layout de lista](https://raw.githubusercontent.com/Marcia-Moreira/teste-applay/master/assets/lista.png)
>![Layout de modal](https://raw.githubusercontent.com/Marcia-Moreira/teste-applay/master/assets/modal.png)
</details>

##

## Tecnologias utilizadas

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)&nbsp;
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)&nbsp;
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)&nbsp;
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)&nbsp;
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github-pages&logoColor=white)

</div>

<!-- *============================================= -->
## Demonstração

> **Nota:** as imagens serão geradas logo que redefinidas as cores do front-end

![Demonstração do app - fluxo de cadastro](assets/demo/demo.gif)

> Se o GIF não carregar, acesse a [Demo online neste link](https://marcia-moreira.github.io/teste-applay/).

![Imagens Tabela de candidatos](assets/demo/print-tabela.png)

## Funcionalidades

- Cadastro de candidatos com nome, CPF, celular, e-mail, sexo, data de nascimento e habilidades
- Listagem em tabela com busca em tempo real
- Edição e remoção de candidatos
- Máscara de CPF (`000.000.000-00`) e celular (`(00) 00000-0000`)
- Validação completa do formulário (CPF, nome, idade, e-mail, habilidades)
- Persistência em localStorage (dados sobrevivem ao recarregar)
- Feedback visual com SweetAlert2 (erro, sucesso, confirmação)
- CPF imutável após o cadastro (regra de negócio)
- Layout responsivo com Bootstrap 5.3
- Ícones nos botões (Font Awesome)

## Regras de negócio

| Regra | Implementação |
|---|---|
| CPF válido | Algoritmo dos dígitos verificadores (módulo 11), não só regex |
| CPF único | Não pode haver dois candidatos com o mesmo CPF |
| CPF imutável | Após o cadastro, o CPF não pode ser editado (campo desabilitado) |
| Idade mínima | Candidato deve ter mais de 16 anos (considerando mês e dia) |
| Nome completo | Mínimo nome + sobrenome (2 palavras) |
| Habilidade | Pelo menos uma marcada |
| Campos obrigatórios | Todos os campos do formulário |
| E-mail válido | Formato com `@` e domínio (plus) |

## Stack e decisões técnicas

| Tecnologia / Decisão | Por quê | Alternativa descartada |
|---|---|---|
| Bootstrap 5.3 (CDN) | Simplicidade, sem build | npm + bundler (overkill para o escopo) |
| localStorage | Persistência local sem backend | IndexedDB (complexo demais) |
| jQuery Mask | Máscara rápida e testada | Regex manual (mais código) |
| SweetAlert2 | Alertas acessíveis e customizáveis | `alert()` nativo (sem estética, sem confirmação) |
| Font Awesome | Ícones leves via CDN | SVG inline (mais trabalhoso) |
| Separação em módulos | SRP, testável, manutenível | Tudo no `script.js` (espaguete) |
| GitHub Pages | Deploy estático gratuito | Netlify/Vercel (desnecessário) |

## Como rodar

```powershell
- Clone o repositório:
git clone https://github.com/Marcia-Moreira/teste-applay.git
- Entre na Pasta: cd teste-applay
- Abra o index.html no navegador
- Ou use o Live Server do VS Code
```

## Como testar

### 1- Testes manuais (validação)

| Cenário | O que digitar | Resultado esperado |
|---|---|---|
| CPF inválido (sequência repetida) | `111.111.111-11` | Erro: "CPF inválido" |
| CPF duplicado | CPF já cadastrado | Erro: "CPF já cadastrado" |
| Nome com uma palavra | `João` | Erro: "Informe nome e sobrenome" |
| Idade < 16 | Data `01/01/2015` | Erro: "Candidato deve ter mais de 16 anos" |
| Sem habilidade | Nenhum checkbox | Erro: "Selecione ao menos uma habilidade" |
| Campo vazio | Deixar em branco | Erro: "Todos os campos são obrigatórios" |
| E-mail sem @ | `teste` | Erro: "E-mail inválido" |
| Tudo válido | Preencher corretamente | Salva com sucesso e persiste no F5 |

### 2- Testes de persistência

- Cadastrar candidato → recarregar (F5) → candidato persiste
- Editar candidato → recarregar → alteração persiste
- Remover candidato → recarregar → remoção persiste

## Reestruturação do projeto

A organização foi repensada com base na **separação de responsabilidades**: cada módulo tem uma função clara (validação, persistência, interface).

A árvore abaixo mostra a estrutura de pastas e o papel de cada arquivo.

```mermaid
graph TD
    A[teste-applay/] --> B[.gitignore<br/>evita lixo no repo]
    A --> C[README.md<br/>doc + checklist + decisões]
    A --> D[index.html<br/>entrada + CDNs Bootstrap/jQuery]
    A --> E[assets/<br/>imagens de referência + demo]
    A --> F[src/]
    A --> G[_rascunho/<br/>ignorado pelo git]
    F --> H[css/styles.css<br/>custom + variáveis + a11y]
    F --> I[js/script.js<br/>orquestrador]
    F --> J[js/validators.js<br/>funções puras de validação]
    F --> K[js/storage.js<br/>CRUD localStorage]
    F --> L[js/ui.js<br/>render + SweetAlert]
```

## Roadmap de execução - principal resumido

```mermaid
flowchart TB
    classDef p0 fill:#dc3545,stroke:#842029,color:#fff,stroke-width:2px
    classDef p1 fill:#fd7e14,stroke:#a34e00,color:#fff,stroke-width:2px
    classDef entrega fill:#198754,stroke:#0f5132,color:#fff,stroke-width:2px

    subgraph P0["🔴 P0 — Obrigatório"]
        direction TB
        subgraph P0a[" "]
            direction LR
            S["setup inicial"] --> R["separar módulos"] --> L["layout Bootstrap"] --> M["máscaras"]
        end
        subgraph P0b[" "]
            direction LR
            ST["storage CRUD"] --> V["validação"] --> RM["fix remover"]
        end
        P0a --> P0b
    end

    subgraph P1["🟠 P1 — Diferencial barato"]
        direction LR
        I["ícones + paleta"]
    end

    subgraph ENTREGA["🟢 Entrega"]
        direction LR
        F["merge develop → master"]
    end

    P0 ==> P1 ==> ENTREGA

    class S,R,L,M,ST,V,RM p0
    class I p1
    class F entrega

    %% Remove o fundo amarelo padrão dos subgraphs e aplica a paleta Applay
    style P0 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style P1 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style ENTREGA fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC

    %% Deixa os containers internos invisíveis (sem caixa amarela)
    style P0a fill:transparent,stroke:none
    style P0b fill:transparent,stroke:none
```

## Roadmap de execução - detalhado

<details>
<summary><strong>Roadmap de execução - detalhado (clique para expandir)</strong></summary>

```mermaid
flowchart TB
    classDef p0 fill:#dc3545,stroke:#842029,color:#fff,stroke-width:2px
    classDef p1 fill:#fd7e14,stroke:#a34e00,color:#fff,stroke-width:2px
    classDef p2 fill:#0d6efd,stroke:#084298,color:#fff,stroke-width:2px
    classDef p3 fill:#6c757d,stroke:#495057,color:#fff,stroke-width:1px
    classDef entrega fill:#198754,stroke:#0f5132,color:#fff,stroke-width:2px

    subgraph P0["🔴 P0 — Obrigatório"]
        direction TB
        subgraph P0a[" "]
            direction LR
            S["chore: setup inicial<br/>gitignore + pastas + README"] --> R["refactor: separar módulos<br/>validators / storage / ui"] --> L["feat: layout Bootstrap<br/>form-control + tabela + grid"] --> M["feat: máscaras<br/>CPF + celular (jQuery Mask)"]
        end
        subgraph P0b[" "]
            direction LR
            ST["feat: storage CRUD<br/>localStorage get/save/add/update/remove"] --> V["feat: validação formulário<br/>CPF único, nome completo, idade>16, ≥1 skill, obrigatórios"] --> RM["fix: remover candidato<br/>SweetAlert2 + remove + re-render"]
        end
        P0a --> P0b
    end

    subgraph P1["🟠 P1 — Diferencial barato"]
        direction LR
        I["style: ícones + paleta<br/>Font Awesome + CSS custom + contraste AA"]
    end

    subgraph P2["🔵 P2 — Polish e documentação"]
        direction LR
        D["docs: README final<br/>Mermaid + checklist + decisões"]
    end

    subgraph P3["⚪ P3 — Extras (fora do escopo)"]
        direction LR
        K["GitHub Projects (Kanban)"] --> RESP["Responsividade mobile"] --> GH["GitHub Pages (deploy)"] --> LAY["Melhoria de layout"]
    end

    subgraph ENTREGA["🟢 Entrega"]
        direction LR
        F["merge final: develop → master<br/>publicação"]
    end

    P0 ==> P1 ==> P2 ==> P3 ==> ENTREGA

    class S,R,L,M,ST,V,RM p0
    class I p1
    class D p2
    class K,RESP,GH,LAY p3
    class F entrega

    %% Remove o fundo amarelo padrão dos subgraphs e aplica a paleta Applay
    style P0 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style P1 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style P2 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style P3 fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC
    style ENTREGA fill:#151E2E,stroke:#00E5C3,stroke-width:2px,color:#F8FAFC

    %% Deixa os containers internos invisíveis (sem caixa amarela)
    style P0a fill:transparent,stroke:none
    style P0b fill:transparent,stroke:none
```

</details>

### Legenda de prioridade de execução

🔴 Vermelho P0 - Obrigatório do teste — sem isso não entrega  
🟠 Laranja P1 - Diferencial barato — alto impacto, baixo esforço  
🔵 Azul P2 - Diferencial de polish — se sobrar tempo  
⚪ Cinza P3 - Nice-to-have — não bloqueia entrega  
🟢 Verde P **Entrega** | Publicação e fechamento |

## Estratégia de Branches

`master` (entrega) ← `develop` (integração) ← `feature/*` e `fix/*` (uma por tarefa)

| Branch | Origem | O que faz | Merge em |
|---|---|---|---|
| `master` | — | Versão final entregável | — |
| `develop` | `master` | Integração contínua | `master` no final |
| `chore/setup-inicial` | `develop` | Move `.gitignore`, cria pastas, README esqueleto | `develop` |
| `refactor/separar-modulos` | `develop` | Extrai `validators.js`, `storage.js`, `ui.js` sem mudar comportamento | `develop` |
| `feat/layout-bootstrap` | `develop` | Classes Bootstrap, `form-control`, tabela estilizada | `develop` |
| `feat/mascaras-cpf-celular` | `develop` | jQuery Mask Plugin | `develop` |
| `feat/storage-crud` | `develop` | localStorage get/save/add/update/remove | `develop` |
| `feat/validacao-formulario` | `develop` | CPF válido+único, nome completo, idade>16, ≥1 skill, obrigatórios | `develop` |
| `fix/remover-candidato` | `develop` | SweetAlert2 + remove + re-render | `develop` |
| `style/paleta-icones` | `develop` | Font Awesome + variáveis CSS + contraste | `develop` |
| `docs/readme-final` | `develop` | README completão + Mermaid + checklist | `develop` |

**Regra:** uma branch = um PR pequeno = uma Issue. Merge na `develop` só após teste manual. `develop` → `master` só no final.

## Paleta de cores

A identidade visual segue uma paleta clara e moderna, com tema claro ativo (Bootstrap) e toques cirúrgicos de cor. O header é escuro, o corpo é claro, e os botões usam um azul vibrante e demais padrões de cores de status. Todas as combinações de texto e fundo foram verificadas para atender ao contraste mínimo WCAG AA (4.5:1 para texto normal, 3:1 para texto grande), garantindo legibilidade e acessibilidade.

| Variável | Hex | Uso | Contraste |
|---|---|---|---|
| `--applay-dark` | `#0B0E14` | Header, fundos escuros | — |
| `--applay-cyan` | `#00E5C3` | Logo, destaques | 13:1 sobre escuro |
| `--applay-blue` | `#2563EB` | Botões principais, título do SweetAlert | 5.1:1 sobre branco |
| `--applay-text-light` | `#F8FAFC` | Texto sobre fundo escuro | 15:1 sobre escuro |
| `--applay-text-muted` | `#94A3B8` | Texto secundário, labels esmaecidas | 6.75:1 sobre branco |
| `--applay-text-on-cyan` | `#0B0E14` | Texto escuro sobre ciano | 11.8:1 sobre ciano |

### Cores de status (Bootstrap, não sobrescritas)

| Classe | Hex | Uso |
|---|---|---|
| `.btn-danger` | `#dc3545` | Erro, remoção |
| `.btn-success` | `#198754` | Sucesso, confirmação |
| `.btn-warning` | `#ffc107` | Aviso, edição |
| `.btn-secondary` | `#6c757d` | Ações neutras, cancelar |

## Limitações conhecidas

### Aviso de acessibilidade do Bootstrap 5.3 ao fechar o modal

**Onde aparece:** Console do navegador (F12), ao fechar o modal de candidato.  
**Mensagem:** `Blocked aria-hidden on an element because its descendant retained focus.`  
**Causa:** O Bootstrap 5.3 aplica `aria-hidden="true"` no modal antes que o navegador remova o foco do botão que disparou o fechamento. É um comportamento conhecido da biblioteca.  
**O que foi tentado:** `blur()` no evento `hide.bs.modal`, `inert` no modal durante o fechamento.  
**Status:** O aviso persiste. A correção oficial está prevista para o Bootstrap 6.  
**Impacto:** Nenhum. O aplicativo funciona normalmente.

### Digitação do ano no campo de data

**Onde aparece:** Campo de data de nascimento (`#nascimento`), no modal de cadastro/edição.
**Comportamento:** O `<input type="date">` permite digitar mais de 4 dígitos no ano (ex: `198111`). O `max="2099-12-31"` não bloqueia a digitação; só valida o valor final.
**Causa:** O `type="date"` é um controle nativo do navegador. O Chrome permite até 6 dígitos no segmento de ano por design, e o JavaScript tem controle limitado sobre essa digitação.
**O que foi tentado:** Listeners de `input`, `change` e `blur` com truncamento e limpeza. Nenhum funcionou de forma confiável porque o Chrome não dispara os eventos no momento esperado ou ignora a reatribuição de `value` em datas inválidas.
**Status:** O campo permite anos inválidos. A validação de idade ainda roda quando o valor é uma data válida, mas o usuário pode digitar um ano maluco sem correção imediata.
**Impacto:** Baixo. Não quebra o app, mas é um ponto de atrito de UX.
**Solução Possível:** Trocar por um datepicker customizado (ex: Flatpickr) ou `type="text"` com máscara e validação própria.

## Melhorias futuras

- **Substituir a tabela por cards em telas pequenas:** atualmente a tabela tem 9 colunas e, em telas menores, o usuário precisa rolar horizontalmente. A solução ideal de mercado seria renderizar cada candidato como um card (dados em duas linhas + botões no rodapé), eliminando a rolagem horizontal.
- **Organizar e refinar o CSS:** remover blocos comentados, unificar variáveis de paleta, revisar contraste WCAG AA.
- **Ajustar paleta às cores oficiais da Applay** (se disponíveis).
- **Adicionar testes automatizados** (Jest para `validators.js`, Playwright para fluxo completo).
- **Melhorar acessibilidade:** revisar `aria-label`, navegação por teclado, leitores de tela.
- **Adicionar backend** (API + MongoDB) para persistência real e CPF único via índice no banco.

## Contribuição / Evolução

<div align="center">

<h3 align="center">✨ Marcia Moreira ✨</h3>

[![WakaTime](https://wakatime.com/badge/user/018c270f-a496-4f2e-a75f-a068fd08050f.svg?style=for-the-badge&color=860a2c)](https://wakatime.com/@Marcia_Moreira)

[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5511977219430)&nbsp;
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Marcia-Moreira)&nbsp;
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/idmarciamoreira)

<p>
  <strong><a href="mailto:marcia13moreira@gmail.com">marcia13moreira@gmail.com</a></strong> | <strong><a href="mailto:marcia.moreira@mmweb.dev.br">marcia.moreira@mmweb.dev.br</a></strong>
</p>

<p>
  <strong><a href="https://wa.me/5511977219430">+55 (11) 97721-9430</a></strong>
</p>

</div>

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=00E5C3&height=6&width=800" alt="" />
</div>

---
