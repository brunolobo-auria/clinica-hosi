# Clínica Hoshi

Projeto focado na apresentação institucional e conversão de pacientes para a Clínica Hoshi, oferecendo especialidades de Odontologia e Fonoaudiologia. O sistema foi desenvolvido com HTML, CSS e JavaScript utilizando boas práticas modernas de estruturação.

## Arquitetura e Estrutura

O projeto adota os princípios de Clean Code e SOLID aplicados ao Front-end Vanilla:

- **HTML (index.html):** Ponto de entrada do projeto com semântica limpa e otimizado para carregamento (SEO e Performance).
- **CSS (assets/css):** Estilos organizados por responsabilidade (Variáveis, Reset, Layout, Componentes e Animações), compilados centralmente via `@import` no `main.css`. O framework TailwindCSS é mantido via CDN para os utilitários de base.
- **JavaScript (assets/js):** 
  - `modules/`: Módulos independentes e coesos para controlar animações (GSAP), modais e accordions.
  - `utils/`: Funções auxiliares genéricas para manipulação de DOM (`$`, `$$`, `createElement`).
  - `data/`: Estrutura de dados separada da lógica de view, pronta para futura refatoração em APIs reais.
  - `config/`: Centralização das customizações do TailwindCSS.

## Execução Local

Como o projeto agora utiliza ES6 Modules (`<script type="module">`), ele **precisa ser rodado em um servidor local** por causa das restrições de CORS do navegador.

Exemplos de como iniciar um servidor local:

1. **Com VS Code (Live Server):**
   - Instale a extensão "Live Server".
   - Clique com botão direito no `index.html` e selecione "Open with Live Server".

2. **Com Node.js / NPX:**
   ```bash
   npx serve .
   ```

3. **Com Python:**
   ```bash
   python -m http.server 8000
   ```

## Ferramentas
- GSAP (GreenSock) para animações de linha do tempo e parallax.
- Phosphor Icons.
- Tailwind CSS (via CDN).
