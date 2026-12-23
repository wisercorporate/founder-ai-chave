#!/usr/bin/env python3
"""Gera app/novidades.json a partir do CHANGELOG.md do Founder AI.

Rode a cada versão PUBLICADA (depois de os pacotes subirem ao servidor), nunca antes:
  python3 ferramentas/novidades.py /caminho/founder-ai/CHANGELOG.md

O app lê esse arquivo para mostrar a versão atual e o que mudou. Só a biblioteca padrão.
"""
import json
import re
import sys
from pathlib import Path

QUANTAS = 10   # versões que o app guarda


def limpar(t):
    t = re.sub(r"`([^`]*)`", r"\1", t)
    t = re.sub(r"\*\*([^*]*)\*\*", r"\1", t)
    return re.sub(r"\s+", " ", t).strip()


def ler(texto):
    versoes, atual = [], None
    for linha in texto.splitlines():
        m = re.match(r"^##\s+(\d+(?:\.\d+)+)\s*(?:·\s*(\d{2}/\d{2}/\d{4}))?", linha)
        if m:
            atual = {"v": m.group(1), "data": m.group(2) or "", "itens": []}
            versoes.append(atual)
            continue
        if atual is None or not linha.startswith("- "):
            continue
        corpo = linha[2:].strip()
        m = re.match(r"^\*\*(.+?)\*\*\s*(.*)$", corpo)
        if m:
            titulo, resto = limpar(m.group(1)).rstrip("."), limpar(m.group(2))
        else:
            titulo, resto = "", limpar(corpo)
        atual["itens"].append({"t": titulo, "d": resto})
    return [v for v in versoes if v["itens"]]


def main():
    if len(sys.argv) != 2:
        sys.exit("uso: novidades.py <CHANGELOG.md do Founder AI>")
    versoes = ler(Path(sys.argv[1]).read_text(encoding="utf-8"))
    if not versoes:
        sys.exit("ERRO: não achei nenhuma versão no arquivo. Nada foi gravado.")
    saida = Path(__file__).resolve().parent.parent / "app" / "novidades.json"
    dados = {"atual": versoes[0]["v"], "versoes": versoes[:QUANTAS]}
    saida.write_text(json.dumps(dados, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"novidades.json: versão atual {dados['atual']}, {len(dados['versoes'])} versões guardadas, {saida.stat().st_size} bytes")


if __name__ == "__main__":
    main()
