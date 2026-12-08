# Regras do Projeto (`hub_pessoal`)

## Fluxo de Pré-Deploy e Publicação na Vercel

Sempre que finalizar alterações neste repositório:

1. **Verificação pré-deploy obrigatória**:
   - Execute `npm run build` (e os testes/verificações aplicáveis às mudanças feitas) antes de qualquer commit.
   - Confirme que o build concluiu sem erros e que a estrutura existente não foi quebrada.
   - Se houver falha no build ou nos testes, corrija antes de commitar — nunca faça push de código quebrado.
2. **Commit e Push automáticos para Vercel**:
   - Com o pré-deploy validado com sucesso, faça `git add` apenas dos arquivos alterados pela tarefa, crie um commit descritivo (padrão Conventional Commits em português) e execute `git push origin master` para disparar o deploy automático na Vercel.
