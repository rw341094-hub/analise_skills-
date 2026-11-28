"""Converte a base limpa da raiz em dados JSON para o site estático."""

from __future__ import annotations

import json
from pathlib import Path

import pandas as pd


PROJECT_DIR = Path(__file__).resolve().parent
SOURCE_CSV = PROJECT_DIR.parent / "papelaria_limpa.csv"
OUTPUT_JSON = PROJECT_DIR / "site" / "data.json"
REQUIRED_COLUMNS = [
    "id_venda",
    "data",
    "cidade",
    "categoria",
    "produto",
    "quantidade",
    "preco_unitario",
    "forma_pagamento",
    "valor_venda",
]


def prepare() -> int:
    if not SOURCE_CSV.exists():
        raise FileNotFoundError(f"Base de origem não encontrada: {SOURCE_CSV}")

    sales = pd.read_csv(SOURCE_CSV, encoding="utf-8")
    missing_columns = [column for column in REQUIRED_COLUMNS if column not in sales]
    if missing_columns:
        raise ValueError(f"Colunas ausentes: {', '.join(missing_columns)}")

    sales = sales[REQUIRED_COLUMNS].copy()
    if sales[REQUIRED_COLUMNS].isna().any().any():
        raise ValueError("A base limpa contém valores ausentes nos campos usados pelo site.")
    if sales["id_venda"].duplicated().any():
        raise ValueError("A base limpa deve ter um registro por id_venda.")

    sales["data"] = pd.to_datetime(sales["data"], format="%Y-%m-%d", errors="raise")
    for column in ("quantidade", "preco_unitario", "valor_venda"):
        sales[column] = pd.to_numeric(sales[column], errors="raise")

    expected_values = sales["quantidade"] * sales["preco_unitario"]
    if not expected_values.equals(sales["valor_venda"]):
        raise ValueError("valor_venda não corresponde a quantidade × preco_unitario.")

    sales["data"] = sales["data"].dt.strftime("%Y-%m-%d")
    records = sales.to_dict(orient="records")
    payload = {
        "meta": {
            "source": "papelaria_limpa.csv",
            "rows": len(records),
            "date_start": sales["data"].min(),
            "date_end": sales["data"].max(),
            "sale_definition": "Uma venda é um id_venda distinto na base limpa.",
        },
        "records": records,
    }

    OUTPUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_JSON.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Dados preparados: {len(records)} registros em {OUTPUT_JSON}")
    return len(records)


if __name__ == "__main__":
    prepare()
