"""
Análises estatísticas com Pandas e NumPy sobre clientes.json e pedidos.json.
Cada função devolve dicionários/listas com tipos nativos do Python,
prontos para serem convertidos em JSON pela API.
"""
import json
import os

import numpy as np
import pandas as pd

PASTA = os.path.dirname(os.path.abspath(__file__))


def carregar_pedidos():
    """Lê pedidos.json e devolve um DataFrame com a data convertida."""
    with open(os.path.join(PASTA, "pedidos.json"), encoding="utf-8") as f:
        df = pd.DataFrame(json.load(f))
    df["data_hora"] = pd.to_datetime(df["data_hora"], format="%d/%m/%Y %H:%M:%S")
    return df


def resumo_vendas():
    """KPIs gerais: total vendido, nº de pedidos, ticket médio e estatísticas do valor dos pedidos."""
    df = carregar_pedidos()
    if df.empty:
        return {"total_vendido": 0, "pedidos": 0, "ticket_medio": 0}

    totais = df["total"].to_numpy()
    return {
        "total_vendido": round(float(totais.sum()), 2),
        "pedidos": int(len(df)),
        "ticket_medio": round(float(np.mean(totais)), 2),
        "mediana": round(float(np.median(totais)), 2),
        "desvio_padrao": round(float(np.std(totais)), 2),
        "p90": round(float(np.percentile(totais, 90)), 2),
        "por_tipo": {k: round(float(v), 2) for k, v in df.groupby("tipo")["total"].sum().items()},
    }


def vendas_por_unidade():
    """Faturamento, pedidos e ticket médio de cada unidade, da que mais vende para a que menos vende."""
    df = carregar_pedidos()
    if df.empty:
        return []
    tabela = (
        df.groupby("unidade")["total"]
        .agg(faturamento="sum", pedidos="count", ticket_medio="mean")
        .round(2)
        .sort_values("faturamento", ascending=False)
        .reset_index()
    )
    return [
        {
            "unidade": r.unidade,
            "faturamento": float(r.faturamento),
            "pedidos": int(r.pedidos),
            "ticket_medio": float(r.ticket_medio),
        }
        for r in tabela.itertuples()
    ]


def ranking_clientes(limite_vip=2000, top=10):
    """Top clientes por gasto total. Quem passa de `limite_vip` reais é VIP (np.where)."""
    pedidos = carregar_pedidos()
    if pedidos.empty:
        return []
    with open(os.path.join(PASTA, "clientes.json"), encoding="utf-8") as f:
        clientes = pd.DataFrame(json.load(f))

    gasto = pedidos.groupby("cpf_cliente")["total"].agg(gasto_total="sum", pedidos="count").reset_index()
    df = gasto.merge(clientes[["cpf", "nome", "bairro"]], left_on="cpf_cliente", right_on="cpf")
    df["nivel"] = np.where(df["gasto_total"] > limite_vip, "VIP", "Regular")
    df["gasto_total"] = df["gasto_total"].round(2)

    colunas = ["nome", "bairro", "pedidos", "gasto_total", "nivel"]
    return df.sort_values("gasto_total", ascending=False).head(top)[colunas].to_dict("records")


if __name__ == "__main__":
    print(json.dumps(resumo_vendas(), ensure_ascii=False, indent=2))
    print(json.dumps(vendas_por_unidade(), ensure_ascii=False, indent=2))
    print(json.dumps(ranking_clientes(), ensure_ascii=False, indent=2, default=int))
