# 🚀 Developer Portfolio - Matheus Henrique

Bem-vindo ao repositório do meu portfólio pessoal. Este site centraliza e apresenta meus principais projetos, habilidades técnicas e formação na área de desenvolvimento de software e infraestrutura.

<img src="assets/img/image.png" alt="Foto de Capa do Portfólio" width="100%">

## 🌐 Acesse o Site

[matheushenrique09.github.io/developer-portfolio](https://matheushenrique09.github.io/developer-portfolio/)

## 🛠️ Tecnologias Utilizadas

Somente tecnologias nativas da web (sem frameworks), para manter o site rápido e simples:

* **HTML5:** estrutura semântica do conteúdo.
* **CSS3:** layout responsivo, tema claro/escuro.
* **JavaScript (Vanilla):** renderização dos projetos, filtros, carrossel, modal e tema.
* **GitHub Pages:** hospedagem direta a partir do repositório.

## 📁 Estrutura de Arquivos

```text
.
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .github/workflows/links.yml   # verificação de links quebrados
└── assets/
    ├── css/style.css             # estilos, temas e responsividade
    ├── fonts/                    # fonte Inter (hospedada localmente)
    ├── js/
    │   ├── script.js             # menu, tema, projetos, carrossel, modal
    │   └── projetos.json         # dados dos projetos
    ├── img/
    └── cv/Matheus_Curriculo.pdf
```

Os dados dos projetos não ficam fixos no HTML: `script.js` lê `assets/js/projetos.json` e renderiza os cards. Para incluir um projeto novo, basta adicionar um objeto ao JSON.

## ▶️ Como Rodar Localmente

Os projetos são lidos via `fetch`, então abrir o `index.html` direto do disco (`file://`) não carrega os cards. Use um servidor local:

```bash
python -m http.server 8000
# abra localhost:8000 no navegador
```

Ou use a extensão **Live Server** do VS Code.

## ➕ Como Adicionar um Projeto

Em `assets/js/projetos.json`, adicione um item neste formato:

```json
{
  "id": "5",
  "titulo": "Nome do projeto",
  "categoria": "backend",
  "descricao": "Resumo em uma frase.",
  "tecnologias": ["PHP", "Laravel"],
  "problema": "Que problema o projeto resolve.",
  "desafio": "O principal desafio técnico.",
  "arquitetura": "Como foi estruturado.",
  "imagem": "assets/img/projetos/meu-projeto.png",
  "linkGithub": "https://github.com/MatheusHenrique09/cli-banking-system"
}
```

O campo `imagem` é opcional: se ficar vazio (`""`), o card mostra uma imagem provisória. Para usar um print real, salve o arquivo em `assets/img/projetos/` e informe o caminho. A `categoria` deve ser `backend` ou `redes`, os valores usados pelos filtros do `index.html`.

## 🔒 Sem dependências externas

Fontes e ícones ficam dentro do projeto (nada de CDN): a fonte Inter em `assets/fonts/` e os ícones como SVG embutido no `index.html`. O site funciona offline e não depende de serviços de terceiros.

## ♿ Acessibilidade e SEO

* Link "Pular para o conteúdo" e foco visível.
* Modal com `role="dialog"`, foco preso, fechamento com `Esc` e retorno do foco.
* Tema claro/escuro salvo no navegador e inicial conforme `prefers-color-scheme`.
* `prefers-reduced-motion` respeitado (fundos animados são desativados).
* Open Graph, Twitter Card, JSON-LD, `canonical`, `sitemap.xml` e `robots.txt`.

## 🔎 Qualidade

O workflow `.github/workflows/links.yml` verifica links quebrados a cada push e uma vez por mês.

## 🙏 Créditos

* Fonte [Inter](https://rsms.me/inter/), licença SIL OFL 1.1 (`assets/fonts/LICENSE-Inter.txt`).
* Ícones da interface: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0.
* Logos de tecnologias: Font Awesome Free (marcas) e [Simple Icons](https://simpleicons.org), CC0.

## 📄 Licença

Distribuído sob a licença descrita em [LICENSE](LICENSE).

---
Desenvolvido por Matheus Henrique.
