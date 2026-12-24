# Plataforma Comercial

Portal de uma empresa de ar-condicionado e HVAC. Projeto de demonstração, em HTML, CSS e JavaScript puros, sem etapa de build.

Site: https://felipewind.github.io/plataforma-comercial/

## Onde mexer

| O que mudar | Arquivo |
| --- | --- |
| Nome, telefone, WhatsApp, e-mail, endereço e horário | `site/config.js` |
| Perguntas do formulário de chiller | `site/chiller.js` |
| Produtos do catálogo e seus desenhos | `site/produtos.js` |
| Fichas técnicas do portfólio | `site/portfolio.js` |
| Textos e seções da página inicial | `site/index.html` |
| Cores e visual | `site/style.css` |
| Calculadora, filtros e orçamento | `site/app.js` |

Os dados da empresa em `config.js` são fictícios. Enquanto forem, os formulários abrem o WhatsApp e o e-mail com a mensagem pronta e sem destinatário. O arquivo é público, então não coloque nele contatos pessoais.

## Ver no computador

```
python3 -m http.server -d site 8000
```

## Publicação

Todo push na `main` publica a pasta `site/` no GitHub Pages (`.github/workflows/deploy.yml`). O rodapé mostra o número da versão e a hora da publicação, gravados pelo próprio workflow a cada push.
