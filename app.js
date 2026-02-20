// ============================================
// 1. const vs let
// ============================================
const btnConst = document.getElementById('btn-const');
const btnLet = document.getElementById('btn-let');
const outputVar = document.getElementById('output-var');

btnConst.addEventListener('click', () => {
  try {
    const name = '홍길동';
    // const는 재할당 불가 - 에러 발생!
    // name = '김철수'; // TypeError
    outputVar.textContent =
      `const name = '홍길동';\n` +
      `name = '김철수'; // ❌ TypeError: Assignment to constant variable\n\n` +
      `// const는 재할당이 불가능합니다!\n` +
      `// 하지만 객체/배열의 내부 값은 변경 가능:`;

    const user = { name: '홍길동' };
    user.name = '김철수'; // 이건 가능!
    outputVar.textContent += `\nconst user = { name: '홍길동' };\nuser.name = '김철수'; // ✅ 가능 → user.name = "${user.name}"`;
  } catch (e) {
    outputVar.textContent = `❌ 에러: ${e.message}`;
  }
});

btnLet.addEventListener('click', () => {
  let count = 0;
  outputVar.textContent = `let count = ${count};`;
  count = 1;
  outputVar.textContent += `\ncount = ${count}; // ✅ 재할당 성공`;
  count = 2;
  outputVar.textContent += `\ncount = ${count}; // ✅ 재할당 성공`;
  outputVar.textContent += `\n\n// let은 자유롭게 재할당할 수 있습니다!`;
});

// ============================================
// 2. 화살표 함수
// ============================================
const btnAdd = document.getElementById('btn-add');
const btnMultiply = document.getElementById('btn-multiply');
const outputArrow = document.getElementById('output-arrow');

// 화살표 함수로 정의
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

btnAdd.addEventListener('click', () => {
  const a = Number(document.getElementById('num1').value);
  const b = Number(document.getElementById('num2').value);
  outputArrow.textContent =
    `// 화살표 함수 정의\n` +
    `const add = (a, b) => a + b;\n\n` +
    `add(${a}, ${b}) = ${add(a, b)}`;
});

btnMultiply.addEventListener('click', () => {
  const a = Number(document.getElementById('num1').value);
  const b = Number(document.getElementById('num2').value);
  outputArrow.textContent =
    `// 화살표 함수 정의\n` +
    `const multiply = (a, b) => a * b;\n\n` +
    `multiply(${a}, ${b}) = ${multiply(a, b)}`;
});

// ============================================
// 3. 배열 메서드
// ============================================
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
document.getElementById('original-array').textContent = `[${numbers}]`;

const btnMap = document.getElementById('btn-map');
const btnFilter = document.getElementById('btn-filter');
const btnReduce = document.getElementById('btn-reduce');
const outputArray = document.getElementById('output-array');

btnMap.addEventListener('click', () => {
  const doubled = numbers.map((n) => n * 2);
  outputArray.textContent =
    `// map: 각 요소를 변환\n` +
    `numbers.map((n) => n * 2)\n\n` +
    `원본: [${numbers}]\n` +
    `결과: [${doubled}]`;
});

btnFilter.addEventListener('click', () => {
  const evens = numbers.filter((n) => n % 2 === 0);
  outputArray.textContent =
    `// filter: 조건에 맞는 요소만\n` +
    `numbers.filter((n) => n % 2 === 0)\n\n` +
    `원본: [${numbers}]\n` +
    `결과: [${evens}]`;
});

btnReduce.addEventListener('click', () => {
  const sum = numbers.reduce((acc, n) => acc + n, 0);
  outputArray.textContent =
    `// reduce: 하나의 값으로 합치기\n` +
    `numbers.reduce((acc, n) => acc + n, 0)\n\n` +
    `원본: [${numbers}]\n` +
    `합계: ${sum}`;
});

// ============================================
// 4. 템플릿 리터럴
// ============================================
const btnTemplate = document.getElementById('btn-template');
const outputTemplate = document.getElementById('output-template');

btnTemplate.addEventListener('click', () => {
  const name = document.getElementById('user-name').value;
  const age = Number(document.getElementById('user-age').value);

  // 템플릿 리터럴: 백틱(`)으로 감싸고 ${변수}로 삽입
  const greeting = `안녕하세요, ${name}님! ${age}세이시군요.`;
  const multiLine = `여러 줄도
자유롭게
작성 가능!`;

  outputTemplate.textContent =
    `// 템플릿 리터럴 사용\n` +
    "const greeting = `안녕하세요, ${name}님! ${age}세이시군요.`;\n\n" +
    `결과: "${greeting}"\n\n` +
    `// 여러 줄 문자열도 OK\n` +
    `${multiLine}`;
});

// ============================================
// 5. 구조 분해 할당
// ============================================
const btnDestructure = document.getElementById('btn-destructure');
const outputDestructure = document.getElementById('output-destructure');

btnDestructure.addEventListener('click', () => {
  // 객체 구조 분해
  const person = { name: '홍길동', age: 25, job: '개발자' };
  const { name, age, job } = person;

  // 배열 구조 분해
  const colors = ['빨강', '파랑', '초록'];
  const [first, second, third] = colors;

  outputDestructure.textContent =
    `// 객체 구조 분해\n` +
    `const person = { name: '홍길동', age: 25, job: '개발자' };\n` +
    `const { name, age, job } = person;\n` +
    `→ name: "${name}", age: ${age}, job: "${job}"\n\n` +
    `// 배열 구조 분해\n` +
    `const colors = ['빨강', '파랑', '초록'];\n` +
    `const [first, second, third] = colors;\n` +
    `→ first: "${first}", second: "${second}", third: "${third}"`;
});
