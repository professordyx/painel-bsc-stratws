"""Gera as operações db_write de dash/meta e dos 5 datasets ao vivo do Stratws (sem nenhum null nos args).
Uso: python3 datasets.py cliente.json > ops.json
cliente.json: {"titulo","tenantId","managementPlanId","managementUnitId","ano","indicatorUids":[...],"actionPlanIds":[...]}"""
import json, sys
c = json.load(open(sys.argv[1]))
T, P, UG, ano = c['tenantId'], c['managementPlanId'], c['managementUnitId'], c.get('ano', 2026)
def ds(titulo, desc, tool, args):
    return {"title": titulo, "description": desc, "source": {"kind": "call", "connector": "Stratws", "tool": tool, "args": args}}
ops = [
    {"op": "set", "path": "dash/meta", "data": {"title": c['titulo'], "lang": "pt-BR"}},
    {"op": "set", "path": "datasets/indicadores", "data": ds("Indicadores do plano", "Cadastro dos indicadores e objetivos da unidade gerencial no plano de gestão.", "indicator_list",
        {"tenantId": T, "managementPlanId": P, "managementUnitId": UG, "take": 200})},
    {"op": "set", "path": "datasets/valores", "data": ds(f"Valores mensais apurados {ano}", "Real, meta, farol e percentual de atingimento de cada indicador, mês a mês.", "indicator_list_values",
        {"tenantId": T, "managementPlanId": P, "frequency": "Monthly", "startDate": f"{ano}-01-01", "endDate": f"{ano}-12-31", "valueType": "Apurado", "indicatorUids": c['indicatorUids']})},
    {"op": "set", "path": "datasets/tarefas", "data": ds("Tarefas dos planos de ação", "Tarefas dos planos de ação vinculados aos indicadores e objetivos.", "tasks_list",
        {"tenantId": T, "actionPlanIds": c['actionPlanIds'], "take": 200})},
    {"op": "set", "path": "datasets/solucoes", "data": ds("Soluções de problemas", "Tratativas e iniciativas estratégicas registradas na unidade gerencial.", "problem_solutions_list",
        {"tenantId": T, "managementPlanId": P, "managementUnitId": UG, "skip": 0, "take": 200})},
    {"op": "set", "path": "datasets/projetos", "data": ds("Projetos visíveis no Stratws", "Projetos do plano de gestão que o leitor pode ver.", "project_list",
        {"tenantId": T, "managementPlanId": P, "managementUnitId": UG, "searchText": "", "number": "", "take": 200})},
]
if not c['actionPlanIds']:
    sys.stderr.write('AVISO: nenhum plano de ação; tasks_list com lista vazia pode falhar. Considere omitir o dataset tarefas.\n')
s = json.dumps(ops, ensure_ascii=False)
assert 'null' not in s, 'args com null quebram a consulta na página'
print(s)
