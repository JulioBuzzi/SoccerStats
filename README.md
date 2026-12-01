# SoccerStats

App de estatísticas do Brasileirão. O backend em **Java/Spring Boot** lê os dados das partidas de uma planilha e expõe uma API REST, e o frontend em **React** mostra partidas, classificação, times, árbitros e estádios.

## Funcionalidades

- **Partidas:** lista por temporada, detalhes de cada jogo (posse, xG, chutes, escanteios, cartões, tempo de bola rolando, público e renda) e análise pré-jogo com estimativa de gols esperados
- **Classificação** da temporada
- **Times:** página de cada time e comparativo entre dois times
- **Árbitros:** estatísticas de arbitragem por árbitro
- **Estádios:** público, renda e jogos por estádio
- **Resumo com IA:** resumo da partida gerado pelo Gemini e salvo em `resumos.json`, para não gerar de novo a cada visita
- **Várias temporadas:** dá pra filtrar uma temporada ou ver todas juntas

## Tecnologias

| Camada | Stack |
|---|---|
| Backend | Java 21, Spring Boot, Maven, Apache Commons CSV |
| Frontend | React, Vite, React Router |
| Dados | Planilha no Google Sheets publicada como CSV |
| IA | API do Gemini |

## Estrutura

```
SoccerStats/
├── backend/    API REST (controller → service → model)
└── frontend/   Interface em React
```

## Como rodar

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

A API sobe em `http://localhost:8080`. Para o resumo com IA funcionar, defina a variável de ambiente `GEMINI_API_KEY` antes de rodar (sem ela, o resto do app funciona normalmente).

### Frontend

Crie o arquivo `frontend/.env`:

```
VITE_API_URL=http://localhost:8080
```

E rode:

```bash
cd frontend
npm install
npm run dev
```

O app abre em `http://localhost:5173`.

## Principais endpoints

| Método | Rota | O que faz |
|---|---|---|
| GET | `/partidas?temporada=2026` | Lista as partidas (`temporada=0` = todas) |
| GET | `/partidas/temporadas` | Temporadas disponíveis |
| GET | `/partidas/{id}` | Detalhes de uma partida |
| GET | `/partidas/{id}/analise` | Análise pré-jogo |
| GET / POST | `/partidas/{id}/resumo` | Busca ou gera o resumo com IA |
| GET | `/classificacao` | Tabela de classificação |
| GET | `/times/{slug}` | Detalhes de um time |
| GET | `/times/comparativo` | Comparativo entre times |
| GET | `/arbitros`, `/arbitros/{slug}` | Árbitros e detalhes |
| GET | `/estadios`, `/estadios/{slug}` | Estádios e detalhes |

## Autor

Julio Cesar Thurow Buzzi · [GitHub](https://github.com/JulioBuzzi) · [LinkedIn](https://www.linkedin.com/in/juliobuzzi/)