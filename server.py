"""
Servidor web FastAPI para o sistema Eros Restaurante.
Serve o frontend (index.html e app.js) e expõe a API REST de clientes (/api/clientes).

Como usar:
    python server.py
Depois acesse:
    http://localhost:8000
"""

import json
import os
from datetime import datetime

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

from validarCPF import validar_cpf
# Importa as funções que calculam os dados de vendas no arquivo analise.py
from analise import resumo_vendas, vendas_por_unidade, ranking_clientes

PASTA = os.path.dirname(os.path.abspath(__file__))
ARQUIVO_CLIENTES = os.path.join(PASTA, "clientes.json")
PORT = 8000

app = FastAPI(title="Eros Restaurante API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


class ClientePayload(BaseModel):
    nome: str = ""
    cpf: str = ""
    telefone: str = ""
    bairro: str = ""
    aceita_promocoes: bool = False
    is_edicao: bool = False


def carregar_clientes() -> list[dict]:
    """Lê a lista de clientes do arquivo clientes.json."""
    if os.path.exists(ARQUIVO_CLIENTES):
        try:
            with open(ARQUIVO_CLIENTES, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []


def salvar_clientes(lista: list[dict]) -> None:
    """Grava a lista de clientes no arquivo clientes.json."""
    with open(ARQUIVO_CLIENTES, "w", encoding="utf-8") as f:
        json.dump(lista, f, ensure_ascii=False, indent=2)


def erro_json(status_code: int, mensagem: str) -> JSONResponse:
    """Retorna uma resposta de erro JSON no formato esperado pelo frontend."""
    return JSONResponse(status_code=status_code, content={"erro": mensagem})


@app.get("/")
def servir_index():
    """Entrega a página principal da aplicação."""
    return FileResponse(os.path.join(PASTA, "index.html"), media_type="text/html")


@app.get("/app.js")
def servir_app_js():
    """Entrega o script principal do frontend."""
    return FileResponse(os.path.join(PASTA, "app.js"), media_type="application/javascript")


@app.get("/api/clientes")
def listar_clientes():
    """Retorna todos os clientes cadastrados em clientes.json."""
    return carregar_clientes()


@app.post("/api/clientes")
def salvar_ou_atualizar_cliente(dados: ClientePayload):
    """Cadastra um novo cliente ou atualiza um existente pelo CPF."""
    cpf_valido = validar_cpf(dados.cpf)
    if not cpf_valido:
        return erro_json(400, "CPF Invalido")

    nome = dados.nome.strip()
    telefone = "".join(ch for ch in dados.telefone if ch.isdigit())
    bairro = dados.bairro.strip()
    aceita_promocoes = bool(dados.aceita_promocoes)
    clientes = carregar_clientes()

    if not dados.is_edicao:
        if any(c.get("cpf") == cpf_valido for c in clientes):
            return erro_json(400, "CPF ja cadastrado")

        clientes.append({
            "nome": nome,
            "telefone": telefone,
            "bairro": bairro,
            "cpf": cpf_valido,
            "fonte": "sistema",
            "aceita_promocoes": aceita_promocoes,
            "cadastrado_em": datetime.now().strftime("%d/%m/%Y %H:%M:%S"),
        })
    else:
        cliente_alvo = next((c for c in clientes if c.get("cpf") == cpf_valido), None)
        if cliente_alvo is None:
            return erro_json(404, "Cliente nao encontrado para atualizacao")

        cliente_alvo["nome"] = nome
        cliente_alvo["telefone"] = telefone
        cliente_alvo["bairro"] = bairro
        cliente_alvo["aceita_promocoes"] = aceita_promocoes

    salvar_clientes(clientes)
    return clientes


@app.delete("/api/clientes")
def excluir_cliente(cpf: str | None = None):
    """Remove o cliente correspondente ao CPF informado via query string."""
    if not cpf:
        return erro_json(400, "CPF obrigatorio para exclusao")

    cpf_limpo = "".join(ch for ch in cpf if ch.isdigit())
    clientes = carregar_clientes()
    clientes_novos = [c for c in clientes if c.get("cpf") != cpf_limpo]

    if len(clientes) == len(clientes_novos):
        return erro_json(404, "Cliente nao encontrado")

    salvar_clientes(clientes_novos)
    return clientes_novos


# --- Rotas GET para análise de vendas (usam as funções do analise.py) ---

# Devolve um resumo geral com totais e médias das vendas
@app.get("/api/vendas/resumo")
def get_resumo_vendas():
    """Retorna o resumo geral das vendas (KPIs)."""
    return resumo_vendas()


# Devolve quanto cada unidade vendeu, da maior para a menor
@app.get("/api/vendas/unidades")
def get_vendas_unidades():
    """Retorna faturamento, número de pedidos e ticket médio por unidade."""
    return vendas_por_unidade()


# Devolve a lista dos clientes que mais gastaram (marcando quem é VIP)
@app.get("/api/vendas/ranking")
def get_ranking_clientes():
    """Retorna o ranking dos clientes (VIP ou regular)."""
    return ranking_clientes()

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=PORT)
