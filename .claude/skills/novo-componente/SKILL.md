---
name: novo-componente
description: Cria um componente React Native do app com pasta kebab-case, styles.ts (tailwind-variants com NativeWind), index.ts, export nomeado, acessibilidade e teste pelo que a pessoa vê. Use quando pedirem componente, card, botão, item de lista ou tela nova no app.
---

# Novo componente (app)

Siga `docs/convencoes-de-codigo.md` (Pastas, Componentes, Estilo, Estado, Código por plataforma, Acessibilidade e Testes). Antes de criar, procure em `src/components/` e na área se já existe algo parecido.

## 1. Onde fica

- Usado por uma área só: `src/features/<area>/components/<nome>/`.
- Usado por mais de uma: `src/components/<nome>/`.
- Tela do Expo Router (`src/app/`) só monta o que vem de `features/`.

## 2. Arquivos

```
<nome>/
  index.ts        # export { NomeDoComponente } from './<nome>'
  <nome>.tsx
  styles.ts
```

- Diferença entre iOS e Android vai em `index.ios.tsx` / `index.android.tsx`, importando sempre o caminho base. `Platform.OS` só para detalhe pequeno.
- Props tipadas com `type <Nome>Props`. Booleano com `is`, callback com `on`.
- Export nomeado, sem `export default` (menos nos arquivos de rota).
- Dado do servidor vem por `use<Name>Query` de `features/<area>/api/`.

## 3. Estilo

- `styles.ts` com `tv({ slots, variants })`, aplicado com `className` (NativeWind).
- Componente de terceiro que não aceita `className` é envolvido uma vez em `src/components/`.
- Só tokens do `@resenhacorp/tokens`. Siga o ADR 0071, inclusive com a fonte do sistema aumentada.

## 4. Acessibilidade

- Tocável é `Pressable` (ou um componente que o envolve), nunca `View` com `onPress`.
- Todo controle tem `accessibilityLabel` e, quando o papel não é óbvio, `accessibilityRole`.
- Ícone decorativo tem `accessible={false}`.
- Elemento usado num fluxo do Maestro ganha `testID` (skill `fluxo-maestro`).

## 5. Teste

Em `src/features/<area>/__tests__/<nome>.test.tsx`, com jest-expo e React Native Testing Library:

- Busque pelo que a pessoa vê: `getByRole`, `getByLabelText`, `getByText`. Sem snapshot.
- Interação com `userEvent.press`.
- Um `it` por regra, nome em português. Cubra vazio, carregando, erro e pior caso.

## 6. Antes do PR

```
pnpm exec biome check
pnpm -r run typecheck
pnpm -r run test:coverage
```

Mudou algo de uma plataforma? Teste nas duas.
