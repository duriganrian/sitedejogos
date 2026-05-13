# Fundição Moreno - Sistema Corporativo

Protótipo web próprio para uma empresa metalúrgica chamada **Fundição Moreno**, com identidade visual branca e vermelha, textos em preto e uma experiência de login por cargo.

## Recursos implementados

- Tela de login com seleção de pessoa, cargo e validação de senha do protótipo.
- Diferenciação automática de permissões: CEO, Diretor e Gerente Geral acessam todo o sistema; demais usuários acessam módulos relacionados ao cargo.
- Dashboard com KPIs, navegação por módulos, filtros, notificações e CRUD operacional em `localStorage`.
- Módulos base para presidência, diretoria, recepção, chão de fábrica, PCP, engenharia, ferramentaria, manutenção, qualidade, RH, TI, vendas, compras, financeiro e prestadores de serviço.

## Como executar

Abra o arquivo `index.html` no navegador ou sirva a pasta com um servidor estático:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

Senha de demonstração para todos os usuários: `moreno123`.
