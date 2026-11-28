from pathlib import Path

import matplotlib
import pandas as pd

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter


BASE_DIR = Path(__file__).resolve().parent
CSV_PATH = BASE_DIR / "papelaria_limpa.csv"


def format_brl(value: float) -> str:
    """Formata um valor numérico no padrão brasileiro de reais."""
    formatted = f"R$ {value:,.2f}"
    return formatted.replace(",", "TEMP").replace(".", ",").replace("TEMP", ".")


def plot_sales_by_dimension(
    sales: pd.DataFrame,
    dimension: str,
    title: str,
    output_name: str,
) -> pd.Series:
    totals = (
        sales.groupby(dimension, dropna=False)["valor_venda"]
        .sum()
        .sort_values(ascending=False)
    )

    fig, ax = plt.subplots(figsize=(9, 5.5))
    bars = ax.bar(totals.index.astype(str), totals.values, color="#4C72B0", width=0.65)
    ax.set_title(title, fontsize=14, fontweight="bold", pad=14)
    ax.set_xlabel(dimension.capitalize())
    ax.set_ylabel("Valor vendido (R$)")
    ax.set_ylim(bottom=0, top=max(totals.values) * 1.18)
    ax.yaxis.set_major_formatter(FuncFormatter(lambda value, _: format_brl(value)))
    ax.grid(axis="y", linestyle="--", alpha=0.3)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    for bar, value in zip(bars, totals.values):
        ax.annotate(
            format_brl(value),
            (bar.get_x() + bar.get_width() / 2, bar.get_height()),
            xytext=(0, 5),
            textcoords="offset points",
            ha="center",
            va="bottom",
            fontsize=9,
        )

    fig.tight_layout()
    fig.savefig(BASE_DIR / output_name, dpi=180, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    return totals


def main() -> None:
    sales = pd.read_csv(CSV_PATH)
    required_columns = {"categoria", "cidade", "valor_venda"}
    missing = required_columns.difference(sales.columns)
    if missing:
        raise ValueError(f"Colunas ausentes no CSV: {', '.join(sorted(missing))}")

    sales["valor_venda"] = pd.to_numeric(sales["valor_venda"], errors="raise")
    totals_by_category = plot_sales_by_dimension(
        sales,
        "categoria",
        "Valor total vendido por categoria",
        "categorias.png",
    )
    totals_by_city = plot_sales_by_dimension(
        sales,
        "cidade",
        "Valor total vendido por cidade",
        "cidades.png",
    )

    print("Totais por categoria:")
    for label, value in totals_by_category.items():
        print(f"  {label}: {format_brl(value)}")
    print("Totais por cidade:")
    for label, value in totals_by_city.items():
        print(f"  {label}: {format_brl(value)}")
    print(f"Total geral vendido: {format_brl(sales['valor_venda'].sum())}")
    print("Gráficos salvos: categorias.png e cidades.png")


if __name__ == "__main__":
    main()
