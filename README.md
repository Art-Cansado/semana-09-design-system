# Entregável 2 — Semana 09

**Repositório:** [https://github.com/Art-Cansado/semana-09-design-system](https://github.com/Art-Cansado/semana-09-design-system)

Desenvolvimento de Interfaces Dinâmicas e Reativas — Design System com Tailwind.

Biblioteca UI em React com componentes Card, Button, Badge, Input e Alert. Autor: Arthur Gabriel.

## Executar

Node.js 22.12+ ou 24 LTS e npm.

```bash
npm ci
npm run dev
```

Validação: `npm run lint` e `npm run build`. Prévia de produção: `npm run preview`.

## Configuração e organização

Tailwind CSS 3.4.17 foi escolhido para cumprir o formato do enunciado, que pede `tailwind.config.js` e a propriedade `content`. O arquivo contém `['./index.html', './src/**/*.{js,jsx,ts,tsx}']`. PostCSS está em `postcss.config.js`. `src/index.css` contém as três diretivas `@tailwind` e é importado por `src/main.jsx`.

Cada componente está em sua pasta dentro de `src/components`. O Card da Semana 08 mantém as props numero, titulo, descricao e exemplo, passa a aceitar children e usa classes Tailwind em lugar das classes CSS anteriores.

| Componente | Props e variações |
| --- | --- |
| Button | variant: primary, secondary, danger; size: sm, md; disabled; type; eventos |
| Badge | variant: primary, success, warning, neutral |
| Input | label, hint, error; value/onChange; atributos nativos; label e descrição associados ao campo |
| Card | numero, titulo, descricao, exemplo e children |
| Alert | variant: success, error, warning; titulo e children; muda fundo, borda e texto |

As variações usam mapas de classes completas, como `bg-rose-600`. Evitamos construir nomes parciais como `bg-${cor}-500`, porque a análise de arquivos do Tailwind não executa JavaScript e pode não gerar essas classes. O formulário demonstra validação local e os botões permitem limpar os dados.

## Teste manual

1. Clique em Preencher exemplo para focar o campo.
2. Salve com o campo vazio: borda e mensagem de erro aparecem.
3. Digite um nome e salve: aparece a confirmação.
4. Use Limpar ou Descartar: o formulário é restaurado.
5. Confira as três variantes de Alert e reduza a tela para ver a grade em uma coluna.

## Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

Tailwind permite montar estilos diretamente no JSX, usando utilitários com uma escala consistente de cores, espaços e tamanhos. Isso agiliza o desenvolvimento, facilita estilos responsivos e reduz a necessidade de criar nomes de classes para cada elemento. Um componente React concentra as classes e expõe props como variant, evitando repetir combinações de estilos em várias páginas.

Em contrapartida, muitas classes podem deixar o JSX extenso e dificultar a leitura. Sem um padrão para variantes, as combinações podem divergir entre componentes. Há também uma curva de aprendizado, dependência da compilação e cuidados com a detecção de classes dinâmicas. CSS tradicional oferece seletores e regras centralizadas que podem ser mais claros para estilos específicos e animações complexas, mas exige atenção à cascata e à organização. A escolha depende da equipe e do projeto.

## Referências

- [Tailwind 3 — Vite](https://v3.tailwindcss.com/docs/guides/vite)
- [Tailwind 3 — Content configuration](https://v3.tailwindcss.com/docs/content-configuration)
