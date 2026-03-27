"use strict";

function _random(max) {
  return Math.round(Math.random() * 1000) % max;
}

const adjectives = ["pretty","large","big","small","tall","short","long","handsome","plain","quaint","clean","elegant","easy","angry","crazy","helpful","mushy","odd","unsightly","adorable","important","inexpensive","cheap","expensive","fancy"];
const colours = ["red","yellow","blue","green","pink","brown","purple","brown","white","black","orange"];
const nouns = ["table","chair","house","bbq","desk","car","pony","cookie","sandwich","burger","pizza","mouse","keyboard"];

const rowTemplate = document.createElement("tr");
rowTemplate.innerHTML = "<td class='col-md-1'> </td><td class='col-md-4'><a> </a></td><td class='col-md-1'><a><span class='glyphicon glyphicon-remove' aria-hidden='true'></span></a></td><td class='col-md-6'></td>";

let nextId = 1;
let data = [];
let rows = [];
let selectedRow = undefined;

const tbody = document.getElementById("tbody");
const table = tbody.parentElement;

function buildData(count) {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push({
      id: nextId++,
      label: adjectives[_random(adjectives.length)] + " " + colours[_random(colours.length)] + " " + nouns[_random(nouns.length)],
    });
  }
  return result;
}

function createRow(d) {
  const tr = rowTemplate.cloneNode(true);
  tr.data_id = d.id;
  tr.firstChild.firstChild.nodeValue = String(d.id);
  tr.childNodes[1].firstChild.firstChild.nodeValue = d.label;
  return tr;
}

function appendRows() {
  const empty = !tbody.firstChild;
  if (empty) tbody.remove();
  for (let i = rows.length; i < data.length; i++) {
    const tr = createRow(data[i]);
    rows[i] = tr;
    tbody.appendChild(tr);
  }
  if (empty) table.insertBefore(tbody, null);
}

function removeAllRows() {
  tbody.textContent = "";
}

function unselect() {
  if (selectedRow !== undefined) {
    selectedRow.className = "";
    selectedRow = undefined;
  }
}

function getParentId(elem) {
  while (elem) {
    if (elem.tagName === "TR") return elem.data_id;
    elem = elem.parentNode;
  }
  return undefined;
}

function run() {
  removeAllRows();
  rows = [];
  data = buildData(1000);
  appendRows();
  unselect();
}

function runLots() {
  removeAllRows();
  rows = [];
  data = buildData(10000);
  appendRows();
  unselect();
}

function add() {
  data = data.concat(buildData(1000));
  appendRows();
}

function update() {
  for (let i = 0; i < data.length; i += 10) {
    data[i].label += " !!!";
    rows[i].childNodes[1].childNodes[0].firstChild.nodeValue = data[i].label;
  }
}

function select(idx) {
  unselect();
  selectedRow = rows[idx];
  selectedRow.className = "danger";
}

function remove(idx) {
  rows[idx].remove();
  rows.splice(idx, 1);
  data.splice(idx, 1);
}

function clear() {
  data = [];
  rows = [];
  removeAllRows();
  unselect();
}

function swapRows() {
  if (data.length > 998) {
    const tmp = data[1];
    data[1] = data[998];
    data[998] = tmp;
    tbody.insertBefore(rows[998], rows[2]);
    tbody.insertBefore(rows[1], rows[999]);
    const tmpRow = rows[1];
    rows[1] = rows[998];
    rows[998] = tmpRow;
  }
}

document.getElementById("main").addEventListener("click", (e) => {
  const target = e.target;
  if (target.matches("#add")) { e.stopPropagation(); add(); }
  else if (target.matches("#run")) { e.stopPropagation(); run(); }
  else if (target.matches("#update")) { e.stopPropagation(); update(); }
  else if (target.matches("#runlots")) { e.stopPropagation(); runLots(); }
  else if (target.matches("#clear")) { e.stopPropagation(); clear(); }
  else if (target.matches("#swaprows")) { e.stopPropagation(); swapRows(); }
});

tbody.addEventListener("click", (e) => {
  e.stopPropagation();
  let p = e.target;
  while (p && p.tagName !== "TD") p = p.parentNode;
  if (!p) return;
  if (p.parentNode.childNodes[1] === p) {
    const id = getParentId(e.target);
    if (id === undefined) return;
    const idx = data.findIndex((row) => row.id === id);
    if (idx >= 0) select(idx);
  } else if (p.parentNode.childNodes[2] === p) {
    const id = getParentId(e.target);
    if (id === undefined) return;
    const idx = data.findIndex((row) => row.id === id);
    if (idx >= 0) { remove(idx); unselect(); }
  }
});
