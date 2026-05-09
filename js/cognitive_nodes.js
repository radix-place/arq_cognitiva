const NODE_SUMMARY = {
  NU: {
    name: "Numérico",
    pair: "identificación × ejecución",
    text: "Identifica magnitudes y relaciones cuantitativas durante la acción.",
    sub: ["NU1 Reconocimiento cuantitativo", "NU2 Identificación relacional cuantitativa", "NU3 Identificación cuantitativa integrada"]
  },
  PR: {
    name: "Procedimental",
    pair: "organización × ejecución",
    text: "Estructura y coordina secuencias de acción sobre el estado del problema.",
    sub: ["PR1 Reproducción guiada", "PR2 Ejecución y adaptación", "PR3 Diseño y reorganización"]
  },
  SI: {
    name: "Sistémico",
    pair: "transformación × ejecución",
    text: "Transforma estados de sistemas con interdependencia y comportamiento emergente.",
    sub: ["SI1 Intervención elemental", "SI2 Intervención con retroalimentación", "SI3 Regulación sistémica"]
  },
  ES: {
    name: "Espacial",
    pair: "identificación × representación",
    text: "Identifica relaciones espaciales en configuraciones geométricas, visuales o topológicas.",
    sub: ["ES1 Reconocimiento espacial", "ES2 Exploración espacial", "ES3 Reconocimiento estructural espacial"]
  },
  LO: {
    name: "Lógico",
    pair: "organización × representación",
    text: "Organiza relaciones inferenciales entre proposiciones o argumentos.",
    sub: ["LO1 Articulación inferencial elemental", "LO2 Construcción inferencial", "LO3 Estructuración lógica formal"]
  },
  AL: {
    name: "Algorítmico",
    pair: "transformación × representación",
    text: "Transforma representaciones mediante reglas explícitas y secuencias finitas.",
    sub: ["AL1 Aplicación algorítmica", "AL2 Construcción algorítmica", "AL3 Arquitectura algorítmica"]
  },
  AN: {
    name: "Analítico",
    pair: "identificación × integración",
    text: "Identifica reflexivamente la estructura interna de un fenómeno.",
    sub: ["AN1 Delimitación estructural", "AN2 Identificación relacional", "AN3 Identificación del principio organizador"]
  },
  CR: {
    name: "Crítico",
    pair: "organización × integración",
    text: "Organiza marcos de interpretación, condiciones de validez y supuestos.",
    sub: ["CR1 Organización contextual", "CR2 Organización crítica de supuestos", "CR3 Reconfiguración interpretativa"]
  },
  AB: {
    name: "Abstracto",
    pair: "transformación × integración",
    text: "Transforma marcos conceptuales hacia representaciones de mayor generalidad.",
    sub: ["AB1 Generalización", "AB2 Modelación conceptual", "AB3 Reconfiguración teórica"]
  }
};

const NODE_ORDER = ["NU", "PR", "SI", "ES", "LO", "AL", "AN", "CR", "AB"];
