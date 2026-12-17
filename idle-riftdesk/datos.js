// Lo genera tools/make_web.py a partir del juego: no editar a mano.
const JUEGO = {
 "version": "0.1.0",
 "mb": 105,
 "roles": {
  "tank": "Tanque",
  "bruiser": "Luchador",
  "duelist": "Duelista",
  "assassin": "Asesino",
  "mage": "Mago",
  "adc": "Tirador",
  "enchanter": "Encantador"
 },
 "campeones": [
  {
   "id": "ahri",
   "nombre": "Ahri",
   "rol": "mage",
   "color": "#f1f1f1",
   "lineas": [
    "mid"
   ],
   "pasiva": "Encanto adaptable",
   "texto": "+8% de poder si hay uno o menos tanques enemigos pero si no -4% de poder a los ADC o asesinos enemigos",
   "alto": 25
  },
  {
   "id": "alistar",
   "nombre": "Alistar",
   "rol": "tank",
   "color": "#2e65ac",
   "lineas": [
    "support"
   ],
   "pasiva": "Muro de sobra",
   "texto": "+10% de poder si es el único tanque del equipo aliado.",
   "alto": 24
  },
  {
   "id": "annie",
   "nombre": "Annie",
   "rol": "mage",
   "color": "#952423",
   "lineas": [
    "mid"
   ],
   "pasiva": "Cadena de stuns",
   "texto": "+3% de poder por cada aliado con stun.",
   "alto": 23
  },
  {
   "id": "ashe",
   "nombre": "Ashe",
   "rol": "adc",
   "color": "#5b9bd5",
   "lineas": [
    "bot"
   ],
   "pasiva": "Flecha al carry",
   "texto": "-8% de poder al campeón rival con más poder.",
   "alto": 23
  },
  {
   "id": "aurelionsol",
   "nombre": "Aurelion Sol",
   "rol": "mage",
   "color": "#3b4fa8",
   "lineas": [
    "mid"
   ],
   "pasiva": "Monopolio arcano",
   "texto": "+15% de poder si es el único AP del equipo aliado.",
   "alto": 36
  },
  {
   "id": "brand",
   "nombre": "Brand",
   "rol": "mage",
   "color": "#c8361b",
   "lineas": [
    "support",
    "jungle"
   ],
   "pasiva": "Detonación",
   "texto": "+13% de poder si el equipo rival tiene 3 o más campeones melee.",
   "alto": 29
  },
  {
   "id": "braum",
   "nombre": "Braum",
   "rol": "tank",
   "color": "#7d8597",
   "lineas": [
    "support"
   ],
   "pasiva": "Anti-melee",
   "texto": "+3% de poder por cada campeón melee en el equipo rival.",
   "alto": 21
  },
  {
   "id": "caitlyn",
   "nombre": "Caitlyn",
   "rol": "adc",
   "color": "#7b4fa0",
   "lineas": [
    "bot"
   ],
   "pasiva": "Duelo de tiradores",
   "texto": "+10% de poder si el laner rival es un ADC.",
   "alto": 28
  },
  {
   "id": "corki",
   "nombre": "Corki",
   "rol": "adc",
   "color": "#4f8fc0",
   "lineas": [
    "mid",
    "bot"
   ],
   "pasiva": "Daño mixto",
   "texto": "+6% de poder por cada tanque o bruiser rival.",
   "alto": 26
  },
  {
   "id": "darius",
   "nombre": "Darius",
   "rol": "bruiser",
   "color": "#8b1e1e",
   "lineas": [
    "top"
   ],
   "pasiva": "Anti-melee",
   "texto": "+3% de poder por cada campeón melee en el equipo rival.",
   "alto": 22
  },
  {
   "id": "draven",
   "nombre": "Draven",
   "rol": "adc",
   "color": "#c0392b",
   "lineas": [
    "bot"
   ],
   "pasiva": "Ego desmedido",
   "texto": "+25% de poder para él, pero -3% a cada aliado.",
   "alto": 27
  },
  {
   "id": "fiddlesticks",
   "nombre": "Fiddlesticks",
   "rol": "assassin",
   "color": "#265c26",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Presa fácil",
   "texto": "+10% de poder si el equipo rival tiene 1 tanque o ninguno.",
   "alto": 26
  },
  {
   "id": "galio",
   "nombre": "Galio",
   "rol": "tank",
   "color": "#8fa3b8",
   "lineas": [
    "mid",
    "support"
   ],
   "pasiva": "Coloso antimagia",
   "texto": "+5% de poder por cada campeón AP rival.",
   "alto": 30
  },
  {
   "id": "garen",
   "nombre": "Garen",
   "rol": "bruiser",
   "color": "#2b59a3",
   "lineas": [
    "top"
   ],
   "pasiva": "Autosuficiente",
   "texto": "+8% de poder si el equipo aliado no tiene ningún enchanter.",
   "alto": 22
  },
  {
   "id": "gwen",
   "nombre": "Gwen",
   "rol": "duelist",
   "color": "#7ec8e3",
   "lineas": [
    "top"
   ],
   "pasiva": "Corta tanques",
   "texto": "+10% de poder si el enemigo de su línea es un tanque.",
   "alto": 26
  },
  {
   "id": "jax",
   "nombre": "Jax",
   "rol": "duelist",
   "color": "#6a4c93",
   "lineas": [
    "top",
    "jungle"
   ],
   "pasiva": "Contraataque",
   "texto": "+6% de poder por cada ADC o duelista rival.",
   "alto": 22
  },
  {
   "id": "jinx",
   "nombre": "Jinx",
   "rol": "adc",
   "color": "#d14fa1",
   "lineas": [
    "bot"
   ],
   "pasiva": "Derribo",
   "texto": "+6% de poder cada vez que tira una torre.",
   "alto": 22
  },
  {
   "id": "kaisa",
   "nombre": "Kai'Sa",
   "rol": "duelist",
   "color": "#8e3fbf",
   "lineas": [
    "bot"
   ],
   "pasiva": "Equilibrio",
   "texto": "+15% de poder si el equipo aliado tiene tantos campeones AD como AP.",
   "alto": 22
  },
  {
   "id": "katarina",
   "nombre": "Katarina",
   "rol": "assassin",
   "color": "#a00000",
   "lineas": [
    "mid"
   ],
   "pasiva": "Sin interrupciones",
   "texto": "+10% de poder si el equipo rival tiene 3 campeones con stun o menos.",
   "alto": 22
  },
  {
   "id": "kayle",
   "nombre": "Kayle",
   "rol": "mage",
   "color": "#e0b04a",
   "lineas": [
    "top"
   ],
   "pasiva": "Escalado",
   "texto": "+4% de poder cada vez que tira o le tiran una torre.",
   "alto": 25
  },
  {
   "id": "leona",
   "nombre": "Leona",
   "rol": "tank",
   "color": "#e8a33d",
   "lineas": [
    "support"
   ],
   "pasiva": "Prepara el remate",
   "texto": "+6% de poder a cada aliado duelista o asesino.",
   "alto": 22
  },
  {
   "id": "lulu",
   "nombre": "Lulu",
   "rol": "enchanter",
   "color": "#9b6ad6",
   "lineas": [
    "support"
   ],
   "pasiva": "Protege carries",
   "texto": "+3% de poder a cada ADC o duelista aliado y -3% de poder a cada asesino enemigo.",
   "alto": 28
  },
  {
   "id": "lux",
   "nombre": "Lux",
   "rol": "mage",
   "color": "#f5d76e",
   "lineas": [
    "support",
    "mid"
   ],
   "pasiva": "Iluminación",
   "texto": "+4% de poder por cada mago en el equipo aliado.",
   "alto": 22
  },
  {
   "id": "malphite",
   "nombre": "Malphite",
   "rol": "tank",
   "color": "#8c7b6b",
   "lineas": [
    "top"
   ],
   "pasiva": "Wombo Combo",
   "texto": "+4% de poder a todo el equipo si hay 4 o más aliados con stun.",
   "alto": 26
  },
  {
   "id": "masteryi",
   "nombre": "Master Yi",
   "rol": "duelist",
   "color": "#9bb83b",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Bien cuidado",
   "texto": "+10% de poder si el equipo aliado tiene un enchanter.",
   "alto": 24
  },
  {
   "id": "morgana",
   "nombre": "Morgana",
   "rol": "mage",
   "color": "#4b2c6b",
   "lineas": [
    "support",
    "jungle"
   ],
   "pasiva": "Escudo anti-stun",
   "texto": "Anula las pasivas basadas en stun del equipo rival.",
   "alto": 22
  },
  {
   "id": "nami",
   "nombre": "Nami",
   "rol": "enchanter",
   "color": "#2bb3c0",
   "lineas": [
    "support"
   ],
   "pasiva": "Ola de apoyo",
   "texto": "+3% de poder a todos sus aliados.",
   "alto": 29
  },
  {
   "id": "nunu",
   "nombre": "Nunu & Willump",
   "rol": "tank",
   "color": "#a7c7e7",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Caza duelistas",
   "texto": "+8% de poder por cada duelista rival.",
   "alto": 34
  },
  {
   "id": "olaf",
   "nombre": "Olaf",
   "rol": "bruiser",
   "color": "#b5562a",
   "lineas": [
    "top"
   ],
   "pasiva": "Imparable",
   "texto": "+3% de poder por cada campeón rival con stun.",
   "alto": 25
  },
  {
   "id": "ornn",
   "nombre": "Ornn",
   "rol": "tank",
   "color": "#7a4a2a",
   "lineas": [
    "top"
   ],
   "pasiva": "Forja maestra",
   "texto": "+2% de poder a todos sus aliados cada vez que tira una torre.",
   "alto": 27
  },
  {
   "id": "pyke",
   "nombre": "Pyke",
   "rol": "assassin",
   "color": "#1f6f6b",
   "lineas": [
    "support"
   ],
   "pasiva": "Caza enchanters",
   "texto": "+10% de poder si hay uno o mas enchanters enemigos.",
   "alto": 21
  },
  {
   "id": "qiyana",
   "nombre": "Qiyana",
   "rol": "assassin",
   "color": "#38c687",
   "lineas": [
    "mid",
    "jungle"
   ],
   "pasiva": "Cañón de cristal",
   "texto": "-5% de poder por cada tanque enemigo pero +10% de poder por cada ADC o duelista enemigo",
   "alto": 24
  },
  {
   "id": "rammus",
   "nombre": "Rammus",
   "rol": "tank",
   "color": "#ffc04e",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Pinchos anti-AD",
   "texto": "+5% de poder por cada campeón AD rival.",
   "alto": 20
  },
  {
   "id": "rengar",
   "nombre": "Rengar",
   "rol": "assassin",
   "color": "#b8a27a",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Trofeos",
   "texto": "+5% de poder por cada línea que gankea. Y 5% adicional si se encuentra con el jungla rival.",
   "alto": 23
  },
  {
   "id": "sion",
   "nombre": "Sion",
   "rol": "tank",
   "color": "#8b2e2e",
   "lineas": [
    "top"
   ],
   "pasiva": "Venganza",
   "texto": "+6% de poder cada vez que el enemigo de su linea tira una torre.",
   "alto": 28
  },
  {
   "id": "sivir",
   "nombre": "Sivir",
   "rol": "adc",
   "color": "#c9a227",
   "lineas": [
    "bot"
   ],
   "pasiva": "Equipo motivado",
   "texto": "+2% de poder a todo el equipo aliado.",
   "alto": 22
  },
  {
   "id": "soraka",
   "nombre": "Soraka",
   "rol": "enchanter",
   "color": "#7fc8a9",
   "lineas": [
    "support"
   ],
   "pasiva": "Cura carries",
   "texto": "+5% de poder para cada ADC o duelista aliado.",
   "alto": 27
  },
  {
   "id": "sylas",
   "nombre": "Sylas",
   "rol": "bruiser",
   "color": "#5b6aa8",
   "lineas": [
    "mid"
   ],
   "pasiva": "Clon de pasiva",
   "texto": "Consigue los mismos aumentos por pasiva que su rival en línea",
   "alto": 22
  },
  {
   "id": "teemo",
   "nombre": "Teemo",
   "rol": "mage",
   "color": "#6aa84f",
   "lineas": [
    "top",
    "bot"
   ],
   "pasiva": "Temporada de setas",
   "texto": "-2% de poder a todo el equipo enemigo.",
   "alto": 25
  },
  {
   "id": "tristana",
   "nombre": "Tristana",
   "rol": "adc",
   "color": "#e07a5f",
   "lineas": [
    "bot",
    "mid"
   ],
   "pasiva": "Salto al remate",
   "texto": "+8% de poder por cada asesino aliado.",
   "alto": 22
  },
  {
   "id": "vayne",
   "nombre": "Vayne",
   "rol": "duelist",
   "color": "#5c5c5c",
   "lineas": [
    "bot",
    "top"
   ],
   "pasiva": "Caza tanques",
   "texto": "+6% de poder por cada tanque rival.",
   "alto": 22
  },
  {
   "id": "vi",
   "nombre": "Vi",
   "rol": "bruiser",
   "color": "#d9467a",
   "lineas": [
    "jungle"
   ],
   "pasiva": "A por el ADC",
   "texto": "-6% de poder a cada ADC y asesino rival.",
   "alto": 23
  },
  {
   "id": "warwick",
   "nombre": "Warwick",
   "rol": "bruiser",
   "color": "#7a8b99",
   "lineas": [
    "jungle"
   ],
   "pasiva": "Huele sangre",
   "texto": "+8% de poder si el equipo rival no tiene ningún enchanter.",
   "alto": 25
  },
  {
   "id": "yasuo",
   "nombre": "Yasuo",
   "rol": "duelist",
   "color": "#5a7d9a",
   "lineas": [
    "mid",
    "bot"
   ],
   "pasiva": "Muro de viento",
   "texto": "+3% de poder por cada campeón a distancia rival.",
   "alto": 25
  },
  {
   "id": "ziggs",
   "nombre": "Ziggs",
   "rol": "mage",
   "color": "#070606",
   "lineas": [
    "bot",
    "mid"
   ],
   "pasiva": "Bombardeo",
   "texto": "-6% de poder a los rivales de su línea.",
   "alto": 32
  }
 ]
};
