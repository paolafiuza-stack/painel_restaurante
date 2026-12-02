"""
Servidor HTTP leve para o Frontend Eros Restaurante
Executa sem necessidade de instalar dependências externas (usa apenas bibliotecas nativas do Python).

Como usar:
    python servidor.py
Em seguida, abra o navegador em:
    http://localhost:8000
"""

import http.server
import json
import os
import urllib.parse
import webbrowser
from datetime import datetime
from validarCPF import validar_cpf

ARQUIVO = "clientes.json"
PORT = 8000


def carregar_clientes():
    if os.path.exists(ARQUIVO):
        try:
            with open(ARQUIVO, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []
    return []


def salvar_clientes(lista):
    with open(ARQUIVO, "w", encoding="utf-8") as f:
        json.dump(lista, f, ensure_ascii=False, indent=2)


class ErosRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Permite CORS para desenvolvimento
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        
        # Endpoint de API: Listar clientes
        if parsed.path == "/api/clientes":
            clientes = carregar_clientes()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(clientes, ensure_ascii=False).encode("utf-8"))
            return

        # Rota raiz: serve o index.html
        if parsed.path in ("/", ""):
            self.path = "/index.html"

        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        
        # Endpoint de API: Salvar/Cadastrar/Atualizar cliente
        if parsed.path == "/api/clientes":
            length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(length).decode("utf-8")
            try:
                dados = json.loads(body)
            except Exception:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(b'{"erro": "JSON invalido"}')
                return

            nome = dados.get("nome", "").strip()
            raw_cpf = dados.get("cpf", "")
            telefone = dados.get("telefone", "").strip()
            bairro = dados.get("bairro", "").strip()
            aceita_promocoes = bool(dados.get("aceita_promocoes", False))
            is_edicao = bool(dados.get("is_edicao", False))

            cpf_valido = validar_cpf(raw_cpf)
            if not cpf_valido:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(b'{"erro": "CPF Invalido"}')
                return

            clientes = carregar_clientes()

            # Verificar duplicidade se não for edição
            if not is_edicao:
                for c in clientes:
                    if c.get("cpf") == cpf_valido:
                        self.send_response(400)
                        self.end_headers()
                        self.wfile.write(b'{"erro": "CPF ja cadastrado"}')
                        return

                novo = {
                    "nome": nome,
                    "telefone": "".join(ch for ch in telefone if ch.isdigit()),
                    "bairro": bairro,
                    "cpf": cpf_valido,
                    "fonte": "sistema",
                    "aceita_promocoes": aceita_promocoes,
                    "cadastrado_em": datetime.now().strftime("%d/%m/%Y %H:%M:%S")
                }
                clientes.append(novo)
            else:
                # Atualizar existente
                atualizado = False
                for i, c in enumerate(clientes):
                    if c.get("cpf") == cpf_valido:
                        clientes[i]["nome"] = nome
                        clientes[i]["telefone"] = "".join(ch for ch in telefone if ch.isdigit())
                        clientes[i]["bairro"] = bairro
                        clientes[i]["aceita_promocoes"] = aceita_promocoes
                        atualizado = True
                        break
                if not atualizado:
                    self.send_response(404)
                    self.end_headers()
                    self.wfile.write(b'{"erro": "Cliente nao encontrado para atualizacao"}')
                    return

            salvar_clientes(clientes)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(clientes, ensure_ascii=False).encode("utf-8"))
            return

        self.send_response(404)
        self.end_headers()

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/clientes":
            params = urllib.parse.parse_qs(parsed.query)
            cpf_alvo = params.get("cpf", [None])[0]
            if not cpf_alvo:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(b'{"erro": "CPF obrigatorio para exclusao"}')
                return

            cpf_limpo = "".join(ch for ch in cpf_alvo if ch.isdigit())
            clientes = carregar_clientes()
            clientes_novos = [c for c in clientes if c.get("cpf") != cpf_limpo]

            if len(clientes) == len(clientes_novos):
                self.send_response(404)
                self.end_headers()
                self.wfile.write(b'{"erro": "Cliente nao encontrado"}')
                return

            salvar_clientes(clientes_novos)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(clientes_novos, ensure_ascii=False).encode("utf-8"))
            return

        self.send_response(404)
        self.end_headers()


def iniciar():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    servidor = http.server.ThreadingHTTPServer(("", PORT), ErosRequestHandler)
    print("=" * 60)
    print("🚀 SERVIDO EROS RESTAURANTE INICIADO!")
    print(f"👉 Interface Web: http://localhost:{PORT}")
    print(f"👉 Arquivo sincronizado: {ARQUIVO}")
    print("Pressione Ctrl+C para encerrar.")
    print("=" * 60)
    try:
        webbrowser.open(f"http://localhost:{PORT}")
    except Exception:
        pass
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor finalizado com sucesso.")


if __name__ == "__main__":
    iniciar()
