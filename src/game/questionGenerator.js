export function getExplanation(chapter) {
    switch (parseInt(chapter)) {
        case 1:
            return {
                title: 'Chapter 1: Integers & Absolute Value',
                text: `
          <p><strong>Integers:</strong> Whole numbers and their opposites (e.g., -3, 0, 5).</p>
          <p><strong>Absolute Value:</strong> Distance from zero. |-5| = 5.</p>
          <p><strong>Adding Negatives:</strong> Same signs add, different signs subtract.</p>
        `,
                visual: 'numberLine',
                videoId: 'KzURNxfKJGs' // JoAnn's School - Integers
            };
        case 2:
            return {
                title: 'Chapter 2: Rational Numbers',
                text: `
          <p><strong>Fractions & Decimals:</strong> Multiplying and dividing.</p>
          <p><strong>Multiplying Fractions:</strong> Multiply across.</p>
          <p><strong>Dividing Fractions:</strong> Keep, Change, Flip!</p>
        `,
                visual: 'fractionPie',
                videoId: '5UmpVf8e-1Y' // Math Antics - Fractions (Reverted to known good ID or similar)
            };
        case 3:
            return {
                title: 'Chapter 3: Expressions',
                text: `
          <p><strong>Algebraic Expressions:</strong> Contains numbers, variables, and operations.</p>
          <p><strong>Distributive Property:</strong> a(b + c) = ab + ac</p>
          <p><strong>Like Terms:</strong> Same variable, same power (e.g., 2x + 3x = 5x).</p>
        `,
                visual: 'equationScale',
                videoId: 'Z-zobIdy8eY' // Math Antics - Distributive Property
            };
        case 4:
            return {
                title: 'Chapter 4: Equations & Inequalities',
                text: `
          <p><strong>Solving Equations:</strong> Isolate the variable.</p>
          <p><strong>Inverse Operations:</strong> + undoes -, × undoes ÷.</p>
          <p><strong>Inequalities:</strong> < (less than), > (greater than).</p>
        `,
                visual: 'equationScale',
                videoId: 'h-8N9yV8J-w' // Khan Academy - Equations
            };
        case 5:
            return {
                title: 'Chapter 5: Ratios & Proportions',
                text: `
          <p><strong>Ratio:</strong> Comparison of two quantities.</p>
          <p><strong>Unit Rate:</strong> Rate with a denominator of 1.</p>
          <p><strong>Proportion:</strong> Two equal ratios.</p>
        `,
                visual: 'ratioGroups',
                videoId: 'Q-yH7xQ2oY8' // Khan Academy - Ratios
            };
        case 6:
            return {
                title: 'Chapter 6: Percents',
                text: `
          <p><strong>Percent:</strong> Part per 100.</p>
          <p><strong>Finding Part:</strong> Percent × Whole = Part</p>
          <p><strong>Finding Whole:</strong> Part ÷ Percent = Whole</p>
        `,
                visual: 'percentGrid',
                videoId: 'sU143V4rNqM' // Khan Academy - Percents
            };
        case 7:
            return {
                title: 'Chapter 7: Area',
                text: `
          <p><strong>Parallelogram:</strong> A = bh</p>
          <p><strong>Triangle:</strong> A = 1/2 bh</p>
          <p><strong>Trapezoid:</strong> A = 1/2 h(b1 + b2)</p>
        `,
                visual: 'areaPolygon',
                videoId: 'rC593L-c50w' // Khan Academy - Area
            };
        case 8:
            return {
                title: 'Chapter 8: Surface Area & Volume',
                text: `
          <p><strong>Surface Area:</strong> Sum of areas of all faces.</p>
          <p><strong>Volume of Prism:</strong> V = Bh (Base area × height)</p>
          <p><strong>Pyramids:</strong> 1/3 of prism volume.</p>
        `,
                visual: 'volumeCube',
                videoId: 'wz3V4bI5mK8' // Khan Academy - Volume
            };
        case 9:
            return {
                title: 'Chapter 9: Statistics',
                text: `
          <p><strong>Mean:</strong> Average.</p>
          <p><strong>Median:</strong> Middle value.</p>
          <p><strong>Mode:</strong> Most frequent.</p>
          <p><strong>Range:</strong> Max - Min.</p>
        `,
                visual: 'numberLine',
                videoId: 'B1HEzNTGeZ4' // Math Antics - Mean, Median, Mode
            };
        case 10:
            return {
                title: 'Final Mission: Mixed Review',
                text: `
          <p><strong>Commander's Test:</strong></p>
          <p>Prove your mastery of all chapters.</p>
          <p>Questions will be random from Chapters 1-9.</p>
        `,
                visual: 'none',
                videoId: '' // No video for final mission
            };
        default:
            return { title: 'Unknown', text: '', visual: 'none', videoId: '' };
    }
}

function generateWordProblem(chapter, diff) {
    const templates = {
        1: [ // Integers
            () => {
                const start = randomInt(5, 20);
                const drop = randomInt(5, 15);
                const ans = start - drop;
                return {
                    text: `The temperature was ${start}°C. It dropped ${drop}°C. What is it now?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            },
            () => {
                const elev = randomInt(-50, -10);
                const climb = randomInt(20, 60);
                const ans = elev + climb;
                return {
                    text: `A diver is at ${elev}m. She swims up ${climb}m. What is her depth?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            }
        ],
        4: [ // Equations
            () => {
                const x = randomInt(2, 10);
                const m = randomInt(2, 5);
                const b = randomInt(1, 10);
                const y = m * x + b;
                return {
                    text: `A taxi charges $${b} plus $${m} per mile. The total is $${y}. How many miles?`,
                    answer: x.toString(),
                    options: generateOptions(x, 'integer')
                };
            },
            () => {
                const x = randomInt(5, 20);
                const diff = randomInt(5, 15);
                const sum = x + diff;
                return {
                    text: `I'm thinking of a number. If you add ${diff} to it, you get ${sum}. What is the number?`,
                    answer: x.toString(),
                    options: generateOptions(x, 'integer')
                };
            }
        ],
        5: [ // Ratios
            () => {
                const cups = randomInt(2, 5);
                const cookies = randomInt(3, 6) * cups; // Ensure integer ratio
                const newCups = cups * randomInt(2, 4);
                const ans = (cookies / cups) * newCups;
                return {
                    text: `A recipe needs ${cups} cups of flour for ${cookies} cookies. How many cookies for ${newCups} cups?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            },
            () => {
                const miles = randomInt(100, 300);
                const hours = randomInt(2, 5);
                const speed = miles / hours;
                if (!Number.isInteger(speed)) return generateWordProblem(chapter, diff); // Retry if not clean
                const newHours = randomInt(6, 9);
                const ans = speed * newHours;
                return {
                    text: `A car travels ${miles} miles in ${hours} hours. How far does it go in ${newHours} hours?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            }
        ],
        6: [ // Percents
            () => {
                const price = randomInt(2, 10) * 10; // 20, 30...
                const discount = randomInt(1, 5) * 10; // 10%, 20%...
                const save = (price * discount) / 100;
                const ans = price - save;
                return {
                    text: `A $${price} shirt is ${discount}% off. What is the sale price?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'decimal')
                };
            },
            () => {
                const questions = randomInt(20, 50);
                const correct = randomInt(15, questions);
                const ans = Math.round((correct / questions) * 100);
                return {
                    text: `You got ${correct} out of ${questions} correct. What percent is that (approx)?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            }
        ],
        7: [ // Area
            () => {
                const w = randomInt(5, 15);
                const l = randomInt(10, 20);
                const ans = w * l;
                return {
                    text: `A garden is ${w}ft by ${l}ft. What is its area?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            }
        ],
        8: [ // Volume
            () => {
                const s = randomInt(3, 8);
                const ans = s * s * s;
                return {
                    text: `A cube-shaped box has a side length of ${s}cm. What is its volume?`,
                    answer: ans.toString(),
                    options: generateOptions(ans, 'integer')
                };
            }
        ]
    };

    const chapterTemplates = templates[chapter];
    if (chapterTemplates && Math.random() < 0.4) { // 40% chance of word problem
        const template = chapterTemplates[Math.floor(Math.random() * chapterTemplates.length)];
        return template();
    }

    return null; // Fallback to standard question
}

export function generateQuestion(chapter, level) {
    const difficulty = level;
    const ch = parseInt(chapter);

    // Try generating a word problem first
    const wordProblem = generateWordProblem(ch, difficulty);
    if (wordProblem) return wordProblem;

    switch (ch) {
        case 1: return generateIntegerQuestion(difficulty);
        case 2: return generateRationalQuestion(difficulty);
        case 3: return generateExpressionQuestion(difficulty);
        case 4: return generateEquationQuestion(difficulty);
        case 5: return generateRatioQuestion(difficulty);
        case 6: return generatePercentQuestion(difficulty);
        case 7: return generateAreaQuestion(difficulty);
        case 8: return generateVolumeQuestion(difficulty);
        case 9: return generateStatsQuestion(difficulty);
        case 10:
            // Random chapter 1-9
            return generateQuestion(Math.floor(Math.random() * 9) + 1, level);
        default:
            return generateIntegerQuestion(difficulty);
    }
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateOptions(correctAnswer, type) {
    const options = new Set([correctAnswer.toString()]);
    while (options.size < 4) {
        let wrong;
        if (type === 'decimal') {
            wrong = (parseFloat(correctAnswer) + (randomInt(-5, 5) / 10)).toFixed(2);
        } else {
            wrong = (parseInt(correctAnswer) + randomInt(-5, 5)).toString();
        }
        if (wrong !== correctAnswer.toString() && !wrong.includes('NaN')) {
            options.add(wrong);
        }
    }
    return Array.from(options).sort(() => Math.random() - 0.5);
}

// --- Generators ---

function generateIntegerQuestion(diff) {
    const a = randomInt(-10 - diff, 10 + diff);
    const b = randomInt(-10 - diff, 10 + diff);
    const op = Math.random() > 0.5 ? '+' : '-';
    const ans = op === '+' ? a + b : a - b;
    return {
        text: `${a} ${op} (${b}) = ?`,
        answer: ans.toString(),
        options: generateOptions(ans, 'integer')
    };
}

function generateRationalQuestion(diff) {
    // Decimals mul/div
    const a = randomInt(1, 100) / 10;
    const b = randomInt(1, 100) / 10;
    const ans = parseFloat((a * b).toFixed(2));
    return {
        text: `${a} × ${b} = ?`,
        answer: ans.toString(),
        options: generateOptions(ans, 'decimal')
    };
}

function generateExpressionQuestion(diff) {
    // Simplify 2(x + 3) -> 2x + 6
    const a = randomInt(2, 5);
    const b = randomInt(1, 9);
    return {
        text: `Simplify: ${a}(x + ${b})`,
        answer: `${a}x + ${a * b}`,
        options: [`${a}x + ${b}`, `${a}x + ${a * b}`, `${a + b}x`, `x + ${a * b}`].sort(() => Math.random() - 0.5)
    };
}

function generateEquationQuestion(diff) {
    const x = randomInt(1, 10);
    const a = randomInt(1, 10);
    const ans = x + a;
    return {
        text: `Solve: x + ${a} = ${ans}`,
        answer: x.toString(),
        options: generateOptions(x, 'integer')
    };
}

function generateRatioQuestion(diff) {
    const a = randomInt(1, 5);
    const b = randomInt(1, 5);
    const f = randomInt(2, 5);
    return {
        text: `${a}:${b} = ${a * f}:x`,
        answer: (b * f).toString(),
        options: generateOptions(b * f, 'integer')
    };
}

function generatePercentQuestion(diff) {
    const whole = randomInt(10, 100);
    const pct = randomInt(1, 9) * 10; // 10, 20... 90
    const ans = (whole * pct) / 100;
    return {
        text: `What is ${pct}% of ${whole}?`,
        answer: ans.toString(),
        options: generateOptions(ans, 'integer')
    };
}

function generateAreaQuestion(diff) {
    const b = randomInt(2, 10);
    const h = randomInt(2, 10);
    const ans = b * h; // Parallelogram
    return {
        text: `Area of parallelogram: b=${b}, h=${h}`,
        answer: ans.toString(),
        options: generateOptions(ans, 'integer')
    };
}

function generateVolumeQuestion(diff) {
    const l = randomInt(2, 5);
    const w = randomInt(2, 5);
    const h = randomInt(2, 5);
    const ans = l * w * h;
    return {
        text: `Volume of prism: ${l}×${w}×${h}`,
        answer: ans.toString(),
        options: generateOptions(ans, 'integer')
    };
}

function generateStatsQuestion(diff) {
    const set = [randomInt(1, 9), randomInt(1, 9), randomInt(1, 9)];
    const sum = set.reduce((a, b) => a + b, 0);
    // Ensure integer mean
    const rem = sum % 3;
    if (rem !== 0) set[0] += (3 - rem);

    const mean = set.reduce((a, b) => a + b, 0) / 3;
    return {
        text: `Mean of: ${set.join(', ')}`,
        answer: mean.toString(),
        options: generateOptions(mean, 'integer')
    };
}

