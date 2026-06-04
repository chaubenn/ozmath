import type { Problem } from '../types/problems';

export const specialistPremium: readonly Problem[] = [
  {
    id: 2023401,
    title: "\\text{\\sf 2023 CU Complex Q1}",
    displayTitle: "Complex Numbers",
    tags: ["CU", "Written", "Specialist"],
    type: "written",
    marks: 6,
    displayDesc: "\\text{\\sf Find all values of } z \\text{\\sf that satisfy the equation:} \\\\ z^4 + 4z^3 + 6z^2 + 4z + 1 = 0",
    equation: "",
    parts: [
      { id: 'a', question: "\\text{\\sf Show that if } z \\text{\\sf is a solution, then } \\frac{1}{z} \\text{\\sf is also a solution.}", marks: 2, solution: "\\text{\\sf Multiply equation by } z^{-4} \\text{\\sf to get } 1 + 4z^{-1} + 6z^{-2} + 4z^{-3} + z^{-4} = 0", explanation: "Let w = 1/z, then w^4 + 4w^3 + 6w^2 + 4w + 1 = 0" },
      { id: 'b', question: "\\text{\\sf Find all solutions to the equation.}", marks: 4, solution: "z = -2 \\pm \\sqrt{3} \\pm i", explanation: "Use the fact that z + 1/z = -2 to solve" }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: ''
  }
] as const;


