---
name: fluxo-maestro
description: Escreve ou atualiza um fluxo de tela do app com Maestro em .maestro/, usando testID e o que a pessoa vê. Use quando pedirem teste de tela, teste e2e ou fluxo no app (iOS ou Android).
---

# Fluxo de tela do app (Maestro)

Regras no ADR 0075 e em `docs/convencoes-de-codigo.md` (Testes).

## 1. Quando roda

- No merge na `develop`, no simulador do iOS (runner macOS) e no emulador do Android.
- Não roda no PR: o build e o simulador passam do tempo do PR. Rode localmente antes de abrir o PR se tiver Mac ou emulador.
- Fluxo quebrado bloqueia a promoção para a `main`.

## 2. O que vale fluxo

- Os fluxos principais do app: entrar, resenhar uma partida, palpitar, assinar.
- Detalhe de componente vai no teste unitário (skill `novo-componente`).

## 3. Onde fica

- `.maestro/<fluxo>.yaml`, um arquivo por fluxo, nome em inglês e kebab-case.
- Passos que se repetem (ex.: entrar) ficam num fluxo próprio, chamado com `runFlow`.

## 4. Como escrever

```yaml
appId: ${APP_ID}
name: resenha uma partida com nota e texto
---
- launchApp
- runFlow: login.yaml
- tapOn:
    id: match-card
- tapOn: Dar nota
- assertVisible: Resenha salva
```

- Toque pelo texto que a pessoa vê quando ele é único; use `id` (o `testID` do componente) quando o texto se repete ou muda.
- `testID` em inglês e kebab-case, só nos elementos que algum fluxo usa.
- Espere pelo que aparece (`assertVisible`, `extendedWaitUntil`), nunca por tempo fixo.
- O mesmo fluxo vale para iOS e Android. Diferença de plataforma usa `runFlow` com `when: platform`.

## 5. Rodar local

```
maestro test .maestro/
maestro test .maestro/<fluxo>.yaml
```

Precisa do app instalado no simulador ou emulador (build de desenvolvimento do Expo).
