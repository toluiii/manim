/**
 * Modèle de contenu — Correction guidée du Baccalauréat de mathématiques.
 * Session principale 2022 · Section Sciences de l'informatique.
 *
 * Sources : sujet (devoir.pdf) et corrigé officiel (correction.pdf) fournis
 * dans Google Drive. Les copies d'élèves sont des exemples reconstitués :
 * le sujet fourni étant vierge, elles illustrent les erreurs les plus
 * fréquentes. Elles sont signalées comme telles dans l'interface.
 */

export type Mark = "correct" | "incorrect" | "incomplete";

export type Question = {
  id: string;
  label: string;
  text?: string;
  latex?: string;
};

export type Annotation = {
  target: string;
  mark: Mark;
  note: string;
};

export type Step = {
  id: string;
  title: string;
  /** Formule principale de l'étape (KaTeX, display). */
  latex?: string;
  /** Explication en français, avec maths en ligne entre $...$. */
  explanation: string;
  /** Identifiant d'état pour le visuel synchronisé. */
  visual: string;
  /** Règle ou méthode mise en œuvre. */
  rule?: string;
};

export type Concept = {
  title: string;
  latex?: string;
  text: string;
};

export type Exercise = {
  id: string;
  number: number;
  title: string;
  topic: string;
  difficulty: "Fondamental" | "Intermédiaire" | "Avancé";
  points: number;
  intro?: string;
  statement: Question[];
  student: {
    label: string;
    answerLatex: string;
    verdict: Mark;
    annotations: Annotation[];
  };
  diagnosis: {
    summary: string;
    items: { title: string; text: string; fix: string }[];
  };
  hints: string[];
  steps: Step[];
  concepts: Concept[];
  finalAnswer: {
    lines: string[];
    takeaway: string;
  };
  practice: PracticeKind;
};

export type PracticeKind = "complex-roots" | "diophantine" | "sequence" | "exp-function";

export const exam = {
  subject: "Mathématiques",
  section: "Sciences de l'informatique",
  session: "Session principale 2022",
  duration: "3 h",
  coefficient: 3,
  totalPoints: 20,
  note: "Sujet et corrigé officiel fournis. Les copies d'élèves présentées sont des exemples reconstitués pour illustrer les erreurs fréquentes.",
};

export const exercises: Exercise[] = [
  {
    id: "exercice-1",
    number: 1,
    title: "Nombres complexes & géométrie",
    topic: "Nombres complexes",
    difficulty: "Avancé",
    points: 5,
    intro: String.raw`On considère dans $\mathbb{C}$ l'équation $(E) : z^2 - (4-3i)z + 1 - 7i = 0$. Le plan est rapporté à un repère orthonormé direct $(O;\vec{u},\vec{v})$ ; $A$, $B$, $C$ ont pour affixes $3-i$, $1-2i$, $1+3i$. $(\Gamma)$ est le cercle de diamètre $[BC]$.`,
    statement: [
      {
        id: "1a",
        label: "1) a)",
        text: "Vérifier que",
        latex: String.raw`(2+i)^2 = 3+4i`,
      },
      {
        id: "1b",
        label: "1) b)",
        text: "Résoudre dans $\\mathbb{C}$ l'équation $(E)$.",
        latex: String.raw`z^2 - (4-3i)z + 1 - 7i = 0`,
      },
      {
        id: "2a",
        label: "2) a)",
        text: "Calculer le quotient",
        latex: String.raw`\frac{z_A - z_B}{z_A - z_C}`,
      },
      {
        id: "2b",
        label: "2) b)",
        text: "En déduire que $A$ appartient au cercle $(\\Gamma)$.",
      },
      {
        id: "3a",
        label: "3) a)",
        text: "Vérifier que $z_\\Omega = 1 + \\frac{i}{2}$ et calculer $\\Omega A$.",
      },
      {
        id: "3b",
        label: "3) b)",
        text: "Montrer que $M(x+iy) \\in (\\Gamma)$ équivaut à $(x-1)^2 + \\left(y-\\frac{1}{2}\\right)^2 = \\frac{25}{4}$.",
      },
      {
        id: "4a",
        label: "4) a)",
        text: "Justifier que l'affixe de $H$, projeté orthogonal de $M$ sur $(BC)$, est $z_H = 1 + iy$.",
      },
      {
        id: "4b",
        label: "4) b)",
        text: "Montrer que l'aire $S$ du triangle $MBC$ vaut $S = \\frac{5}{2}|x-1|$.",
      },
      {
        id: "4c",
        label: "4) c)",
        text: "Déterminer les affixes des points $M$ pour lesquels $S = 5$.",
      },
    ],
    student: {
      label: "Copie type — exemple reconstitué",
      answerLatex: String.raw`z_1 = 3-i,\quad z_2 = 1-2i \qquad ; \qquad \frac{z_A-z_B}{z_A-z_C} = \frac{2+i}{2-4i} = \frac{1}{2}\;\Rightarrow\;A \notin (\Gamma)`,
      verdict: "incorrect",
      annotations: [
        {
          target: "Racines de (E)",
          mark: "correct",
          note: "Les deux racines sont exactes : le discriminant et la factorisation sont maîtrisés.",
        },
        {
          target: "Quotient",
          mark: "incorrect",
          note: "Division par un complexe : il fallait multiplier par le conjugué $2+4i$. La bonne valeur est $\\frac{i}{2}$, pas $\\frac{1}{2}$.",
        },
        {
          target: "Conclusion géométrique",
          mark: "incorrect",
          note: "Un quotient imaginaire pur code l'orthogonalité : la conclusion correcte était $A \\in (\\Gamma)$.",
        },
        {
          target: "Questions 3 et 4",
          mark: "incomplete",
          note: "Non traitées : 2,5 points laissés sur la table, alors qu'elles découlaient du cercle.",
        },
      ],
    },
    diagnosis: {
      summary:
        "L'algèbre est solide, mais une seule erreur de division dans $\\mathbb{C}$ fait basculer toute la géométrie. Le réflexe « conjugué » et la lecture géométrique du quotient sont à consolider.",
      items: [
        {
          title: "Diviser par un complexe",
          text: "L'élève a simplifié « au feeling » au lieu de rendre le dénominateur réel.",
          fix: "Multiplier numérateur et dénominateur par $\\overline{2-4i} = 2+4i$ : le quotient vaut $\\frac{i}{2}$.",
        },
        {
          title: "Traduire un quotient imaginaire pur",
          text: "Un quotient égal à $i\\alpha$ n'est pas un détail de calcul : il dit que deux vecteurs sont orthogonaux.",
          fix: "$\\frac{z_A-z_B}{z_A-z_C} = i\\alpha \\iff (AB) \\perp (AC)$ ; ici le triangle $ABC$ est rectangle en $A$.",
        },
        {
          title: "Exploiter le cercle",
          text: "Sans la question 2, le centre et le rayon semblaient hors de portée.",
          fix: "$A \\in (\\Gamma)$ et $\\Omega$ milieu de $[BC]$ donnent $\\Omega A = \\frac{BC}{2} = \\frac{5}{2}$.",
        },
      ],
    },
    hints: [
      String.raw`Pour le quotient, multipliez en haut et en bas par le conjugué du dénominateur : $2+4i$.`,
      String.raw`Un quotient imaginaire pur $\frac{z_A-z_B}{z_A-z_C} = i\alpha$ signifie $(\vec{AB}\,;\vec{AC}) \equiv \frac{\pi}{2}\;[\pi]$.`,
      String.raw`Le cercle de diamètre $[BC]$ a pour centre le milieu $\Omega$ de $[BC]$ : son rayon est $\frac{BC}{2}$.`,
    ],
    steps: [
      {
        id: "discriminant",
        title: "Calculer le discriminant",
        latex: String.raw`\Delta = (4-3i)^2 - 4(1-7i) = 3+4i = (2+i)^2`,
        explanation:
          String.raw`On développe : $(4-3i)^2 = 16 - 24i + 9i^2 = 7 - 24i$. Puis $-4(1-7i) = -4 + 28i$. La somme vaut $3 + 4i$, qui est exactement le carré de $2+i$ vérifié en 1) a).`,
        visual: "roots",
        rule: String.raw`Si $\Delta = (a+ib)^2$, alors les racines carrées de $\Delta$ sont $\pm(a+ib)$.`,
      },
      {
        id: "racines",
        title: "En déduire les racines",
        latex: String.raw`z_1 = \frac{(4-3i)+(2+i)}{2} = 3-i,\qquad z_2 = \frac{(4-3i)-(2+i)}{2} = 1-2i`,
        explanation:
          String.raw`Comme $\Delta \neq 0$, $(E)$ admet deux solutions : $S = \{3-i\;;\;1-2i\}$. On reconnaît les affixes de $A$ et $B$ : ce n'est pas un hasard, toute la géométrie est déjà dans l'équation.`,
        visual: "roots",
        rule: String.raw`$az^2+bz+c=0$ : $z = \frac{-b \pm \sqrt{\Delta}}{2a}$.`,
      },
      {
        id: "quotient",
        title: "Calculer le quotient — le bon réflexe",
        latex: String.raw`\frac{z_A-z_B}{z_A-z_C} = \frac{2+i}{2-4i}\times\frac{2+4i}{2+4i} = \frac{10i}{20} = \frac{i}{2}`,
        explanation:
          String.raw`On multiplie par le conjugué du dénominateur pour le rendre réel : $(2-4i)(2+4i) = 20$. Le quotient est imaginaire pur. Or $\frac{z_A-z_B}{z_A-z_C} = i\alpha$ équivaut à $\vec{BA}\cdot\vec{CA} = 0$ : le triangle $ABC$ est rectangle en $A$, donc $A$ appartient au cercle de diamètre $[BC]$.`,
        visual: "circle",
        rule: String.raw`Quotient imaginaire pur $\iff$ vecteurs orthogonaux.`,
      },
      {
        id: "cercle",
        title: "Centre, rayon et équation du cercle",
        latex: String.raw`z_\Omega = \frac{z_B+z_C}{2} = 1+\frac{i}{2},\qquad \Omega A = \left|2-\frac{3i}{2}\right| = \frac{5}{2}`,
        explanation:
          String.raw`$\Omega$ est le milieu de $[BC]$. Comme $A \in (\Gamma)$, le rayon vaut $\Omega A = \sqrt{4 + \frac{9}{4}} = \frac{5}{2}$. Pour $M(x+iy)$ : $\Omega M = \frac{5}{2}$ s'écrit $(x-1)^2 + \left(y-\frac{1}{2}\right)^2 = \frac{25}{4}$.`,
        visual: "circle",
        rule: String.raw`Cercle de centre $\Omega(a;b)$ et de rayon $r$ : $(x-a)^2+(y-b)^2 = r^2$.`,
      },
      {
        id: "hauteur",
        title: "Repérer le projeté orthogonal H",
        latex: String.raw`z_C - z_B = 5i\;\Rightarrow\;(BC)\parallel(O;\vec{v})\;;\qquad z_H = 1+iy`,
        explanation:
          String.raw`$(BC)$ est verticale : tout point de $(BC)$ a une partie réelle égale à $1$, donc $\mathrm{Re}(z_H)=1$. Comme $(MH)\perp(BC)$, $(MH)$ est horizontale : $M$ et $H$ ont la même ordonnée, $\mathrm{Im}(z_H) = y$.`,
        visual: "height",
        rule: String.raw`Projeté orthogonal : on conserve une coordonnée et on aligne l'autre.`,
      },
      {
        id: "aire",
        title: "Exprimer l'aire, puis conclure",
        latex: String.raw`S = \frac{MH\times BC}{2} = \frac{5}{2}|x-1|\;;\quad S=5\iff |x-1|=2`,
        explanation:
          String.raw`$z_H-z_M = 1-x$, donc $MH = |x-1|$ et $BC = |5i| = 5$. Ainsi $S=5$ donne $x=3$ ou $x=-1$. En remplaçant dans l'équation du cercle : $(y-\frac12)^2 = \frac94$, donc $y=2$ ou $y=-1$. Les quatre points sont $3+2i$, $3-i$, $-1+2i$, $-1-i$.`,
        visual: "solutions",
        rule: String.raw`Aire d'un triangle : $\frac{\text{base}\times\text{hauteur}}{2}$.`,
      },
    ],
    concepts: [
      {
        title: "Discriminant dans ℂ",
        latex: String.raw`\Delta = b^2-4ac`,
        text: String.raw`Même formule que dans $\mathbb{R}$, mais $\Delta$ a toujours deux racines carrées opposées : ici $\pm(2+i)$.`,
      },
      {
        title: "Quotient et orthogonalité",
        latex: String.raw`\frac{z_A-z_B}{z_A-z_C} = i\alpha \iff \vec{BA}\perp\vec{CA}`,
        text: "Le quotient « code » l'angle : réel positif = alignement, imaginaire pur = angle droit.",
      },
      {
        title: "Cercle de diamètre [BC]",
        latex: String.raw`M\in(\Gamma)\iff \vec{MB}\cdot\vec{MC}=0\iff \Omega M = \frac{BC}{2}`,
        text: String.raw`Le théorème de Thalès dans le triangle : un angle droit intercepte un diamètre.`,
      },
    ],
    finalAnswer: {
      lines: [
        String.raw`S_{(E)} = \{3-i\;;\;1-2i\}`,
        String.raw`\frac{z_A-z_B}{z_A-z_C} = \frac{i}{2}\;\Rightarrow\;ABC\text{ rectangle en }A\;\Rightarrow\;A\in(\Gamma)`,
        String.raw`z_\Omega = 1+\frac{i}{2},\qquad \Omega A = \frac{5}{2},\qquad (\Gamma):(x-1)^2+\left(y-\frac12\right)^2=\frac{25}{4}`,
        String.raw`z_H = 1+iy,\qquad S = \frac52|x-1|`,
        String.raw`S=5\iff M\in\{3+2i\;;\;3-i\;;\;-1+2i\;;\;-1-i\}`,
      ],
      takeaway:
        "Dans $\\mathbb{C}$, un quotient imaginaire pur est un outil géométrique : il code l'orthogonalité. Ne le calculez jamais « au feeling » — le conjugué d'abord.",
    },
    practice: "complex-roots",
  },
  {
    id: "exercice-2",
    number: 2,
    title: "Arithmétique & PGCD",
    topic: "Arithmétique",
    difficulty: "Intermédiaire",
    points: 5,
    intro: String.raw`On résout dans $\mathbb{Z}^2$ l'équation $(E') : 3x - 4y = 7$, puis on étudie $a_n = 4n^2+8n-3$, $b_n = 3n^2+6n-4$ et $d_n = \mathrm{PGCD}(a_n;b_n)$.`,
    statement: [
      {
        id: "1a",
        label: "1) a)",
        text: "Vérifier que $(1;-1)$ est une solution de $(E')$.",
      },
      {
        id: "1b",
        label: "1) b)",
        text: "Déterminer tous les couples $(x;y)\in\mathbb{Z}^2$ solutions de $(E')$.",
      },
      {
        id: "2a",
        label: "2) a)",
        text: "Vérifier que $a_n = 4(n^2+2n-1)+1$, $b_n = 3(n^2+2n-1)-1$, et montrer que $(a_n;b_n)$ est solution de $(E')$.",
      },
      {
        id: "2b",
        label: "2) b)",
        text: "Montrer que $d_n = 1$ ou $d_n = 7$.",
      },
      {
        id: "3a",
        label: "3) a)",
        text: "Vérifier que $a_n-b_n = (n+1)^2$ et en déduire que $d_n$ divise $(n+1)^2$.",
      },
      {
        id: "3b",
        label: "3) b)",
        text: "Recopier et compléter le tableau des restes de $(n+1)^2$ modulo $7$.",
      },
      {
        id: "4a",
        label: "4) a)",
        text: "Montrer que si $d_n = 7$ alors $n \equiv 6\;[7]$.",
      },
      {
        id: "4b",
        label: "4) b)",
        text: "Montrer que si $n \equiv 6\;[7]$ alors $a_n$ et $b_n$ sont divisibles par $7$.",
      },
      {
        id: "4c",
        label: "4) c)",
        text: "Déterminer $d_n$ suivant les valeurs de $n$.",
      },
    ],
    student: {
      label: "Copie type — exemple reconstitué",
      answerLatex: String.raw`x = 1+4k,\quad y = 3k-1\quad(k\in\mathbb{Z})\;;\qquad d_n\in\{1;7\}\;\text{donc}\;d_n = 7`,
      verdict: "incomplete",
      annotations: [
        {
          target: "Solution générale de (E')",
          mark: "correct",
          note: "Paramétrage exact, bien justifié par le théorème de Gauss.",
        },
        {
          target: "$d_n\\in\\{1;7\\}$",
          mark: "correct",
          note: "Bonne conséquence de $d_n \\mid 3a_n-4b_n = 7$.",
        },
        {
          target: "« donc $d_n = 7$ »",
          mark: "incomplete",
          note: "Conclusion hâtive : il faut décider selon $n$. Le tableau des restes modulo $7$ sert précisément à cela.",
        },
      ],
    },
    diagnosis: {
      summary:
        "Le raisonnement est juste jusqu'à $d_n\\in\\{1;7\\}$, mais s'arrête avant la question décisive : « pour quels $n$ ? ». Une inclusion n'est pas une égalité.",
      items: [
        {
          title: "Conclure trop tôt",
          text: "$d_n\\in\\{1;7\\}$ ne dit pas lequel des deux est atteint.",
          fix: "Étudier la divisibilité par $7$ selon $n$ modulo $7$ : $d_n = 7$ si $n\\equiv6\\;[7]$, sinon $d_n=1$.",
        },
        {
          title: "Lien entre $d_n$ et $(n+1)^2$",
          text: "La question 3) a) est un indice : $d_n$ divise aussi $a_n-b_n$.",
          fix: "$d_n\\mid(n+1)^2$ et $7$ premier $\\Rightarrow$ si $d_n=7$ alors $7\\mid(n+1)$.",
        },
      ],
    },
    hints: [
      String.raw`Théorème de Gauss : si $4\mid 3(x-1)$ et $\mathrm{PGCD}(4;3)=1$, alors $4\mid(x-1)$.`,
      String.raw`Si $d$ divise $a_n$ et $b_n$, alors $d$ divise toute combinaison $3a_n-4b_n$ — et aussi $a_n-b_n$.`,
      String.raw`Modulo $7$, les carrés des restes $0,1,\dots,6$ sont $0,1,4,2,2,4,1$.`,
    ],
    steps: [
      {
        id: "gauss",
        title: "Résoudre (E') avec Gauss",
        latex: String.raw`3x-4y = 3(1)-4(-1)\iff 3(x-1) = 4(y+1)`,
        explanation:
          String.raw`$(1;-1)$ est solution. On soustrait membre à membre. Comme $4\mid 3(x-1)$ et $\mathrm{PGCD}(3;4)=1$, Gauss donne $4\mid(x-1)$ : $x = 1+4k$. En remplaçant : $12k = 4(y+1)$, donc $y = 3k-1$. Réciproquement, ces couples conviennent : $S = \{(1+4k\;;\;3k-1),\ k\in\mathbb{Z}\}$.`,
        visual: "line",
        rule: String.raw`Gauss : $a\mid bc$ et $\mathrm{PGCD}(a;b)=1\Rightarrow a\mid c$.`,
      },
      {
        id: "parametrage",
        title: "Reconnaître la forme des solutions",
        latex: String.raw`a_n = 4K+1,\quad b_n = 3K-1,\quad K = n^2+2n-1`,
        explanation:
          String.raw`$a_n = 4n^2+8n-3 = 4(n^2+2n-1)+1$ et $b_n = 3(n^2+2n-1)-1$. Donc $3a_n-4b_n = 3(4K+1)-4(3K-1) = 7$ : $(a_n;b_n)$ est une solution de $(E')$.`,
        visual: "line",
        rule: String.raw`Toute solution de $(E')$ s'écrit $(1+4k\;;\;3k-1)$ : ici $k = K$.`,
      },
      {
        id: "divise7",
        title: "Le PGCD divise 7",
        latex: String.raw`d_n\mid a_n\ \text{et}\ d_n\mid b_n\;\Rightarrow\;d_n\mid 3a_n-4b_n = 7`,
        explanation:
          String.raw`$d_n$ divise toute combinaison linéaire de $a_n$ et $b_n$, donc $d_n$ divise $7$. Comme $d_n>0$, on a $d_n = 1$ ou $d_n = 7$. Reste à trancher selon $n$.`,
        visual: "divisors",
        rule: String.raw`$d\mid a$ et $d\mid b\Rightarrow d\mid(au+bv)$ pour tous $u,v\in\mathbb{Z}$.`,
      },
      {
        id: "difference",
        title: "Exploiter $a_n-b_n$",
        latex: String.raw`a_n-b_n = n^2+2n+1 = (n+1)^2`,
        explanation:
          String.raw`$d_n$ divise $a_n$ et $b_n$, donc $d_n$ divise leur différence $(n+1)^2$. En particulier, si $d_n = 7$, alors $7\mid(n+1)^2$. Comme $7$ est premier, $7\mid(n+1)$, c'est-à-dire $n\equiv6\;[7]$.`,
        visual: "residues",
        rule: String.raw`Nombre premier : $p\mid ab\Rightarrow p\mid a$ ou $p\mid b$ (lemme d'Euclide).`,
      },
      {
        id: "tableau",
        title: "Le tableau des restes modulo 7",
        latex: String.raw`\begin{array}{c|ccccccc}n\;[7]&0&1&2&3&4&5&6\\\hline(n+1)^2\;[7]&1&4&2&2&4&1&0\end{array}`,
        explanation:
          String.raw`On calcule $(n+1)^2$ pour chaque reste de $n$ : le seul cas où $7\mid(n+1)^2$ est $n\equiv6\;[7]$. Le tableau confirme qu'il n'y a pas d'autre cas.`,
        visual: "residues",
        rule: String.raw`Pour une propriété modulo $p$, il suffit de tester les $p$ restes.`,
      },
      {
        id: "conclusion",
        title: "Conclure selon $n$",
        latex: String.raw`n\equiv6\;[7]\Rightarrow a_n\equiv0\;[7]\ \text{et}\ b_n\equiv0\;[7]\;;\qquad d_n = \begin{cases}7&\text{si }n\equiv6\;[7]\\1&\text{sinon}\end{cases}`,
        explanation:
          String.raw`Si $n\equiv6\;[7]$, alors $n^2\equiv1$, $4n^2\equiv4$, $8n\equiv6$, $6n\equiv1$ : $a_n\equiv4+6-3\equiv0$ et $b_n\equiv3+1-4\equiv0$. Donc $7$ divise $a_n$ et $b_n$, et $d_n = 7$. Sinon, $d_n=1$ d'après la question 4) a).`,
        visual: "residues",
        rule: String.raw`Raisonnement par équivalence : condition nécessaire (4a) + suffisante (4b).`,
      },
    ],
    concepts: [
      {
        title: "Théorème de Gauss",
        latex: String.raw`a\mid bc,\ \mathrm{PGCD}(a;b)=1\Rightarrow a\mid c`,
        text: "C'est la clé des équations diophantiennes $ax+by=c$ : on transfère la divisibilité.",
      },
      {
        title: "PGCD et combinaisons linéaires",
        latex: String.raw`d = a\wedge b\Rightarrow d\mid(au+bv)`,
        text: String.raw`Choisir $u=3$, $v=-4$ fait apparaître $7$ ; choisir $u=1$, $v=-1$ fait apparaître $(n+1)^2$.`,
      },
      {
        title: "Lemme d'Euclide",
        latex: String.raw`p\ \text{premier},\ p\mid n^2\Rightarrow p\mid n`,
        text: "Un nombre premier qui divise un carré divise sa racine — faux pour un composé.",
      },
    ],
    finalAnswer: {
      lines: [
        String.raw`S_{(E')} = \{(1+4k\;;\;3k-1),\ k\in\mathbb{Z}\}`,
        String.raw`a_n = 4K+1,\ b_n = 3K-1\ (K=n^2+2n-1)\Rightarrow 3a_n-4b_n = 7`,
        String.raw`d_n\mid 7\ \text{et}\ d_n\mid(n+1)^2`,
        String.raw`d_n = 7\iff n\equiv6\;[7]\;;\qquad d_n = 1\ \text{sinon}`,
      ],
      takeaway:
        "En arithmétique, une inclusion comme $d_n\\in\\{1;7\\}$ n'est qu'une étape : la valeur du PGCD se décide en testant les restes modulo $7$.",
    },
    practice: "diophantine",
  },
  {
    id: "exercice-3",
    number: 3,
    title: "Suites & récurrence",
    topic: "Suites numériques",
    difficulty: "Intermédiaire",
    points: 4,
    intro: String.raw`On considère la suite $(u_n)$ définie sur $\mathbb{N}$ par $u_0 = 1$ et $u_{n+1} = e^{-n}u_n$, puis la suite $(v_n)$ définie par $v_n = \ln(u_n)$.`,
    statement: [
      {
        id: "1a",
        label: "1) a)",
        text: "Calculer $u_1$ et $u_2$.",
      },
      {
        id: "1b",
        label: "1) b)",
        text: "Montrer par récurrence que $u_n > 0$ pour tout $n\\in\\mathbb{N}$.",
      },
      {
        id: "1c",
        label: "1) c)",
        text: "Justifier que $e^{-n}\\leq1$ et montrer que $(u_n)$ est décroissante.",
      },
      {
        id: "1d",
        label: "1) d)",
        text: "Montrer que $(u_n)$ est convergente.",
      },
      {
        id: "2a",
        label: "2) a)",
        text: "Montrer que $v_{n+1}-v_n = -n$ pour tout $n$.",
      },
      {
        id: "2b",
        label: "2) b)",
        text: "Montrer par récurrence que $v_n = -\\dfrac{n(n-1)}{2}$.",
      },
      {
        id: "3a",
        label: "3) a)",
        text: "Donner l'expression de $u_n$ en fonction de $n$.",
      },
      {
        id: "3b",
        label: "3) b)",
        text: "Déterminer $\\lim\\limits_{n\\to+\\infty}u_n$.",
      },
    ],
    student: {
      label: "Copie type — exemple reconstitué",
      answerLatex: String.raw`u_1 = 1,\quad u_2 = e^{-1}\;;\qquad (u_n)\ \text{décroissante}\Rightarrow(u_n)\ \text{converge}\;;\qquad v_n = -\frac{n(n+1)}{2}`,
      verdict: "incomplete",
      annotations: [
        {
          target: "Premiers termes",
          mark: "correct",
          note: "$u_1 = e^0u_0 = 1$ et $u_2 = e^{-1}u_1 = e^{-1}$ : exact.",
        },
        {
          target: "Convergence",
          mark: "incomplete",
          note: "Décroissante ne suffit pas : il manque « minorée par $0$ » pour appliquer le théorème de convergence monotone.",
        },
        {
          target: "Forme explicite de $v_n$",
          mark: "incorrect",
          note: "Décalage d'indice : la somme $0+1+\cdots+(n-1)$ vaut $\\frac{n(n-1)}2$, pas $\\frac{n(n+1)}2$.",
        },
      ],
    },
    diagnosis: {
      summary:
        "Les calculs de base sont bons, mais deux justifications sont incomplètes : la convergence monotone exige une minoration, et la somme télescopique demande de bien compter les termes.",
      items: [
        {
          title: "Convergence monotone",
          text: "« Décroissante donc convergente » est faux sans minoration.",
          fix: "$(u_n)$ est décroissante et minorée par $0$ (question 1b) : elle converge.",
        },
        {
          title: "Somme télescopique",
          text: "$v_{n+1}-v_n = -n$ : en sommant de $0$ à $n-1$, on obtient $-\\sum_{k=0}^{n-1}k$.",
          fix: "$v_n = v_0 - \\frac{n(n-1)}2 = -\\frac{n(n-1)}2$ ; vérifier avec $n=1$ : $v_1 = 0 = -\\frac{1\\cdot0}2$.",
        },
      ],
    },
    hints: [
      String.raw`Pour la récurrence de positivité : un produit de deux nombres strictement positifs est strictement positif.`,
      String.raw`Théorème de convergence monotone : décroissante + minorée $\Rightarrow$ convergente.`,
      String.raw`Somme télescopique : $v_n-v_0 = \sum_{k=0}^{n-1}(v_{k+1}-v_k) = -\sum_{k=0}^{n-1}k$.`,
    ],
    steps: [
      {
        id: "premiers-termes",
        title: "Premiers termes et positivité",
        latex: String.raw`u_1 = e^0u_0 = 1,\qquad u_2 = e^{-1}u_1 = e^{-1}`,
        explanation:
          String.raw`$u_0 = 1 > 0$. Si $u_n > 0$ pour un certain $n$, alors $u_{n+1} = e^{-n}u_n > 0$ car $e^{-n} > 0$. Par récurrence, $u_n > 0$ pour tout $n$.`,
        visual: "terms",
        rule: String.raw`Récurrence : initialisation + hérédité + conclusion.`,
      },
      {
        id: "monotonie",
        title: "Décroissance et convergence",
        latex: String.raw`0 < e^{-n}\leq1\;\Rightarrow\;u_{n+1} = e^{-n}u_n \leq u_n`,
        explanation:
          String.raw`Pour $n\geq0$, $-n\leq0$, donc $e^{-n}\leq1$. Comme $u_n>0$, on multiplie sans changer le sens : $(u_n)$ est décroissante. Minorée par $0$, elle converge d'après le théorème de convergence monotone.`,
        visual: "terms",
        rule: String.raw`Décroissante + minorée $\Rightarrow$ convergente.`,
      },
      {
        id: "difference-v",
        title: "La différence de $(v_n)$",
        latex: String.raw`v_{n+1}-v_n = \ln u_{n+1}-\ln u_n = \ln\!\left(\frac{u_{n+1}}{u_n}\right) = \ln(e^{-n}) = -n`,
        explanation:
          String.raw`La relation $u_{n+1} = e^{-n}u_n$ devient, par le logarithme, une relation additive : $(v_n)$ est « presque » arithmétique, de raison $-n$ variable.`,
        visual: "vn",
        rule: String.raw`$\ln a - \ln b = \ln(a/b)$ et $\ln(e^x) = x$.`,
      },
      {
        id: "explicite-v",
        title: "Somme télescopique",
        latex: String.raw`v_n = v_0 + \sum_{k=0}^{n-1}(v_{k+1}-v_k) = -\sum_{k=0}^{n-1}k = -\frac{n(n-1)}{2}`,
        explanation:
          String.raw`$v_0 = \ln u_0 = 0$. La somme des $n$ premiers entiers $0+1+\cdots+(n-1)$ vaut $\frac{n(n-1)}2$. On peut aussi le démontrer par récurrence : $v_{n+1} = -\frac{n(n-1)}2 - n = -\frac{n(n+1)}2$.`,
        visual: "vn",
        rule: String.raw`$\sum_{k=0}^{n-1}k = \frac{n(n-1)}2$.`,
      },
      {
        id: "limite",
        title: "Expression de $u_n$ et limite",
        latex: String.raw`u_n = e^{v_n} = e^{-\frac{n(n-1)}2}\;;\qquad \lim_{n\to+\infty}-\frac{n(n-1)}2 = -\infty\;\Rightarrow\;\lim_{n\to+\infty}u_n = 0`,
        explanation:
          String.raw`$v_n = \ln u_n$ équivaut à $u_n = e^{v_n}$ car $u_n>0$. L'exposant tend vers $-\infty$, et $\lim_{t\to-\infty}e^t = 0$ : la limite de $(u_n)$ est $0$, ce que la convergence monotone ne donnait pas.`,
        visual: "limit",
        rule: String.raw`$\ln u = v\iff u = e^v$ (pour $u>0$).`,
      },
    ],
    concepts: [
      {
        title: "Convergence monotone",
        latex: String.raw`\nearrow\ \text{majorée}\quad\text{ou}\quad \searrow\ \text{minorée}\;\Rightarrow\;\text{convergente}`,
        text: "Le théorème donne l'existence de la limite, pas sa valeur : il faut ensuite un calcul explicite.",
      },
      {
        title: "Télescopage",
        latex: String.raw`\sum_{k=0}^{n-1}(v_{k+1}-v_k) = v_n-v_0`,
        text: String.raw`Transformer une relation de récurrence multiplicative en somme additive est le cœur de l'exercice.`,
      },
      {
        title: "Logarithme et exponentielle",
        latex: String.raw`v = \ln u\iff u = e^v`,
        text: String.raw`Pour $u>0$, $\ln$ et $\exp$ sont deux lectures du même objet : on choisit la plus pratique.`,
      },
    ],
    finalAnswer: {
      lines: [
        String.raw`u_1 = 1,\quad u_2 = e^{-1}\;;\qquad u_n>0\ \text{pour tout }n`,
        String.raw`(u_n)\ \text{décroissante et minorée par }0\Rightarrow(u_n)\ \text{converge}`,
        String.raw`v_{n+1}-v_n = -n,\qquad v_n = -\frac{n(n-1)}2`,
        String.raw`u_n = e^{-\frac{n(n-1)}2}\;;\qquad \lim_{n\to+\infty}u_n = 0`,
      ],
      takeaway:
        "Le théorème de convergence monotone prouve que la limite existe ; la forme explicite $u_n = e^{-n(n-1)/2}$ donne sa valeur.",
    },
    practice: "sequence",
  },
  {
    id: "exercice-4",
    number: 4,
    title: "Exponentielle, variations & aires",
    topic: "Étude de fonction",
    difficulty: "Avancé",
    points: 6,
    intro: String.raw`On donne $g(x) = 2e^x-1$ sur $\mathbb{R}$, de courbe $(C_g)$, puis $f(x) = 2e^x(e^x-1)$, de courbe $(C_f)$. On note $I$ l'aire du domaine limité par $(C_f)$, l'axe des abscisses, $x=-\ln2$ et $x=0$.`,
    statement: [
      {
        id: "1",
        label: "1)",
        text: "Graphiquement, déterminer $g(-\\ln2)$ et le signe de $g$ sur $\\mathbb{R}$.",
      },
      {
        id: "2a",
        label: "2) a)",
        text: "Déterminer $\\lim\\limits_{-\\infty}f$ et interpréter graphiquement.",
      },
      {
        id: "2b",
        label: "2) b)",
        text: "Déterminer $\\lim\\limits_{+\\infty}f$ et $\\lim\\limits_{+\\infty}\dfrac{f(x)}{x}$, puis interpréter.",
      },
      {
        id: "3a",
        label: "3) a)",
        text: "Montrer que $f'(x) = 2e^x g(x)$ pour tout réel $x$.",
      },
      {
        id: "3b",
        label: "3) b)",
        text: "Vérifier que $f(-\\ln2) = -\\dfrac12$ et dresser le tableau de variations de $f$.",
      },
      {
        id: "4a",
        label: "4) a)",
        text: "Montrer que $f(x)-g(x) = 2e^{2x}-4e^x+1$ et en déduire les points d'intersection de $(C_f)$ et $(C_g)$.",
      },
      {
        id: "4b",
        label: "4) b)",
        text: "Déterminer $f(0)$ et le signe de $f$ sur $\\mathbb{R}$.",
      },
      {
        id: "5a",
        label: "5) a)",
        text: "Montrer que $f(x) = \\dfrac12(f-g)'(x)$.",
      },
      {
        id: "5b",
        label: "5) b)",
        text: "En déduire $I$.",
      },
      {
        id: "5c",
        label: "5) c)",
        text: "Pour $\\alpha<-\\ln2$, exprimer l'aire $I_\\alpha$ du domaine compris entre $\\alpha$ et $-\\ln2$.",
      },
      {
        id: "5d",
        label: "5) d)",
        text: "En déduire que $I_\\alpha = I$ si et seulement si $\\alpha = \\ln\\!\\left(\\dfrac{2-\\sqrt2}{2}\\right)$.",
      },
    ],
    student: {
      label: "Copie type — exemple reconstitué",
      answerLatex: String.raw`\lim_{-\infty}f = 0\;;\qquad f'(x) = 2e^x g(x)\;;\qquad f(-\ln2) = 2\times\frac12\times\left(\frac12-1\right) = \frac14`,
      verdict: "incorrect",
      annotations: [
        {
          target: "Limite en $-\\infty$",
          mark: "correct",
          note: "$e^x\\to0$ donc $f(x)\\to0$ : asymptote $y=0$ bien identifiée.",
        },
        {
          target: "Dérivée",
          mark: "correct",
          note: "Dérivation d'un produit bien menée : $f'(x) = 2e^x(2e^x-1)$.",
        },
        {
          target: "Valeur de $f(-\\ln2)$",
          mark: "incorrect",
          note: "Erreur de signe : $e^{-\\ln2}-1 = \\frac12-1 = -\\frac12$, donc $f(-\\ln2) = -\\frac12$, pas $\\frac14$.",
        },
        {
          target: "Tableau de variations",
          mark: "incomplete",
          note: "Le minimum est faux : toute la fin de l'exercice (intersections, aire) en dépend.",
        },
      ],
    },
    diagnosis: {
      summary:
        "Les méthodes sont connues (limites, dérivée d'un produit), mais une erreur de signe sur $f(-\\ln2)$ fausse le minimum, les intersections et l'aire. Le calcul littéral doit être vérifié numériquement.",
      items: [
        {
          title: "Signe de $e^{-\\ln2}-1$",
          text: "$e^{-\\ln2} = \\frac12 < 1$ : l'expression est négative.",
          fix: "$f(-\\ln2) = 2\\times\\frac12\\times(-\\frac12) = -\\frac12$.",
        },
        {
          title: "Cohérence du tableau",
          text: "Un minimum positif alors que $f(0)=0$ et $f<0$ autour de $-\\ln2$ est impossible.",
          fix: "Recouper : $f(0)=0$, $f(-\\ln2)=-\\frac12$ : $f$ décroît puis croît, minimum $-\\frac12$.",
        },
        {
          title: "Aire et primitive",
          text: "L'aire se calcule avec $f = \\frac12(f-g)'$ : inutile de chercher une primitive compliquée.",
          fix: "$I = \\frac12[(f-g)(0)-(f-g)(-\\ln2)] = -\\frac14$ (intégrale signée) ; aire $= \\frac14$.",
        },
      ],
    },
    hints: [
      String.raw`$e^{-
2} = \frac12$ : attention au signe de $e^x-1$ lorsque $x<0$.`,
      String.raw`Pour $f'$, dérivez le produit $2e^x(e^x-1)$ : $u'v+uv'$ avec $u=2e^x$, $v=e^x-1$.`,
      String.raw`$f(x)-g(x) = 2X^2-4X+1$ avec $X=e^x>0$ : un trinôme du second degré en $X$.`,
      String.raw`Si $f = \frac12(f-g)'$, alors $\int_a^b f = \frac12[(f-g)(b)-(f-g)(a)]$.`,
    ],
    steps: [
      {
        id: "lecture-g",
        title: "Lire $g$ graphiquement",
        latex: String.raw`g(-\ln2) = 2\times\frac12-1 = 0\;;\qquad g(x)<0\iff x<-\ln2`,
        explanation:
          String.raw`Sur $(C_g)$, l'intersection avec l'axe des abscisses est en $x=-\ln2$. Comme $g$ est strictement croissante ($g'(x)=2e^x>0$), $g$ est négative sur $]-\infty;-\ln2[$ et positive sur $]-\ln2;+\infty[$.`,
        visual: "g",
        rule: String.raw`Signe d'une fonction croissante qui s'annule une fois : négatif avant, positif après.`,
      },
      {
        id: "limites",
        title: "Limites et branches infinies",
        latex: String.raw`\lim_{x\to-\infty}f(x) = 0\;;\qquad \lim_{x\to+\infty}f(x) = +\infty,\quad \lim_{x\to+\infty}\frac{f(x)}{x} = +\infty`,
        explanation:
          String.raw`En $-\infty$, $e^x\to0$ donc $f(x) = 2e^x(e^x-1)\to0$ : asymptote horizontale $y=0$. En $+\infty$, $f(x)\sim2e^{2x}$, donc $f(x)\to+\infty$ et $\frac{f(x)}x\to+\infty$ : branche parabolique de direction $(O;\vec{j})$.`,
        visual: "f",
        rule: String.raw`$\frac{f(x)}x\to+\infty$ : branche parabolique verticale.`,
      },
      {
        id: "derivee",
        title: "Dérivée et variations",
        latex: String.raw`f'(x) = 2e^x(e^x-1)+2e^x\cdot e^x = 2e^x(2e^x-1) = 2e^x g(x)`,
        explanation:
          String.raw`$2e^x>0$ : le signe de $f'$ est celui de $g$. Donc $f$ décroît sur $]-\infty;-\ln2[$ et croît sur $]-\ln2;+\infty[$. Or $f(-\ln2) = 2\times\frac12\times(-\frac12) = -\frac12$ : c'est le minimum.`,
        visual: "variations",
        rule: String.raw`$(uv)' = u'v+uv'$ ; le signe de la dérivée donne les variations.`,
      },
      {
        id: "intersections",
        title: "Intersections de $(C_f)$ et $(C_g)$",
        latex: String.raw`f(x)-g(x) = 2e^{2x}-4e^x+1 = 2X^2-4X+1,\quad X = e^x>0`,
        explanation:
          String.raw`Le trinôme $2X^2-4X+1$ a pour racines $X = \frac{2\pm\sqrt2}{2}$, toutes deux positives. Donc $x = \ln\!\left(\frac{2\pm\sqrt2}{2}\right)$ et $g(x) = 2X-1 = 1\pm\sqrt2$. Les courbes se coupent en $A\!\left(\ln\frac{2-\sqrt2}{2}\;;\;1-\sqrt2\right)$ et $B\!\left(\ln\frac{2+\sqrt2}{2}\;;\;1+\sqrt2\right)$.`,
        visual: "intersections",
        rule: String.raw`Poser $X = e^x$ ramène une équation exponentielle à un second degré.`,
      },
      {
        id: "signe-f",
        title: "Signe de $f$",
        latex: String.raw`f(0) = 0\;;\qquad f(x) = 2e^x(e^x-1)\;\Rightarrow\;f<0\ \text{sur}\ ]{-\infty};0[`,
        explanation:
          String.raw`$2e^x>0$ : le signe de $f$ est celui de $e^x-1$. Donc $f$ est négative sur $]-\infty;0[$, nulle en $0$, positive sur $]0;+\infty[$. La courbe est sous l'axe sur $[-\ln2;0[$ : l'aire $I$ est l'opposé de l'intégrale.`,
        visual: "intersections",
        rule: String.raw`Signe de $e^x-1$ : négatif si $x<0$, positif si $x>0$.`,
      },
      {
        id: "aire",
        title: "Calculer l'aire sans primitive",
        latex: String.raw`f = \frac12(f-g)'\;\Rightarrow\;I = \int_{-\ln2}^{0}f(x)\,dx = \frac12\big[(f-g)(0)-(f-g)(-\ln2)\big] = -\frac14`,
        explanation:
          String.raw`$(f-g)(0) = -1$ et $(f-g)(-\ln2) = -\frac12$ : $I = \frac12(-1+\frac12) = -\frac14$. Comme $f\leq0$ sur l'intervalle, l'aire du domaine est $\frac14$. Pour $\alpha<-\ln2$ : $I_\alpha = -\frac14-\frac12(f-g)(\alpha)$. Alors $I_\alpha = I\iff (f-g)(\alpha)=0\iff f(\alpha)=g(\alpha)$ : $\alpha$ est l'abscisse de $A$, $\ln\!\left(\frac{2-\sqrt2}{2}\right)$ (seule solution $< -\ln2$).`,
        visual: "area",
        rule: String.raw`Aire sous l'axe : $\mathcal{A} = -\int_a^b f(x)\,dx$ si $f\leq0$.`,
      },
    ],
    concepts: [
      {
        title: "Dérivée de $e^u$",
        latex: String.raw`(e^u)' = u'e^u`,
        text: String.raw`Ici $u=x$ : $(e^x)' = e^x$. La dérivée d'un produit donne $f'(x) = 2e^x g(x)$.`,
      },
      {
        title: "Branches infinies",
        latex: String.raw`\frac{f(x)}x\to\ell\;\Rightarrow\;\text{asymptote ou branche parabolique}`,
        text: String.raw`$\ell$ fini non nul : asymptote oblique ; $\ell = \pm\infty$ : branche parabolique.`,
      },
      {
        title: "Aire et intégrale",
        latex: String.raw`\mathcal{A} = \int_a^b |f(x)|\,dx`,
        text: String.raw`L'intégrale est signée : sous l'axe, l'aire est l'opposé de l'intégrale.`,
      },
    ],
    finalAnswer: {
      lines: [
        String.raw`g(-\ln2) = 0\;;\qquad g<0\ \text{sur}\ ]{-\infty};-\ln2[\;;\qquad g>0\ \text{sur}\ ]{-\ln2};+\infty[`,
        String.raw`\lim_{-\infty}f = 0\ (y=0)\;;\qquad \lim_{+\infty}f = +\infty,\quad \frac{f(x)}x\to+\infty`,
        String.raw`f'(x) = 2e^x g(x)\;;\qquad f(-\ln2) = -\frac12\;;\qquad f(0) = 0`,
        String.raw`A\!\left(\ln\frac{2-\sqrt2}{2}\;;\;1-\sqrt2\right),\quad B\!\left(\ln\frac{2+\sqrt2}{2}\;;\;1+\sqrt2\right)`,
        String.raw`I = -\frac14\;(\text{aire }=\tfrac14)\;;\qquad I_\alpha = I\iff\alpha = \ln\!\left(\frac{2-\sqrt2}{2}\right)`,
      ],
      takeaway:
        "Une erreur de signe sur une valeur clé se propage à tout l'exercice : recoupez toujours $f(-\\ln2)$ avec $f(0)$ et le signe de $f$.",
    },
    practice: "exp-function",
  },
];

export function getExercise(id: string): Exercise | undefined {
  return exercises.find((e) => e.id === id);
}