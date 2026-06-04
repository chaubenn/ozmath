// Define types inline
type Choice = { id: string; text?: string; imageUrl?: string };
type Part = { 
  id: string; 
  question: string; 
  marks: number; 
  solution: string; 
  explanation?: string 
};
import type { Problem } from '@/types/problems';

export const methodsProblems: Problem[] = [
  {
    id: 2024101,
    title: "\\text{2024 TF Q1}",
    displayTitle: "Integration of Power Function",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Determine } \\displaystyle \\int x^4 dx",
    choices: [
      { id: 'A', text: '4x^3 + c' },
      { id: 'B', text: '5x^5 + c' },
      { id: 'C', text: '\\displaystyle \\frac{1}{3}x^3 + c' },
      { id: 'D', text: '\\displaystyle \\frac{1}{5}x^5 + c' }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024102,
    title: "\\text{2024 TF Q2}",
    displayTitle: "Differentiation of Exponential Function",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Determine } \\displaystyle \\frac{dy}{dx} \\text{\\;\\mkern-6mu for the function } y = e^{\\sin(x)}",
    choices: [
      { id: 'A', text: '\\cos(x) e^{\\sin(x)}' },
      { id: 'B', text: '\\sin(x) e^{\\cos(x)}' },
      { id: 'C', text: 'e^{\\sin(x)}' },
      { id: 'D', text: 'e^{\\cos(x)}' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024103,
    title: "\\text{2024 TF Q3}",
    displayTitle: "Confidence Intervals and Margin of Error",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{A sample of size } n \\text{\\;\\mkern-6mu can be used to obtain a sample proportion } \\hat{p}\\text{.} \\\\ \\ \\\\ \\text{An approximate margin of error for the population proportion can be obtained using the formula} \\\\ \\ \\\\ \\qquad \\qquad E = \\displaystyle z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}} \\\\ \\ \\\\ \\text{If the level of confidence is increased from 95\\% to 99\\%, then}",
    choices: [
      { id: 'A', text: '\\text{the associated } z\\text{-value would decrease, so } E \\text{\\;\\mkern-6mu would increase.}' },
      { id: 'B', text: '\\text{the associated } z\\text{-value would increase, so } E \\text{\\;\\mkern-6mu would increase.}' },
      { id: 'C', text: '\\text{the associated } z\\text{-value would decrease, so } E \\text{\\;\\mkern-6mu would decrease.}' },
      { id: 'D', text: '\\text{the associated } z\\text{-value would increase, so } E \\text{\\;\\mkern-6mu would decrease.}' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024104,
    title: "\\text{2024 TF Q4}",
    displayTitle: "Logarithmic Simplification",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Simplify } y = 2\\ln(e^x)",
    choices: [
      { id: 'A', text: 'y = 2x' },
      { id: 'B', text: 'y = 2^x' },
      { id: 'C', text: 'y = \\displaystyle \\frac{2}{x}' },
      { id: 'D', text: 'y = x^2' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024105,
    title: "\\text{2024 TF Q5}",
    displayTitle: "Definite Integral of Cosine Function",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Determine } \\displaystyle \\int_a^b 2\\cos(x)\\,dx\\text{, where } a = \\frac{\\pi}{3} \\text{\\;\\mkern-6mu and } b = \\frac{\\pi}{2}",
    choices: [
      { id: 'A', text: '1 - \\displaystyle \\frac{\\sqrt{3}}{2}' },
      { id: 'B', text: '\\displaystyle \\frac{\\sqrt{3}}{2} - 1' },
      { id: 'C', text: '2 - \\sqrt{3}' },
      { id: 'D', text: '\\sqrt{3} - 2' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024106,
    title: "\\text{2024 TF Q6}",
    displayTitle: "Product Rule Differentiation",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Differentiate } y = \\ln(x)\\cos(x) \\text{\\;\\mkern-6mu with respect to } x\\text{.}",
    choices: [
      { id: 'A', text: '\\displaystyle \\frac{\\cos(x)}{x}' },
      { id: 'B', text: '\\displaystyle -\\frac{\\sin(x)}{x}' },
      { id: 'C', text: '\\displaystyle \\frac{\\cos(x)}{x} + \\ln(x)\\sin(x)' },
      { id: 'D', text: '\\displaystyle \\frac{\\cos(x)}{x} - \\ln(x)\\sin(x)' }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024107,
    title: "\\text{2024 TF Q7}",
    displayTitle: "Uniform Distribution and Sample Mean",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Twenty families are selected to participate in a lifestyle study related to family size.} \\\\ \\text{The number of children in these families is uniformly distributed as shown.} \\\\ \\ \\\\ \\text{A random sample of five families is chosen from this group, without replacement.} \\\\ \\text{A possible mean number of children in the sample is}",
    choices: [
      { id: 'A', text: '5.0' },
      { id: 'B', text: '2.0' },
      { id: 'C', text: '1.0' },
      { id: 'D', text: '0.0' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    pdfUrl: "/images/2024107.png",
    solved: false
  },
  {
    id: 2024108,
    title: "\\text{2024 TF Q8}",
    displayTitle: "Second Derivative Graph Analysis",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{The graph of } f(x) \\text{\\;\\mkern-6mu is shown.} \\\\ \\ \\\\ \\text{Identify the graph of the second derivative } f''(x)\\text{.}",
    choices: [
      { id: 'A', imageUrl: '/images/2024108a.png' },
      { id: 'B', imageUrl: '/images/2024108b.png' },
      { id: 'C', imageUrl: '/images/2024108c.png' },
      { id: 'D', imageUrl: '/images/2024108d.png' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    pdfUrl: "/images/2024108.png",
    solved: false
  },
  {
    id: 2024109,
    title: "\\text{2024 TF Q9}",
    displayTitle: "Rate of Change of Temperature",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{At a certain location, the temperature (°C) can be modelled by the function } \\\\ \\ \\\\ \\qquad \\qquad T = \\displaystyle 5\\sin\\left(\\frac{\\pi}{12}x\\right) + 23\\text{, where } x \\text{\\;\\mkern-6mu is the number of hours after sunrise.} \\\\ \\ \\\\ \\text{Determine the rate of change of temperature (°C/hour) when } x = 4",
    choices: [
      { id: 'A', text: '\\displaystyle \\frac{5\\pi}{48}' },
      { id: 'B', text: '\\displaystyle \\frac{5\\pi}{24}' },
      { id: 'C', text: '\\displaystyle \\frac{5\\pi\\sqrt{3}}{24}' },
      { id: 'D', text: '\\displaystyle \\frac{5\\pi\\sqrt{3}}{6}' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024110,
    title: "\\text{2024 TF Q10}",
    displayTitle: "Logarithm Properties",
    tags: ["TF", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Given that } \\log_{10} 6 = 0.778\\text{, determine the value of } \\log_{10} 600",
    choices: [
      { id: 'A', text: '77.800' },
      { id: 'B', text: '10.778' },
      { id: 'C', text: '2.778' },
      { id: 'D', text: '1.556' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024111,
    title: "\\text{2024 TF Q11}",
    displayTitle: "Second Derivative and Rate of Change Analysis",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{Respond in the area provided}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the second derivative of } y = x^3 - 3x^2\\text{.}",
        marks: 2,
        solution: "The final answer is 6x - 6, award one mark for the correct first derivative 3x^2 - 6x",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Use your result from Question 11a to calculate the value of the second derivative when } x = -1\\text{.}",
        marks: 1,
        solution: "-12",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Determine the } x\\text{- and } y\\text{-coordinates of the point on the graph of } y = x^3 - 3x^2 \\text{\\;\\mkern-6mu for which the rate of change of the first derivative is zero.}",
        marks: 3,
        solution: "The final answer is (1, -2), award one mark setting the second derivative equal to zero, one mark for the correct x-coordinate 1 and one mark for the correct y-coordinate -2",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024111s.png',
    explanation: ''
  },
  {
    id: 2024112,
    title: "\\text{2024 TF Q12}",
    displayTitle: "Probability of Spinning Game",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{Each day over a three-day long weekend, a family spins a pointer on a circular board to decide whether they will spend the day at the beach or bushwalking. The circular board consists of three equal sections.}",
    pdfUrl: "/images/2024112f.png",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the probability that the family will spend all three days bushwalking.}",
        marks: 1,
        solution: "The final answer is 1/27",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Determine the following binomial probabilities, expressed as fully simplified fractions.} \\\\ \\ \\\\ \\text{i. Exactly two days will be spent at the beach.}",
        marks: 2,
        solution: "The final answer is 12/27 or 4/9. 1 mark for \binom{3}{2}\cdot \binom{2}{3}^2\cdot \binom{1}{3}.",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{ii. Fewer than three days will be spent at the beach.}",
        marks: 3,
        solution: "The final answer is 19/27. 1 mark for required method 1-P(X=3), 1 mark for \binom{3}{3}\cdot \binom{2}{3}^2\cdot \binom{1}{3}^0",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024112s.png',
    explanation: ''
  },
  {
    id: 2024113,
    title: "\\text{2024 TF Q13}",
    displayTitle: "Integration and Derivative Applications",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{Respond in the area provided}",
    parts: [
      {
        id: 'a',
        question: "F(x) = \\displaystyle\\int \\left(4e^{2x} + \\sin(2x)\\right) dx\\text{. Use integration to determine } F(x)\\text{, if } F(0) = 5\\text{.}",
        marks: 3,
        solution: "The final answer is F\left(x\right)=2e^{2x}-\frac{1}{2}\cos \left(2x\right)+\frac{7}{2}. 1 mark for integrating exponential term \frac{4e^{2x}}{2}, 1 mark for integrating trigonometric term -\frac{1}{2}\cos \left(2x\right) and 1 mark for finding c = 3.5 or 7/2",
        explanation: "- 1 mark for correctly integrating 4e^{2x} to get 2e^{2x}\n- 1 mark for correctly integrating sin(2x) to get -\\frac{1}{2}cos(2x)\n- 1 mark for using the initial condition F(0) = 5 to find the constant of integration"
      },
      {
        id: 'b',
        question: "\\text{If}\\; \\displaystyle \\frac{dy}{dx} = \\left(\\frac{3x^7 - 2x}{x^4}\\right)^2\\text{, determine } y\\text{.}",
        marks: 3,
        solution: "The final answer is \frac{9}{7}x^7-12x-\frac{4}{5}x^{-5}+c. 1 mark for correctly expanding squared bracket \left(3x^3\right)^2-2\cdot 3x^3\cdot \frac{2}{x^3}+\left(\frac{2}{x^3}\right)^2, 1 mark for simplifying shared bracket into separate terms 9x^6-12+4x^{-6}, 1 mark for final answer.",
        explanation: "- 1 mark for expanding the squared expression correctly\n- 1 mark for simplifying to integrable form\n- 1 mark for correct integration of all terms"
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: '',
    solutionImage: "/images/2024113Ms.png"
  },
  {
    id: 2024114,
    title: "\\text{2024 TF Q14}",
    displayTitle: "Distribution of Sample Proportions",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 5,
    equation: "\\text{At a particular game at a local sporting venue, 60\\% of spectators support the home team and the remainder support the away team.} \\\\ \\ \\\\ \\text{A researcher asked six groups of 10 spectators which team they supported. Each spectator was recorded as either H (supports home team) or A (supports away team). The results were:} \\\\ \\ \\\\ \\begin{array}{ll} \\text{Group 1:} & \\text{H A H H H A H H H H} \\\\ \\text{Group 2:} & \\text{A A H A A H A A A A} \\\\ \\text{Group 3:} & \\text{H A A H H A A A H H} \\\\ \\text{Group 4:} & \\text{H H H H H A H H H H} \\\\ \\text{Group 5:} & \\text{A A H H A H H A H A} \\\\ \\text{Group 6:} & \\text{A H A A A A A H A A} \\end{array}",
    parts: [
      {
        id: 'a',
        question: "\\text{The researcher would like to see the distribution of the sample proportions of home team supporters obtained by entering the information into a column graph. The sample proportion for group 1 is 0.8.} \\\\ \\ \\\\ \\text{List the sample proportions for the remaining five groups. For each unique sample proportion, state:} \\\\ \\ \\\\ \\text{• The sample proportion value} \\\\ \\text{• The frequency (number of groups with that proportion)}",
        marks: 3,
        solution: "1 mark for each: Sample proportion 0.2, frequency = 2 (Groups 2 and 6). Sample proportion 0.5, frequency = 2 (Groups 3 and 5). Sample proportion 0.9, frequency = 1 (Group 4).",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{If the researcher had interviewed more groups, each containing 100 spectators, describe two ways the distribution of the resulting sample proportions would be expected to differ from the distribution shown in Question 14a).}",
        marks: 2,
        solution: "Two ways, one mark for each valid way: 1. The distribution would be more centered around 0.6 (the true population proportion, less variability), 2. The spread/variability would be smaller (narrower distribution), more symmetrical. accept answers close to these. ",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024114M.png',
    explanation: ''
  },
  {
    id: 2024115,
    title: "\\text{2024 TF Q15}",
    displayTitle: "Confidence Interval and Sample Size",
    tags: ["TF", "2024", "Written"],
    type: "written",
    marks: 4,
    equation: "\\text{A survey was conducted to understand whether people support a new policy.} \\\\ \\ \\\\ \\text{Using a z-score of 2, the approximate confidence interval for the population proportion of people who support the policy was calculated as } \\displaystyle\\left(\\frac{3}{10}, \\frac{7}{10}\\right).",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the margin of error.}",
        marks: 1,
        solution: "Award 1 mark for correctly determining the margin of error E = \\frac{1}{5} or 0.2 or equivalent.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Determine the number of people surveyed.}",
        marks: 3,
        solution: "the final answer (award full marks)is 25. Award 1 mark for determining the value of the sample proportion \\hat{p} = \\frac{1}{2}. Award 1 mark for substituting \\hat{p} and z-score into the confidence interval formula to get \frac{1}{2}+2\sqrt{\frac{\frac{1}{2}\left(1-\frac{1}{2}\right)}{n}}. Award 1 mark for determining the number of people surveyed n = 25.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024115M.png',
    explanation: ''
  },
  {
    id: 2024116,
    title: "\\text{2024 TF Q16}",
    displayTitle: "Logarithmic Function with Asymptote",
    tags: ["TF", "2024", "Written"],
    type: "written",
    marks: 4,
    equation: "\\text{The graph is of the form } y = \\log_a(x + b)\\text{. A point on the graph (4, 3) is labelled. The line } x = -4 \\text{\\;\\mkern-6mu is an asymptote.} \\\\ \\ \\\\ \\text{There is a point } P(x_P, y_P) \\text{\\;\\mkern-6mu on the graph where } y_P \\text{\\;\\mkern-6mu is twice the value of the } y\\text{-intercept of the curve.}",
    pdfUrl: "/images/2024116f.png",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the value of } x_P.",
        marks: 4,
        solution: "The final answer (reward full marks)is x_P = 12 (accept xp, xP, x-p, x-P). Award 1 mark for correctly determining the value of b = 4 in the equation. Award 1 mark for determining the value of a = 2 in the equation. Award 1 mark for determining the y-coordinate of point P, y_P = 4. Award 1 mark for determining the x-coordinate of point P, x_P = 12.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024116s.png',
    explanation: ''
  },
  {
    id: 2024117,
    title: "\\text{2024 TF Q17}",
    displayTitle: "Exponential Growth of Community Group",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 3,
    equation: "\\text{A community group that uses social media created a new post on the internet on a day when they had 1000 members. The rate of change in their number of members (members/day) is given by } f'(t) = 3e^{0.5t}\\text{, where } t \\text{\\;\\mkern-6mu represents days after the new post.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the time it will take for the community group to achieve seven times the initial number of members. Express your answer in the form } a\\ln(b).",
        marks: 3,
        solution: "The final answer (award full marks) is 2\\ln(1001) days. Award 1 mark for correctly using the initial conditions to determine the increase of 6000 members. Award 1 mark for correctly determining the integral 6e^{0.5t}. Award 1 mark for determining the number of days required m = 2\\ln(1001).",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024117s.png',
    explanation: ''
  },
  {
    id: 2024118,
    title: "\\text{2024 TF Q18}",
    displayTitle: "Storage Container Height Problem",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 5,
    equation: "\\text{The diagram shows some dimensions of a large storage container that is a rectangular prism. The angle ABC is 60°.} \\\\ \\ \\\\ \\text{A person requires a container that is at least 4 metres in height.}",
    pdfUrl: "/images/2024118f.png",
    parts: [
      {
        id: 'a',
        question: "\\text{Make a justified decision about whether this storage container meets the person's requirements.}",
        marks: 5,
        solution: "The final answer (award full marks) is that the container does not meet the person's requirements. Award 1 mark for correctly expressing BC in terms of height: BC = \\sqrt{16 + h^2}. Award 1 mark for correctly expressing AC in terms of height: AC = \\sqrt{9 + h^2}. Award 1 mark for determining an expression for the height of the container: h = \\sqrt{20}. 1 mark for the height of the container root(20) is greater than the 4m required, 1 mark Award 1 mark for deciding if the container meets the requirements.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024118s.png',
    explanation: ''
  },
  {
    id: 2024119,
    title: "\\text{2024 TF Q19}",
    displayTitle: "Glacier Movement and Geological Study",
    tags: ["TF", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{A permanent ice glacier is in a valley in New Zealand.} \\\\ \\ \\\\ \\text{Due to the temperature changes of the seasons each year, the glacier expands for six months and recedes for six months. The changing distance of a point on the front edge of the glacier to a car park can be modelled by a sine function.} \\\\ \\ \\\\ \\text{During the colder months, when the glacier expands, the front edge of the glacier moves to within 270 m of the car park. However, in the warmer months, when the glacier recedes, the front edge moves to a maximum distance of 280 m away from the car park.} \\\\ \\ \\\\ \\text{The erosion effects of the glacier on the ground are of most interest to geologists when the absolute value of the acceleration of the front edge is greater than } \\displaystyle\\frac{5\\pi^2\\sqrt{3}}{72} \\text{ metres/month}^2\\text{. During these times, a team of geologists sets up a camp site nearby to perform field work. Whenever the acceleration is less than this, the geologists leave camp.} \\\\ \\ \\\\ \\text{The following claim is made.} \\\\ \\ \\\\ \\text{'The geologists will spend a total of between seven and eight months at the camp site each calendar year.'}",
    parts: [
      {
        id: 'a',
        question: "\\text{Evaluate the reasonableness of this claim.}",
        marks: 6,
        solution: "The final answer (award full marks) is that the claim is not reasonable. Award 1 mark for correctly determining the sine function: g(t) = 5\\sin(\\frac{\\pi}{6}t) + 275. Award 1 mark for determining the velocity g'(t) = \\frac{5\\pi}{6}\\cos(\\frac{\\pi}{6}t). Award 1 mark for determining the acceleration: g''(t) = -\\frac{5\\pi^2}{36}\\sin(\\frac{\\pi}{6}t). Award 1 mark for determining a period of time in a year where the acceleration is greater than the value given (2 month period between months 8-10 and 2 month period between months 2-4). Award 1 mark for determining the sum of the two possible time periods when acceleration is greater than the absolute value given (4 months total). Award 1 mark for deciding that the claim is not reasonable.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024119s.png',
    explanation: ''
  },
  {
    id: 2024201,
    title: "\\text{2024 TA Q1}",
    displayTitle: "Mean of Binomial Distribution",
    tags: ["TA", "2024", "MC"],
    model: "basic",
    type: "multiple-choice",
    equation: "\\text{The probability of hitting a target in a particular binomial experiment is 0.72} \\\\ \\ \\\\ \\text{Determine the mean of the number of hits if this experiment is repeated eight times.}",
    choices: [
      { id: 'A', text: '1.61' },
      { id: 'B', text: '2.24' },
      { id: 'C', text: '5.76' },
      { id: 'D', text: '7.28' }
    ],
    solution: "C",
    explanation: "For a binomial distribution, the mean μ = np where n is the number of trials and p is the probability of success. Here, n = 8 and p = 0.72, so μ = 8 × 0.72 = 5.76",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024202,
    title: "\\text{2024 TA Q2}",
    displayTitle: "Expected Value of Continuous Random Variable",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Calculate the expected value of a continuous random variable } X \\text{\\;\\mkern-6mu with the probability density function} \\\\ \\ \\\\ \\qquad \\qquad \\rho(x) = \\begin{cases} \\displaystyle\\frac{1}{4}x^2, & 0 \\leq x \\leq \\sqrt{12} \\\\ 0, & \\text{otherwise} \\end{cases}",
    choices: [
      { id: 'A', text: '1.72' },
      { id: 'B', text: '1.15' },
      { id: 'C', text: '1.00' },
      { id: 'D', text: '0.11' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024203,
    title: "\\text{2024 TA Q3}",
    displayTitle: "Integration with Initial Condition",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{The derivative of the function } f(x) \\text{\\;\\mkern-6mu is given by } f'(x) = \\sin(2x)\\text{. It is known that } f\\displaystyle\\left(\\frac{\\pi}{2}\\right) = 4. \\\\ \\ \\\\ \\text{Determine } f(x).",
    choices: [
      { id: 'A', text: '-\\cos(2x) + 3' },
      { id: 'B', text: '\\cos(2x) + 5' },
      { id: 'C', text: '-\\displaystyle\\frac{1}{2}\\cos(2x) + 3.5' },
      { id: 'D', text: '\\displaystyle\\frac{1}{2}\\cos(2x) + 4.5' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024204,
    title: "\\text{2024 TA Q4}",
    displayTitle: "Bernoulli Distribution Variance",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Consider the Bernoulli distribution where the outcomes for rolling a six-sided die are a four and not rolling a four.} \\\\ \\ \\\\ \\text{Determine the variance of the resulting Bernoulli distribution in this scenario.}",
    choices: [
      { id: 'A', text: '0.027' },
      { id: 'B', text: '0.138' },
      { id: 'C', text: '0.16' },
      { id: 'D', text: '0.83' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024205,
    title: "\\text{2024 TA Q5}",
    displayTitle: "Normal Distribution of Kookaburra Mass",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{The mass (g) of adult kookaburras in a certain region is normally distributed with a mean of 300 g and a standard deviation of 13 g. Select the correct statement about the mass of adult kookaburras.}",
    choices: [
      { id: 'A', text: '34\\% \\text{\\;\\mkern-6mu are between 287 g and 313 g}' },
      { id: 'B', text: '68\\% \\text{\\;\\mkern-6mu are between 274 g and 326 g}' },
      { id: 'C', text: '95\\% \\text{\\;\\mkern-6mu are between 261 g and 326 g}' },
      { id: 'D', text: '99.7\\% \\text{\\;\\mkern-6mu are between 261 g and 339 g}' }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024206,
    title: "\\text{2024 TA Q6}",
    displayTitle: "Product Rule Differentiation",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Determine the derivative of } y = 2x\\cos(3x)",
    choices: [
      { id: 'A', text: '2\\cos(3x) - 6x\\sin(3x)' },
      { id: 'B', text: '2\\cos(3x) + 6x\\sin(3x)' },
      { id: 'C', text: '-6\\sin(3x)' },
      { id: 'D', text: '-2\\sin(3x)' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024207,
    title: "\\text{2024 TA Q7}",
    displayTitle: "Triangle Angle Determination",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Identify the possible values for } a \\text{\\;\\mkern-6mu in the triangle.}",
    pdfUrl: "/images/2024207f.png",
    choices: [
      { id: 'A', text: '13.5° \\text{ or } 126.5°' },
      { id: 'B', text: '53.5° \\text{ or } 126.5°' },
      { id: 'C', text: '53.5° \\text{ or } 86.5°' },
      { id: 'D', text: '13.5° \\text{ or } 86.5°' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024208,
    title: "\\text{2024 TA Q8}",
    displayTitle: "Area Between Curve and x-axis",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{Calculate the total enclosed area between the graph of } y = x^2 - x - 6 \\text{\\;\\mkern-6mu and the } x\\text{-axis from } x = 1 \\text{\\;\\mkern-6mu to } x = 5",
    choices: [
      { id: 'A', text: '5.33' },
      { id: 'B', text: '7.33' },
      { id: 'C', text: '12.67' },
      { id: 'D', text: '20.00' }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024209,
    title: "\\text{2024 TA Q9}",
    displayTitle: "Critical Point Identification",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{It is known that } f'(x) = 0 \\text{ and } f''(x) < 0 \\text{ for one of the labelled points on the graph of } f(x). \\\\ \\ \\\\ \\text{Which point matches this description?}",
    pdfUrl: "/images/2024209f.png",
    choices: [
      { id: 'A', text: 'P' },
      { id: 'B', text: 'Q' },
      { id: 'C', text: 'R' },
      { id: 'D', text: 'S' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024210,
    title: "\\text{2024 TA Q10}",
    displayTitle: "Change in Displacement",
    tags: ["TA", "2024", "MC"],
    type: "multiple-choice",
    equation: "\\text{The velocity (ms}^{-1}\\text{) at time } t \\text{\\;\\mkern-6mu (s) of an object is given by } v(t) = 0.4t^2 + 3t \\text{\\;\\mkern-6mu for } t \\geq 0. \\\\ \\ \\\\ \\text{The change in displacement (m) of the object from four to five seconds is}",
    choices: [
      { id: 'A', text: '15.43' },
      { id: 'B', text: '21.63' },
      { id: 'C', text: '32.53' },
      { id: 'D', text: '54.17' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2024211,
    title: "\\text{2024 TA Q11}",
    displayTitle: "Trapezoidal Rule Application",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 4,
    equation: "\\text{State the trapezoidal rule and use it with six strips to determine an approximate value of the definite integral for the curve of } f(x) = 4(x-3)^2 \\text{\\;\\mkern-6mu from } x = 0 \\text{\\;\\mkern-6mu to } x = 3\\text{. Show all substitutions made into the rule.}",
    parts: [
      {
        id: 'a',
        question: "",
        marks: 4,
        solution: "The final answer (award full marks) is 36.5 units (accept 36.5 or equivalent values). 1 mark for correctly determining rectangle width of 1/2, 1 mark for stating trapezoidal rule A = 1/2*w[f(x_0)+2f(x_1)+2f(x_2)+...+f(xn)], 1 mark for substituting appropriate values into trapezoidal rule, and 1 mark for determining correct approximate value 36.5.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024211s.png',
    explanation: ''
  },
  {
    id: 2024212,
    title: "\\text{2024 TA Q12}",
    displayTitle: "Earthquake Magnitude Comparison",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 5,
    equation: "\\text{The magnitude of an earthquake can be modelled by the logarithmic equation } M_A = \\log_{10}\\left(\\frac{I_A}{I_0}\\right)\\text{\\;\\mkern-6mu where } M_A \\text{\\;\\mkern-6mu is the magnitude at a location A, } I_A \\text{\\;\\mkern-6mu is the intensity of the earthquake at location A and } I_0 \\text{\\;\\mkern-6mu is a constant.} \\\\ \\ \\\\ \\text{An earthquake at location P had a magnitude of 5.2.} \\\\ \\text{A different earthquake at location Q had a magnitude of 3.5.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine an equation involving logarithms that expresses the difference in magnitudes between the earthquakes at locations P and Q.}",
        marks: 1,
        solution: "Award 1 mark for correctly determining an equation involving the difference in magnitudes: M_P - M_Q = \\log_{10}\\left(\\frac{I_P}{I_0}\\right) - \\log_{10}\\left(\\frac{I_Q}{I_0}\\right)",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{How many times more intense was the earthquake at location P than the earthquake at location Q?}",
        marks: 4,
        solution: "The final answer (award full marks) is 50.1187. Award 1 mark for determining a simplified logarithmic equation: M_P - M_Q = \\log_{10}\\left(\\frac{I_P}{I_Q}\\right). Award 1 mark for stating an equation with intensities made the subject (converting log to index form): \\frac{I_P}{I_Q} = 10^{M_P - M_Q}. Award 1 mark for substituting the given magnitude values appropriately: \\frac{I_P}{I_Q} = 10^{1.7}. Award 1 mark for determining that the earthquake at location P is 50.1187 times more intense than at location Q.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024212s.png',
    explanation: ''
  },
  {
    id: 2024213,
    title: "\\text{2024 TA Q13}",
    displayTitle: "Termite Population Model",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 8,
    equation: "\\text{The number of termites in a particular nest can be modelled by } N(t) = \\displaystyle\\frac{A}{2 + e^{-t}}\\text{, where } A \\text{\\;\\mkern-6mu is a constant and } t \\text{\\;\\mkern-6mu represents time (months) since the nest first became a visible mound above ground level.} \\\\ \\ \\\\ \\text{It is estimated that when the mound first became visible, the population was } 3 \\times 10^5 \\text{\\;\\mkern-6mu termites.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the value of } A\\text{.}",
        marks: 1,
        solution: "The final answer is A = 9 × 10^5.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Determine the number of termites in the nest half a year after the mound became visible.}",
        marks: 2,
        solution: "The final answer (reward full marks) is 449,443 termites. Award 1 mark for correctly determining t = 6, award 1 mark for the final answer.",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Determine the time in months after the mound became visible for the initial population to increase by 130,000 termites. Express the time as a decimal.}",
        marks: 2,
        solution: "The final answer (reward full marks) is 2.3749 months. Award 1 mark for determining the required number of termites 430000, award 1 mark for the final answer.",
        explanation: ""
      },
      {
        id: 'd',
        question: "\\text{Develop a formula for the rate of change in the number of termites at any time after the mound became visible. Express your formula as a fraction.}",
        marks: 2,
        solution: "The final answer (reward full marks) is \frac{dN}{dt}=\frac{\left(9\cdot 10^5\right)}{e^t\left(2+e^{-t}\right)^2}. Award 1 mark for application of the chain rule \frac{dN}{dt}=-\left(9\cdot 10^5\right)\left(2+e^{-t}\right)\cdot -e^{-t}, award 1 mark for the final answer.",
        explanation: ""
      },
      {
        id: 'e',
        question: "\\text{Determine the rate of change in the number of termites five months after the mound became visible.}",
        marks: 1,
        solution: "The final answer is 1506 termites/month.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024213s.png',
    explanation: ''
  },
  {
    id: 2024214,
    title: "\\text{2024 TA Q14}",
    displayTitle: "Football Training Kick Height Model",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{A football coach offered a 12-day intensive training clinic. During the clinic, the height that each player could kick a football was monitored.} \\\\ \\ \\\\ \\text{One player's kick heights could be modelled by } H(t) = \\log_{10}(10t + 10) + 5, \\; 0 \\leq t \\leq 12\\text{, where } H(t) \\text{\\;\\mkern-6mu is vertical height (m) and } t \\text{\\;\\mkern-6mu is the time (days) spent in training.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Determine the initial height that the player could kick the ball.}",
        marks: 1,
        solution: "The final answer is 6.",
        explanation: ""
      },
      {
        id: 'b',
        question: "\\text{Determine the training time needed for the player to be able to kick the ball to a height of 7 m.}",
        marks: 1,
        solution: "The final answer is 9.",
        explanation: ""
      },
      {
        id: 'c',
        question: "\\text{Determine the overall improvement in kick height achieved by completing the clinic.}",
        marks: 2,
        solution: "The final answer (reward full marks) is 1.1139. Award 1 mark for correctly determining the kick height at the end of the course (7.1139) metres at t = 12, award 1 mark for determining the overall kick height improvement.",
        explanation: ""
      },
      {
        id: 'd',
        question: "\\text{Determine the rate of change in kick height when } t = 1.5 \\text{\\;\\mkern-6mu days.}",
        marks: 1,
        solution: "The final answer is 0.17372.",
        explanation: ""
      },
      {
        id: 'e',
        question: "\\text{Determine the training time (as a decimal) when the rate of change in kick height is 0.09 m/day.}",
        marks: 1,
        solution: "The final answer is 3.82549 days. accept without 'days'.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024214s.png',
    explanation: ''
  },
  {
    id: 2024215,
    title: "\\text{2024 TA Q15}",
    displayTitle: "Extremely Tall Classification Across Countries",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 4,
    equation: "\\text{The term 'extremely tall' is used to describe any person whose height is three standard deviations or more above the mean height of the population.} \\\\ \\ \\\\ \\text{A person who just qualifies as extremely tall in a country where heights are normally distributed with a mean height of 180 cm and a standard deviation of 10 cm travels to another country. The person discovers they are taller than exactly 90\\% of the destination country's population.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Assuming that the standard deviation of both countries is the same, determine the minimum height required to be considered extremely tall in the destination country.}",
        marks: 4,
        solution: "The final answer (award full marks) is 227.1845 cm or 227.18 cm. Award 1 mark for correctly determining the cut-off for extremely tall in the original country (210 cm). Award 1 mark for correctly determining the z-score for a 90% area (1.28155). Award 1 mark for determining the mean height of the destination country (197.1845 cm). Award 1 mark for the final answer.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024215s.png',
    explanation: ''
  },
  {
    id: 2024216,
    title: "\\text{2024 TA Q16}",
    displayTitle: "Council Meeting Proposal Decision",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 4,
    equation: "\\text{At council meetings in a particular town, new proposals are only discussed if more than 80\\% of the community are in favour of the proposal.} \\\\ \\ \\\\ \\text{To discover community opinion on a new bus route proposal, the council conducted several surveys, each with a sample size of 120. The distribution of the sample proportions from the surveys had a standard deviation of 0.04.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Make a justified decision as to whether the new bus route proposal would be discussed at a council meeting.}",
        marks: 4,
        solution: "The final answer (award full marks) is that the bus route proposal would not be discussed at a council meeting. Award 1 mark for correctly substituting the given information into the standard deviation formula for sample proportion 0.04=\sqrt{\frac{p\left(1-p\right)}{120}}. Award 1 mark for determining a possible value for the population proportion (0.25921 or 26%). Award 1 mark for determining a second possible population proportion value (0.7408 or 74%). Award 1 mark for making a justified decision regarding the proposal.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024216s.png',
    explanation: ''
  },
  {
    id: 2024217,
    title: "\\text{2024 TA Q17}",
    displayTitle: "Expected Number of Boxes with Bruised Fruit",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 3,
    equation: "\\text{At a particular orchard, 3\\% of fruit is bruised during picking. After picking, the fruit is packed into boxes, each containing four pieces of fruit.} \\\\ \\ \\\\ \\text{A grocery shop orders 140 boxes of fruit to sell to their customers.} \\\\ \\ \\\\ \\text{Determine the expected number of boxes that will contain bruised fruit.}",
    parts: [
      {
        id: 'a',
        question: "",
        marks: 3,
        solution: "The final answer (reward full marks) is 16 boxes. Method 1: Award 1 mark for correctly determining the probability of bruised fruit in one box (0.11471). Award 1 mark for determining the expected (mean) number of boxes with some bruised fruit as a decimal (16.0594). Award 1 mark for determining the number of boxes with some bruised fruit as a whole number. Method 2: Award 1 mark for correctly determining the probability of no bruised fruit in a box (0.88529). Award 1 mark for determining the expected (mean) number of boxes with no bruised fruit as a decimal (123.9406). Award 1 mark for determining the number of boxes with some bruised fruit as a whole number.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024217s.png',
    explanation: ''
  },
  {
    id: 2024218,
    title: "\\text{2024 TA Q18}",
    displayTitle: "Motion Sensor Average Velocity",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 5,
    equation: "\\text{An object experiencing straight-line motion along a path has an acceleration (ms}^{-2}\\text{) defined by the function } a(t) = 3\\sin(2t) \\text{\\;\\mkern-6mu where } t \\text{\\;\\mkern-6mu is time (s) since the object begins moving, } t \\geq 0. \\\\ \\ \\\\ \\text{When } t = 0\\text{, both displacement and velocity are zero.} \\\\ \\ \\\\ \\text{On the path is a motion sensor that is able to detect motion up to 2 metres away.} \\\\ \\ \\\\ \\text{The object passes directly by the motion sensor when } t = 3. \\\\ \\ \\\\ \\text{Determine the average velocity of the object while it moves through the range of the sensor.}",
    parts: [
      {
        id: 'a',
        question: "",
        marks: 5,
        solution: "The final answer (reward full marks) is 1.378 m/s. Award 1 mark for correctly determining the velocity formula v(t) = -\\frac{3}{2}\\cos(2t) + \\frac{3}{2}. Award 1 mark for determining the displacement formula d(t) = -\\frac{3}{4}\\sin(2t) + \\frac{3}{2}t. Award 1 mark for determining the object displacement when t = 3 (4.70956 m). Award 1 mark for determining the time when the object is within sensor range (2.90296 sec). Award 1 mark for determining the average velocity (final answer).",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024218s.png',
    explanation: ''
  },
  {
    id: 2024219,
    title: "\\text{2024 TA Q19}",
    displayTitle: "E-scooter Speed Fines Analysis",
    tags: ["TA", "2024", "Written"],
    model: "basic",
    type: "written",
    marks: 6,
    equation: "\\text{The normal distribution probability density function is} \\\\ \\ \\\\ p(x) = \\displaystyle\\frac{1}{\\sigma\\sqrt{2\\pi}} e^{\\displaystyle-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}\\text{, with the parameters mean, } \\mu\\text{, and standard deviation, } \\sigma. \\\\ \\ \\\\ \\text{The speeds of electric scooter (e-scooter) riders on a particular section of a bike path are approximately normally distributed with a mean of 18 km/h. It is known that } p(10) = 0.0135. \\\\ \\ \\\\ \\text{The speed limit for e-scooters on this section of bike path is 23 km/h.} \\\\ \\ \\\\ \\text{A speed camera is set up and records the speeds of 75 e-scooter riders. Every rider travelling faster than the speed limit is given a \\$143 fine. Before setting up the speed camera, the following suggestion was made.} \\\\ \\ \\\\ \\qquad \\text{'The total of the fines expected to be issued will be more than \\$1500.'}",
    parts: [
      {
        id: 'a',
        question: "\\text{Evaluate the reasonableness of this suggestion.}",
        marks: 6,
        solution: "The final answer (reward full marks) is that the suggestion is not reasonable. Award 1 mark for correctly substituting the known information, x = 10 and p(10) = 0.0135, into the given normal distribution formula 0.0135=\frac{1}{\sigma \sqrt{2\pi }}e^{-\frac{1}{2}\left(\frac{10-18}{\sigma }\right)^2}. Award 1 mark for determining a possible value for the standard deviation (σ = 4.0002, reject 28.4020). Award 1 mark for determining the proportion of riders above 23 km/h (0.10566). Award 1 mark for determining the number of riders above 23 km/h (7.9245). Award 1 mark for determining the expected total fines ($1133.20). Award 1 mark for providing appropriate statement of reasonableness.",
        explanation: ""
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    solutionImage: '/images/2024219s.png',
    explanation: ''
  },
  {
    id: 2023101,
    title: "\\text{2023 TF Q1}",
    displayTitle: "Exponential and Logarithmic Equivalence",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    equation: "\\displaystyle e^{\\ln(x)}\\ \\text{\\sf is equivalent to}",
    choices: [
      { id: 'A', text: '0' },
      { id: 'B', text: '1' },
      { id: 'C', text: 'x' },
      { id: 'D', text: '\\displaystyle \\frac{1}{x}' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "https://stream.mux.com/nyVCKCspUbcTv00h68c4C0001MS5xEzl2pmdKM200VWNGts.m3u8",
    solved: false
  },
  {
    id: 2023102,
    title: "\\text{2023 TF Q2}",
    displayTitle: "Derivative of Exponential Function",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf If } f(x) = e^{6-2x}\\text{\\sf , determine the value of } f' (2)",
    equation: "\\text{If } f(x) = e^{6-2x}\\text{, determine the value of } f' (2)",
    choices: [
      { id: 'A', text: 'e^2' },
      { id: 'B', text: '2e^2' },
      { id: 'C', text: '-e^2' },
      { id: 'D', text: '-2e^2' }
    ],
    solution: "D",
    explanation: "Let's solve this step by step:\n1. First, recall the chain rule: if f(x) = e^{g(x)}, then f'(x) = e^{g(x)} · g'(x)\n2. In this case, g(x) = 6-2x, so g'(x) = -2\n3. Therefore, f'(x) = e^{6-2x} · (-2)\n4. To find f'(2), substitute x = 2:\n   f'(2) = e^{6-2(2)} · (-2)\n   = e^{6-4} · (-2)\n   = e^2 · (-2)\n   = -2e^2",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023103,
    title: "\\text{2023 TF Q3}",
    displayTitle: "Binomial Distribution in Button Selection",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf A bag contains 10 buttons of the same shape and size in different colours: 5 blue, 3 green and 2 red. If 3 buttons are} \\\\ \\text{\\sf randomly drawn from the bag, which probability can be calculated using the binomial distribution?}",
    equation: "\\text{A bag contains 10 buttons of the same shape and size in different colours: 5 blue, 3 green and 2 red. If 3 buttons are randomly drawn from the bag, which probability can be calculated using the binomial distribution?}",
    choices: [
      { id: 'A', text: '\\text{ P(3 green) with replacement}' },
      { id: 'B', text: '\\text{ P(3 blue) without replacement}' },
      { id: 'C', text: '\\text{ P(2 green and 1 red) with replacement}' },
      { id: 'D', text: '\\text{ P(2 red and 1 blue) without replacement}' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023104,
    title: "\\text{2023 TF Q4}",
    displayTitle: "Integration of Gradient Function",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf If the gradient of the function } f(x) \\text{\\;\\sf is given by } \\displaystyle \\frac{20}{x^3}\\text{\\sf , then } f(x) \\text{\\;\\sf is equal to}",
    equation: "\\text{If the gradient of the function } f(x) \\text{\\;\\mkern-6mu is given by } \\displaystyle \\frac{20}{x^3}\\text{, then } f(x) \\text{\\;\\mkern-6mu is equal to}",
    choices: [
      { id: 'A', text: '\\displaystyle -\\frac{60}{x^4}+c' },
      { id: 'B', text: '\\displaystyle -\\frac{5}{x^4}+c' },
      { id: 'C', text: '\\displaystyle -\\frac{10}{x^2}+c' },
      { id: 'D', text: '\\displaystyle -\\frac{40}{x^2}+c' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023105,
    title: "\\text{2023 TF Q5}",
    displayTitle: "Definite Integral of Rational Function",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf Determine } \\displaystyle\\int_1^3 \\frac{1}{2x} \\, dx",
    equation: "\\text{Determine } \\displaystyle\\int_1^3 \\frac{1}{2x} \\, dx",
    choices: [
      { id: 'A', text: '\\displaystyle \\frac{1}{2} \\ln 6' },
      { id: 'B', text: '\\displaystyle \\frac{1}{2} \\ln 5' },
      { id: 'C', text: '\\displaystyle \\frac{1}{2} \\ln 4' },
      { id: 'D', text: '\\displaystyle \\frac{1}{2} \\ln 3' }
    ],
    solution: "D",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023106,
    title: "\\text{2023 TF Q6}",
    displayTitle: "Limit Evaluation Strategy",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf Substitutions for } h \\text{\\;\\sf are used to estimate the limit of } \\displaystyle \\, \\frac{h^4-1}{h} \\text{\\, as } h \\to 0\\text{\\sf . Which sequence is the most appropriate?}",
    equation: "\\text{Substitutions for } h \\text{\\;\\mkern-6mu are used to estimate the limit of } \\displaystyle \\, \\frac{h^4-1}{h} \\text{\\, as } h \\to 0\\text{\\;\\mkern-6mu . Which sequence is the most appropriate?}",
    choices: [
      { id: 'A', text: '-4, -2, -1, -0.5, -0.25, -0.125 \\ldots' },
      { id: 'B', text: '-0.05, -0.1, -0.2, -0.4, -0.8 \\ldots' },
      { id: 'C', text: '2, 1, 0, -1, -2, -3 \\ldots' },
      { id: 'D', text: '1, 2, 3, 4, 5, 6 \\ldots' }
    ],
    solution: "A",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023107,
    title: "\\text{2023 TF Q7}",
    displayTitle: "Mean of Continuous Random Variable",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf Determine the mean of the continuous random variable } X \\text{\\;\\sf with the probability density function:} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad  f(x) = \\begin{cases} \\frac{1}{8}x, & 0 \\leq x \\leq 4 \\\\ 0, & \\text{otherwise} \\end{cases}",
    equation: "\\text{Determine the mean of the continuous random variable } X \\text{\\;\\mkern-6mu with the probability density function:} \\\\ \\ \\\\ \\qquad \\qquad  f(x) = \\begin{cases} \\frac{1}{8}x, & 0 \\leq x \\leq 4 \\\\ 0, & \\text{otherwise} \\end{cases}",
    choices: [
      { id: 'A', text: '\\displaystyle \\frac{1}{8}' },
      { id: 'B', text: '\\displaystyle \\frac{3}{8}' },
      { id: 'C', text: '\\displaystyle \\frac{1}{2}' },
      { id: 'D', text: '\\displaystyle \\frac{8}{3}' }
    ],
    solution: "D",
    explanation: "Let's solve this step by step:\n1. For a continuous random variable, the mean is calculated using: μ = ∫xf(x)dx\n2. In this case, we need to calculate: μ = ∫₀⁴ x·(1/8)x dx\n3. This gives us: μ = (1/8)∫₀⁴ x² dx\n4. Integrating: μ = (1/8)[x³/3]₀⁴\n5. Evaluating: μ = (1/8)(64/3 - 0)\n6. Simplifying: μ = 8/3",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023108,
    title: "\\text{2023 TF Q8}",
    displayTitle: "Sample Size Estimation for Population Proportion",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf A sample of size } n \\text{\\;\\sf was used to estimate a population proportion. An approximate margin of error of 3\\% was} \\\\ \\text{\\sf calculated using } z = 1.96\\text{\\sf . Given the sample proportion was 0.6, determine } n\\text{\\sf .}",
    equation: "\\text{A sample of size } n \\text{\\;\\mkern-6mu was used to estimate a population proportion. An approximate margin of error of 3\\% was calculated using } z = 1.96\\text{. Given the sample proportion was 0.6, determine } n\\text{.}",
    choices: [
      { id: 'A', text: '\\displaystyle n = \\frac{\\left(\\frac{0.03}{1.96}\\right)^2}{0.24}' },
      { id: 'B', text: '\\displaystyle n = \\frac{0.24}{\\left(\\frac{0.03}{1.96}\\right)^2}' },
      { id: 'C', text: '\\displaystyle n = \\frac{\\left(\\frac{0.03}{1.96}\\right)^2}{2.4}' },
      { id: 'D', text: '\\displaystyle n = \\frac{2.4}{\\left(\\frac{0.03}{1.96}\\right)^2}' }
    ],
    solution: "B",
    explanation: "Let's solve this step by step:\n1. The margin of error formula is: E = z√(p(1-p)/n)\n2. Given: E = 0.03, z = 1.96, p = 0.6\n3. Substitute into formula: 0.03 = 1.96√(0.6(0.4)/n)\n4. Square both sides: (0.03)² = (1.96)²(0.24/n)\n5. Solve for n: n = 0.24/((0.03/1.96)²)\n6. Therefore, option B is correct",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023109,
    title: "\\text{2023 TF Q9}",
    displayTitle: "Definite Integral of Trigonometric Function",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf Determine } \\displaystyle \\int_0^3 \\pi \\sin\\left(\\frac{\\pi}{3}x\\right)dx",
    equation: "\\text{Determine } \\displaystyle \\int_0^3 \\pi \\sin\\left(\\frac{\\pi}{3}x\\right)dx",
    choices: [
      { id: 'A', text: '3' },
      { id: 'B', text: '6' },
      { id: 'C', text: '-3' },
      { id: 'D', text: '-6' }
    ],
    solution: "B",
    explanation: "",
    videoUrl: "",
    solved: false
  },
  {
    id: 2023110,
    title: "\\text{2023 TF Q10}",
    displayTitle: "Probability Density Function Calculation",
    tags: ["TF", "2023", "MC"],
    type: "multiple-choice",
    displayDesc: "\\text{\\sf The continuous random variable } Y \\text{\\,\\sf has the probability density function} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad f(y) = \\begin{cases} 1+y, & 0 \\leq y \\leq \\sqrt{5}-1 \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ \\ \\\\ \\text{\\sf Determine } P(0 \\leq y \\leq \\frac{1}{2})",
    equation: "\\text{The continuous random variable } Y \\text{\\;\\mkern-6mu has the probability density function} \\\\ \\ \\\\ \\qquad \\qquad f(y) = \\begin{cases} 1+y, & 0 \\leq y \\leq \\sqrt{5}-1 \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ \\ \\\\ \\text{Determine } P(0 \\leq y \\leq \\frac{1}{2})",
    choices: [
      { id: 'A', text: '\\displaystyle \\frac{1}{5}' },
      { id: 'B', text: '\\displaystyle \\frac{3}{8}' },
      { id: 'C', text: '\\displaystyle \\frac{5}{8}' },
      { id: 'D', text: '\\displaystyle \\frac{3}{4}' }
    ],
    solution: "C",
    explanation: "",
    videoUrl: "",
    solved: false
    },
    { id: 2023111,
    title: "\\text{2023 TF Q11}",
    displayTitle: "Bernoulli Distribution Statistics",
    tags: ["TF", "2023", "Written"],
    model: "basic",
    type: "written",
    marks: 4,
    displayDesc: "\\text{\\sf Two random samples (A and B) were obtained using two different Bernoulli experiments. Each Bernoulli} \\\\ \\text{\\sf trial in the random samples was recorded as 1 (for success) or 0 (for failure). The results are shown.} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\begin{array}{|c|c|c|c|c|c|c|c|c|c|c|} \\hline A & 1 & 1 & 1 & 1 & 0 & 1 & 1 & 0 & 1 & 1 \\\\ \\hline B & 0 & 0 & 1 & 1 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ \\hline \\end{array} \\\\ \\ \\\\ \\text{\\sf In sample A, for each trial the mean is 0.8 and the variance is 0.16.}",
    equation: "\\text{Two random samples (A and B) were obtained using two different Bernoulli experiments. Each Bernoulli trial in the random samples was recorded as 1 (for success) or 0 (for failure). The results are shown.} \\\\ \\ \\\\ \\qquad \\qquad \\begin{array}{|c|c|c|c|c|c|c|c|c|c|c|} \\hline A & 1 & 1 & 1 & 1 & 0 & 1 & 1 & 0 & 1 & 1 \\\\ \\hline B & 0 & 0 & 1 & 1 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ \\hline \\end{array} \\\\ \\ \\\\ \\text{In sample A, for each trial the mean is 0.8 and the variance is 0.16.}",
    parts: [
      {
        id: 'a',
        question: "\\text{Use the sample B results to determine the mean and variance for each trial in sample B.}",
        marks: 2,
        solution: "1 mark for correct Mean = 0.5, 1 mark for correct Variance = 0.25. accept fractions such as 1/2 and 1/4 etc.",
        explanation: "- 1 mark for determining correct mean (0.5) \n - 1 mark for determining correct variance (0.25)"
      },
      {
        id: 'b',
        question: "\\text{Compare the variability about the means of samples A and B.}",
        marks: 2,
        solution: "- 1 mark for identifying that sample B has larger variance \n - 1 mark for explaining that larger variance indicates larger variability",
        explanation: "- 1 mark for identifying that sample B has larger variance \n - 1 mark for explaining that larger variance indicates larger variability"
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: '',
    solutionImage: "/images/2023111s.png"
  },
    {
    id: 2023112,
    title: "\\text{2023 TF Q12}",
    displayTitle: "Area of Garden Bed",
    tags: ["TF", "2023", "Written"],
    model: "basic",
    type: "written",
    marks: 4,
    displayDesc: "\\text{\\sf The region bounded by the x-axis and the curve of } f(x) = x(4-x) \\text{\\;\\sf represents the plan of a garden bed.} \\\\ \\text{\\sf All measurements are in metres.}",
    equation: "\\text{The region bounded by the x-axis and the curve of } f(x) = x(4-x) \\text{\\;\\mkern-6mu represents the plan of a garden bed.} \\\\ \\ \\\\ \\text{All measurements are in metres.}",
    pdfUrl: "/images/garden-plot.jpg", 
    parts: [
      {
        id: 'a',
        question: "\\text{Estimate the area of the garden bed using sums of the form } \\displaystyle \\sum_i f(x_i)\\delta x_i \\text{, where } x_1 = 1, \\, x_2 = 2, \\, x_3 = 3 \\text{\\;\\mkern-6mu and } x_4 = 4.",
        marks: 1,
        solution: "1 mark for correct estimation (10)",
        explanation: "- 1 mark for correct estimation (10)"
      }, 
      {
        id: 'b',
        question: "\\text{Use a definite integral to determine the area of the garden bed.}",
        marks: 3,
        solution: "the final answer is 10 and two thirds. - 1 mark for correctly stating definite integral required \int _0^4x\left(4-x\right)\ dx\ \n - 1 mark for determining the integration of the function \frac{1}{3}x^3+2x^2\ within bounds 4 and 0 \n",
        explanation: "- 1 mark for correctly stating definite integral required \n - 1 mark for determining the integration of the function \n- 1 mark for calculating the area under the curve by integration"
      }
    ],
    videoUrl: "",
    solved: false,
    solution: '',
    explanation: '',
    solutionImage: "/images/2023112s.png"
  },
{
  id: 2023113,
  title: "\\text{2023 TF Q13}",
  displayTitle: "Binomial Distribution in Flight Delays",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 5,
  displayDesc: "\\text{\\sf At a certain airport, the departure of one in five international flights is delayed every day. The status of } \\\\ \\text{\\sf any flight is independent of other flights.} \\\\ \\ \\\\ \\text{\\sf One international flight is selected at random each day for three days. Each selection is recorded as} \\\\ \\text{\\sf either 'delayed' or 'not delayed'.}",
  equation: "\\text{At a certain airport, the departure of one in five international flights is delayed every day. The status of any flight is independent of other flights.} \\\\ \\ \\\\ \\text{One international flight is selected at random each day for three days. Each selection is recorded as either 'delayed' or 'not delayed'.}",
  parts: [
    {
      id: 'a',
      question: "\\text{State two conditions that make this context suitable for modelling using a binomial random variable.}",
      marks: 2,
      solution: "1 mark for one correct condition for binomial probability, 1 mark for correctly stating a second condition for binomial probability. Both conditions must be relevant to the problem, i.e. there are only two outcomes, and each outcomes do not change in probabiity throughout trials.",
      explanation: "- 1 mark for one correct binomial condition \n - 1 mark for another correct condition"
    }, 
    {
      id: 'b',
      question: "\\text{Calculate the probability that at least two of the selected flights were delayed.}",
      marks: 3,
      solution: "1 mark for the correct number of trials AND probability that a flight is delayed (n = 3, p = 1/5), 1 mark for determining the correct method (x = 2 or x = 3). OR: total 3 marks for getting the stating the correct probability: 13/125",
      explanation: "- 1 mark for correctly determining the number of trials and the probability of a flight being delayed (n = 3, p = 1/5) \n - 1 mark for determining a suitable method to solve the problem e.g. finding P(X = 2 or X = 3) \n - 1 mark for calculating the correct probability (13/125)"
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023113s.png"
}, {
  id: 2023114,
  title: "\\text{2023 TF Q14}",
  displayTitle: "Bacterial Growth Rate",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 6,
  displayDesc: "\\text{\\sf The rate of change in the number of bacteria in a science experiment is represented by } \\displaystyle \\frac{dP}{dt} = e^{2t}, \\, t \\geq 0, \\\\ \\text{\\sf where } t \\text{\\;\\sf represents time (hours) since the experiment started and } P \\text{\\,\\sf represents the number of bacteria} \\\\ \\text{\\sf present (thousands). Initially there are 60,000 bacteria present, i.e. } P(0) = 60.",
  equation: "\\text{The rate of change in the number of bacteria in a science experiment is represented by } \\displaystyle \\frac{dP}{dt} = e^{2t}, \\, t \\geq 0, \\text{\\;\\mkern-6mu where } t \\text{\\;\\mkern-6mu represents time (hours) since the experiment started and } P \\text{\\;\\mkern-6mu represents the number of bacteria present (thousands). Initially there are 60,000 bacteria present, i.e. } P(0) = 60.",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the equation for } P(t).",
      marks: 2,
      solution: "the final answer is P\left(t\right)\ =\ \frac{1}{2}e^{2t}+59.5. 1 mark for correct integral 1/2 * e^2t + c, 1 mark for the value of c = 59.5. OR 2 marks for correct equation 1/2 * e^2t + 59.5",
      explanation: "- 1 mark for correctly setting up and integrating the differential equation \n - 1 mark for solving for C using the initial condition P(0) = 60."
    },
    {
      id: 'b',
      question: "\\text{Determine the change in the number of bacteria during the third hour. Express your answer in terms of } e.",
      marks: 2,
      solution: "the final answer is \frac{1}{2}e^6-\frac{1}{2}e^4. 1 mark for identifying the method P(3) - P(2) and 1 mark for the final answer \frac{1}{2}e^6-\frac{1}{2}e^4.",
      explanation: ""
    },
    {
      id: 'c',
      question: "\\text{Determine how long it will take for the number of bacteria to double after starting the experiment.}",
      marks: 2,
      solution: "the final answer is 1/2 ln(121). 1 mark for determining the doubled population 60 * 2 = 120 and 1 mark for the correct time 1/2 ln(121).",
      explanation: ""    
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023114s.png"
}, {
  id: 2023115,
  title: "\\text{2023 TF Q15}",
  displayTitle: "Water Balloon Game Probability",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf In a certain game, players throw one water balloon at a target. There is a one in four chance of hitting the target.}",
  equation: "\\text{In a certain game, players throw one water balloon at a target. There is a one in four chance of hitting the target.}",
  parts: [
    {
      id: 'a',
      question: "\\text{State the probabilities of all possible outcomes for one throw at the target.}",
      marks: 2,
      solution: "1 mark for P(hit) = 1/4 and 1 mark for P(miss) = 3/4",
      explanation: "- 1 mark for correctly stating \\displaystyle P(H) \n - 1 mark for \\displaystyle P(M)."
    },
    {
      id: 'b',
      question: "\\text{Let } H \\text{\\;\\mkern-6mu be the discrete random variable for hitting the target. Determine the mean and variance of } H \\text{\\;\\mkern-6mu when 20 players throw a balloon.}",
      marks: 2,
      solution: "1 mark for mean = 5 and 1 mark for variance = 15/4 or 3(3/4)",
      explanation: "- 1 mark for correctly calculating \\displaystyle \\mu \n - 1 mark for \\displaystyle \\sigma^2."
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023115s.png"
},
{
  id: 2023116,
  title: "\\text{2023 TF Q16}",
  displayTitle: "Exponential Equation Solving",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 5,
  equation: "\\text{Solve for } x \\text{\\;\\mkern-6mu in the equation: } \\displaystyle 4 + 7e^{-2x} = 3e^{2x}",
  parts: [
    {
      id: 'a',
      marks: 5,
      question: "",
      solution: "the final answer is 1/2*ln(7/3), accept equivalent answers. 1 mark for removing negative index in equation, 1 mark for rearranginng equation to zero, 1 mark for factorising equation, 1 mark for rejecting non-feasible e^2x = -1 solution and 1 mark for correct solution 1/2 ln(7/3)",
      explanation: "- 2 marks for correct substitution \\displaystyle y = e^x \n - 2 marks for solving quadratic \\displaystyle y^2 - 5y + 6 = 0 \n - 1 mark for finding \\displaystyle x = \\ln(2), \\ln(3).",
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023116s.png"
},
{
  id: 2023117,
  title: "\\text{2023 TF Q17}",
  displayTitle: "Chemical Absorption Rate Analysis",
  tags: ["TF", "2023", "Written"],
  type: "written",
  marks: 6,
  displayDesc: "\\text{\\sf A chemical is added to the water in a swimming pool at 10:00 am to prevent algae. The amount of chemical} \\\\ \\text {\\sf absorbed into the water over time } t \\text{\\;\\sf (hours) is represented by } \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\displaystyle A(t) = 20t e^{-t}, \\quad 0 \\le t \\le 1\\frac{2}{3} \\\\ \\ \\\\ \\text{\\sf Determine  the time of day when the rate of absorption of the chemical is at its maximum. Use calculus} \\\\ \\text{\\sf techniques to verify that your time corresponds to a maximum rate.}",
  equation: "\\text{A chemical is added to the water in a swimming pool at 10:00 am to prevent algae. The amount of chemical absorbed into the water over time } t \\text{\\;\\mkern-6mu (hours) is represented by } \\\\ \\ \\\\ \\qquad \\qquad \\displaystyle A(t) = 20t e^{-t}, \\quad 0 \\le t \\le 1\\frac{2}{3} \\\\ \\ \\\\ \\text{Determine  the time of day when the rate of absorption of the chemical is at its maximum. Use calculus techniques to verify that your time corresponds to a maximum rate.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the time of day when the rate of absorption is at its maximum. Use calculus to verify.}",
      marks: 6,
      solution: "The final answer is 10:50am. 1 mark for correctly determining the first derivative 20t\ -\ 12t^2, 1 mark for determining the second derivative 20 - 24t, 1 mark for equating the second derivative to zero, 1 mark for ddetermining the time when the second derivative is equal to zero, 1 mark for using a calculus test to confirm the time corresponds to a maximum, such as finding the third derivative -24 and 1 mark for the final answer (if the user just inputs 10:50am, reward full marks)",
      explanation: "- 2 marks for finding \\displaystyle \\frac{dA}{dt} \n - 2 marks for solving \\displaystyle t = 1 \n - 2 marks for verifying maximum using \\displaystyle \\frac{d^2A}{dt^2}."
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023117s.png"
}, {
  id: 2023118,
  title: "\\text{2023 TF Q18}",
  displayTitle: "Ferris Wheel Acceleration Claim",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf A person enters the lowest carriage of a miniature Ferris wheel with a six-metre diameter. The bottom} \\\\ \\text{\\sf carriage is one metre off the ground. When top speed is reached, it takes three seconds for a carriage to} \\\\ \\text{\\sf travel from the lowest to the highest point of the ride. It is claimed that:} \\\\ \\ \\\\ \\text{\\sf ``The vertical motion of the Ferris wheel produces a maximum vertical acceleration on each rider} \\\\ \\text{\\sf that is more than half the acceleration of free fall.''} \\\\ \\ \\\\ \\text{\\sf Free fall occurs when gravity is the only force acting, resulting in an acceleration of 9.8 ms}^{-2}",
  equation: "\\text{A person enters the lowest carriage of a miniature Ferris wheel with a six-metre diameter. The bottom carriage is one metre off the ground. When top speed is reached, it takes three seconds for a carriage to travel from the lowest to the highest point of the ride. It is claimed that:} \\\\ \\ \\\\ \\text{''The vertical motion of the Ferris wheel produces a maximum vertical acceleration on each rider that is more than half the acceleration of free fall.''} \\\\ \\ \\\\ \\text{Free fall occurs when gravity is the only force acting, resulting in an acceleration of} 9.8ms^{-2}",
  parts: [
    {
      id: 'a',
      question: "\\text{Evaluate the reasonableness of the claim.}",
      marks: 4,
      solution: "the final answer is that the claim is not reasonable. 1 mark for recognising that the motion models a cosine graph, 1 mark for determining the model for the vertical position of a carriage on the ferris wheel, -3cos(t*pi/3) + 4, 1 mark for dettermining the aproximation of the max acceleration produced based on second derivative of the equation (amplitutde of the second derivative), pi^2 / 3 equals almost 3, and 1 mark for stating not reasonable.",
      explanation: "- 1 mark for finding angular velocity \\( \\omega \\) \n - 1 mark for calculating maximum vertical acceleration \\( a_{\\text{max}} \\) \n - 1 mark for comparing \\( a_{\\text{max}} \\) to half of \\( 9.8 \\text{ m/s}^2 \\) \n - 1 mark for concluding the claim is reasonable."
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023118s.png"
}
, {
  id: 2023119,
  title: "\\text{2023 TF Q19}",
  displayTitle: "Shop Customer Analysis with Logarithmic Models",
  tags: ["TF", "2023", "Written"],
  model: "basic",
  type: "written",
  marks: 7,
  displayDesc: "\\text{\\sf Jaxon and Shari each own a shop and have recorded the number of customers entering their shop on} \\\\ \\text{\\sf two consecutive days.} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\begin{array}{|l|c|c|} \\hline & \\text{\\sf Day 1} & \\text{\\sf Day 2} \\\\ \\hline \\text{\\sf Jaxon's customers} & 40 & 30 \\\\ \\hline \\text{\\sf Shari's customers} & 10 & 20 \\\\ \\hline \\text{\\sf Total} & 50 & 50 \\\\ \\hline \\end{array} \\\\ \\ \\\\ \\text{\\sf The number of daily customers for each shop can be modelled by the equation } y = A \\ln(Bx)\\text{\\sf , where } x \\text{\\;\\sf is} \\\\ \\text{\\sf the day and } y \\text{\\;\\sf is the number of customers. The constants } A \\text{\\;\\sf and } B \\text{\\;\\sf are different for each shop.}",
equation: "\\text{Jaxon and Shari each own a shop and have recorded the number of customers entering their shop on two consecutive days.} \\\\ \\ \\\\ \\qquad \\qquad \\begin{array}{|l|c|c|} \\hline & \\text{\\sf Day 1} & \\text{Day 2} \\\\ \\hline \\text{Jaxon's customers} & 40 & 30 \\\\ \\hline \\text{Shari's customers} & 10 & 20 \\\\ \\hline \\text{Total} & 50 & 50 \\\\ \\hline \\end{array} \\\\ \\ \\\\ \\text{The number of daily customers for each shop can be modelled by the equation } y = A \\ln(Bx)\\text{, where } x \\text{\\;\\mkern-6mu is the day and } y \\text{\\;\\mkern-6mu is the number of customers. The constants } A \\text{\\;\\mkern-6mu and } B \\text{\\;\\mkern-6mu are different for each shop.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine algebraically whether the total number of customers for Jaxon and Shari's shops will be the same every day in the future.}",
      marks: 7,
      solution: "the final answer is yes they will be the same everyday in the future. 1 mark for determining A or B for Shari's shop (A = 10/ln2, B = 2), 1 mark for determining the model for Shari's shop (10/ln2)ln(2x), 1 mark for determining A or B for Jaxon's shop (A=-10/ln2, B = ln2^-4), 1 mark for determining the model for Jaxon's shop (-10/ln2)ln(x/16), 1 mark for determining express for total number of daily customers in both shops \left(\frac{10}{\ln 2}\right)\ \ln \left(2x\right)\ +\ \left(\frac{-10}{\ln 2}\right)\ln \left(\frac{x}{16}\right), 1 mark for solving that equation into equalling 50 and 1 mark for the appraisal the sum of models deos result in the same number of customers everday.",
      explanation: "- 2 marks for setting up equations \\( y_J \\) and \\( y_S \\) \n - 2 marks for combining terms into \\( y_T \\) \n - 2 marks for identifying dependencies on \\( x \\) and concluding totals vary \n - 1 mark for a clear justification of the conclusion."
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: "/images/2023119s.png"
},
  {
  id: 2023201,
  title: "\\text{2023 TA Q1}",
  displayTitle: "Derivative of Sine Function",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf If } \\displaystyle f(x) = \\sin(3x)\\text{\\sf , determine the value of } \\displaystyle f'\\left(\\frac{\\pi}{8}\\right)",
  equation: "\\text{If } \\displaystyle f(x) = \\sin(3x)\\text{, determine the value of } \\displaystyle f'\\left(\\frac{\\pi}{8}\\right)",
  choices: [
    { id: 'A', text: '2.772' },
    { id: 'B', text: '1.148' },
    { id: 'C', text: '0.929' },
    { id: 'D', text: '0.383' }
  ],
  solution: "B",
  explanation: "Let's solve this step by step:\n1. If f(x) = sin(3x), then f'(x) = 3cos(3x)\n2. We need to evaluate f'(π/8)\n3. f'(π/8) = 3cos(3π/8)\n4. 3π/8 ≈ 1.178 radians\n5. cos(1.178) ≈ 0.924\n6. 3 × 0.924 ≈ 2.772",
  videoUrl: "",
  solved: false
},
{
  id: 2023202,
  title: "\\text{2023 TA Q2}",
  displayTitle: "Probability of Hitting Bullseye",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The probability of hitting a bullseye on a standard dartboard is 1 in 1250. What is the probability of hitting a} \\\\ \\text{\\sf bullseye exactly once in 10 attempts?}",
  equation: "\\text{The probability of hitting a bullseye on a standard dartboard is 1 in 1250. What is the probability of hitting a sf bullseye exactly once in 10 attempts?}",
  choices: [
    { id: 'A', text: '\\displaystyle \\binom{9}{1}\\left(\\frac{1}{1250}\\right)^1\\times\\left(\\frac{1249}{1250}\\right)^9' },
    { id: 'B', text: '\\displaystyle \\binom{9}{1}\\left(\\frac{1}{1250}\\right)^9\\times\\left(\\frac{1249}{1250}\\right)^1' },
    { id: 'C', text: '\\displaystyle \\binom{10}{1}\\left(\\frac{1}{1250}\\right)^1\\times\\left(\\frac{1249}{1250}\\right)^9' },
    { id: 'D', text: '\\displaystyle \\binom{10}{1}\\left(\\frac{1}{1250}\\right)^9\\times\\left(\\frac{1249}{1250}\\right)^1' }
  ],
  solution: "C",
  explanation: "Let's solve this step by step:\n1. This is a binomial probability problem\n2. We want P(X = 1) where X is the number of successes in 10 trials\n3. Use the formula: P(X = k) = C(n,k) × p^k × (1-p)^(n-k)\n4. Here: n = 10, k = 1, p = 1/1250\n5. Therefore: P(X = 1) = C(10,1) × (1/1250)^1 × (1249/1250)^9",
  videoUrl: "",
  solved: false
}, 
  {
  id: 2023203,
  title: "\\text{2023 TA Q3}",
  displayTitle: "Standard Deviation of Normal Distribution",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf In a certain normal distribution curve, 95\\% of the area lies between the values 50.32 and 113.68.} \\\\ \\text{\\sf The mean of this distribution is 82. Determine the standard deviation.}",
  equation: "\\text{In a certain normal distribution curve, 95\\% of the area lies between the values 50.32 and 113.68. The mean of this distribution is 82. Determine the standard deviation.}",
  choices: [
    { id: 'A', text: '16.16' },
    { id: 'B', text: '21.12' },
    { id: 'C', text: '31.68' },
    { id: 'D', text: '63.36' }
  ],
  solution: "A",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2023204,
  title: "\\text{2023 TA Q4}",
  displayTitle: "Acceleration of Particle",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The displacement (m) of a moving particle is given by } d = e^{0.5t} - 1\\text{\\sf , where } t \\text{\\;\\sf is time (s).} \\\\ \\text{\\sf The acceleration (ms}^{-2}\\text{\\sf ) of the particle when } t = 4 \\text{\\,  is}",
  equation: "\\text{The displacement (m) of a moving particle is given by } d = e^{0.5t} - 1\\text{, where } t \\text{\\;\\mkern-6mu is time (s).} \\\\ \\ \\\\ \\text{ The acceleration (} \\mkern-6mu {ms}^{-2} \\text{ ) of the particle when t = 4 is}",
  choices: [
    { id: 'A', text: '7.3891' },
    { id: 'B', text: '6.3891' },
    { id: 'C', text: '3.6945' },
    { id: 'D', text: '1.8473' }
  ],
  solution: "D",
  explanation: "",
  videoUrl: "",
  solved: false
}, {
  id: 2023205,
  title: "\\text{2023 TA Q5}",
  displayTitle: "Solve Logarithmic Equation",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf Solve} \\; \\displaystyle \\ln(x) + \\ln(3.70) = \\ln(9.25) \\text{\\;\\sf for } x",
  equation: "\\text{Solve} \\displaystyle \\ln(x) + \\ln(3.70) = \\ln(9.25) \\text{\\;\\mkern-6mu for } x",
  choices: [
    { id: 'A', text: '0.92' },
    { id: 'B', text: '1.71' },
    { id: 'C', text: '2.50' },
    { id: 'D', text: '5.55' }
  ],
  solution: "C",
  explanation: "Let's solve this step by step:\n1. Using the properties of logarithms, ln(x) + ln(3.70) = ln(9.25)\n2. ln(x × 3.70) = ln(9.25)\n3. x × 3.70 = 9.25\n4. x = 9.25 ÷ 3.70\n5. x = 2.50",
  videoUrl: "",
  solved: false
},
{
  id: 2023206,
  title: "\\text{2023 TA Q6}",
  displayTitle: "Integral of Rational Function",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf Solve} \\; \\displaystyle \\int_a^{5a} \\frac{1}{x+a}\\,dx\\text{\\sf , where } a \\neq 0 \\text{\\;\\sf is}",
  equation: "\\text{Solve} \\; \\displaystyle \\int_a^{5a} \\frac{1}{x+a}\\,dx\\text{, where } a \\neq 0 \\text{\\;\\mkern-6mu is}",
  choices: [
    { id: 'A', text: '1.7918' },
    { id: 'B', text: '1.6094' },
    { id: 'C', text: '1.3863' },
    { id: 'D', text: '1.0986' }
  ],
  solution: "D",
  explanation: "Let's solve this step by step:\n1. The integral of 1/(x+a) is ln|x+a|\n2. Evaluate from a to 5a:\n   ln|5a+a| - ln|a+a|\n3. = ln|6a| - ln|2a|\n4. = ln(6) - ln(2)\n5. = ln(3) ≈ 1.0986",
  videoUrl: "",
  solved: false
},
{
  id: 2023207,
  title: "\\text{2023 TA Q7}",
  displayTitle: "Sample Size Determination",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The distribution of a certain sample proportion has a mean of 0.70 and a standard deviation of 0.02.} \\\\ \\text{\\sf Determine the sample size.}",
  equation: "\\text{The distribution of a certain sample proportion has a mean of 0.70 and a standard deviation of 0.02.} \\\\ \\ \\\\ \\text{Determine the sample size.}",
  choices: [
    { id: 'A', text: '525' },
    { id: 'B', text: '750' },
    { id: 'C', text: '1750' },
    { id: 'D', text: '2500' }
  ],
  solution: "A",
  explanation: "Let's solve this step by step:\n1. For a sample proportion, σₚ = √(p(1-p)/n)\n2. Given: p = 0.70, σₚ = 0.02\n3. 0.02 = √(0.70(0.30)/n)\n4. 0.0004 = 0.21/n\n5. n = 525",
  videoUrl: "",
  solved: false
}, {
  id: 2023208,
  title: "\\text{2023 TA Q8}",
  displayTitle: "Rate of Change of Koala Population",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The number of koalas in a conservation park is modelled by } N = 15\\ln(7t + 1), \\; t \\geq 1\\text{\\sf , where } t \\text{\\;\\sf represents the} \\\\ \\text{\\sf time (years) since the park opened. There were 20 koalas in the park when it opened.} \\\\ \\ \\\\ \\text{\\sf Determine the approximate rate of change in the number of koalas when } t = 3\\text{\\sf .}",
  equation: "\\text{The number of koalas in a conservation park is modelled by } N = 15\\ln(7t + 1), \\; t \\geq 1\\text{\\sf , where } t \\text{\\;\\mkern-6mu represents the time (years) since the park opened. There were 20 koalas in the park when it opened.} \\\\ \\ \\\\ \\text{Determine the approximate rate of change in the number of koalas when } t = 3\\text{.}",
  choices: [
    { id: 'A', text: '46' },
    { id: 'B', text: '26' },
    { id: 'C', text: '25' },
    { id: 'D', text: '5' }
  ],
  solution: "D",
  explanation: "Let's solve this step by step:\n1. To find rate of change, differentiate N with respect to t\n2. dN/dt = 15 × (1/(7t + 1)) × 7\n3. = 105/(7t + 1)\n4. When t = 3:\n   = 105/(7×3 + 1)\n   = 105/22\n   ≈ 25",
  videoUrl: "",
  solved: false
},
{
  id: 2023209,
  title: "\\text{2023 TA Q9}",
  displayTitle: "Derivative of Exponential Function",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf If } f(x) = e^{3x}(x+1)^2 \\text{\\;\\sf and } f'(x) = ae^{3x}(x+1)\\text{\\sf , determine the expression for } a\\text{\\sf .}",
  equation: "\\text{If } f(x) = e^{3x}(x+1)^2 \\text{\\;\\mkern-6mu and } f'(x) = ae^{3x}(x+1)\\text{, determine the expression for } a\\text{.}",
  choices: [
    { id: 'A', text: '3x + 5' },
    { id: 'B', text: '3x + 3' },
    { id: 'C', text: '5x + 5' },
    { id: 'D', text: '5x + 3' }
  ],
  solution: "A",
  explanation: "Let's solve this step by step:\n1. Use product rule to find f'(x)\n2. f'(x) = e^{3x} × 3(x+1)^2 + e^{3x} × 2(x+1)\n3. = e^{3x}(x+1)(3x + 3 + 2)\n4. = e^{3x}(x+1)(3x + 5)\n5. Therefore a = 3x + 5",
  videoUrl: "",
  solved: false
},
{
  id: 2023210,
  title: "\\text{2023 TA Q10}",
  displayTitle: "Normal Distribution Comparison",
  tags: ["TA", "2023", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf A student is trying to determine which subject they performed best in compared to other students. Results} \\\\ \\text{\\sf from recent tests in four subjects (A to D) are shown. Assume student results in each subject are normally} \\\\ \\text{\\sf distributed.} \\\\ \\text{\\sf In which subject did the student perform best compared to other students?} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\begin{array}{|c|c|c|c|} \\hline & \\text{\\sf Class mean} & \\text{\\sf Class standard} & \\text{\\sf Student's} \\\\ & & \\text{\\sf deviation} & \\text{\\sf result} \\\\ \\hline \\text{\\sf (A)} & 62 & 22 & 77 \\\\ \\hline \\text{\\sf (B)} & 55 & 25 & 74 \\\\ \\hline \\text{\\sf (C)} & 61 & 15 & 70 \\\\ \\hline \\text{\\sf (D)} & 73 & 20 & 82 \\\\ \\hline \\end{array}",
  equation: "\\text{A student is trying to determine which subject they performed best in compared to other students. Results from recent tests in four subjects (A to D) are shown. Assume student results in each subject are normally distributed.} \\\\ \\ \\\\ \\text{In which subject did the student perform best compared to other students?} \\\\ \\ \\\\ \\qquad \\qquad \\begin{array}{|c|c|c|c|} \\hline & \\text{Class mean} & \\text{Class standard} & \\text{Student's} \\\\ & & \\text{deviation} & \\text{result} \\\\ \\hline \\text{(A)} & 62 & 22 & 77 \\\\ \\hline \\text{(B)} & 55 & 25 & 74 \\\\ \\hline \\text{(C)} & 61 & 15 & 70 \\\\ \\hline \\text{(D)} & 73 & 20 & 82 \\\\ \\hline \\end{array}",
  choices: [
    { id: 'A', text: '\\text{A}' },
    { id: 'B', text: '\\text{B}' },
    { id: 'C', text: '\\text{C}' },
    { id: 'D', text: '\\text{D}' }
  ],
  solution: "B",
  explanation: "Let's solve this step by step:\n1. Calculate z-scores for each subject using (x - μ)/σ\n2. Subject A: (77 - 62)/22 = 0.68\n3. Subject B: (74 - 55)/25 = 0.76\n4. Subject C: (70 - 61)/15 = 0.60\n5. Subject D: (82 - 73)/20 = 0.45\n6. Highest z-score indicates best relative performance\n7. Subject A has highest z-score of 0.68",
  videoUrl: "",
  solved: false
}, {
  id: 2023211,
  title: "\\text{2023 TA Q11}",
  displayTitle: "Confidence Interval for Public Transport Usage",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf A researcher found that 17 out of 50 randomly selected people had used public transport in the past week.}",
  equation: "\\text{A researcher found that 17 out of 50 randomly selected people had used public transport in the past week.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the sample proportion of people who had used public transport in the past week.}",
      marks: 1,
      solution: "the final answer is 0.34 or p(hat) = 17/50",
      explanation: "- 1 mark for correctly calculating sample proportion"
    },
    {
      id: 'b',
      question: "\\text{Determine an approximate 95\\% confidence interval for the proportion of people who had used public transport in the past week.}",
      marks: 2,
      solution: "the final answer is 0.20869, 0.47130. 1 mark for correct area (0.5), standard deviation (\sqrt{\frac{0.34\left(1-0.34\right)}{50}}, and mean 0.34 and 1 mark for final answer (0.20869, 0.47130)",
      explanation: "- 1 mark for correct formula and substitution \n - 1 mark for calculating interval correctly"
    },
    {
      id: 'c',
      question: "\\text{Someone claims that: } \\\\ \\ \\\\ \\text{''50\\% of people use public transport each week''} \\\\ \\ \\\\ \\text{Use your answer from Question 11b) to explain whether the data can or cannot support this claim.}",
      marks: 1,
      solution: "final answer should be any valid evaluation that references the users answer from part b (0.20869, 0.47130). Example is From Q11b) we are 95% confident that the proportion of people using public transport is approximately between 21% and 47%. 50% is outside of this range. The claim is not supported. ",
      explanation: "- 1 mark for correct conclusion based on CI"
    }
  ],
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2023211.png",
  solution: '',
  explanation: ''
}, {
  id: 2023212,
  title: "\\text{2023 TA Q12}",
  displayTitle: "Water Level under Bridge",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf The graph shows the water level under a bridge over a 12-hour period.}",
  equation: "\\text{The graph shows the water level under a bridge over a 12-hour period.}",
  pdfUrl: "/images/q12.png",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the equation of the cosine function that models the water level as a function of time after 12:00 am.}",
      marks: 1,
      solution: "final answer is 1.1\cos \left(\frac{\pi }{6}t\right)+7.4",
      explanation: "- 1 mark for correct cosine equation with amplitude, period and vertical shift"
    },
    {
      id: 'b',
      question: "\\text{How long in the 12-hour period shown is the rate of change of water level more than 0.55 metres per hour?}",
      marks: 3,
      solution: "final answer is 1.1512 or 69 minutes. 1 mark for finding derivative -\frac{1.1}{6}\pi \sin \left(\frac{\pi }{6}t\right), 1 mark for finding interval (8.4244, 9.5756), 1 mark for final answer",
      explanation: "- 1 mark for finding derivative \n - 1 mark for setting up inequality \n - 1 mark for solving for time intervals"
    }
  ],
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2023212.png",
  solution: '',
  explanation: ''
}, {
  id: 2023213,
  title: "\\text{2023 TA Q13}",
  displayTitle: "Area of Intersection of Curves",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf The curved lines represent graphs of the equations } y = x^2 - 4x + 8 \\text{\\;\\sf and } y = 10\\cos(x + 10)",
  equation: "\\text{The curved lines represent graphs of the equations } y = x^2 - 4x + 8 \\text{\\;\\mkern-6mu and } y = 10\\cos(x + 10)",
  pdfUrl: "/images/q13.png",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the coordinates of the points of intersection A and B.}",
      marks: 1,
      solution: "final answer is A (1.44140, 4.31203) and B (3.47247, 6.16818)",
      explanation: "- 1 mark for correctly determining both intersection points"
    },
    {
      id: 'b',
      question: "\\text{State an integral expression representing the area enclosed by the two graphs.}",
      marks: 2,
      solution: "final answer is \int _{1.44140}^{3.47247}\left(10\cos \left(x+10\right)-\left(x^2-4x+8\right)\right)dx. 1 mark for stating difference in functions for required area.",
      explanation: "- 1 mark for correct integral setup \n - 1 mark for correct bounds"
    },
    {
      id: 'c',
      question: "\\text{Determine the area enclosed by the two graphs.}",
      marks: 1,
      solution: "final answer is 7.64702",
      explanation: "- 1 mark for correct numerical evaluation"
    }
  ],
  videoUrl: "",
  solutionImage: "/images/2023213.png",
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2023214,
  title: "\\text{2023 TA Q14}",
  displayTitle: "Area of Paddock",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 7,
  displayDesc: "\\text{\\sf A fence divides a paddock into two triangular sections as shown.}",
  equation: "\\text{A fence divides a paddock into two triangular sections as shown.}",
  pdfUrl: "/images/q14.png",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the length of the fence.}",
      marks: 1,
      solution: "the final answer is 831.1528",
      explanation: "- 1 mark for identifying cosine rule \n - 1 mark for correct substitution \n - 1 mark for correct answer"
    },
    {
      id: 'b',
      question: "\\text{Calculate the area of triangular section A.}",
      marks: 1,
      solution: "the final answer is 220232.7922",
      explanation: "- 1 mark for correct area calculation using sine formula"
    },
    {
      id: 'c',
      question: "\\text{Determine the total area of the paddock.}",
      marks: 5,
      solution: "the final answer is 341123.8346. 1 mark for using sin rule \frac{\sin D}{500}=\frac{\sin 110}{831.1528}, 1 mark for finding angle for second triangle 35.5772 degrees, 1 mark for finding the area of the second triangle 120891.0424, 1 mark for final answer.",
      explanation: "- 1 mark for calculating second triangle area \n - 1 mark for adding areas correctly \n - 1 mark for final answer with appropriate units"
    }
  ],
  videoUrl: "",
  solutionImage: "/images/2023214.png",
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2023215,
  title: "\\text{2023 TA Q15}",
  displayTitle: "Derivative of Logarithmic Function",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 4,
  equation: "\\text{Determine the derivative of } f(x) = \\ln x^2 + \\ln(x-5)^3\\text{. Express the derivative as a single fraction in its simplest and factorised form.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: "the final answer is \frac{5\left(x-2\right)}{x\left(x-5\right)}. 1 mark for first derivative, 1 mark for second derivative \frac{2}{x}+\frac{3}{\left(x-5\right)}, 1 mark for combining into single fraction in factored form, 1 mark for final simplified answer.",
  explanation: "- 1 mark for correctly using logarithm properties to simplify \n - 1 mark for finding derivative of ln(x^2) \n - 1 mark for finding derivative of ln(x-5)^3 \n - 1 mark for combining into single fraction in factored form",
    }
  ],
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2023215.png",
  solution: '',
  explanation: ''
}, {
  id: 2023216,
  title: "\\text{2023 TA Q16}",
  displayTitle: "Position of Particle",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 6,
  displayDesc: "\\text{\\sf A particle is moving in a straight line. The velocity (ms}^{-1}\\text{\\sf ) of the particle is given by} \\\\ \\ \\\\ \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\displaystyle v(t) = \\frac{20\\sin(2t)}{6-5\\cos(2t)}, \\; t \\geq 0, \\\\ \\ \\\\ \\text{\\sf where } t \\text{\\;\\sf is time (s) after moving from its initial position.} \\\\ \\text{\\sf The initial position of the particle is +6.0 m from the origin.}",
  equation: "\\text{A particle is moving in a straight line. The velocity (} \\mkern-6mu {ms}^{-1} \\text{) of the particle is given by} \\\\ \\ \\\\ \\qquad \\qquad \\displaystyle v(t) = \\frac{20\\sin(2t)}{6-5\\cos(2t)}, \\; t \\geq 0, \\\\ \\ \\\\ \\text{where } t \\text{\\;\\mkern-6mu is time (s) after moving from its initial position. The initial position of the particle is +6.0 m from the origin.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Use calculus methods to determine an equation for the position of the particle from the origin at any time } t.",
      marks: 3,
      solution: "the final answer is 2\ln \left(6-5\cos \left(2t\right)\right)+6. 1 mark for making the numerator a derivative of the denominator 2\int _{ }^{ }\frac{10\sin \left(2t\right)}{6-5\cos \left(2t\right)}dt, 1 mark for finding position formula 2\ln \left(6-5\cos \left(2t\right)\right)+c, 1 mark for final answer.",
      explanation: "- 1 mark for recognizing need to integrate velocity \n - 1 mark for setting up definite integral correctly \n - 1 mark for including initial position"
    },
    {
      id: 'b',
      question: "\\text{Determine the position of the particle relative to the origin when it first reaches maximum velocity.}",
      marks: 3,
      solution: "the final answer is 7.21227. 1 mark for finding time when velocity is a maximum (0.292843), 1 mark for correct integral \int _0^{0.292843}v\left(t\right)dt, 1 mark for final answer.",
      explanation: "- 1 mark for finding derivative of velocity \n - 1 mark for finding time of maximum velocity \n - 1 mark for calculating position at that time"
    }
  ],
  videoUrl: "",
  solutionImage: "/images/2023216.png",
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2023217,
  title: "\\text{2023 TA Q17}",
  displayTitle: "Loads Supported by Model Bridges",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 5,
  equation: "\\text{Model bridges were constructed for a competition. The models that could support the heaviest loads before collapsing were given awards.} \\\\ \\ \\\\ \\text{The load results of the competition were normally distributed, with a mean of 1.36 kg and a standard deviation of 0.12 kg.} \\\\ \\ \\\\ \\text{Three award categories were used: honours for the top 15\\% of load results; distinction for the next 15\\%; and commendation for the next 15\\%.} \\\\ \\ \\\\ \\text{The model bridge constructed by Finley only just missed out on a commendation. Kirby's model bridge only just qualified for honours. Determine the difference, to the nearest gram, between the loads supported by Finley and Kirby's models.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 5,
      solution: "the final answer is 109 grams. 1 mark for identifying required areas (0.15 and 0.45), 1 mark for determining honours lowest load 1.48437, 1 mark for determining commended lowest load 1.37508, 1 mark for difference in loads 0.10929 and 1 mark for final answer.",
      explanation: "- 1 mark for finding correct z-scores \n - 2 marks for finding Finley's load \n - 1 mark for finding Kirby's load \n - 1 mark for finding difference in grams",
    }
  ],
  videoUrl: "",
  solutionImage: "/images/2023217.png",
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2023218,
  title: "\\text{2023 TA Q18}",
  displayTitle: "Mass of Window",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 5,
  displayDesc: "\\text{\\sf A company makes windows using glass that has a mass of 5.6 kg per square metre. A customer orders an} \\\\ \\text{\\sf unusual window in a partial parabolic shape, as shown.}",
  equation: "\\text{A company makes windows using glass that has a mass of 5.6 kg per square metre. A customer orders an unusual window in a partial parabolic shape, as shown.}",
    parts: [
    {
      id: 'a',
      question: "\\text{Determine the mass of the window.}",
      marks: 5,
      solution: "The final answer is 208.1363. 1 mark for finding area of removed triangle 26.8328, 1 mark for determining parabola equation y\ =\ -\frac{3}{4}\left(x-4\right)^2+12, 1 mark for determining area between parabola and x-axis 64, 1 mark for final answer mass 208.1363, 1 mark for logical working out.",
  explanation: "- 2 marks for setting up correct integral to find area \n - 2 marks for evaluating integral correctly \n - 1 mark for multiplying area by mass per square metre to find total mass",
    }
  ],
  pdfUrl: "/images/q18.png",
  solutionImage: "/images/2023218.png",
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2023219,
  title: "\\text{2023 TA Q19}",
  displayTitle: "Reasonableness of Tree Stump Prediction",
  tags: ["TA", "2023", "Written"],
  type: "written",
  marks: 6,
  equation: "\\text{Over a suitable domain, a hill has a cross-sectional area given by } \\displaystyle \\int h(x)\\,dx = \\frac{a}{b}e^{bx} + c\\text{, where:} \\\\ \\bullet \\; a\\text{,} b \\text{\\;\\mkern-6mu and } c \\text{\\;\\mkern-6mu are constants, } b \\neq 0 \\\\ \\bullet \\; h(x) \\text{\\;\\mkern-6mu represents vertical distance (m), } x \\text{\\;\\mkern-6mu represents horizontal distance (m).} \\\\ \\ \\\\ \\text{It is known that } h(0) = 1.22 \\text{\\;\\sf and } h(40) = 25. \\\\ \\ \\\\ \\text{Where the gradient of the hill is 0.86 there is a tree stump. A second tree stump is located further up the hill. The difference in hill gradient between the two tree stumps is 0.44.} \\\\ \\ \\\\ \\text{A surveyor predicts that the vertical distance separating the two tree stumps is between 7.5 m and 8.5 m. Evaluate the reasonableness of this prediction.}",

  parts: [
    {
      id: 'a',
      question: "",
      solution: "the final answer is the prediction is not reasonable. 1 mark for determining model for hill with constants a and b found h\left(x\right)\ =1.22e^{0.0755x}, 1 mark for differentiating h'\left(x\right)\ =0.09211e^{0.0755x}, 1 mark for finding y coordinate location of the first tree stump where the hill gradient is 0.86 (11.3907), 1 mark for find the y coordinate of the second tree stump 17.2185, 1 mark for determining the vertical distance between the tree stumps 5.8278, 1 mark for final answer",
      explanation: "- 1 mark for finding h(x) by differentiating area function \n - 1 mark for using initial conditions to find a and b \n - 2 marks for finding x-coordinates of stumps \n - 1 mark for calculating vertical distance \n - 1 mark for evaluating reasonableness",
      marks: 6,
    }
  ],
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2023219.png",
  solution: '',
  explanation: ''
}, {
  id: 2022101,
  title: "\\text{2022 TF Q1}",
  displayTitle: "Local Maxima and Minima of Graph",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf Consider the graph of } f'(x) \\text{\\;\\sf for } a \\leq x \\leq b\\text{\\sf .} \\\\ \\text{\\sf Which statement describes all the local maxima and minima of the graph of } f(x) \\text{\\;\\sf over } a \\leq x \\leq b\\text{\\sf ?}",
  equation: "\\text{Consider the graph of } f'(x) \\text{\\;\\mkern-6mu for } a \\leq x \\leq b\\text{\\sf .} \\\\ \\ \\\\ \\text{Which statement describes all the local maxima and minima of the graph of } f(x) \\text{\\;\\mkern-6mu over } a \\leq x \\leq b\\text{\\sf ?}",
  pdfUrl: "/images/q1.png",
  choices: [
    { id: 'A', text: '\\text{one local minimum and one local maximum}' },
    { id: 'B', text: '\\text{one local minimum and two local maxima}' },
    { id: 'C', text: '\\text{one local minimum only}' },
    { id: 'D', text: '\\text{one local maximum only}' }
  ],
  solution: "A",
  explanation: "Let's solve this step by step:\n1. The graph shows f'(x), the derivative of f(x)\n2. Where f'(x) crosses from negative to positive, f(x) has a local minimum\n3. Where f'(x) crosses from positive to negative, f(x) has a local maximum\n4. Looking at the graph:\n   - f'(x) crosses from negative to positive once (at x = 0)\n   - f'(x) never crosses from positive to negative\n5. Therefore, f(x) has one local minimum and no local maxima",
  videoUrl: "",
  solved: false,
}, {
  id: 2022102,
  title: "\\text{2022 TF Q2}",
  displayTitle: "Binomial Random Variable",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf A binomial random variable arises from the number of successes in } n \\text{\\;\\sf independent Bernoulli trials.} \\\\ \\text{\\sf A context } \\sf\\textbf{not} \\text{\\;\\sf suitable for modelling using a binomial random variable is recording the number of}",
  equation: "\\text{A binomial random variable arises from the number of successes in } n \\text{\\;\\mkern-6mu independent Bernoulli trials. A context NOT suitable for modelling using a binomial random variable is recording the number of}",
  choices: [
    { id: 'A', text: '\\text{heads when a coin is tossed 12 times.}' },
    { id: 'B', text: '\\text{left-handed people in a sample of 100 people.}' },
    { id: 'C', text: '\\text{times a player hits a target from 20 shots where each shot is independent of all other shots.}' },
    { id: 'D', text: '\\text{red marbles selected when three marbles are drawn without replacement from a bag containing four} \\\\ \\text{blue and five red marbles.}' }
  ],
  solution: "D",
  explanation: "Let's solve this step by step:\n1. A binomial random variable requires:\n   - Fixed number of trials\n   - Each trial is independent\n   - Only two possible outcomes\n   - Probability remains constant\n2. Option D violates independence because drawing without replacement changes the probability for subsequent draws\n3. All other options satisfy the requirements for a binomial distribution",
  videoUrl: "",
  solved: false
},
{
  id: 2022103,
  title: "\\text{2022 TF Q3}",
  displayTitle: "Area of Curve",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The area between the curve } y = 9-x^2 \\text{\\;\\sf and the } x\\text{-axis is}",
  equation: "\\text{The area between the curve } y = 9-x^2 \\text{\\;\\mkern-6mu and the } x\\text{-axis is}",
  choices: [
    { id: 'A', text: '12 \\; {units}^2' },
    { id: 'B', text: '18 \\; {units}^2' },
    { id: 'C', text: '36 \\; {units}^2' },
    { id: 'D', text: '54 \\; {units}^2' }
  ],
  solution: "C",
  explanation: "Let's solve this step by step:\n1. Find where curve intersects x-axis: 9-x^2 = 0\n   x = ±3\n2. Area = ∫_{-3}^3 (9-x^2) dx\n3. = [9x - x^3/3]_{-3}^3\n4. = (27 - 9) - (-27 - (-9))\n5. = 18 units²",
  videoUrl: "",
  solved: false
},
{
  id: 2022104,
  title: "\\text{2022 TF Q4}",
  displayTitle: "Normal Distribution Probability",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The weekly amount of money a company spends on repairs is normally distributed, with a mean of \\$1200 and} \\\\ \\text{\\sf a standard deviation of \\$100.} \\\\ \\ \\\\ \\text{\\sf Given that } P(Z \\leq -2.5) = 0.0062 \\text{\\;\\sf and } P(Z > 1) = 0.1587\\text{\\sf , where } Z \\text{\\;\\sf is a standard normal random variable,} \\\\ \\text{\\sf determine the probability that the weekly repair costs will be between \\$950 and \\$1300.}",
  equation: "\\text{The weekly amount of money a company spends on repairs is normally distributed, with a mean of \\$1200 and a standard deviation of \\$100.} \\\\ \\ \\\\ \\text{Given that } P(Z \\leq -2.5) = 0.0062 \\text{\\;\\mkern-6mu and } P(Z > 1) = 0.1587\\text{, where } Z \\text{\\;\\mkern-6mu is a standard normal random variable, determine the probability that the weekly repair costs will be between \\$950 and \\$1300.}",
  choices: [
    { id: 'A', text: '0.6525' },
    { id: 'B', text: '0.6587' },
    { id: 'C', text: '0.8351' },
    { id: 'D', text: '0.8413' }
  ],
  solution: "C",
  explanation: "Let's solve this step by step:\n1. Standardize the values:\n   For $950: z = (950-1200)/100 = -2.5\n   For $1300: z = (1300-1200)/100 = 1\n2. Want P(950 < X < 1300) = P(-2.5 < Z < 1)\n3. = P(Z < 1) - P(Z < -2.5)\n4. = (1 - 0.1587) - 0.0062\n5. = 0.8413 - 0.0062\n6. = 0.8413",
  videoUrl: "",
  solved: false
}, {
  id: 2022105,
  title: "\\text{2022 TF Q5}",
  displayTitle: "Normal Distribution Curve",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf Which normal distribution curve best repressents a normal distribution with a mean of 1 and a standard deviation of 0.5?}",
  equation: "\\text{Which normal distribution curve best repressents a normal distribution with a mean of 1 and a standard deviation of 0.5?}",
  pdfUrl: "/images/q5.png",
  choices: [
    { id: 'A', text: '\\text{A}' },
    { id: 'B', text: '\\text{B}' },
    { id: 'C', text: '\\text{C}' },
    { id: 'D', text: '\\text{D}' }
  ],
  solution: "D",
  explanation: "",
  videoUrl: "",
  solved: false
}, {
  id: 2022106,
  title: "\\text{2022 TF Q6}",
  displayTitle: "Graph of Logarithmic Function",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf Which graph represents the function } f(x) = -3-\\ln(x+3)\\text{\\sf ?}",
  equation: "\\text{Which graph represents the function } f(x) = -3-\\ln(x+3)\\text{?}",
  pdfUrl: "/images/q6.png",
  choices: [
    { id: 'A', text: '\\text{A}' },
    { id: 'B', text: '\\text{B}' },
    { id: 'C', text: '\\text{C}' },
    { id: 'D', text: '\\text{D}' }
  ],
  solution: "B",
  explanation: "Let's analyze the function f(x) = -3-ln(x+3):\n1. Domain: x > -3 (since ln(x+3) must be defined)\n2. The function has:\n   - A vertical asymptote at x = -3\n   - No horizontal asymptote\n   - Is always decreasing (derivative is -1/(x+3))\n3. Looking at the graphs, only B matches these characteristics",
  videoUrl: "",
  solved: false
}, {
  id: 2022107,
  title: "\\text{2022 TF Q7}",
  displayTitle: "Area of Shaded Segment",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf A circle with radius } r \\text{\\;\\sf and internal angle } \\theta \\text{\\;\\sf has a shaded segment as shown.} \\\\ \\text{\\sf If } \\theta \\text{\\;\\sf is in radians, the area of the shaded segment is}",
  equation: "\\text{A circle with radius } r \\text{\\;\\mkern-6mu and internal angle } \\theta \\text{\\;\\mkern-6mu has a shaded segment as shown.} \\\\ \\ \\\\ \\text{If } \\theta \\text{\\;\\mkern-6mu is in radians, the area of the shaded segment is}",
  pdfUrl: "/images/q7.png",
  choices: [
    { id: 'A', text: '\\displaystyle \\frac{r^2}{2}\\left(\\frac{\\theta\\pi}{180}-\\sin(\\theta)\\right)' },
    { id: 'B', text: '\\displaystyle \\frac{r^2}{2}\\left(\\theta-\\sin(\\theta)\\right)' },
    { id: 'C', text: '\\displaystyle \\frac{r^2}{4}\\left(\\frac{\\theta\\pi}{90}-1\\right)' },
    { id: 'D', text: '\\displaystyle \\frac{r^2}{2}\\left(\\theta-1\\right)' }
  ],
  solution: "B",
  explanation: "The area of a circular segment is given by:\n1. Area = r²(θ - sin(θ))/2 where θ is in radians\n2. This formula represents:\n   - Area of sector (r²θ/2)\n   - Minus area of triangle (r²sin(θ)/2)\n3. Option B matches this formula exactly",
  videoUrl: "",
  solved: false
}, {
  id: 2022108,
  title: "\\text{2022 TF Q8}",
  displayTitle: "Confidence Interval for Exercise Proportion",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf In a survey, 80 respondents exercised daily, while 120 did not. When calculating the approximate 95\\%} \\\\ \\text{\\sf confidence interval for the proportion of people who exercise daily, the margin of error is}",
  equation: "\\text{In a survey, 80 respondents exercised daily, while 120 did not. When calculating the approximate 95\\% confidence interval for the proportion of people who exercise daily, the margin of error is}",
  choices: [
    { id: 'A', text: '\\displaystyle 1.96\\sqrt{\\frac{0.4(1-0.4)}{200}}' },
    { id: 'B', text: '\\displaystyle 0.95\\sqrt{\\frac{0.4(1-0.4)}{200}}' },
    { id: 'C', text: '\\displaystyle 1.96\\sqrt{\\frac{0.67(1-0.67)}{120}}' },
    { id: 'D', text: '\\displaystyle 0.95\\sqrt{\\frac{0.67(1-0.67)}{120}}' }
  ],
  solution: "A",
  explanation: "Let's solve this step by step:\n1. Sample size n = 80 + 120 = 200\n2. Sample proportion p = 80/200 = 0.4\n3. For 95% confidence interval, z = 1.96\n4. Margin of error formula: z√(p(1-p)/n)\n5. Substituting: 1.96√(0.4(0.6)/200)\n6. Therefore option A is correct",
  videoUrl: "",
  solved: false
}, {
  id: 2022109,
  title: "\\text{2022 TF Q9}",
  displayTitle: "Area under Curve using Trapezoidal Rule",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf The approximate area under the curve } f(x) = \\sqrt{2x+1} \\text{\\;\\sf between } x = 0 \\text{\\;\\sf and } x = 4 \\text{\\;\\sf using the trapezoidal rule with} \\\\ \\text{\\sf four strips is}",
  equation: "\\text{The approximate area under the curve } f(x) = \\sqrt{2x+1} \\text{\\;\\mkern-4mu between } x = 0 \\text{\\;\\sf and } x = 4 \\text{\\;\\mkern-6mu using the trapezoidal rule with four strips is}",
  choices: [
    { id: 'A', text: '\\displaystyle 2+\\sqrt{3}+\\sqrt{5}+\\sqrt{7}' },
    { id: 'B', text: '\\displaystyle 2+2(\\sqrt{3}+\\sqrt{5}+\\sqrt{7})' },
    { id: 'C', text: '\\displaystyle 4+2(\\sqrt{3}+\\sqrt{5}+\\sqrt{7})' },
    { id: 'D', text: '\\displaystyle 4+\\sqrt{3}+\\sqrt{5}+\\sqrt{7}' }
  ],
  solution: "A",
  explanation: "",
  videoUrl: "",
  solved: false
}, {
  id: 2022110,
  title: "\\text{2022 TF Q10}",
  displayTitle: "Random Sample of Population",
  tags: ["TF", "2022", "MC"],
  type: "multiple-choice",
  displayDesc: "\\text{\\sf A survey plans to draw conclusions based on a random sample of 1\\% of Queensland's adult population.} \\\\ \\text{\\sf To be regarded as a random sample, every}",
  equation: "\\text{A survey plans to draw conclusions based on a random sample of 1\\% of Queensland's adult population.} \\\\ \\ \\\\ \\text{To be regarded as a random sample, every}",
  choices: [
    { id: 'A', text: '\\text{adult in the population will be placed in an alphabetical list and every 100th person will be selected for the sample.}' },
    { id: 'B', text: '\\text{adult in the population can choose to participate until the sample size has been reached.}' },
    { id: 'C', text: '\\text{subgroup within the population will be represented in a similar proportion in the sample.}' },
    { id: 'D', text: '\\text{adult in the population will have an equal chance of being selected for the sample.}' }
  ],
  solution: "D",
  explanation: "",
  videoUrl: "",
  solved: false
}, {
  id: 2022111,
  title: "\\text{2022 TF Q11}",
  displayTitle: "Solve for x",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 5,
  displayDesc: "\\text{\\sf Solve for } x \\text{\\;\\sf in the following.}",
  equation: "\\text{Solve for } x \\text{\\;\\mkern-6mu in the following.}",
  parts: [
    {
      id: 'a',
      question: "\\ln(2x) = 5",
      marks: 2,
      solution: "the final answer is \frac{e^5}{2}. 1 mark for rearranging the equation to remove ln: 2x=e^5, 1 mark for the final answer.",
      explanation: "the final answer is \frac{e^5}{2}. 1 mark for rearranging the equation to remove ln: 2x=e^5, 1 mark for the final answer."
    },
    {
      id: 'b',
      question: "\\log_4(4x+16) - \\log_4(x^2-2) = 1",
      marks: 3,
      solution: "the final answers are 3 and -2. 1 mark for applying the log law: \log _4\left(\frac{4x+16}{x^2-2}\right)=1, 1 mark for determining quadratic equation to solve: x^2 - x - 6 = 0, 1 mark for the final answer.",
      explanation: "the final answers are 3 and -2. 1 mark for applying the log law: \log _4\left(\frac{4x+16}{x^2-2}\right)=1, 1 mark for determining quadratic equation to solve: x^2 - x - 6 = 0, 1 mark for the final answer."
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  explanation: '',
  solutionImage: '/images/2022111s.png'
}, {
  id: 2022112,
  title: "\\text{2022 TF Q12}",
  displayTitle: "Mean and Variance of Bernoulli Distribution",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 3,
  displayDesc: "\\text{\\sf The probability that a debating team wins a debate can be modelled as a Bernoulli distribution. Given that} \\\\ \\text{\\sf the probability of winning a debate is } \\frac{4}{5}\\text{\\sf .}",
  equation: "\\text{The probability that a debating team wins a debate can be modelled as a Bernoulli distribution. Given that the probability of winning a debate is} \\frac{4}{5} \\text{.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the mean of this distribution.}",
      marks: 1,
      solution: "1 mark for the final answer 4/5",
      explanation: "1 mark for the final answer 4/5"
    },
    {
      id: 'b',
      question: "\\text{Determine the variance of this distribution.}",
      marks: 1,
      solution: "1 mark for the final answer 4/25",
      explanation: "1 mark for the final answer 4/25"
    },
    {
      id: 'c',
      question: "\\text{Determine the standard deviation of this distribution.}",
      marks: 1,
      solution: "1 mark for the final answer 2/5",
      explanation: "1 mark for the final answer 2/5"
    }
  ],
  videoUrl: "",
  solutionImage: '/images/2022112s.png',
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2022113,
  title: "\\text{2022 TF Q13}",
  displayTitle: "Derivatives of Functions",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 9,
  displayDesc: "\\text{\\sf Determine the derivatives of the following functions:}",
  equation: "\\text{Determine the derivatives of the following functions:}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the derivative of } f(x) = 3e^{2x+1}",
      marks: 1,
      solution: "1 mark for the final answer 6e^{2x+1}",
      explanation: "1 mark for the final answer 6e^{2x+1}"
    },
    {
      id: 'b',
      question: "\\text{Given that } g(x) = \\frac{\\ln(x)}{x}\\text{, determine the simplest value of } g'(e)\\text{.}",
      marks: 3,
      solution: "the final answer is 0, 1 mark for simply identifying use of either product or quotient rule, 1 mark for determining the derivative \frac{1-\ln \left(x\right)}{x^2}, 1 mark for the final answer.",
      explanation: "the final answer is 0, 1 mark for simply identifying use of either product or quotient rule, 1 mark for determining the derivative \frac{1-\ln \left(x\right)}{x^2}, 1 mark for the final answer."
    },
    {
      id: 'c',
      question: "\\text{Determine the second derivative of } h(x) = x\\sin(x)\\text{. (Give your answer in simplest form.)}",
      marks: 5,
      solution: "1 mark for the final answer 2cos(x)-xsin(x)",
      explanation: "the final answer is 2cos(x)-xsin(x). 1 mark for simply identifying the use of product rule, 1 mark for determining the derivative: xcos(x) + sin(x), 1 mark for identifying use of product rule again in xcos(x) term, 1 mark for finding the unsimplified derivative: x*-sin(x)+cos(x)*1+cos(x), 1 mark for final answer. "
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  solutionImage: '/images/2022113s.png',
  explanation: ''
}, {
  id: 2022114,
  title: "\\text{2022 TF Q14}",
  displayTitle: "Volume of Water in Vessel",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 6,
  displayDesc: "\\text{\\sf The rate that water fills an empty vessel is given by } \\frac{dV}{dt} = 0.25e^{0.25t} \\text{\\;\\sf (in litres per hour), } 0 \\leq t \\leq 8\\ln(6)\\text{\\sf ,} \\\\ \\text{\\sf where } t \\text{\\;\\sf is time (in hours).}",
  equation: "\\text{The rate that water fills an empty vessel is given by } \\frac{dV}{dt} = 0.25e^{0.25t} \\text{\\;\\mkern-4mu (in litres per hour), } 0 \\leq t \\leq 8\\ln(6)\\text{, where } t \\text{\\;\\mkern-6mu is time (in hours).}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the function that represents the volume of water in the vessel (in litres).}",
      marks: 2,
      solution: "1 mark for the final answer e^{0.25t} - 1, 1 mark for using initial condition V(0) = 0 to get c = -1.",
      explanation: "the final answer is e^{0.25t} - 1. 1 mark for integrating function to find: e^{0.25t}+c, 1 mark for using initial condition V(0) = 0 to get c = -1."
    },
    {
      id: 'b',
      question: "\\text{The vessel is full when } t = 8\\ln(6)\\text{. Determine the volume of water, to the nearest litre, the vessel can hold when full.}",
      marks: 2,
      solution: "1 mark for the final answer 35, 1 mark for using the correct value of t and substituting into the function.",
      explanation: "the final answer is 35. 1 mark for determining simplified exponential term 36 - 1, 1 mark for the final answer."
    },
    {
      id: 'c',
      question: "\\text{The table shows the approximate rate the water flows into the vessel at certain times.} \\\\ \\ \\\\ \\qquad \\qquad \\begin{array}{|c|c|} \\hline \\rule{0pt}{2.5ex} \\sf \\large t & \\sf \\large \\frac{dV}{dt} \\rule[-1.2ex]{0pt}{0pt} \\\\ \\hline \\rule{0pt}{2.5ex} \\sf \\large 0 & \\sf \\large 0.25 \\rule[-1.2ex]{0pt}{0pt} \\\\ \\hline \\rule{0pt}{2.5ex} \\sf \\large 1 & \\sf \\large 0.32 \\rule[-1.2ex]{0pt}{0pt} \\\\ \\hline \\rule{0pt}{2.5ex} \\sf \\large 2 & \\sf \\large 0.41 \\rule[-1.2ex]{0pt}{0pt} \\\\ \\hline \\rule{0pt}{2.5ex} \\sf \\large 3 & \\sf \\large 0.53 \\rule[-1.2ex]{0pt}{0pt} \\\\ \\hline \\end{array} \\\\ \\ \\\\\\text{Use information from the table and the trapezoidal rule to determine the approximate volume of water in the vessel after three hours.}",
      marks: 2,
      solution: "1 mark for the final answer 1.12, 1 mark for using trapezoidal rule correctly to get: \frac{1}{2}\left(0.25+0.53+2\left(0.32+0.41\right)\right)",
      explanation: "the final answer is 1.12. 1 mark for using trapezoidal rule correctly to get: \frac{1}{2}\left(0.25+0.53+2\left(0.32+0.41\right)\right), 1 mark for the final answer."
    }
  ],
  videoUrl: "",
  solutionImage: '/images/2022114s.png',
  solved: false,
  solution: '',
  explanation: ''
}, {
  id: 2022115,
  title: "\\text{2023 TA Q15}",
  displayTitle: "Interval of Decreasing and Concave Up Graph",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 4,
  displayDesc: "\\text{\\sf The derivative of a function is given by } f'(x) = e^x(x-4). \\\\ \\text{\\sf Determine the interval on which the graph of } f(x) \\text{ is both decreasing and concave up.}",
  equation: "\\text{The derivative of a function is given by } f'(x) = e^x(x-4). \\\\ \\ \\\\ \\text{Determine the interval on which the graph of } f(x) \\text{\\sf is both decreasing and concave up.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
  solution: "the final answer is 3 < x < 4. 1 mark for noticing that the function is decreasing when f'(x) < 0 and concave up when f''(x) > 0, 1 mark for solving f'(x) < 0 to get x < 4, 1 mark for determining the interval where f(x) is decreasing: f'\left(x\right)\ =\ \left(x-4\right)e^x<0\ when\ x\ <4, 1 mark for determining the interval where f(x) is concave up: f''\left(x\right)\ =\ \left(x-4\right)e^x+e^x=e^x\left(x-3\right)>0\ when\ x>3, 1 mark for the final answer.",
  explanation: "- 1 mark for correctly describing conditions when the function is decreasing and concave up \n - 1 mark for correctly determining the interval where f(x) is decreasing \n - 1 mark for correctly determining the interval where f(x) is concave up \n - 1 mark for determining interval when function is decreasing and concave up",
    }
  ],
  videoUrl: "",
  solved: false,
  solutionImage: '/images/2022115s.png',
  solution: '',
  explanation: ''
},
{
  id: 2022116,
  title: "\\text{2022 TF Q16}",
  displayTitle: "Sketching Function from Derivatives",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 3,
  equation: "\\text{A section of the graphs of the first and second derivatives of a function are shown.} \\\\ \\ \\\\ \\text{Sketch a possible graph of the function on the same axes over the domain } 0 \\leq x \\leq 2\\pi\\text{\\sf . Explain all reasoning used to produce the sketch.} \\\\ \\text{(Graph provided in image, unable to sketch here)}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 3,
      solution: '1 mark for stating that the smooth curve is the first derivative, 1 mark for stating the original is a cosine function 1 mark for along the same period.',
      explanation: ''
    }
  ],
  pdfUrl: "/images/2022116.png",
  videoUrl: "",
  solved: false,
  solution: '',
  solutionImage: '/images/2022116s.png',
  explanation: ''
},
{
  id: 2022117,
  title: "\\text{2022 TF Q17}",
  displayTitle: "Evaluating Definite Integrals",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 4,
  equation: "\\text{Determine the value of } b \\text{\\;\\mkern-6mu given } \\displaystyle \\int_a^b 3x^2 dx = 117 \\text{\\;\\sf and } \\displaystyle \\int_a^{b-1} 3x^2 dx = 56 \\text{\\;\\sf for } b > 1.",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: 'the final answer is 5. 2 marks for settings up the simultaneous equations, 1 mark for solving the equations to get two values for b: 5 and -4, 1 mark for the final answer.',
      explanation: ''
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  solutionImage: '/images/2022117s.png',
  explanation: ''
},
{
  id: 2022118,
  title: "\\text{2022 TF Q18}",
  displayTitle: "Percentile of Continuous Random Variable",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 4,
  equation: "\\text{A percentile is a measure in statistics showing the value below which a given percentage of observations occur. The continuous random variable } X \\text{\\sf has the probability density function} \\\\ \\ \\\\ \\qquad f(x) = \\begin{cases} 2x-2, & 1 \\leq x \\leq 2 \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ \\ \\\\ \\text{Determine the 36th percentile of } X.",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: 'the final answer is 1.6. 1 mark for correctly setting up the integral: \int _1^a2x-2dx\ =\ 0.36, 1 mark for setting up quadratic a^2-2a+0.64=0, 1 mark for finding values of a: 1.6 and 0.4, 1 mark for the final answer.',
      explanation: ''
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  solutionImage: '/images/2022118s.png',
  explanation: ''
},
{
  id: 2022119,
  title: "\\text{2022 TF Q19}",
  displayTitle: "Minimising Area of Triangles with Parallel Walls",
  tags: ["TF", "2022", "Written"],
  type: "written",
  marks: 7,
  equation: "\\text{Two triangles are said to be similar if their corresponding angles are congruent and the corresponding sides are in proportion, e.g. if } \\triangle UVW \\text{\\sf is similar to } \\triangle XYZ \\text{\\sf then} \\\\ \\ \\\\ \\qquad \\angle U = \\angle X, \\angle V = \\angle Y \\text{\\sf and } \\angle W = \\angle Z \\text{\\sf and } \\frac{UV}{XY} = \\frac{VW}{YZ} = \\frac{UW}{XZ} \\\\ \\ \\\\ \\text{Two parallel walls } AB \\text{\\sf and } CD, \\text{\\sf where the northern ends are } A \\text{\\sf and } C \\text{\\sf respectively, are joined by a fence from } B \\text{\\sf to } C. \\text{\\sf The wall } AB \\text{\\sf is 20 metres long, the angle } ABC = 30^\\circ \\text{\\sf and the fence } BC \\text{\\sf is 10 metres long.} \\\\ \\ \\\\ \\text{A new fence is being built from } A \\text{\\sf to a point } P \\text{\\sf somewhere along } CD. \\text{\\sf The new fence } AP \\text{\\sf will cross the original fence } BC \\text{\\sf at } O. \\\\ \\ \\\\ \\text{Let } OB = x \\text{\\sf metres, where } 0 < x \\leq 10. \\\\ \\ \\\\ \\text{Determine the value of } x \\text{\\sf that minimises the total area enclosed by } \\triangle OBA \\text{\\sf and } \\triangle OCP. \\text{\\sf Verify that this total area is a minimum.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 7,
      solution: 'the final answer is the square root of 50. 2 marks for establishing formula for total area: \frac{1}{2}\cdot 20\cdot x\cdot \sin 30^{\circ }+\frac{1}{2}\cdot \left(10-x\right)\cdot CP\cdot \sin 30^{\circ }, 1 mark for determining express for CP in terms of x: CP=\frac{20\left(10-x\right)}{x}, 1 mark for finding simplified version of total area: \frac{10x^2-100x+500}{x}, 1 mark for determining an equation for stationary points: 0 = 10-500x^-2, 1 mark for final answer x = root 50, 1 mark for verifying that this total area is a minimum using second derivative test.',
      explanation: ''
    }
  ],
  videoUrl: "",
  solved: false,
  solution: '',
  solutionImage: '/images/2022119s.png',
  explanation: ''
},
{
  id: 2022201,
  title: "\\text{2022 TA Q1}",
  displayTitle: "Particle Velocity from Position Function",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{The position (in cm) of a particle is given by } x = \\cos(4t)\\text{, where } t \\text{\\;\\mkern-6mu is time (in seconds).} \\\\ \\ \\\\ \\text{The velocity of the particle when } t = 5 \\text{\\;\\mkern-6mu is}",
  choices: [
    { id: 'A', text: '1.6323 \\; cm \\; s^{-1}' },
    { id: 'B', text: '0.4081 \\; cm \\; s^{-1}' },
    { id: 'C', text: '-0.9129 \\; cm \\; s^{-1}' },
    { id: 'D', text: '-3.6518 \\; cm \\; s^{-1}' }
  ],
  solution: "D",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022202,
  title: "\\text{2022 TA Q2}",
  displayTitle: "Function Features at x=-1",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{Identify the correct features of the function } f(x)=xe^x",
  choices: [
    { id: 'A', text: "f'(-1)=0, \\; f''(-1)<0" },
    { id: 'B', text: "f'(-1)=0, \\; f''(-1)>0" },
    { id: 'C', text: "f'(-1)<0, \\; f''(-1)<0" },
    { id: 'D', text: "f'(-1)<0, \\; f''(-1)>0" }
  ],
  solution: "B",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022203,
  title: "\\text{2022 TA Q3}",
  displayTitle: "Points of Inflection",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{The derivative of the function } f(x) \\text{\\;\\mkern-6mu is given by } f'(x) = \\sin(x^3) \\text{\\;\\mkern-6mu for the domain } -1.8 < x < 1.8. \\\\ \\ \\\\ \\text{The number of points of inflection that the graph of } f(x) \\text{\\;\\mkern-6mu has on this interval is}",
  choices: [
    { id: 'A', text: '1' },
    { id: 'B', text: '3' },
    { id: 'C', text: '4' },
    { id: 'D', text: '5' }
  ],
  solution: "C",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022204,
  title: "\\text{2022 TA Q4}",
  displayTitle: "Sample Proportion Statistics",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{The distribution for a sample proportion } \\displaystyle\\hat{p} \\text{\\;\\mkern-6mu has a mean of 0.15 and a standard deviation of 0.0345.} \\\\ \\ \\\\ \\text{The sample size is}",
  choices: [
    { id: 'A', text: '10' },
    { id: 'B', text: '14' },
    { id: 'C', text: '107' },
    { id: 'D', text: '116' }
  ],
  solution: "C",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022205,
  title: "\\text{2022 TA Q5}",
  displayTitle: "Standard Deviation of PDF",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{The continuous random variable } X \\text{\\;\\mkern-6mu has the probability density function} \\\\ \\ \\\\ f(x) = \\begin{cases} \\displaystyle\\frac{\\cos(x)}{2}, & \\displaystyle-\\frac{\\pi}{2} \\leq x \\leq \\displaystyle\\frac{\\pi}{2} \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ \\ \\\\ \\text{The standard deviation of } X \\text{\\;\\mkern-6mu is}",
  choices: [
    { id: 'A', text: '0.467' },
    { id: 'B', text: '0.684' },
    { id: 'C', text: '1.211' },
    { id: 'D', text: '1.467' }
  ],
  solution: "B",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022206,
  title: "\\text{2022 TA Q6}",
  displayTitle: "Normal Distribution Problem",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{A stall at the school fete sells cups of lemonade. Assuming the amount of lemonade in a cup is normally distributed with a mean of 60 mL and a standard deviation of 3 mL, 80\\% of the cups contain more than}",
  choices: [
    { id: 'A', text: '52.4 \\text{ mL}' },
    { id: 'B', text: '57.5 \\text{ mL}' },
    { id: 'C', text: '61.6 \\text{ mL}' },
    { id: 'D', text: '62.5 \\text{ mL}' }
  ],
  solution: "B",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022207,
  title: "\\text{2022 TA Q7}",
  displayTitle: "Distance from Velocity",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{A marble moves in one direction in a straight line with velocity } v = 2\\ln(t+1) \\text{\\;\\mkern-6mu (in metres per second) where } t \\text{\\;\\mkern-6mu is time (in seconds) since the marble passed through the origin.} \\\\ \\ \\\\ \\text{Determine the distance from the origin the marble has rolled after 4 seconds.}",
  choices: [
    { id: 'A', text: '0.40 \\text{ m}' },
    { id: 'B', text: '1.60 \\text{ m}' },
    { id: 'C', text: '3.22 \\text{ m}' },
    { id: 'D', text: '8.09 \\text{ m}' }
  ],
  solution: "D",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022208,
  title: "\\text{2022 TA Q8}",
  displayTitle: "Logarithmic Function Asymptote",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{Determine the equation of the asymptote of the function } f(x) = \\log_9(x-3)-4.",
  choices: [
    { id: 'A', text: 'x = -4' },
    { id: 'B', text: 'x = -3' },
    { id: 'C', text: 'x = 3' },
    { id: 'D', text: 'x = 4' }
  ],
  solution: "C",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022209,
  title: "\\text{2022 TA Q9}",
  displayTitle: "Triangle Side Length",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{Determine the length of side AB in triangle ABC.}",
  pdfUrl: "/images/2022209.png",
  choices: [
    { id: 'A', text: '22.13' },
    { id: 'B', text: '14.44' },
    { id: 'C', text: '9.97' },
    { id: 'D', text: '7.82' }
  ],
  solution: "B",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
  id: 2022210,
  title: "\\text{2022 TA Q10}",
  displayTitle: "Exponential Equation",
  tags: ["TA", "2022", "MC"],
  type: "multiple-choice",
  equation: "\\text{The solution of } e^{2x-3} = 42 \\text{\\;\\mkern-6mu is}",
  choices: [
    { id: 'A', text: '1.48' },
    { id: 'B', text: '2.31' },
    { id: 'C', text: '3.37' },
    { id: 'D', text: '4.54' }
  ],
  solution: "C",
  explanation: "",
  videoUrl: "",
  solved: false
},
{
      id: 2022211,
    title: "\\text{2022 TA Q11}",
    displayTitle: "Probability and Binomial Distribution",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 7,
  equation: "\\text{A salesperson has a 20\\% probability of making a sale to each customer who enters the store. Each sale is independent of all other sales.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the mean number of sales on a day where 25 customers enter the store.}",
      marks: 2,
      solution: "if the user responds with 5, reward the full 2 marks for this part of the question. else they must use the formula N*P where n is 25 and p is 0.2 correctly for 1 mark.",
      explanation: ""
    },
    {
      id: 'b',
      question: "\\text{Determine the standard deviation of the number of sales on a day where 25 customers enter the store.}",
      marks: 2,
      solution: "the final answer is 2. 1 mark for correctly substituting into formula for standard deviatino that is root np(1-p), where n is 25 and p is 0.2. and 1 mark for final answer.",
      explanation: ""
    },
    {
      id: 'c',
      question: "\\text{Determine the minimum number of customers who would have to enter the store to have an 88\\% chance or more of making at least one sale.}",
      marks: 3,
      solution: "the final answer is 10. 1 mark for required inequation 1-(n, 0)0.2^0 *0.8>= 0.88, 1 mark for correctly determining unknown in equation n = 9.5 or log0.8(0.12) and finally last mark for determining minimum number of customers 10",
      explanation: ""
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022211s.png"
},
{
      id: 2022212,
    title: "\\text{2022 TA Q12}",
    displayTitle: "Normal Distribution",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 4,
  equation: "\\text{Suppose that the distance travelled by vehicles in a year can be modelled by a normal distribution. In 2021, vehicles travelled a mean of 13 700 km with a standard deviation of 3400 km.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine the probability that a vehicle chosen at random travelled less than 12 000 km in 2021.}",
      marks: 2,
      solution: "final answer is P(x<12000) = 0.3085, accept just 0.3085",
      explanation: ""
    },
    {
      id: 'b',
      question: "\\text{Determine the value of } x \\text{\\;\\mkern-6mu where 60\\% of vehicles travelled less than } x \\text{\\;\\mkern-6mu km in 2021.}",
      marks: 2,
      solution: "final answer is x = 14561.38. accept just 14561.38",
      explanation: ""
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022212s.png"
},
{
      id: 2022213,
    title: "\\text{2022 TA Q13}",
    displayTitle: "Beach Width Function",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 4,
  equation: "\\text{A sandy beach has a fence on one side and ocean on the other. The width of the beach is the distance (in metres) from the fence to the water's edge. The width, } w(t)\\text{, at a certain point is given by} \\\\ \\ \\\\ \\qquad \\qquad w(t) = a + b\\sin\\left(\\displaystyle\\frac{\\pi}{6} - \\displaystyle\\frac{t}{3}\\right), \\; 0 \\leq t \\leq 24 \\\\ \\ \\\\ \\text{where } t \\text{\\;\\mkern-6mu is time (in hours) since 6 am. The width of the beach is 8 metres at 8 am and 3 metres at 5 pm.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine } a \\text{\\;\\mkern-6mu and } b\\text{.}",
      marks: 2,
      solution: "1 mark for a = 8, 1 mark for b = 5",
      explanation: ""
    },
    {
      id: 'b',
      question: "\\text{Determine the rate of change of the width of the beach at 8 am and the first time after this when this rate of change is repeated.}",
      marks: 2,
      solution: "the final answer is 8pm. 1 mark for determining the rate of change when t = 2 (5pi / 6) and 1 mark for determining the time 8pm.",
      explanation: ""
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022213s.png"
},
{
      id: 2022214,
    title: "\\text{2022 TA Q14}",
    displayTitle: "Confidence Intervals",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 8,
  equation: "\\text{Ravi randomly sampled 200 different pet owners in Brisbane and found that 50 celebrate their pet's birthday.}",
  parts: [
    {
      id: 'a',
      question: "\\text{Determine an approximate 95\\% confidence interval for the proportion of Brisbane pet owners who celebrate their pet's birthday.}",
      marks: 2,
      solution: "final answer is (0.19, 0.31). 1 mark for correctly identifying all information required for confidence interval: n = 200, p(hat) = 0.25 and z = 1.96 and 1 mark for correctly determining the interval (0.19, 0.31)",
      explanation: ""
    },
    {
      id: 'b',
      question: "\\text{Two of Ravi's friends also randomly sampled Brisbane pet owners. The results are shown in the table:} \\\\ \\ \\\\ \\qquad \\qquad \\begin{array}{|c|c|c|} \\hline \\text{Friend's name} & \\text{Number sampled} & \\text{Number who celebrate} \\\\ & & \\text{their pet's birthday} \\\\ \\hline \\text{Khadija} & 100 & 26 \\\\ \\text{Tim} & 150 & 34 \\\\ \\hline \\end{array} \\\\ \\ \\\\ \\text{Khadija suggested a more precise estimate for the proportion of Brisbane pet owners who celebrate their pet's birthday could be obtained by combining their results.} \\\\ \\ \\\\ \\text{Using all available data, determine an approximate 95\\% confidence interval for the proportion of Brisbane pet owners who celebrate their pet's birthday.}",
      marks: 2,
      solution: "final answer is (0.2047, 0.2842). 1 mark for determining n and p(hat) for the combined sample: n = 450, p(hat) = 11/45 and 1 mark for correctly determining the confidcence interval (0.2047, 0.2842)",
      explanation: ""
    },
    {
      id: 'c',
      question: "\\text{Use the results from Questions 14(a) and 14(b) to evaluate the reasonableness of Khadija's suggestion.}",
      marks: 2,
      solution: "1 mark for identifying the changed width in the confidence interval and 1 mark for evaluating that the new sample provides a better estimate for the population parameter, or that it is more reasonable.",
      explanation: ""
    },
    {
      id: 'd',
      question: "\\text{The proportion of all Brisbane pet owners who celebrate their pet's birthday is 0.24.} \\\\ \\ \\\\ \\text{Using the normal approximation, determine the probability that in a randomly selected sample of size 200, more than 30\\% of pet owners celebrate their pet's birthday.}",
      marks: 2,
      solution: "final answer is P(p(hat) > 0.3) = 0.0235, accept 0.0235. 1 mark for determining the correct mean (0.24) and standard deviation (0.0302) and 1 mark for correct 0.0235 probability.",
      explanation: ""
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022214s.png"},
{
      id: 2022215,
    title: "\\text{2022 TA Q15}",
    displayTitle: "Bearings Problem",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 7,
  equation: "\\text{A hiker begins her journey at a youth hostel (} \\mkern-6mu H \\text{) and walks for 8 km on a bearing of 052°T to her lunch stop (} \\mkern-6mu L \\text{). She then walks on a bearing of 210°T for 5.2 km until she reaches a campsite (} \\mkern-6mu C \\text{).} \\\\ \\ \\\\ \\text{Determine the direction she would need to walk in a straight line to return directly to the youth hostel.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 7,
      solution: "the final answer is 263°30'T or 263.5 degrees T. 1 mark for determining L = 22 degrees, 1 mark determining unknown distance 3.728 km, 1 mark using cosine and sine rules and 1 mark for finding obtuse angle at C, 126.4981 degrees. ",
      explanation: ''
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022215s.png"},
{
      id: 2022216,
    title: "\\text{2022 TA Q16}",
    displayTitle: "Probability Density Function",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 4,
  equation: "\\text{The time spent waiting in a queue at a certain supermarket is given by }(X+11)\\text{\\;\\mkern-6mu minutes, where } X \\text{\\;\\mkern-6mu is a random variable with the probability density function} \\\\ \\ \\\\ \\qquad \\qquad f(x) = \\begin{cases} \\displaystyle\\frac{a(4-x^2)}{32}, & -2 \\leq x \\leq 2 \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ \\ \\\\ \\text{Determine the probability of waiting between 10 and 12 minutes in a queue at this supermarket.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: "the final answer is 0.6875. 1 mark for identifying correct integral to solve (\int _{-2}^2\frac{a\left(4-x^2\right)}{32}dx\ =\ 1), 1 mark for determining 3 as the value for a, 1 mark for identifying the interval P\left(-1\le X\le 1\right) and 1 mark for determining correct probability 0.6875.",
      explanation: ''
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022216s.png"},
{
      id: 2022217,
    title: "\\text{2022 TA Q17}",
    displayTitle: "Velocity Problem",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 4,
  equation: "\\text{A snail is travelling along a straight path from point } A\\text{. The snail's velocity (} \\mkern-6mu {cm \\; min}^{-1} \\text{) is modelled by} v(t) = 1.4\\ln(1 + t^2) \\text{, where } t \\text{\\;\\mkern-6mu is time (in minutes) for } 0 \\leq t \\leq 15\\text{.} \\\\ \\ \\\\ \\text{An ant passes point } A \\text{\\;\\mkern-6mu 12 minutes after the snail and follows the snail's path. The ant moves with a constant acceleration of 2} \\;\\mkern-6mu {cm \\; min}^{-2} \\text{\\;\\mkern-6mu and passes the snail at } t = 15 \\text{\\;\\mkern-6mu minutes.} \\\\ \\ \\\\ \\text{Determine the ant's velocity at point } A\\text{.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: "the final answer is 22.3477 cm min^-1, accept 22.3477. 1 mark for correctly determining total displacement of the snail, 76.0431 cm, 1 mark for establishing an equation linking the ant and the snail (\int _{12}^{15}2t+c=76.0431), 1 mark for destermining the constant c = -1.6523 and 1 mark for determining correct velocity 22.3477",
      explanation: ''
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022217s.png"},
{
      id: 2022218,
    title: "\\text{2022 TA Q18}",
    displayTitle: "IQ Distribution",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 3,
  equation: "\\text{The intelligence quotient (IQ) of individuals in a population is normally distributed, with a mean of 100 and a standard deviation of 16.} \\\\ \\ \\\\ \\text{Nine individuals are chosen at random from the population.} \\\\ \\ \\\\ \\text{Determine the probability that no more than two of the individuals have an IQ of at least 120.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 3,
      solution: "the final answer is 0.9391. 1 mark for determinnig probability of IQ >= 120, 0.1057, 1 mark for correctly noting that context is suitable for modelling a binomial, and 1 mark for correct probability 0.9391.",
      explanation: ''
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022218s.png"},
{
      id: 2022219,
    title: "\\text{2022 TA Q19}",
    displayTitle: "Flying Foxes Population",
    tags: ["TA", "2022", "Written"],
    model: "basic",
    type: "written",
  marks: 4,
  equation: "\\text{Flying foxes enter and leave a fruit-growing region every evening. The rate at which the flying foxes enter the region is modelled by the function} \\\\ \\ \\\\ \\qquad \\qquad A(t) = 42\\sin\\left(0.03t - \\displaystyle\\frac{\\pi}{3}\\right) + 71, \\; 0 \\leq t \\leq 240 \\\\ \\ \\\\ \\text{The rate at which the flying foxes leave the region is modelled by the function} \\\\ \\ \\\\ \\qquad \\qquad L(t) = 42\\sin\\left(0.04t - \\frac{\\pi}{3}\\right) + 42, \\; 0 \\leq t \\leq 240 \\\\ \\ \\\\ \\text{Both }A(t)\\text{\\;\\mkern-6mu and }L(t)\\text{\\;\\mkern-6mu are measured in animals per minute and }t\\text{\\;\\mkern-6mu is measured in minutes after 7 pm.} \\\\ \\ \\\\ \\text{There are 100 flying foxes in the region at 7 pm.} \\\\ \\ \\\\ \\text{Determine the maximum number of flying foxes in the region and the time that this occurs.}",
  parts: [
    {
      id: 'a',
      question: "",
      marks: 4,
      solution: "the final answer is 7034 foxes, accept 7034 at 9:58pm. 1 mark for correctly determining the function to model the total number of foxes, N\left(t\right)\ =\ -1400\cos \left(0.03t-\frac{\pi }{3}\right)\ +\ 1050\cos \left(0.04t-\frac{\pi }{3}\right)\ +\ 29t\ +\ 275, 1 mark for using appropiate method to identify max values (GDC), 1 mark for determining max number of flying foxes and time i.e. coordinates of turning point (177.729, 7034.264) and 1 mark for stating number of flying foxes and the time after 7pm it occurs, 7034 at 9:58pm",
      explanation: ''
    }
  ],
  solution: "",
  explanation: "",
  videoUrl: "",
  solved: false,
  solutionImage: "/images/2022219s.png"}

]


