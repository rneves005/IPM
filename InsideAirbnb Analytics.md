# Análise do Projeto InsideAirbnb Analytics

## Introdução
O projeto **InsideAirbnb Analytics** consiste na prototipagem de uma plataforma interativa dedicada à exploração e análise de dados provenientes do serviço Airbnb.  
O principal objetivo da interface é permitir que o utilizador visualize, interprete e compare informações relativas a alojamentos, preços, ocupação e localização, de forma intuitiva e eficiente.  
O protótipo foi desenvolvido na ferramenta **Figma**, cumprindo as diretrizes de prototipagem e usabilidade solicitadas, e encontra-se disponível para consulta através do link: [🔗 Ver design no Figma](https://www.figma.com/design/GZCx3ESYXDbxLW7QWKibsU/AIRBNB?node-id=18-2&p=f&t=lY4WHaBNXluBPwgT-0)


---

## Consideração das Heurísticas de Usabilidade de Nielsen

Durante o processo de conceção da interface, foram aplicadas as **10 heurísticas de usabilidade de Jakob Nielsen**, garantindo uma experiência coerente, acessível e eficaz para diferentes perfis de utilizador.  

### 1. Visibilidade do estado do sistema  
A interface fornece feedback imediato através de realces visuais em botões ativos, indicadores de perfil selecionado e atualizações em gráficos.  
Exemplo: os filtros aplicados refletem-se de imediato nos dashboards, permitindo ao utilizador perceber o estado atual da análise.

![A barra superior identifica claramente o perfil ativo](./assets/1.png)

### 2. Correspondência entre o sistema e o mundo real  
Os termos utilizados (ex.: “Preço Médio”, “Taxa de Ocupação”) correspondem à linguagem real dos utilizadores-alvo, facilitando a compreensão e reduzindo ambiguidades.  
Os dados são apresentados em unidades familiares (euros, percentagens, número de listagens).

![Termos intuitivos que correspondem a categorias reais de análise urbana e turística](./assets/2.png)

### 3. Controlo e liberdade do utilizador  
A navegação foi desenhada de forma a permitir regressar facilmente a ecrãs anteriores e alterar filtros sem perder o progresso.  
Exemplo: os utilizadores podem alternar entre perfis (Investigador, Gestão Municipal e Ativista) a qualquer momento, sem reiniciar a análise.

### 4. Consistência e padrões  
Toda a interface mantém uma **paleta de cores coerente**, ícones consistentes e tipografia uniforme.  
Os elementos de interação (botões e dropdowns) têm comportamentos previsíveis e repetidos em todo o sistema.

![Os dropdowns têm comportamentos previsíveis e repetidos em todo o sistema.](./assets/6.png)

### 5. Prevenção de erros  
Os controlos de filtragem usam **validações implícitas**, por exemplo:  
- Os intervalos de preços têm limites definidos para evitar valores inválidos.  
- Botões desativados quando a ação não é possível.  
Isto reduz a possibilidade de o utilizador cometer erros ao interagir com os dashboards.

### 6. Reconhecimento em vez de memorização  
Os menus laterais e filtros usam rótulos claros e ícones descritivos, reduzindo a necessidade de memorizar comandos ou fluxos de navegação complexos.

![Ícones com labels claros e gráficos com legendas permitem compreender as opções sem recorrer à memória.](./assets/3.png)

### 7. Flexibilidade e eficiência de utilização  
A interface adapta-se a diferentes perfis com dashboards personalizados:
- Investigadores têm acesso a filtros avançados e exportações.  
- Técnicos municipais recebem alertas automáticos.  
- Ativistas dispõem de gráficos simples para comunicação social.  
Isto aumenta a eficiência de cada utilizador no seu contexto.

### 8. Design estético e minimalista  
A interface apresenta um **design limpo e centrado na informação essencial**, evitando elementos visuais desnecessários.  

![Os painéis mostram apenas indicadores-chave e gráficos relevantes, mantendo o foco analítico.](./assets/4.png)


### 9. Ajuda os utilizadores a reconhecer, diagnosticar e recuperar de erros  
Mensagens de alerta e estados visuais (por exemplo, alertas de regulamentação ou zonas com problemas) são claros e acionáveis, permitindo compreender rapidamente a natureza do problema e agir.

![Zonas da cidade com dados anómalos são destacadas através de alertas visuais e ícones de aviso.](./assets/5.png)

### 10. Ajuda e documentação  
Embora a interface seja intuitiva, a presença de **rótulos informativos e ícones de ajuda** junto a elementos mais complexos garante que o utilizador tem suporte contextual sempre que necessário.

---

# Perfis de Utilizador e Resposta às Necessidades

O design do **InsideAirbnb Analytics** foi orientado por três perfis de utilizador distintos, representativos de diferentes públicos que interagem com dados de alojamento local em contextos reais.  
Cada perfil influenciou diretamente as decisões de **layout**, **navegação** e **funcionalidades**, garantindo que a interface responde a necessidades concretas e não apenas genéricas.

---

## José Silva — Investigador de Pós-Doutoramento, Faculdade de Arquitetura da Universidade do Porto


José representa o perfil de utilizador especializado, com competências técnicas avançadas e foco na análise detalhada de dados.

**Necessidades:**
- Filtragem complexa por múltiplos parâmetros
- Exportação de dados para ferramentas externas
- Análise temporal longitudinal

**Resposta da Interface:**
- **Visualizações de séries temporais** para acompanhar tendências ao longo de vários meses.
- **Filtros avançados** por localização, tipo de propriedade e intervalos de preços.
- **Exportação direta** dos dados em formatos standard (CSV e JSON), permitindo integração com softwares como Excel, R ou Tableau.
- **Estrutura de navegação clara**, que facilita o acesso rápido a diferentes segmentos analíticos sem perda de contexto.

---

## Maria Santos — Vereadora do Urbanismo, Câmara Municipal de Lisboa

Maria representa o perfil de decisor político e técnico municipal, que necessita de informação sintetizada, fiável e acionável para fundamentar políticas públicas.

**Necessidades:**
- Acesso rápido a **indicadores-chave**
- Alertas para situações irregulares
- Análise geográfica por zonas da cidade

**Resposta da Interface:**
- **Dashboard executivo** com indicadores resumidos de forma visualmente clara (número de propriedades, taxa média de ocupação, evolução trimestral).
- **Alertas automáticos** para propriedades com comportamentos anómalos (e.g., mais de 300 dias de ocupação por ano), apresentados com ícones e cores de aviso.
- **Mapas por zonas**, permitindo identificar áreas críticas de concentração de alojamentos e facilitar ações de fiscalização ou planeamento urbano.
- **Layout simples e direto**, adequado a utilizadores que valorizam rapidez e clareza na interpretação dos dados.

---

## António Costa — Estudante de Mestrado em Sociologia, Universidade do Minho


António representa o perfil de utilizador cidadão e comunicador social, interessado em traduzir dados complexos para mensagens acessíveis e mobilizadoras.

**Necessidades:**
- Visualizações simples e impactantes
- Facilidade de partilha em redes sociais
- Comparação de dados entre áreas

**Resposta da Interface:**
- **Gráficos claros**, que transmitem informação de forma imediata e compreensível em poucos segundos.
- Funcionalidades de **comparação entre cidades ou bairros**, destacando discrepâncias relevantes para fins de comunicação pública.
- Secções dedicadas a **“Casos Emblemáticos”**, que apresentam exemplos concretos de impacto do alojamento local em zonas residenciais.
- **Organização da informação** com foco na clareza e emoção visual, facilitando a criação de conteúdos para campanhas e redes sociais.


## Conclusão
O protótipo **InsideAirbnb Analytics** cumpre os requisitos estabelecidos, apresentando uma interface funcional, intuitiva e centrada no utilizador.  
A aplicação rigorosa das heurísticas de Nielsen assegura coerência visual, clareza informativa e facilidade de navegação.  
Ao alinhar funcionalidades com as necessidades concretas de cada perfil de utilizador, o projeto demonstra uma abordagem sólida de design centrado no utilizador e de usabilidade aplicada.  

O resultado é uma proposta clara, eficaz e tecnicamente fundamentada, que valoriza a experiência de interação e o acesso a dados analíticos de forma acessível.

---
