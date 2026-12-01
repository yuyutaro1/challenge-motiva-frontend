# Motiva Campo — Sprint 2
Plataforma React para cadastro e seleção de trechos rodoviários, registro de ocorrências, filtros, indicadores e atualização de status.

## Integrantes
- RM 567460 — Guilherme Nakamura
- RM 567389 — Guilherme Fernandes
- RM 567318 — João Pedro de Souza Nunes

## Executar
Com Node.js compatível com Vite 8 instalado:
```bash
npm ci
npm run dev
```
Abra o endereço exibido no terminal.

## Estado e persistência
App.jsx centraliza um objeto com `trechos`, `trechoAtualId` e `ocorrencias`. A inicialização lê a chave `motiva-campo-sprint2` do localStorage e um efeito salva o objeto após alterações. Cada ocorrência possui ID, trechoId, data ISO, tipo, descrição, gravidade e status. O histórico e painel recebem apenas ocorrências do trecho selecionado. Os filtros não alteram os indicadores gerais do trecho.

Os seis componentes obrigatórios recebem dados e callbacks por props. A função `src/utils/resumirOcorrencias.js` calcula os indicadores. O alerta aparece quando há pelo menos duas ocorrências altas não resolvidas (regra adotada pelo grupo).

## Prints da plataforma

### SP-280 — Trecho com ocorrências
![Ocorrências](prints/ocorrencia.png)

### SP-270 — Isolamento dos dados
![Painel](prints/PAINEL.png)