# Oasis UI · FocusCanvas

A small React kit exploring cognitive accessibility through a Portuguese focus planner. This is an early prototype. Its effects on attention and task performance have not been established.

## Experimente

Use Node 22+ e rode `npm ci`, `npm test` e `npm run build`. Abra **FocusCanvas.html** no navegador. O arquivo gerado funciona offline.

- Clique no nome de uma tarefa para focar nela. Editar permite renomear ou excluir exemplos.
- Inicie um ciclo de 25 minutos. Trocar de tarefa ou recarregar reinicia o relógio. Encerrar um ciclo não conclui a tarefa.
- Alterne entre **Visão geral** e **Só uma tarefa**. **Menos estímulos** oculta a paisagem e a barra gráfica.
- O navegador guarda a lista localmente se permitir. Os exemplos não têm conexão com serviços externos. Evite dados confidenciais.

## Reuse

Import Action, Choice and Progress from src/ui.jsx. The demo uses global styles in src/style.css. Choice takes a label, [key, text] pairs, the selected value and an onChange callback. Progress takes done and total counts. See src/app.jsx for a working integration.

## Feedback

Try the same task with and without the list. Report browser, viewport, keyboard steps, expected behavior and what actually happened. Please omit personal information. No telemetry or accounts.

MIT license. Built with AI assistance.
