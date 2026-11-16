const PASSING_PERCENTAGE = 67;

function isArray(value) {
  return Array.isArray(value);
}

/**
 * validateQuizData(data) возвращает true, только если выполнены семь условий:
    - корень: объект, но не null и не массив;
    - quizTitle: непустая строка;
    - correctAnswers: непустой массив;
    - attempts: непустой массив;
    - каждая попытка: объект, но не null и не массив;
    - её name: непустая после trim() строка;
    - answers: массив той же длины, что correctAnswers.
 * @param {*} data 
 * @returns 
 */
export function validateQuizData(data) {
  // проверяем корень (объект, не null и не массив)
  if (typeof data !== "object" || data === null || isArray(data)) {
     console.log(`ValidateQuizData: data is not object || data is null || data not array`)
    return false;
  }
  // проверяем quizTitle (непустая строка)
  if (typeof data.quizTitle !== "string" || data.quizTitle.trim() === "") {
    console.log(`ValidateQuizData: строка пустая`)
    return false;
  }
  // проверяем correctAnswers и attempts
  return (
    isArray(data.correctAnswers) &&
    isArray(data.attempts) &&
    isValidAttempts(data)
  );
}

function isValidAttempts(data) {
  const expectedLength = data.correctAnswers.length;
  return data.attempts.every((attempt) => {
    // элемент попытки должен быть объектом
    if (typeof attempt !== "object" || attempt === null || isArray(attempt)) {
      return false;
    }
    // непустое имя
    const hasValidName =
      typeof attempt.name === "string" && attempt.name.trim() !== "";
    // массив answers нужной длины
    const hasValidAnswers =
      isArray(attempt.answers) && attempt.answers.length === expectedLength;
      console.log(`ValidateQuizData: hasValidName/hasValidAnswers = ${hasValidName}/${hasValidAnswers}`)
    return hasValidName && hasValidAnswers;
  });
}

/**
 * calculateAttempt(attempt, correctAnswers) возвращает ровно четыре поля:
 * name после trim(),
 * score с числом совпадений по индексу,
 * percentage с округлённым через Math.round() процентом результата и
 * passed. Поле passed равно true при результате не ниже 67 и false при результате ниже 67.
 * @param {*} attempt
 * @param {*} correctAnswers
 * @returns
 */
export function calculateAttempt(attempt, correctAnswers) {
  // посчитаем score, percentage и passed для одной попытки
  const questionCount = correctAnswers.length;
  // Считаем число совпадений по индексу
  const score = attempt.answers.reduce((acc, answer, index) => {
    return answer === correctAnswers[index] ? acc + 1 : acc;
  }, 0);
  // Считаем процент и округлим через Math.round(); порог хранится в PASSING_PERCENTAGE.
  const percentage =
    questionCount > 0 ? Math.round((score / questionCount) * 100) : 0;
  return {
    name: attempt.name.trim(),
    score,
    percentage,
    passed: percentage >= PASSING_PERCENTAGE,
  };
}

/**
 * calculateReport(data) возвращает ровно восемь полей:
Поле              Значение
quizTitle         название после trim()
questionCount     длина correctAnswers, то есть число вопросов
participantCount  число попыток
averagePercentage среднее по уже округлённым процентам, ещё раз округлённое через Math.round()
passedCount       число попыток с passed: true
threshold         число 67 из готовой константы
best              полный объект лучшей попытки из четырёх полей; при равенстве остаётся первый участник
attempts          рассчитанные попытки в исходном порядке

 * @param {*} data 
 * @returns 
 */
export function calculateReport(data) {
  // рассчитаем все попытки и сводку.
  // при равном score оставим первого лучшего участника.
  const questionCount = data.correctAnswers.length;
  const participantCount = data.attempts.length;
  // Рассчитываем каждую попытку в исходном порядке
  const attempts = data.attempts.map((attempt) =>
    calculateAttempt(attempt, data.correctAnswers),
  );
  // считаем сумму уже округлённых процентов и число прошедших порог
  let percentageSum = 0;
  let passedCount = 0;
  let best = null;

  for (const attempt of attempts) {
    percentageSum += attempt.percentage;
    if (attempt.passed) {
      passedCount += 1;
    }
    // при равенстве score оставляем первого лучшего участника (строгое сравнение >)
    if (best === null || attempt.score > best.score) {
      best = attempt;
    }
  }
  const averagePercentage =
    participantCount > 0 ? Math.round(percentageSum / participantCount) : 0;

  return {
    quizTitle: data.quizTitle.trim(),
    questionCount,
    participantCount,
    averagePercentage,
    passedCount,
    threshold: PASSING_PERCENTAGE,
    best,
    attempts,
  };
}
