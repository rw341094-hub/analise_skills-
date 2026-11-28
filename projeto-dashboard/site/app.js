"use strict";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const integer = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

const elements = {
  category: document.querySelector("#category-filter"),
  city: document.querySelector("#city-filter"),
  themeToggle: document.querySelector("#theme-toggle"),
  clear: document.querySelector("#clear-filters"),
  emptyClear: document.querySelector("#empty-clear"),
  revenue: document.querySelector("#revenue-kpi"),
  sales: document.querySelector("#sales-kpi"),
  ticket: document.querySelector("#ticket-kpi"),
  categoryChart: document.querySelector("#category-chart"),
  cityChart: document.querySelector("#city-chart"),
  productRanking: document.querySelector("#product-ranking"),
  cityRanking: document.querySelector("#city-ranking"),
  table: document.querySelector("#sales-table"),
  count: document.querySelector("#row-count"),
  dateRange: document.querySelector("#date-range"),
  empty: document.querySelector("#empty-state"),
  dashboard: document.querySelector("#dashboard-content"),
  error: document.querySelector("#load-error"),
  announcement: document.querySelector("#announcement"),
};

let allSales = [];
let dateStart = "";
let dateEnd = "";

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  const actionLabel = isDark ? "Ativar modo claro" : "Ativar modo escuro";
  elements.themeToggle.setAttribute("aria-pressed", String(isDark));
  elements.themeToggle.setAttribute("aria-label", "Alternar modo claro e escuro");
  elements.themeToggle.title = actionLabel;
  elements.themeToggle.querySelector(".theme-toggle-label").textContent = isDark ? "Modo claro" : "Modo escuro";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#121a18" : "#f4f3ed";
}

function initializeTheme() {
  let savedTheme = "light";
  try {
    const storedTheme = localStorage.getItem("papelaria-theme");
    if (storedTheme === "light" || storedTheme === "dark") savedTheme = storedTheme;
  } catch (error) {
    // Mantém o tema claro se o navegador bloquear o armazenamento local.
  }

  setTheme(savedTheme);
  elements.themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("papelaria-theme", nextTheme);
    } catch (error) {
      // A alternância continua funcionando mesmo sem persistência.
    }
  });
}

function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

function appendOptions(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function getFilteredSales() {
  return allSales.filter((sale) => {
    const matchesCategory = !elements.category.value || sale.categoria === elements.category.value;
    const matchesCity = !elements.city.value || sale.cidade === elements.city.value;
    return matchesCategory && matchesCity;
  });
}

function groupSum(sales, field) {
  const totals = new Map();
  sales.forEach((sale) => totals.set(fieldValue(sale, field), (totals.get(fieldValue(sale, field)) || 0) + Number(sale.valor_venda)));
  return [...totals.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
}

function groupQuantity(sales, field) {
  const totals = new Map();
  sales.forEach((sale) => totals.set(fieldValue(sale, field), (totals.get(fieldValue(sale, field)) || 0) + Number(sale.quantidade)));
  return [...totals.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
}

function fieldValue(sale, field) {
  return sale[field];
}

function renderChart(container, entries, label) {
  container.replaceChildren();
  const maxValue = Math.max(...entries.map(([, value]) => value), 0);
  entries.forEach(([name, value]) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.setAttribute("role", "listitem");
    const nameLabel = document.createElement("span");
    nameLabel.className = "bar-label";
    nameLabel.textContent = name;
    const track = document.createElement("span");
    track.className = "bar-track";
    track.setAttribute("aria-hidden", "true");
    const fill = document.createElement("span");
    fill.className = "bar-fill";
    fill.style.width = `${maxValue > 0 ? (value / maxValue) * 100 : 0}%`;
    track.append(fill);
    const amount = document.createElement("span");
    amount.className = "bar-value";
    amount.textContent = currency.format(value);
    amount.setAttribute("aria-label", `${label}: ${currency.format(value)}`);
    row.append(nameLabel, track, amount);
    container.append(row);
  });
}

function renderRanking(container, entries) {
  const highest = entries.length ? entries[0][1] : 0;
  const lowest = entries.length ? entries[entries.length - 1][1] : 0;
  const fragment = document.createDocumentFragment();

  entries.forEach(([name, units]) => {
    const item = document.createElement("li");
    item.className = "ranking-item";

    const nameLabel = document.createElement("span");
    nameLabel.className = "ranking-name";
    nameLabel.textContent = name;

    const details = document.createElement("span");
    details.className = "ranking-details";
    const quantity = document.createElement("span");
    quantity.className = "ranking-units";
    quantity.textContent = `${integer.format(units)} ${units === 1 ? "unidade" : "unidades"}`;
    details.append(quantity);

    let badgeText = "";
    let badgeClass = "";
    if (entries.length === 1) {
      badgeText = "Único resultado";
      badgeClass = "is-unique";
    } else if (highest === lowest && units === highest) {
      badgeText = "Empate";
      badgeClass = "is-tied";
    } else if (units === highest) {
      badgeText = "Mais vendido";
      badgeClass = "is-highest";
    } else if (units === lowest) {
      badgeText = "Menos vendido";
      badgeClass = "is-lowest";
    }

    if (badgeText) {
      const badge = document.createElement("span");
      badge.className = `ranking-badge ${badgeClass}`;
      badge.textContent = badgeText;
      details.append(badge);
    }

    item.append(nameLabel, details);
    fragment.append(item);
  });

  container.replaceChildren(fragment);
}

function renderTable(sales) {
  const fragment = document.createDocumentFragment();
  sales.forEach((sale) => {
    const row = document.createElement("tr");
    const cells = [
      { value: formatDate(sale.data) },
      { value: sale.id_venda, className: "sale-id" },
      { value: sale.cidade },
      { value: sale.categoria, className: "category-tag" },
      { value: sale.produto },
      { value: integer.format(Number(sale.quantidade)), className: "numeric" },
      { value: currency.format(Number(sale.valor_venda)), className: "numeric" },
    ];
    cells.forEach((cell, index) => {
      const td = document.createElement("td");
      if (cell.className === "category-tag") {
        const tag = document.createElement("span");
        tag.className = cell.className;
        tag.textContent = cell.value;
        td.append(tag);
      } else {
        td.textContent = cell.value;
        if (cell.className) td.className = cell.className;
      }
      if (index === 5) td.classList.add("numeric");
      row.append(td);
    });
    fragment.append(row);
  });
  elements.table.replaceChildren(fragment);
}

function updateDashboard() {
  const sales = getFilteredSales();
  const total = sales.reduce((sum, sale) => sum + Number(sale.valor_venda), 0);
  const uniqueSales = new Set(sales.map((sale) => sale.id_venda)).size;
  const ticket = uniqueSales > 0 ? total / uniqueSales : 0;
  const isEmpty = sales.length === 0;

  elements.revenue.textContent = currency.format(total);
  elements.sales.textContent = integer.format(uniqueSales);
  elements.ticket.textContent = currency.format(ticket);
  elements.count.textContent = `${integer.format(sales.length)} ${sales.length === 1 ? "registro" : "registros"}`;
  elements.empty.hidden = !isEmpty;
  elements.dashboard.hidden = isEmpty;

  if (!isEmpty) {
    renderChart(elements.categoryChart, groupSum(sales, "categoria"), "Valor vendido");
    renderChart(elements.cityChart, groupSum(sales, "cidade"), "Valor vendido");
    renderRanking(elements.productRanking, groupQuantity(sales, "produto"));
    renderRanking(elements.cityRanking, groupQuantity(sales, "cidade"));
    renderTable([...sales].sort((a, b) => b.data.localeCompare(a.data) || b.id_venda.localeCompare(a.id_venda)));
  } else {
    elements.categoryChart.replaceChildren();
    elements.cityChart.replaceChildren();
    elements.productRanking.replaceChildren();
    elements.cityRanking.replaceChildren();
    elements.table.replaceChildren();
  }
  elements.announcement.textContent = `${integer.format(uniqueSales)} vendas, total de ${currency.format(total)}.`;
}

function clearFilters() {
  elements.category.value = "";
  elements.city.value = "";
  updateDashboard();
}

async function start() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    allSales = payload.records;
    dateStart = payload.meta.date_start;
    dateEnd = payload.meta.date_end;
    elements.dateRange.textContent = `${formatDate(dateStart)} — ${formatDate(dateEnd)}`;
    appendOptions(elements.category, [...new Set(allSales.map((sale) => sale.categoria))].sort((a, b) => a.localeCompare(b, "pt-BR")));
    appendOptions(elements.city, [...new Set(allSales.map((sale) => sale.cidade))].sort((a, b) => a.localeCompare(b, "pt-BR")));
    elements.category.addEventListener("change", updateDashboard);
    elements.city.addEventListener("change", updateDashboard);
    elements.clear.addEventListener("click", clearFilters);
    elements.emptyClear.addEventListener("click", clearFilters);
    updateDashboard();
  } catch (error) {
    console.error("Falha ao carregar o arquivo de dados:", error);
    elements.dashboard.hidden = true;
    elements.empty.hidden = true;
    elements.error.hidden = false;
  }
}

initializeTheme();
start();
