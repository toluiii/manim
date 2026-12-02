import type { PracticeKind } from "./exam";

export type PracticeQuestion = {
  /** Consigne en français, maths en ligne entre $...$. */
  prompt: string;
  /** Formule(s) de la question (KaTeX, display). */
  questionLatex: string;
  /** Corrigé court (KaTeX, display). */
  answerLatex: string;
  /** Explication de la méthode. */
  explanation: string;
};

const tex = String.raw;

const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pick = <T,>(arr: T[]): T => arr[randInt(0, arr.length - 1)];

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Écriture LaTeX d'un entier relatif dans une somme. */
function signed(n: number): string {
  return n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`;
}

/** Écriture LaTeX d'un complexe a+ib (b non nul). */
function complex(re: number, im: number): string {
  if (re === 0) return im === 1 ? "i" : im === -1 ? "-i" : `${im}i`;
  const abs = Math.abs(im);
  const unit = abs === 1 ? "i" : `${abs}i`;
  return `${re} ${im < 0 ? "-" : "+"} ${unit}`;
}

function complexRoots(): PracticeQuestion {
  // Racines entières de Gauss, imaginaires non nulles pour rester dans le thème.
  let a = 0, b = 0, c = 0, d = 0;
  while (b === 0 || d === 0 || (a === c && b === d)) {
    a = randInt(-3, 3);
    c = randInt(-3, 3);
    b = randInt(-3, 3);
    d = randInt(-3, 3);
  }
  const z1 = { re: a, im: b };
  const z2 = { re: c, im: d };
  // somme et produit
  const sRe = a + c;
  const sIm = b + d;
  const pRe = a * c - b * d;
  const pIm = a * d + b * c;

  const sLatex = sIm === 0 ? `${sRe}` : `(${complex(sRe, sIm)})`;
  const pLatex = pIm === 0 ? `${pRe}` : `(${complex(pRe, pIm)})`;

  return {
    prompt:
      "Résoudre dans $\\mathbb{C}$ l'équation ci-dessous, puis vérifier que la somme et le produit des racines redonnent les coefficients.",
    questionLatex: tex`z^2 - ${sLatex}\,z + ${pLatex} = 0`,
    answerLatex: tex`\Delta = (${complex(a - c, b - d)})^2,\qquad S = \{${complex(
      z1.re,
      z1.im,
    )}\;;\;${complex(z2.re, z2.im)}\}`,
    explanation: tex`Le discriminant est $(z_1-z_2)^2$ : ses racines carrées sont $\pm(z_1-z_2)$. On retrouve alors $z_1 = \frac{S+(z_1-z_2)}{2}$ et $z_2 = \frac{S-(z_1-z_2)}{2}$. Somme : $${complex(
      sRe,
      sIm,
    )}$ ; produit : $${complex(pRe, pIm)}$.`,
  };
}

function diophantine(): PracticeQuestion {
  let a = 2, b = 3;
  while (gcd(a, b) !== 1) {
    a = randInt(2, 9);
    b = randInt(2, 9);
  }
  const x0 = randInt(-4, 4);
  const y0 = randInt(-4, 4);
  const c = a * x0 + b * y0;

  return {
    prompt: `Déterminer tous les couples $(x;y)\\in\\mathbb{Z}^2$ solutions de $${a}x ${signed(
      b,
    )}y = ${c}$, sachant que $(${x0};${y0})$ est une solution particulière.`,
    questionLatex: `${a}x ${signed(b)}y = ${c}`,
    answerLatex: tex`S = \{(${x0} ${b < 0 ? "-" : "+"} ${Math.abs(
      b,
    )}k\;;\;${y0} ${-a < 0 ? "-" : "+"} ${Math.abs(a)}k),\;k\in\mathbb{Z}\}`,
    explanation: tex`On soustrait $${a}\times${x0} ${signed(b)}\times${y0}$ : $${a}(x ${signed(
      -x0,
    )}) = ${-b}(y ${signed(
      -y0,
    )})$. Comme $\mathrm{PGCD}(${a};${b})=1$, Gauss donne $${a}\mid(y ${signed(
      -y0,
    )})$ et $${b}\mid(x ${signed(
      -x0,
    )})$. On pose $y = ${y0} + ${a}t$ ; alors $x = ${x0} - ${b}t$, ce qui est la paramétrisation annoncée, à $k=-t$ près.`,
  };
}

function sequence(): PracticeQuestion {
  const lambda = pick([1, 2, 3]);
  const u0 = pick([1, 2, 3]);
  const lam = lambda === 1 ? "" : `${lambda}`;

  return {
    prompt: `Soit $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = e^{-${lam}n}u_n$. Calculer $u_1$ et $u_2$, montrer que $u_n>0$, puis donner $u_n$ en fonction de $n$ et sa limite. On pose $v_n = \\ln(u_n)$.`,
    questionLatex: tex`u_0 = ${u0},\qquad u_{n+1} = e^{-${lam}n}u_n`,
    answerLatex: tex`u_1 = ${u0},\quad u_2 = ${u0}e^{-${lam}}\;;\qquad v_{n+1}-v_n = -${lam}n,\quad v_n = \ln(${u0})-\frac{${lam}\,n(n-1)}{2}`,
    explanation: tex`Par récurrence $u_n>0$, donc $v_n = \ln u_n$ existe et $v_{n+1}-v_n = -${lam}n$. En sommant : $v_n = \ln(${u0})-${lam}\frac{n(n-1)}2$, donc $u_n = ${u0}\,e^{-${lam}n(n-1)/2}$. L'exposant tend vers $-\infty$ : $\lim u_n = 0$.`,
  };
}

function expFunction(): PracticeQuestion {
  const a = pick([1, 2, 3, 4]);
  const x0 = tex`\ln\!\left(\frac{${a}}{2}\right)`;
  const minVal = `-\\frac{${a * a}}{2}`;

  return {
    prompt: `Pour $a = ${a}$, on pose $g(x) = 2e^x - ${a}$ et $f(x) = 2e^x(e^x - ${a})$. Résoudre $g(x)=0$, donner les limites de $f$ en $-\\infty$ et $+\\infty$, montrer que $f'(x) = 2e^x g(x)$, puis dresser le tableau de variations et calculer $f(0)$.`,
    questionLatex: tex`g(x) = 2e^x - ${a},\qquad f(x) = 2e^x(e^x - ${a})`,
    answerLatex: tex`g(x)=0\iff x = ${x0}\;;\qquad \lim_{-\infty}f = 0,\quad \lim_{+\infty}f = +\infty\;;\qquad f'(x) = 2e^x g(x)`,
    explanation: tex`$g$ est strictement croissante, négative avant $${x0}$, positive après. Comme $2e^x>0$, $f$ a les mêmes variations que $g$ : décroissante puis croissante, avec un minimum $f\!\left(${x0}\right) = ${minVal}$. Enfin $f(0) = 2(1-${a}) = ${2 * (1 - a)}$ et $f(x)\to0$ en $-\infty$ (asymptote $y=0$).`,
  };
}

export function generatePractice(kind: PracticeKind): PracticeQuestion {
  switch (kind) {
    case "complex-roots":
      return complexRoots();
    case "diophantine":
      return diophantine();
    case "sequence":
      return sequence();
    case "exp-function":
      return expFunction();
  }
}

export const practiceLabels: Record<PracticeKind, string> = {
  "complex-roots": "Racines d'un trinôme complexe",
  diophantine: "Équation diophantienne",
  sequence: "Suite récurrente et logarithme",
  "exp-function": "Fonction exponentielle",
};

// Aide au débogage : vérifie qu'un générateur ne produit pas de valeur vide.
export function practiceIsWellFormed(q: PracticeQuestion): boolean {
  return Boolean(q.prompt && q.questionLatex && q.answerLatex && q.explanation);
}