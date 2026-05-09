// ==========================================
// RED COGNITIVA
// Dependencias y facilitadores incrustados
// ==========================================

const networkData = {
  "ES1": {"dep": ["AN1", "LO1"], "fac": ["PR1"]},
  "NU1": {"dep": ["AN1", "LO1"], "fac": ["PR1"]},
  "AB1": {"dep": ["AN1", "LO1"], "fac": ["NU1"]},
  "LO1": {"dep": ["AN1"], "fac": ["AB1", "CR1"]},
  "AN1": {"dep": ["ES1", "LO1"], "fac": ["AB1"]},
  "PR1": {"dep": ["AN1", "LO1"], "fac": ["ES1"]},
  "SI1": {"dep": ["AN1", "LO1"], "fac": ["AB1"]},
  "CR1": {"dep": ["AN1", "SI1"], "fac": ["LO1"]},
  "AL1": {"dep": ["PR1", "LO1"], "fac": ["AN2", "AB1"]},

  "PR2": {"dep": ["PR1", "AN1", "LO1"], "fac": ["ES1"]},
  "LO2": {"dep": ["LO1", "AN2"], "fac": ["AB1", "CR1"]},
  "AN2": {"dep": ["AN1", "LO1"], "fac": ["PR2", "AB1"]},
  "ES2": {"dep": ["ES1", "LO1"], "fac": ["AN1", "AB1"]},
  "NU2": {"dep": ["NU1", "LO1"], "fac": ["AN1", "PR2"]},
  "AB2": {"dep": ["AB1", "AN2", "LO2"], "fac": ["NU2"]},
  "CR2": {"dep": ["CR1", "LO2", "AN2"], "fac": ["AB2"]},
  "SI2": {"dep": ["SI1", "AN2", "LO2"], "fac": ["AB2"]},
  "AL2": {"dep": ["AL1", "PR2", "AN2"], "fac": ["LO2"]},

  "PR3": {"dep": ["PR2", "AN2", "LO2"], "fac": ["AB2"]},
  "LO3": {"dep": ["LO2", "AB2", "AN2"], "fac": ["CR2"]},
  "AN3": {"dep": ["AN2", "AB2", "SI2"], "fac": ["LO3"]},
  "ES3": {"dep": ["ES2", "AN2", "AB2"], "fac": ["AN3"]},
  "NU3": {"dep": ["NU2", "AB2", "AN2"], "fac": ["SI2"]},
  "AB3": {"dep": ["AB2", "AN3", "LO3"], "fac": ["SI2"]},
  "CR3": {"dep": ["CR2", "LO3", "SI2"], "fac": ["AB3"]},
  "SI3": {"dep": ["SI2", "AN3", "AB3"], "fac": ["CR3"]},
  "AL3": {"dep": ["AL2", "PR3", "AN3", "LO3"], "fac": ["SI3"]}
};


// ==========================================
// VARIABLES
// ==========================================

let depNetwork = null;
let facNetwork = null;


// ==========================================
// COLORES
// ==========================================

const levelColor = {
  "1": "#c8e6c9",
  "2": "#90caf9",
  "3": "#f8bbd0"
};


// ==========================================
// UTILIDADES
// ==========================================

function nodeFamily(node) {
  return node.slice(0, -1);
}

function nodeLevel(node) {
  return node.slice(-1);
}

function labelFor(node) {
  const fam = nodeFamily(node);

  if (typeof NODE_SUMMARY === "undefined") {
    return node;
  }

  const summary = NODE_SUMMARY[fam];

  if (!summary) return node;

  const found = summary.sub.find(s => s.startsWith(node));

  return found || node;
}


// ==========================================
// TARJETAS DE NODOS
// ==========================================

function renderCards() {
  const container = document.getElementById("nodeCards");

  if (!container) return;

  if (
    typeof NODE_SUMMARY === "undefined" ||
    typeof NODE_ORDER === "undefined"
  ) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = NODE_ORDER.map(code => {
    const item = NODE_SUMMARY[code];

    return `
      <article class="node-card">
        <div class="node-code">${code}</div>
        <h3>${item.name}</h3>
        <p><strong>${item.pair}</strong></p>
        <p>${item.text}</p>
        <ul class="subnodes">
          ${item.sub.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </article>
    `;
  }).join("");
}


// ==========================================
// SELECTOR DE SUBNODOS
// ==========================================

function populateSelect() {
  const select = document.getElementById("nodeSelect");

  let nodes = Object.keys(networkData);

  if (typeof NODE_ORDER !== "undefined") {
    nodes = nodes.sort((a, b) => {
      const fa = NODE_ORDER.indexOf(nodeFamily(a));
      const fb = NODE_ORDER.indexOf(nodeFamily(b));

      if (fa !== fb) return fa - fb;

      return Number(nodeLevel(a)) - Number(nodeLevel(b));
    });
  } else {
    nodes = nodes.sort();
  }

  select.innerHTML = nodes
    .map(n => `<option value="${n}">${labelFor(n)}</option>`)
    .join("");

  select.value = "AB2";
}


// ==========================================
// ARISTAS HACIA ATRÁS
// ==========================================

function collectBackwardEdges(start, type) {
  const edges = [];
  const seenEdges = new Set();
  const visitedNodes = new Set();

  function walk(node) {
    if (visitedNodes.has(node)) return;

    visitedNodes.add(node);

    const parents =
      (networkData[node] && networkData[node][type]) || [];

    for (const parent of parents) {
      const key = `${parent}->${node}`;

      if (!seenEdges.has(key)) {
        edges.push({
          from: parent,
          to: node
        });

        seenEdges.add(key);
      }

      walk(parent);
    }
  }

  walk(start);

  return edges;
}


// ==========================================
// DATOS PARA VIS-NETWORK
// ==========================================

function buildVisData(start, type) {
  const edges = collectBackwardEdges(start, type);

  const nodeSet = new Set([start]);

  edges.forEach(e => {
    nodeSet.add(e.from);
    nodeSet.add(e.to);
  });

  const isMobile = window.innerWidth <= 768;

  const nodes = Array.from(nodeSet).map(id => ({
    id,
    label: id,
    title: labelFor(id),

    color: {
      background:
        id === start
          ? "#ffcc00"
          : levelColor[nodeLevel(id)],
      border: "#111827"
    },

    borderWidth: id === start ? 3 : 1.5,

    font: {
      size: isMobile ? 24 : 20,
      face: "system-ui",
      bold: true
    },

    shape: "box",
    margin: isMobile ? 18 : 14
  }));

  const edgeColor =
    type === "dep"
      ? "#111827"
      : "#d97706";

  const visEdges = edges.map(e => ({
    from: e.from,
    to: e.to,
    arrows: "to",

    color: {
      color: edgeColor
    },

    width:
      type === "dep"
        ? 2.6
        : 2.2,

    dashes:
      type === "fac",

    smooth: {
      type: "cubicBezier",
      forceDirection: "vertical",
      roundness: 0.35
    }
  }));

  return {
    nodes: new vis.DataSet(nodes),
    edges: new vis.DataSet(visEdges)
  };
}


// ==========================================
// OPCIONES DEL GRAFO
// Aptas para computador y celular
// ==========================================

function graphOptions() {
  const isMobile = window.innerWidth <= 768;

  return {
    layout: {
      hierarchical: {
        enabled: true,
        direction: "UD",
        sortMethod: "directed",
        nodeSpacing: isMobile ? 110 : 140,
        levelSeparation: isMobile ? 110 : 130
      }
    },

    physics: false,

    interaction: {
      hover: false,
      dragNodes: true,
      zoomView: true,
      dragView: true,
      multiselect: false,
      keyboard: false,
      navigationButtons: !isMobile
    },

    edges: {
      arrows: {
        to: {
          enabled: true,
          scaleFactor: 1.1
        }
      }
    }
  };
}


// ==========================================
// INFORMACIÓN DEL SUBNODO
// ==========================================

function updateInfo(node) {
  const container = document.getElementById("selectedInfo");

  if (!container) return;

  const dep =
    (networkData[node]?.dep || []).join(", ") || "—";

  const fac =
    (networkData[node]?.fac || []).join(", ") || "—";

  let familyText = "";

  if (typeof NODE_SUMMARY !== "undefined") {
    const fam = NODE_SUMMARY[nodeFamily(node)];

    if (fam) {
      familyText = `
        <span>${fam.name}: ${fam.pair}</span><br>
      `;
    }
  }

  container.innerHTML = `
    <strong>${labelFor(node)}</strong><br>
    ${familyText}
    <span><strong>Dependencias directas:</strong> ${dep}</span><br>
    <span><strong>Facilitadores directos:</strong> ${fac}</span>
  `;
}


// ==========================================
// EVENTOS DE GRAFO
// ==========================================

function attachGraphEvents(network) {
  network.on("click", function(params) {
    if (!params.nodes || params.nodes.length === 0) return;

    const clickedNode = params.nodes[0];
    updateInfo(clickedNode);
  });
}


// ==========================================
// RENDERIZADO
// ==========================================

function renderGraphs() {
  const node = document.getElementById("nodeSelect").value;

  updateInfo(node);

  const depData = buildVisData(node, "dep");
  const facData = buildVisData(node, "fac");

  const depContainer = document.getElementById("depGraph");
  const facContainer = document.getElementById("facGraph");

  if (depNetwork !== null) {
    depNetwork.destroy();
    depNetwork = null;
  }

  if (facNetwork !== null) {
    facNetwork.destroy();
    facNetwork = null;
  }

  depNetwork = new vis.Network(
    depContainer,
    depData,
    graphOptions()
  );

  facNetwork = new vis.Network(
    facContainer,
    facData,
    graphOptions()
  );

  attachGraphEvents(depNetwork);
  attachGraphEvents(facNetwork);

  setTimeout(() => {
    depNetwork.fit({ animation: true });
    facNetwork.fit({ animation: true });
  }, 250);
}


// ==========================================
// INICIALIZACIÓN
// ==========================================

function init() {
  renderCards();

  populateSelect();

  renderGraphs();

  document
    .getElementById("nodeSelect")
    .addEventListener("change", renderGraphs);

  window.addEventListener("resize", () => {
    renderGraphs();
  });
}

init();