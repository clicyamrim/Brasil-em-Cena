const swaggerDocs = {
  openapi: "3.0.0",
  info: {
    title: "API - Brasil em Cena",
    version: "1.0.0",
    description:
      "API para recomendação e contextualização de filmes nacionais relacionados à Geografia e ao ENEM (IFRN - Pau dos Ferros)."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local"
    }
  ],
  tags: [
    { name: "Status", description: "Verificação da API" },
    { name: "Eixos", description: "Eixos temáticos de Geografia" },
    { name: "Filmes", description: "Catálogo e detalhes dos filmes" },
    { name: "Sugestões", description: "Sugestões de filmes enviadas pelos usuários" },
    { name: "Autenticação", description: "Login e cadastro de usuários" }
  ],
  paths: {
    "/": {
      get: {
        tags: ["Status"],
        summary: "Verifica se a API está online",
        responses: {
          200: { description: "API funcionando corretamente" }
        }
      }
    },
    "/api/eixos": {
      get: {
        tags: ["Eixos"],
        summary: "Lista todos os 5 eixos temáticos",
        responses: {
          200: { description: "Lista de eixos retornada com sucesso" }
        }
      }
    },
    "/api/eixos/{slug}": {
      get: {
        tags: ["Eixos"],
        summary: "Consulta um eixo específico pelo slug",
        parameters: [
          {
            name: "slug",
            in: "path",
            required: true,
            schema: { type: "string", example: "regional" },
            description: "Slug do eixo (agraria, urbanizacao, ambiente, regional, indigenas)"
          }
        ],
        responses: {
          200: { description: "Dados do eixo encontrado" },
          404: { description: "Eixo não encontrado" }
        }
      }
    },
    "/api/filmes": {
      get: {
        tags: ["Filmes"],
        summary: "Lista e filtra filmes do catálogo",
        parameters: [
          {
            name: "q",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Busca por título do filme (ex: bacurau)"
          },
          {
            name: "eixo",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Filtra por slug do eixo (ex: regional, urbanizacao)"
          }
        ],
        responses: {
          200: { description: "Lista de filmes retornada com sucesso" }
        }
      }
    },
    "/api/filmes/{slug}": {
      get: {
        tags: ["Filmes"],
        summary: "Consulta detalhes, contexto geográfico e repertório ENEM de um filme",
        parameters: [
          {
            name: "slug",
            in: "path",
            required: true,
            schema: { type: "string", example: "bacurau" },
            description: "Slug do filme"
          }
        ],
        responses: {
          200: { description: "Detalhes do filme" },
          404: { description: "Filme não encontrado" }
        }
      }
    },
    "/api/sugestoes": {
      get: {
        tags: ["Sugestões"],
        summary: "Lista todas as sugestões enviadas",
        responses: {
          200: { description: "Lista de sugestões" }
        }
      },
      post: {
        tags: ["Sugestões"],
        summary: "Envia uma nova sugestão de filme",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["titulo_filme"],
                properties: {
                  titulo_filme: { type: "string", example: "Vidas Secas" },
                  eixo: { type: "string", example: "regional" },
                  justificativa: {
                    type: "string",
                    example: "Retrata a seca no sertão nordestino e o êxodo rural."
                  }
                }
              }
            }
          }
        },
        responses: {
          201: { description: "Sugestão enviada com sucesso" },
          400: { description: "Dados inválidos (título ausente ou eixo inválido)" }
        }
      }
    }
  }
};

module.exports = swaggerDocs;