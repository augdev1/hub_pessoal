# Regras do Projeto (`hub_pessoal`)

## Comparativo Obrigatório em Mudanças

Sempre que o usuário solicitar ou explorar mudanças (visuais, de tipografia, layout, componentes, animações ou arquitetura):

1. **Apresente um comparativo antes de alterar o código**:
   - Compare o estado atual com 2 a 4 alternativas claras (tabela comparativa, amostra visual/mockup ou preview comparativo quando aplicável).
   - Destaque diferenças práticas (estilo, legibilidade, impacto no desktop/mobile e complexidade) para facilitar a escolha.
2. **Aguarde a decisão quando houver opções abertas**:
   - Só aplique a alteração no código depois que o usuário escolher a opção desejada (a menos que ele peça explicitamente para aplicar direto).

## Fluxo de Pré-Deploy e Publicação na Vercel

Sempre que finalizar alterações neste repositório:

1. **Verificação pré-deploy obrigatória**:
   - Execute `npm run build` (e os testes/verificações aplicáveis às mudanças feitas) antes de qualquer commit.
   - Confirme que o build concluiu sem erros e que a estrutura existente não foi quebrada.
   - Se houver falha no build ou nos testes, corrija antes de commitar — nunca faça push de código quebrado.
2. **Commit e Push automáticos para Vercel**:
   - Com o pré-deploy validado com sucesso, faça `git add` apenas dos arquivos alterados pela tarefa, crie um commit descritivo (padrão Conventional Commits em português) e execute `git push origin master` para disparar o deploy automático na Vercel.
