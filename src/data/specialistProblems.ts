import type { Problem } from '../types/problems';

export const specialistProblems: readonly Problem[] = [
  {
    id: 2024101,
    title: "\\text{\\sf 2024 TF Q1}",
    displayTitle: "Confidence Intervals",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Repeated random samples will be used to calculate a large number of 90\\% confidence intervals for a population mean } \\mu\\text{\\sf. Which statement best describes the possible outcomes?}",
    equation: "\\text{Repeated random samples will be used to calculate a large number of 90\\% confidence intervals for a population mean } \\mu \\text{\\sf.}\\\\ \\ \\\\ \\text{Which statement best describes the possible outcomes?}",
    choices: [
      { id: "A", text: "\\text{\\sf Approximately 90\\% of the intervals will contain } \\mu\\text{\\sf.}" },
      { id: "B", text: "\\text{\\sf More than 90\\% of the intervals will contain } \\mu\\text{\\sf.}" },
      { id: "C", text: "\\text{\\sf Less than 90\\% of the intervals will contain } \\mu\\text{\\sf.}" },
      { id: "D", text: "\\text{\\sf Exactly 90\\% of the intervals will contain } \\mu\\text{\\sf.}" }
    ],
    solution: "A",
    explanation: "The confidence level of 90% means that if we were to take many random samples and compute a 90% confidence interval for each sample, approximately 90% of the intervals would contain the population mean. This is the correct interpretation of a confidence interval.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024102,
    title: "\\text{\\sf 2024 TF Q2}",
    displayTitle: "Partial Fractions",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Given that } \\frac{A}{x-2} + \\frac{3}{x} = \\frac{x-6}{x(x-2)}\\text{\\sf, determine the value of } A\\text{\\sf.}",
    equation: "\\text{Given that } \\displaystyle \\frac{A}{x-2} + \\frac{3}{x} = \\frac{x-6}{x(x-2)}\\text{\\sf, determine the value of } A\\text{\\sf.}",
    choices: [
      { id: "A", text: "\\text{\\sf } -4" },
      { id: "B", text: "\\text{\\sf } -2" },
      { id: "C", text: "\\text{\\sf } 2" },
      { id: "D", text: "\\text{\\sf } 4" }
    ],
    solution: "B",
    explanation: "Starting with the equation: \\frac{A}{x-2} + \\frac{3}{x} = \\frac{x-6}{x(x-2)}\n\nMultiplying all terms by x(x-2):\nA·x + 3(x-2) = x-6\nAx + 3x-6 = x-6\nAx + 3x = x\n(A+3)x = x\nA+3 = 1\nA = -2",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024103,
    title: "\\text{\\sf 2024 TF Q3}",
    displayTitle: "Mathematical Induction",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Consider a proof of the proposition } \\sum_{j=1}^{n} (2j-1) = n^2 \\text{ } \\forall n \\in Z^+ \\text{ using mathematical induction. Within the proof of the inductive step, the proposition for } n = k+1 \\text{ could be expressed as}",
    equation: "\\text{Consider a proof of the proposition } \\displaystyle \\sum_{j=1}^{n} (2j-1) = n^2 \\text{\\sf } \\forall n \\in Z^+ \\text{\\;\\mkern-6mu using mathematical induction.}\\\\ \\ \\\\ \\text{Within the proof of the inductive step, the proposition for } n = k+1 \\text{\\;\\mkern-6mu could be expressed as}",
    choices: [
      { id: "A", text: "\\displaystyle \\sum_{j=1}^{k+1} (2j-1) = k^2 + 2k + 1" },
      { id: "B", text: "\\displaystyle \\sum_{j=1}^{k+1} (2k+1) = k^2 + 2k + 1" },
      { id: "C", text: "\\displaystyle \\sum_{j=1}^{k+1} (2j-1) = k^2 + 1" },
      { id: "D", text: "\\displaystyle \\sum_{j=1}^{k+1} (2k+1) = k^2 + 1" }
    ],
    solution: "A",
    explanation: "In the inductive step, we need to show that if the proposition is true for n=k, then it's also true for n=k+1. We start with the induction hypothesis that \\sum_{j=1}^{k} (2j-1) = k^2. For n=k+1, the left side of the equation is \\sum_{j=1}^{k+1} (2j-1) and the right side would be (k+1)^2 = k^2 + 2k + 1. Therefore, the correct expression is \\sum_{j=1}^{k+1} (2j-1) = k^2 + 2k + 1.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024104,
    title: "\\text{\\sf 2024 TF Q4}",
    displayTitle: "Vector Equation of a Plane",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{A plane contains the point (1, 3, 1) and is normal to the vector } \\hat{i} + \\hat{j} + 2\\hat{k}\\text{. The vector equation of the plane is}",
    equation: "\\text{A plane contains the point (1, 3, 1) and is normal to the vector } \\hat{i} + \\hat{j} + 2\\hat{k}\\text{.}\\\\ \\ \\\\ \\text{The vector equation of the plane is}",
    choices: [
      { id: "A", text: "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix}" },
      { id: "B", text: "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}" },
      { id: "C", text: "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix}" },
      { id: "D", text: "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}" }
    ],
    solution: "B",
    explanation: "The vector equation of a plane with normal vector n and containing a point P0 is (P - P0) · n = 0, where P is a general point on the plane. In this case, the normal vector n = (1,1,2) and P0 = (1,3,1). The equation becomes (P - P0) · n = 0, or P · n = P0 · n. Writing this out: (x,y,z) · (1,1,2) = (1,3,1) · (1,1,2), which simplifies to x + y + 2z = 1 + 3 + 2 = 6. This corresponds to option B.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024105,
    title: "\\text{\\sf 2024 TF Q5}",
    displayTitle: "Gaussian Elimination",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{The augmented matrix shown is produced when a Gaussian elimination technique is used to solve a certain system of equations with three variables. Given that row 1 values of the matrix represent } x + 4y + 2z = -10\\text{, the unique solution for }y\\text{ is}",
    equation: "\\text{The augmented matrix shown is produced when a Gaussian elimination technique is used to solve a certain system of equations with three variables.}\\\\ \\ \\\\ \\\\ \\displaystyle\\begin{bmatrix} 1 & 4 & 2 & -10 \\\\ 0 & 2 & 0 & 5 \\\\ 0 & 0 & 3 & 2 \\end{bmatrix}\\\\ \\ \\\\ \\text{Given that row 1 values of the matrix represent } x + 4y + 2z = -10\\text{, the unique solution for }y\\text{\\;\\mkern-6mu is}",
    choices: [
      { id: "A", text: "\\displaystyle \\frac{2}{5}" },
      { id: "B", text: "\\displaystyle \\frac{2}{3}" },
      { id: "C", text: "\\displaystyle \\frac{3}{2}" },
      { id: "D", text: "\\displaystyle \\frac{5}{2}" }
    ],
    solution: "D",
    explanation: "From the augmented matrix, we can read the system of equations after Gaussian elimination:\n(1) x + 4y + 2z = -10\n(2) 2y = 5\n(3) 3z = 2\n\nFrom equation (3): z = 2/3\nFrom equation (2): y = 5/2\nSubstituting these values into equation (1):\nx + 4(5/2) + 2(2/3) = -10\nx + 10 + 4/3 = -10\nx = -10 - 10 - 4/3 = -21 - 4/3 = -67/3\n\nTherefore, y = 5/2.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024106,
    title: "\\text{\\sf 2024 TF Q6}",
    displayTitle: "Dominance Matrix",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Players P, Q, R and S played each other once in a competition where there were no draws. Only the following results are known: Player P defeated players Q and R; Player Q defeated two players; Players R and S each defeated one player. Based on these results, a dominance matrix } N \\text{ was partially constructed as shown. The completed matrix } N \\text{ is}",
    equation: "\\text{Players P, Q, R and S played each other once in a competition where there were no draws. Only the following results are known.}\\\\ \\ \\\\ \\bullet \\text{\\;\\mkern-6mu Player P defeated players Q and R.}\\\\ \\bullet \\text{\\;\\mkern-6mu Player Q defeated two players.}\\\\ \\bullet \\text{\\;\\mkern-6mu Players R and S each defeated one player.}\\\\ \\ \\\\ \\text{Based on these results, a dominance matrix } N \\text{\\;\\mkern-6mu was partially constructed as shown.}\\\\ \\ \\\\ \\\\ \\displaystyle N = \\left[\\begin{array}{cccc} & \\text{P} & \\text{Q} & \\text{R} & \\text{S} \\\\ \\text{P} & 0 & 1 & 1 & 0 \\\\ \\text{Q} & \\boxed{\\phantom{0}}  & \\boxed{\\phantom{0}} & \\boxed{\\phantom{0}} & \\boxed{\\phantom{0}} \\\\ \\text{R} & 0 & 0 & 0 & 1 \\\\ \\text{S} & 1 & 0 & 0 & 0 \\end{array}\\right]\\\\ \\ \\\\ \\text{The completed matrix } N \\text{\\;\\mkern-6mu is}",
    choices: [
      { id: "A", text: "\\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}" },
      { id: "B", text: "\\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}" },
      { id: "C", text: "\\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}" },
      { id: "D", text: "\\begin{bmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}" }
    ],
    solution: "B",
    explanation: "In a dominance matrix, if player i defeats player j, then the entry at position (i,j) is 1; otherwise, it's 0.\n\nWe're given that:\n- Player P defeated Q and R (so N[P,Q] = N[P,R] = 1, which is already shown)\n- Player Q defeated two players\n- Players R and S each defeated one player (we already know R defeated S since N[R,S] = 1, and S defeated P since N[S,P] = 1)\n\nSince each player plays against every other player exactly once, and there are no draws, we need to determine who Q defeated.\n\nQ must have defeated both R and S, as Q defeated two players total and we know P defeated Q.\n\nTherefore, the completed row for Q should be [0, 0, 1, 1], indicating Q lost to P but defeated R and S.\n\nOption B shows this correctly with Q's row as [0, 0, 1, 1].",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024107,
    title: "\\text{\\sf 2024 TF Q7}",
    displayTitle: "Vector Relationships in 3D Space",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{A, B and C are points in three-dimensional space. If } 2\\overrightarrow{AB} = \\overrightarrow{BC}\\text{, then}",
    equation: "\\text{A, B and C are points in three-dimensional space.}\\\\ \\ \\\\ \\text{If } 2\\overrightarrow{AB} = \\overrightarrow{BC}\\text{, then}",
    choices: [
      { id: "A", text: "|\\overrightarrow{AB}|\\text{\\;\\mkern-6mu is twice the value of }|\\overrightarrow{BC}|." },
      { id: "B", text: "\\overrightarrow{AB}\\text{\\;\\mkern-6mu and }\\overrightarrow{BC}\\text{\\;\\mkern-6mu are perpendicular.}" },
      { id: "C", text: "\\text{only one plane contains A, B and C.}" },
      { id: "D", text: "\\text{a straight line passes through A, B and C.}" }
    ],
    solution: "D",
    explanation: "Given that 2\\overrightarrow{AB} = \\overrightarrow{BC}, we can analyze what this means geometrically.\n\nIf 2\\overrightarrow{AB} = \\overrightarrow{BC}, then \\overrightarrow{BC} = 2\\overrightarrow{AB}. This means that \\overrightarrow{BC} is a scalar multiple of \\overrightarrow{AB}. Specifically, \\overrightarrow{BC} has the same direction as \\overrightarrow{AB} but is twice its magnitude.\n\nWhen two vectors that share a common point (B in this case) are parallel (or anti-parallel) to each other, then the three points lie on a straight line. Since \\overrightarrow{BC} is a scalar multiple of \\overrightarrow{AB}, all three points A, B, and C must lie on a straight line.\n\nOption D is correct: a straight line passes through A, B, and C.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024108,
    title: "\\text{\\sf 2024 TF Q8}",
    displayTitle: "Complex Numbers",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Given } z = 2 \\operatorname{cis} \\displaystyle \\left(\\frac{\\pi}{3}\\right)\\text{, determine } z^3\\text{.}",
    equation: "\\text{Given } z = 2 \\operatorname{cis} \\displaystyle \\left(\\frac{\\pi}{3}\\right)\\text{, determine } z^3\\text{.}",
    choices: [
      { id: "A", text: "-8" },
      { id: "B", text: "-6" },
      { id: "C", text: "6" },
      { id: "D", text: "8" }
    ],
    solution: "A",
    explanation: "When a complex number is expressed in the form z = r\\operatorname{cis}(θ), its magnitude is r and its argument is θ. We are given z = 2\\operatorname{cis}(π/3).\n\nFor powers of complex numbers in this form: [r\\operatorname{cis}(θ)]^n = r^n\\operatorname{cis}(nθ)\n\nTherefore, z^3 = [2\\operatorname{cis}(π/3)]^3 = 2^3\\operatorname{cis}(3π/3) = 8\\operatorname{cis}(π)\n\nNow, \\operatorname{cis}(π) = cos(π) + i·sin(π) = -1 + 0i = -1\n\nSo, z^3 = 8 · (-1) = -8\n\nWe can verify this is correct by computing:\nz = 2\\operatorname{cis}(π/3) = 2e^{iπ/3}\nz^3 = (2e^{iπ/3})^3 = 2^3 e^{i3π/3} = 8e^{iπ} = 8(-1) = -8\n\nTherefore, z^3 = -8, which corresponds to option A.",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024109,
    title: "\\text{\\sf 2024 TF Q9}",
    displayTitle: "Double-Angle Identity Integration",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Use a suitable double-angle identity to determine } \\int 2\\sin^2(x)\\,dx\\text{.}",
    equation: "\\text{Use a suitable double-angle identity to determine } \\displaystyle \\int 2\\sin^2(x)\\,dx\\text{.}",
    choices: [
      { id: "A", text: "x - 2\\sin(2x) + c" },
      { id: "B", text: "x + 2\\sin(2x) + c" },
      { id: "C", text: "x - \\displaystyle \\frac{\\sin(2x)}{2} + c" },
      { id: "D", text: "x + \\displaystyle \\frac{\\sin(2x)}{2} + c" }
    ],
    solution: "C",
    explanation: "We need to use the double-angle identity for sin²(x):\n\nsin²(x) = (1 - cos(2x))/2\n\nTherefore:\n\\int 2sin²(x) dx = \\int 2 · (1 - cos(2x))/2 dx = \\int (1 - cos(2x)) dx = \\int 1 dx - \\int cos(2x) dx\n\nWe know that:\n\\int 1 dx = x\n\\int cos(2x) dx = (1/2)sin(2x)\n\nTherefore:\n\\int 2sin²(x) dx = x - (1/2)sin(2x) + c\n= x - sin(2x)/2 + c\n\nOption C is correct.",
    videoUrl: "",
    solved: false
  }, 
  {
    id: 2024110,
    title: "\\text{\\sf 2024 TF Q10}",
    displayTitle: "Polynomial Factorisation",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{The polynomial } P(z) = z^3 - 2iz^2 + z - 2i \\text{ can be expressed in factorised form as } P(z) = (z - i)(z^2 + biz + 2)\\text{, where } b \\in \\mathbb{Z}\\text{. Determine the value of } b\\text{.}",
    equation: "\\text{The polynomial } P(z) = z^3 - 2iz^2 + z - 2i \\text{\\;\\mkern-6mu can be expressed in factorised form as}\\\\ \\ \\\\ P(z) = (z - i)(z^2 + biz + 2)\\text{, where } b \\in \\mathbb{Z}\\text{.}\\\\ \\ \\\\ \\text{Determine the value of } b\\text{.}",
    choices: [
      { id: "A", text: "2" },
      { id: "B", text: "1" },
      { id: "C", text: "-1" },
      { id: "D", text: "-2" }
    ],
    solution: "C",
    explanation: "We need to expand the factorized form and compare coefficients with the original polynomial:\n\nP(z) = (z - i)(z² + biz + 2)\n\nExpanding:\nP(z) = z³ + biz² + 2z - i(z² + biz + 2)\nP(z) = z³ + biz² + 2z - iz² - bi²z - 2i\n\nSince i² = -1, this becomes:\nP(z) = z³ + biz² + 2z - iz² - b(-1)z - 2i\nP(z) = z³ + biz² + 2z - iz² + bz - 2i\nP(z) = z³ + (bi - i)z² + (2 + b)z - 2i\n\nComparing with the original polynomial P(z) = z³ - 2iz² + z - 2i:\n\nFor the z² term: bi - i = -2i, so bi = -i, thus b = -1\nFor the z term: 2 + b = 1, so b = -1\n\nBoth conditions give b = -1, confirming our answer.\n\nOption C is correct.",
    videoUrl: "",
    solved: false
  }, {
    id: 2024111,
    title: "\\text{\\sf 2024 TF Q11}",
    displayTitle: "Vector Equation of a Straight Line",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 4,
    displayDesc: "\\text{\\sf The vector equation of a straight line is given by } \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} + k \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}\\text{\\sf, where } k \\text{\\sf is a scalar.}",
    equation: "\\text{The vector equation of a straight line is given by } \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} + k \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}\\text{, where } k \\text{\\sf is a scalar.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Express the equation of the line as a pair of parametric equations.}",
        marks: 1,
        solution: "x = 2 - k, y = 2k",
        explanation: "From the vector equation, we can read off the parametric equations directly:\nx = 2 + k·(-1) = 2 - k\ny = 0 + k·2 = 2k"
      },
      {
        id: 'b',
        question: "\\text{Use your result from part (a) to express the equation of the line as a Cartesian equation.}",
        marks: 1,
        solution: "y = 2(2-x)",
        explanation: "From part (a), we have x = 2 - k, which means k = 2 - x\nSubstituting into y = 2k gives y = 2(2 - x) = 4 - 2x"
      },
      {
        id: 'c',
        question: "\\text{Determine the coordinates of the point that the line passes through when } k = 5\\text{.}",
        marks: 1,
        solution: "(-3, 10)",
        explanation: "When k = 5:\nx = 2 - 5 = -3\ny = 2·5 = 10\nSo the coordinates are (-3, 10)"
      },
      {
        id: 'd',
        question: "\\text{Determine the value of } k \\text{\\;\\mkern-6mu when the line intersects the y-axis.}",
        marks: 1,
        solution: "k = 2",
        explanation: "The line intersects the y-axis when x = 0.\nFrom x = 2 - k, we get 0 = 2 - k\nSolving for k: k = 2"
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: '',
    solutionImage: "/images/2024111f.png"
  },
  {
    id: 2024112,
    title: "\\text{\\sf 2024 TF Q12}",
    displayTitle: "Ellipse and Volume of Revolution",
    tags: ["TF", "2024", "Written"],
    type: "written",
    marks: 7,
    displayDesc: "\\text{\\sf Point } A \\text{\\sf lies on a section of the ellipse } 3x^2 + y^2 = 10 \\text{\\sf as shown.} \\\\ \\text{\\sf The coordinates of } A \\text{\\sf are } \\left(\\sqrt{2}, y_1\\right)\\text{\\sf.}",
    equation: "\\text{Point } A \\text{\\;\\mkern-6mu lies on a section of the ellipse } 3x^2 + y^2 = 10 \\text{\\;\\mkern-6mu as shown.} \\\\ \\ \\\\ \\text{The coordinates of } A \\text{\\;\\mkern-6mu are } \\left(\\sqrt{2}, \\; y_1\\right)\\text{.}",
    pdfUrl: "/images/2024112ss.png", 
    model: "basic",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the value of } y_1\\text{.}",
        marks: 2,
        solution: "y_1 = -2",
        explanation: "Since point A lies on the ellipse, its coordinates must satisfy the equation 3x² + y² = 10.\nSubstituting x = \\sqrt{2}:\n3(\\sqrt{2})² + y₁² = 10\n3(2) + y₁² = 10\n6 + y₁² = 10\ny₁² = 4\ny₁ = ±2\n\nFrom the diagram, we can see that point A is in the fourth quadrant (positive x, negative y), so y₁ = -2."
      },
      {
        id: 'b',
        question: "\\text{Use implicit differentiation to determine an expression for } \\displaystyle \\frac{dy}{dx} \\text{\\;\\mkern-6mu in terms of } x \\text{\\;\\mkern-6mu and } y\\text{.}",
        marks: 2,
        solution: "\\frac{dy}{dx} = -\\frac{6x}{2y} = -\\frac{3x}{y}",
        explanation: "Starting with the equation of the ellipse: 3x² + y² = 10\n\nImplicitly differentiating with respect to x:\n6x + 2y·(dy/dx) = 0\n\nSolving for dy/dx:\n2y·(dy/dx) = -6x\ndy/dx = -6x/(2y) = -3x/y"
      },
      {
        id: 'c',
        question: "\\text{Use your results from parts (a) and (b) to determine the gradient of the tangent to the curve at } A\\text{.}",
        marks: 1,
        solution: "\\frac{dy}{dx}\\bigg|_A = \\frac{3\\sqrt{2}}{2}",
        explanation: "At point A, we have x = \\sqrt{2} and y = -2.\n\nSubstituting these values into the expression for dy/dx:\ndy/dx = -3x/y = -3(\\sqrt{2})/(-2) = 3\\sqrt{2}/2"
      },
      {
        id: 'd',
        question: "\\text{Consider the region between the given section of the ellipse, the } x\\text{-axis and the lines } x = 0 \\text{\\;\\mkern-6mu and } x = \\sqrt{2}\\text{.} \\\\ \\ \\\\ \\text{Determine the volume of the solid of revolution formed by rotating this region about the } x\\text{-axis. Express your answer in simplest form.}",
        marks: 2,
        solution: "V = \\frac{20\\pi\\sqrt{2}}{3}",
        explanation: "To find the volume of revolution about the x-axis, we use the formula:\nV = \\pi\\int_{a}^{b} y² dx\n\nFrom the equation 3x² + y² = 10, we can express y as:\ny² = 10 - 3x²\n\nThe region we're rotating is bounded by x = 0, x = \\sqrt{2}, the x-axis, and the ellipse.\n\nV = \\pi\\int_{0}^{\\sqrt{2}} (10 - 3x²) dx\nV = \\pi[10x - x³]_{0}^{\\sqrt{2}}\nV = \\pi(10\\sqrt{2} - 2\\sqrt{2}) - \\pi(0)\nV = 8\\pi\\sqrt{2}\n= (20\\pi\\sqrt{2})/3"
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: '',
    solutionImage: "/images/2024112sf.png"
  },
  {
    id: 2024113,
    title: "\\text{\\sf 2024 TF Q13}",
    displayTitle: "Complex Number Remainders",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 4,
    displayDesc: "\\text{\\sf P(z) = az^2 - iz + 1 - 3i and Q(z) = z^2 + 3iz + 2a, where a \\in C, have the same remainder when divided by z - i. Use the remainder theorem to determine the value of a.}",
    equation: "P(z) = az^2 - iz + 1 - 3i \\text{\\;\\mkern-6mu and } Q(z) = z^2 + 3iz + 2a\\text{, where } a \\in C\\text{, have the same remainder when divided by } z - i\\text{.}\\\\ \\ \\\\ \\text{Use the remainder theorem to determine the value of } a\\text{.}",
    parts: [
      {
        id: 'a',
        question: "",
        marks: 4,
        solution: "the final answer is a = 2 - i. 1 mark for correcting using remainder theorum: P(z) and Q(z) have the same remainder when z=i. 1 mark for determining simplified expression representing -a+2-3i. 1 mark for determining simplified expression representing Q(i): 2a - 4, full marks for final answer a = 2 - i. ",
        explanation: ''
      }
    ],
    solution: "a = 1",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024113s.png"
  },
  {
    id: 2024114,
    title: "\\text{\\sf 2024 TF Q14}",
    displayTitle: "Particle Path in 2D Space",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 5,
    displayDesc: "\\text{\\sf The displacement (cm) of a particle from the origin as it travels in two-dimensional space at time t for } 0 \\leq t < \\frac{\\pi}{2} \\text{ seconds is given by } \\vec{r} = (2\\sec(t)-1)\\hat{i} + \\tan(t)\\hat{j}\\text{. Express the path as parametric equations, show it can be expressed in general Cartesian form, and determine the centre of the hyperbolic path.}",
    equation: "\\text{The displacement (cm) of a particle from the origin as it travels in two-dimensional space at time } t \\text{\\;\\mkern-6mu for } 0 \\leq t < \\frac{\\pi}{2} \\text{\\;\\mkern-6mu seconds is given by}\\\\ \\ \\\\ \\\\ \\qquad \\qquad \\qquad  r = (2\\sec(t)-1)\\hat{i} + \\tan(t)\\hat{j} \\\\ \\ \\\\ ",
    parts: [
      {
        id: 'a',
        question: "\\text{Express the path of the particle as a pair of parametric equations.}",
        marks: 1,
        solution: "the final answer is x = 2sec(t) - 1, y = tan(t). 1 mark for correctly expressing the path as a pair of parametric equations.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{A general Cartesian form of a hyperbola with centre } (h, k) \\text{\\;\\mkern-6mu is}\\\\ \\ \\\\ \\qquad \\qquad \\displaystyle \\frac{(x-h)^2}{a^2} - \\frac{(y-k)^2}{b^2} = 1, \\text{\\;\\mkern-6mu where } a, b \\neq 0.\\\\ \\ \\\\ \\text{Use a suitable Pythagorean identity to show that the path of the particle can be expressed in this general Cartesian form.}",
        marks: 3,
        solution: "the final answer is (x+1)^2/4 - y^2 = 1. 1 mark for expressing sec(t) = (x+1)/2, 1 mark for correctly using the Pythagorean identity tan^2(A) + 1 = sec^2(A), 1 mark for expressing the path in the general Cartesian form.",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Determine the centre of the hyperbolic path of the particle.}",
        marks: 1,
        solution: "the final answer is (-1, 0). 1 mark for determining the centre of the path of the particle.",
        explanation: ""
      }
    ],
    solution: "a) x = 2sec(t) - 1, y = tan(t)\nb) (x+1)^2/4 - y^2 = 1\nc) (-1, 0)",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024114s.png"
  },
  {
    id: 2024115,
    title: "\\text{\\sf 2024 TF Q15}",
    displayTitle: "Slope Fields and Differential Equations",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 6,
    displayDesc: "\\text{\\sf A sketch of a partially completed slope field for the differential equation } \\frac{dy}{dx} = 1-y \\text{ is shown.}",
    equation: "\\text{A sketch of a partially completed slope field for the differential equation } \\displaystyle\\frac{dy}{dx} = 1-y \\text{\\;\\mkern-6mu  is shown.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Complete the slope field by sketching the slopes at the 10 points indicated.} \\\\ \\ \\\\ \\text{OzMath Marking: Describe the slope at each point}",
        marks: 2,
        solution: "1 mark for correctly sketching the slope as 0 for all five points where y = 1, 1 mark for correctly sketching the slope as -1 for all five points where y = 2.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Use the completed slope field to sketch the solution curve for } \\displaystyle \\frac{dy}{dx} = 1-y\\text{, given the point } (-1, 0) \\text{\\;\\mkern-6mu lies on this curve.} \\\\ \\ \\\\ \\text{OzMath Marking: Describe the curve}",
        marks: 1,
        solution: "1 mark for correctly describing a solution curve that passes through (-1, 0) and is asymptotic to the line y = 1, or 1 mark for correctly describing the curve.",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{The differential equation can be solved by rearranging it into the form } \\displaystyle\\frac{1}{1-y} \\frac{dy}{dx} = 1\\text{.}\\\\ \\ \\\\ \\text{Determine the equation of the solution curve sketched in Question 15b) by solving the differential equation, given the point } (-1, 0) \\text{\\;\\mkern-6mu lies on this curve. Leave your answer in the form } y = f(x)\\text{.}",
        marks: 3,
        solution: "Final Answer: y = 1 - e^{-x-1}\n\nMethod 1:\n• Correctly determines general solution -ln|1-y| = x + c [1 mark]\n• Determines c = 1 by substituting (-1, 0) [1 mark]\n• Expresses final answer as y = 1 - e^{-x-1} [1 mark]\n\nMethod 2:\n• Correctly determines general solution y = 1 - Ae^{-x} [1 mark]\n• Determines A = 1/e by substituting (-1, 0) [1 mark]\n• Expresses final answer as y = 1 - (1/e)e^{-x} = 1 - e^{-x-1} [1 mark]\n\nMethod 3:\n• Correctly determines general solution 1-y = e^{-x-c} [1 mark]\n• Determines c = 1 by substituting (-1, 0) [1 mark]\n• Expresses final answer as y = 1 - e^{-x-1} [1 mark]\n\nNote: Award full marks (3/3) for the correct final answer y = 1 - e^{-x-1} with no working shown.\nPartial marks as indicated above for correct steps in any method.",
        explanation: ""
      }
    ],
    solution: "a) See marking scheme\nb) See marking scheme\nc) y = 1 - e^{-x-1}",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024115s.png",
    pdfUrl: "/images/2024115f.png"
  },
  {
    id: 2024116,
    title: "\\text{\\sf 2024 TF Q16}",
    displayTitle: "Mathematical Induction",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "vision",
    marks: 6,
    displayDesc: "\\text{\\sf Use mathematical induction to prove that } 12^n + 2(5^{n-1}) \\text{ is a multiple of 7 for } n \\in Z^+\\text{.}",
    equation: "\\text{Use mathematical induction to prove that } 12^n + 2(5^{n-1}) \\text{\\;\\mkern-6mu is a multiple of 7 for } n \\in Z^+\\text{.}",
    parts: [
      {
        id: 'a',
        question: "",
        marks: 6,
        solution: "Final Answer: The expression 12^n + 2(5^{n-1}) is a multiple of 7 for all positive integers n.\n\nMarking Guide:\n• Let P(n) be the statement '12^n + 2(5^{n-1}) is a multiple of 7' [1 mark]\n• Base case (n = 1): 12^1 + 2(5^0) = 12 + 2(1) = 14 = 2 \\times 7 [1 mark]\n• Assume P(k) is true for some k \\in Z^+, i.e., 12^k + 2(5^{k-1}) = 7m for some m \\in Z [1 mark]\n• For P(k+1): 12^{k+1} + 2(5^k)\n  = 12 \\times 12^k + 2 \\times 5 \\times 5^{k-1}\n  = 12 \\times 12^k + 10 \\times 5^{k-1}\n  = 12(12^k + 2(5^{k-1})) - 14 \\times 5^{k-1}\n  = 12(7m) - 14 \\times 5^{k-1}\n  = 7(12m - 2 \\times 5^{k-1}) [2 marks]\n• Therefore, by mathematical induction, P(n) is true for all n \\in Z^+ [1 mark]",
        explanation: ""
      }
    ],
    solution: "See marking guide",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024116s.jpg"
  },
  {
    id: 2024117,
    title: "\\text{\\sf 2024 TF Q17}",
    displayTitle: "Differential Equations and Kinematics",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "vision",
    marks: 6,
    displayDesc: "\\text{\\sf The acceleration (ms}^{-2}\\text{) of an object that moves in a straight line in an easterly direction over time } t \\text{ for } 0 \\leq t \\leq \\frac{\\pi}{6} \\text{ seconds is given by } a = 2(1 + v^2)\\text{, where } v \\text{ is its velocity (ms}^{-1}\\text{).}",
    equation: "\\text{The acceleration (ms}^{-2}\\text{) of an object that moves in a straight line in an easterly direction over time } t \\text{\\;\\mkern-6mu for } 0 \\leq t \\leq \\displaystyle\\frac{\\pi}{6} \\text{\\;\\mkern-6mu seconds is given by } a = 2(1 + v^2)\\text{, where } v \\text{\\;\\mkern-6mu is its velocity (ms}^{-1}\\text{).}\\\\ \\ \\\\ \\text{The object is initially at rest at a position that is } \\ln(\\sqrt{2}) \\text{\\;\\mkern-6mu metres west of the origin.}\\\\ \\ \\\\ \\text{A student uses this information to calculate that the object is positioned at the origin when } t = \\frac{\\pi}{6} \\text{\\;\\mkern-6mu seconds.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Evaluate the reasonableness of the student's calculation.}",
        marks: 6,
        solution: "Final Answer (award full marks): The calculation is reasonable (x = 0 when t = \\pi/6), accept just calculation is reasonable.\n\nMarking Guide:\n\nMethod 1:\n• Correctly determines a general solution to the differential equation: \\tan^{-1}(v) = 2t + c [1 mark]\n• Determines an appropriate constant of integration: c = 0 (using v = 0 at t = 0) [1 mark]\n• Determines a general solution for displacement: x = (1/2)\\ln(\\cos(2t)) + c [1 mark]\n• Determines an appropriate constant of integration: c = -\\ln(\\sqrt{2}) [1 mark]\n• Determines x = 0 when t = \\pi/6 without a trigonometric term [1 mark]\n• Provides an appropriate statement of reasonableness [1 mark]\n\nMethod 2:\n• Correctly determines a general solution: \\tan^{-1}(v) = 2t + c [1 mark]\n• Determines c = 0 [1 mark]\n• Determines a general solution to the differential equation in terms of v and displacement: (1/2)\\ln(1 + v^2) = 2x + c [1 mark]\n• Determines an appropriate constant of integration: c = \\ln(2) [1 mark]\n• Determines velocity v = \\sqrt{3} when t = \\pi/6, then shows x = 0 [1 mark]\n• Provides an appropriate statement of reasonableness [1 mark]\n\nMethod 3:\n• Similar structure to Methods 1 and 2 with appropriate variations [6 marks total]",
        explanation: ""
      }
    ],
    solution: "The calculation is reasonable",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024117ss.png"
  },
  {
    id: 2024118,
    title: "\\text{\\sf 2024 TF Q18}",
    displayTitle: "Probability Density Function",
    tags: ["TF", "2024", "Written"],
    type: "written",
    model: "vision",
    marks: 6,
    displayDesc: "\\text{\\sf A random variable } X \\text{ has a probability density function given by } f(x) = \\begin{cases} k\\sin^{-1}(x), & 0 \\leq x \\leq 1 \\\\ 0, & \\text{otherwise} \\end{cases} \\text{ where } k \\text{ is a positive constant.}",
    equation: "\\text{A random variable } X \\text{\\;\\mkern-6mu has a probability density function given by}\\\\ \\ \\\\ \\qquad \\qquad f(x) = \\begin{cases} k\\sin^{-1}(x), & 0 \\leq x \\leq 1 \\\\ 0, & \\text{otherwise} \\end{cases}\\\\ \\ \\\\ \\text{where } k \\text{\\;\\mkern-6mu is a positive constant.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the value of } k\\text{.}",
        marks: 6,
        solution: "Final Answer (award full marks): k = 2/(\\pi-2)\n\nMarking Guide:\n\nMethod 1 (Integration by parts):\n• Correctly uses a suitable pdf property: \\int_0^1 k\\sin^{-1}(x)\\,dx = 1 [1 mark]\n• Correctly determines both results required to progress integration by parts:\n  - u = \\sin^{-1}(x), du/dx = 1/\\sqrt{1-x^2}\n  - dv/dx = k, v = kx [1 mark]\n• Uses integration by parts [1 mark]\n• Uses a suitable substitution method to progress the developed integral within the use of integration by parts [1 mark]\n• Determines a general result for the required integral [1 mark]\n• Determines value of k [1 mark]\n\nMethod 2 (Area method):\n• Correctly uses a suitable pdf property: \\int_0^1 k \\sin^{-1}(x)\\,dx = 1 [1 mark]\n• Correctly represents the area between y = \\sin^{-1}(x) and the x-axis for 0 \\leq x \\leq 1 [1 mark]\n• Represents the area between y = \\sin^{-1}(x) and the y-axis for 0 \\leq y \\leq \\pi/2 [1 mark]\n• Determines the area between y = \\sin^{-1}(x) and the y-axis for 0 \\leq y \\leq \\pi/2 [1 mark]\n• Determines an equation using the two areas [1 mark]\n• Determines value of k [1 mark]",
        explanation: ""
      }
    ],
    solution: "k = 2/(\\pi-2)",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024118ss.psd.png"
  },   {
    id: 2024119,
    title: "\\text{\\sf 2024 TF Q19}",
    displayTitle: "Complex Numbers - Finding Values",
    tags: ["TF", "2024", "Written", "Specialist"],
    type: "written",
    model: "vision",
    marks: 6,
    displayDesc: "\\text{\\sf Consider complex numbers of the form } w = x + i \\text{, where } x \\text{ is a positive real number.}",
    equation: "\\text{Consider complex numbers of the form } w = x + i\\text{, where } x \\text{\\;\\mkern-6mu is a positive real number.}",
    parts: [
      {
        id: 'a',
        question: "\\text{If } Re\\left(w^7\\right) = 0\\text{, determine all possible values of } x.",
        marks: 6,
        solution: "",
        explanation: ""
      }
    ],
    solution: "",
    explanation: "",
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024119ss.png"
  },
  {
    id: 2024201,
    title: "\\text{\\sf 2024 TA Q1}",
    displayTitle: "Complex Numbers - Polynomial Roots",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Given that } z = -2 + 3i \\text{ is a root of } z^3 + az + b = 0\\text{, where } a, b \\in \\mathbb{R}\\text{, another root is}",
    equation: "\\text{Given that } z = -2 + 3i \\text{\\;\\mkern-6mu is a root of } z^3 + az + b = 0\\text{, where } a, b \\in \\mathbb{R}\\text{, another root is}",
    choices: [
      { id: "A", text: "-2 - 3i" },
      { id: "B", text: "-2 + 3i" },
      { id: "C", text: "2 - 3i" },
      { id: "D", text: "2 + 3i" }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024202,
    title: "\\text{\\sf 2024 TA Q2}",
    displayTitle: "Confidence Intervals",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Rounded to two decimal places, the } z\\text{-value used in the calculation of an approximate 95\\% confidence interval for } \\mu \\text{ is}",
    equation: "\\text{Rounded to two decimal places, the } z\\text{\\;\\mkern-6mu -value used in the calculation of an approximate 95\\% confidence interval for } \\mu \\text{\\;\\mkern-6mu is}",
    choices: [
      { id: "A", text: "0.95" },
      { id: "B", text: "1.64" },
      { id: "C", text: "1.96" },
      { id: "D", text: "2.58" }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024203,
    title: "\\text{\\sf 2024 TA Q3}",
    displayTitle: "Vector Cross Product",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Given } \\vec{a} = \\hat{j} + \\hat{k} \\text{ and } \\vec{b} = 2\\hat{i} + \\hat{k}\\text{, determine } \\vec{a} \\times \\vec{b}\\text{.}",
    equation: "\\text{Given } \\vec{a} = \\hat{j} + \\hat{k} \\text{\\;\\mkern-6mu and } \\vec{b} = 2\\hat{i} + \\hat{k}\\text{\\;\\mkern-6mu determine } \\vec{a} \\times \\vec{b}\\text{.}",
    choices: [
      { id: "A", text: "\\hat{i} - 2\\hat{j} - 2\\hat{k}" },
      { id: "B", text: "\\hat{i} - 2\\hat{j} + 2\\hat{k}" },
      { id: "C", text: "\\hat{i} + 2\\hat{j} - 2\\hat{k}" },
      { id: "D", text: "\\hat{i} + 2\\hat{j} + 2\\hat{k}" }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024204,
    title: "\\text{\\sf 2024 TA Q4}",
    displayTitle: "Sampling Distribution",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{The mass of biscuit packets produced by a company is normally distributed with a mean of 250 g and a standard deviation of 1.5 g. The distribution of the sample mean mass of these biscuit packets is formed using repeated random sampling of size 5. The mean and standard deviation of this distribution of sample means are}",
    equation: "\\text{The mass of biscuit packets produced by a company is normally distributed with a mean of 250 g and a standard deviation of 1.5 g. The distribution of the sample mean mass of these biscuit packets is formed using repeated random sampling of size 5.}\\\\ \\ \\\\ \\text{The mean and standard deviation of this distribution of sample means are}",
    choices: [
      { id: "A", text: "50\\text{ g and }0.3\\text{ g}" },
      { id: "B", text: "50\\text{ g and }0.67\\text{ g}" },
      { id: "C", text: "250\\text{ g and }0.3\\text{ g}" },
      { id: "D", text: "250\\text{ g and }0.67\\text{ g}" }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024205,
    title: "\\text{\\sf 2024 TA Q5}",
    displayTitle: "Plane and Z-axis Intersection",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{The equation of a plane is } 2x - 4z - 8 = 0\\text{. Determine the point where the plane intersects the } z\\text{-axis.}",
    equation: "\\text{The equation of a plane is } 2x - 4z - 8 = 0\\text{.}\\\\ \\ \\\\ \\text{Determine the point where the plane intersects the } z\\text{\\;\\mkern-6mu -axis.}",
    choices: [
      { id: "A", text: "(0, 0, -4)" },
      { id: "B", text: "(0, 0, -2)" },
      { id: "C", text: "(0, 0, 2)" },
      { id: "D", text: "(0, 0, 4)" }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024206,
    title: "\\text{\\sf 2024 TA Q6}",
    displayTitle: "Resultant Force in Polar Form",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Two concurrent forces represented in the polar form of } F_1 = (1.21\\text{ N}, 120°) \\text{ and } F_2 = (1.30\\text{ N}, -160°) \\text{ act on an object. Determine the magnitude of the resultant force.}",
    equation: "\\text{Two concurrent forces represented in the polar form of } F_1 = (1.21\\text{ N}, 120°) \\text{\\;\\mkern-6mu and } F_2 = (1.30\\text{ N}, -160°) \\text{\\;\\mkern-6mu act on an object.}\\\\ \\ \\\\ \\text{Determine the magnitude of the resultant force.}",
    choices: [
      { id: "A", text: "0.50\\text{ N}" },
      { id: "B", text: "1.92\\text{ N}" },
      { id: "C", text: "2.51\\text{ N}" },
      { id: "D", text: "3.70\\text{ N}" }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024207,
    title: "\\text{\\sf 2024 TA Q7}",
    displayTitle: "Complex Roots of Unity",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Determine the number of roots of } w^8 = 1 \\text{ that can be expressed in the form } a + bi\\text{, where } a, b \\in \\mathbb{R}^+\\text{.}",
    equation: "\\text{Determine the number of roots of } w^8 = 1 \\text{\\;\\mkern-6mu that can be expressed in the form } a + bi\\text{, where } a, b \\in \\mathbb{R}^+\\text{.}",
    choices: [
      { id: "A", text: "0" },
      { id: "B", text: "1" },
      { id: "C", text: "2" },
      { id: "D", text: "3" }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024208,
    title: "\\text{\\sf 2024 TA Q8}",
    displayTitle: "Confidence Interval Sample Values",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "T \\text{ is a random variable. A random sample of four values of } T \\text{ is collected and used to produce an approximate confidence interval for the population mean of } (3.3, 4.1)\\text{. Given that three of the sample values are 3.4, 3.6 and 3.9, the remaining sample value is}",
    equation: "T \\text{\\;\\mkern-6mu is a random variable. A random sample of four values of } T \\text{\\;\\mkern-6mu is collected and used to produce an approximate confidence interval for the population mean of } (3.3, 4.1)\\text{.}\\\\ \\ \\\\ \\text{Given that three of the sample values are 3.4, 3.6 and 3.9, the remaining sample value is}",
    choices: [
      { id: "A", text: "3.6" },
      { id: "B", text: "3.7" },
      { id: "C", text: "3.8" },
      { id: "D", text: "3.9" }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024209,
    title: "\\text{\\sf 2024 TA Q9}",
    displayTitle: "Exponential Distribution",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{Random variable } X \\text{ has an exponential distribution with the probability density function } f(x) = \\begin{cases} \\frac{1}{5}e^{\\displaystyle-\\frac{x}{5}}, & x \\geq 0 \\\\ 0, & \\text{otherwise} \\end{cases}\\text{. Given that } P(0 \\leq X \\leq k) = 0.5\\text{, determine } k\\text{.}",
    equation: "\\text{Random variable } X \\text{\\;\\mkern-6mu has an exponential distribution with the probability density function}\\\\ \\ \\\\ \\qquad \\qquad f(x) = \\begin{cases} \\displaystyle\\frac{1}{5}e^{\\displaystyle-\\frac{x}{5}}, & x \\geq 0 \\\\ 0, & \\text{otherwise} \\end{cases}\\\\ \\ \\\\ \\text{Given that } P(0 \\leq X \\leq k) = 0.5\\text{, determine } k\\text{.}",
    choices: [
      { id: "A", text: "0.10" },
      { id: "B", text: "0.69" },
      { id: "C", text: "2.03" },
      { id: "D", text: "3.47" }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024210,
    title: "\\text{\\sf 2024 TA Q10}",
    displayTitle: "Velocity-Time Graph from Acceleration",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    marks: 1,
    displayDesc: "\\text{The acceleration (m s}^{-2}\\text{) of an object at time, } t\\text{, for } 0 \\leq t \\leq 2 \\text{ seconds is given by } a = \\frac{2}{t+1}\\text{. Given that the object is initially at rest, its velocity-time graph is}",
    equation: "\\text{The acceleration (ms}^{-2}\\text{) of an object at time, } t\\text{, for } 0 \\leq t \\leq 2 \\text{\\;\\mkern-6mu seconds is given by } a = \\displaystyle\\frac{2}{t+1}\\text{.}\\\\ \\ \\\\ \\text{Given that the object is initially at rest, its velocity-time graph is}",
    choices: [
      { id: 'A', imageUrl: '/images/2024210a.png' },
      { id: 'B', imageUrl: '/images/2024210b.png' },
      { id: 'C', imageUrl: '/images/2024210c.png' },
      { id: 'D', imageUrl: '/images/2024210d.png' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024211,
    title: "\\text{\\sf 2024 TA Q11}",
    displayTitle: "Confidence Intervals for Battery Life",
    tags: ["TA", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 4,
    displayDesc: "\\text{A company claims that the mean battery life of their latest model of smartphone is 9.5 hours. To test this claim, the battery lives of a random sample of 40 of the smartphones were measured. A sample mean of 9.31 hours and a standard deviation of 0.52 hours were calculated from this data.}",
    equation: "\\text{A company claims that the mean battery life of their latest model of smartphone is 9.5 hours.}\\\\ \\ \\\\ \\text{To test this claim, the battery lives of a random sample of 40 of the smartphones were measured.}\\\\ \\ \\\\ \\text{A sample mean of 9.31 hours and a standard deviation of 0.52 hours were calculated from this data.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine an approximate 95\\% confidence interval for } \\mu\\text{. Give your answer to at least two decimal places.}",
        marks: 1,
        solution: "(9.15, 9.47)",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Determine an approximate 99\\% confidence interval for } \\mu\\text{. Give your answer to at least two decimal places.}",
        marks: 1,
        solution: "(9.10, 9.52)",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{A manager comments that either confidence interval could be used to support the company's claim.}\\\\ \\ \\\\ \\text{Use your results from Questions 11a) and 11b) to evaluate the reasonableness of the manager's comment. Justify your decision using mathematical reasoning.}",
        marks: 2,
        solution: "1 mark The 95% confidence interval does not include the claimed mean battery life of 9.5 hours, although the 99% CI does. 1 mark the comment is not reasonable.",
        explanation: ""
      }
    ],
    solution: '',
    explanation: '',
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024211ss.png"
  },
  {
    id: 2024212,
    title: "\\text{\\sf 2024 TA Q12}",
    displayTitle: "System of Linear Equations - Matrix Form",
    tags: ["TA", "2024", "Written"],
    type: "written",
    model: "basic",
    marks: 4,
    displayDesc: "\\text{A system of linear equations is given by}",
    equation: "\\text{A system of linear equations is given by}\\\\ \\ \\\\ \\\\ \\qquad \\qquad x - 2y - 2z = -6\\\\ \\qquad \\qquad -3x - y + z = 2\\\\ \\qquad \\qquad \\; 2x + 3y - 5z = 10",
    parts: [
      {
        id: 'a',
        question: "\\text{Express the system of equations as a matrix equation of the form } AX = B\\text{, where } A \\text{\\;\\mkern-6mu is a 3×3 matrix and both } X \\text{\\;\\mkern-6mu and } B \\text{\\;\\mkern-6mu are 3×1 column vectors.}",
        marks: 1,
        solution: "the answer is \\left[_{_2^{-3}}^{_1}\\ \\ _{_3^{-1}}^{_{-2}}\\ _{_{-5}^1}^{_{-2}}\\right]\\left[_{_z^y}^{_x}\\right]=\\left[_{_{10}^2}^{_{-6}}\\right]. if thats the matrix, award full marks.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Use matrix algebra to express } X \\text{\\;\\mkern-6mu in terms of } A \\text{\\;\\mkern-6mu and } B\\text{.}",
        marks: 1,
        solution: "X = A^{-1}B",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Use your result from Question 12b) to determine the solution of the system of equations.}",
        marks: 1,
        solution: "x = -2, y = 3, z = -1",
        explanation: ""
      },
      {
        id: 'd',
        question: "\\text{Verify your result from Question 12c) using one of the given linear equations.}",
        marks: 1,
        solution: "Substituting x = -2, y = 3, z = -1 into x - 2y - 2z = -6: (-2) - 2(3) - 2(-1) = -6. So result is verified.",
        explanation: ""
      }
    ],
    solution: '',
    explanation: '',
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024212ss.png"
  },
  {
    id: 2024213,
    title: "\\text{\\sf 2024 TA Q13}",
    displayTitle: "Drone Motion - Related Rates",
    tags: ["TA", "2024", "Written"],
    type: "written",
    model: "vision",
    marks: 5,
    displayDesc: "\\text{A drone travels vertically from point } A \\text{ at a constant speed of 8 m s}^{-1} \\text{ over time } t \\text{ for } t \\geq 0 \\text{ seconds. Observation of the drone is made from point } B\\text{, which is 50 m horizontally from point } A\\text{. When the drone is } y \\text{ metres above point } A\\text{, it is } z \\text{ metres from point } B \\text{ as shown.}",
    equation: "\\text{A drone travels vertically from point } A \\text{\\;\\mkern-6mu at a constant speed of 8 ms}^{-1} \\text{\\;\\mkern-6mu over time } t \\text{\\;\\mkern-6mu for } t \\geq 0 \\text{\\;\\mkern-6mu seconds.}\\\\ \\ \\\\ \\text{Observation of the drone is made from point } B\\text{, which is 50 m horizontally from point } A\\text{.}\\\\ \\ \\\\ \\text{When the drone is } y \\text{\\;\\mkern-6mu metres above point } A\\text{, it is } z \\text{\\;\\mkern-6mu metres from point } B \\text{\\;\\mkern-6mu as shown.}",
    pdfUrl: "/images/2024213sf.png",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine an equation expressing } z^2 \\text{\\;\\mkern-6mu in terms of } y^2\\text{.}",
        marks: 1,
        solution: "",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{State the value of } \\;\\displaystyle\\frac{dy}{dt}\\text{.}",
        marks: 1,
        solution: "",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Use your results from Questions 13a) and 13b) to determine the rate at which } z \\text{\\;\\mkern-6mu is increasing with respect to time when the drone is 20 metres above point } A\\text{.}",
        marks: 3,
        solution: "",
        explanation: ""
      }
    ],
    solution: '',
    explanation: '',
    videoUrl: "",
    solved: false,
    solutionImage: "/images/2024213ss.png"
  }
  
] as const;


