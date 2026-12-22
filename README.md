# Meu Dashboard — Oficina de Programação

Projeto acadêmico simples desenvolvido com HTML, CSS e JavaScript puro.

## Funcionalidades

1. Consulta do clima de Goiânia com Open-Meteo.
2. Consulta de CEP com BrasilAPI.
3. Consulta de feriados nacionais com Nager.Date.
4. Consulta de DDD com BrasilAPI.
5. Conversor entre real, dólar e euro com Frankfurter.
6. Modo claro/escuro com preferência salva no `localStorage`.

## Tecnologias

- HTML5
- CSS3 (Grid e Flexbox)
- JavaScript (Fetch, async/await, try...catch e manipulação do DOM)

## APIs utilizadas

- Open-Meteo: https://open-meteo.com/
- BrasilAPI (CEP): https://brasilapi.com.br/api/cep/v1/
- Nager.Date: https://nagerholidays.com/api/v4/Holidays/BR/
- BrasilAPI (DDD): https://brasilapi.com.br/api/ddd/v1/
- Frankfurter: https://api.frankfurter.dev/v2/rate/

Observação: CEP e DDD usam dois endpoints diferentes da mesma provedora (BrasilAPI). Portanto, o projeto possui cinco integrações/consultas, mas quatro provedores distintos.

## Como executar

1. Extraia a pasta do projeto.
2. Abra a pasta `Meu-Dashboard-complementado` no Visual Studio Code.
3. Abra o arquivo `index.html` com a extensão Live Server ou por um servidor local.
4. Utilize os campos e botões para consultar cada serviço.

É necessária conexão com a internet para carregar os dados das APIs.
