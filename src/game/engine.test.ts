import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyDefenseDelta,
  clampDefensePower,
  computeFinalEvaluation,
  createInitialProgressState,
  evaluateArea1Choice,
  evaluateArea2Match,
  evaluateArea3Choice,
  evaluateArea4Choice,
  getCompletedAreasCount,
  getNextAvailableArea,
  isAreaUnlocked,
} from './engine';

test('initial progress unlocks only Area 1 and starts at 30 defense power', () => {
  const state = createInitialProgressState();
  assert.equal(state.defensePower, 30);
  assert.equal(isAreaUnlocked(state, 1), true);
  assert.equal(isAreaUnlocked(state, 2), false);
  assert.equal(isAreaUnlocked(state, 3), false);
  assert.equal(isAreaUnlocked(state, 4), false);
  assert.equal(getCompletedAreasCount(state), 0);
  assert.equal(getNextAvailableArea(state), 1);
});

test('sequential area unlocking advances accurately', () => {
  const state = createInitialProgressState();
  state.area1.completed = true;
  assert.equal(isAreaUnlocked(state, 2), true);
  assert.equal(isAreaUnlocked(state, 3), false);
  assert.equal(getNextAvailableArea(state), 2);

  state.area2.completed = true;
  state.area3.completed = true;
  state.area4.completed = true;
  assert.equal(getCompletedAreasCount(state), 4);
  assert.equal(getNextAvailableArea(state), 'results');
});

test('defense power clamps cleanly between 15 and 100', () => {
  assert.equal(clampDefensePower(120), 100);
  assert.equal(clampDefensePower(-10), 15);
  assert.equal(applyDefenseDelta(95, 10), 100);
  assert.equal(applyDefenseDelta(20, -10), 15);
});

test('Area 1, 2, 3, and 4 evaluators return explanatory feedback and accurate deltas', () => {
  const a1Right = evaluateArea1Choice('a1-1', 'mencurigakan');
  assert.equal(a1Right.isCorrect, true);
  assert.ok(a1Right.defenseDelta > 0);
  assert.ok(a1Right.feedback.length > 20);

  const a1Wrong = evaluateArea1Choice('a1-1', 'aman');
  assert.equal(a1Wrong.isCorrect, false);
  assert.equal(a1Wrong.defenseDelta, 0);

  const a2Match = evaluateArea2Match('p1', 'p1');
  assert.equal(a2Match.isMatch, true);
  const a2Mismatch = evaluateArea2Match('p1', 'p2');
  assert.equal(a2Mismatch.isMatch, false);

  const a3Best = evaluateArea3Choice('a3-1', 'a3-1-b');
  assert.equal(a3Best.isBest, true);
  const a3Retry = evaluateArea3Choice('a3-1', 'a3-1-a');
  assert.equal(a3Retry.isBest, false);

  const a4Best = evaluateArea4Choice('a4-6', 'a4-6-b');
  assert.equal(a4Best.isBest, true);
  assert.equal(a4Best.defenseDelta, 10);
});

test('final evaluation computes passing threshold and encouraging fallback without failing student', () => {
  const passingState = createInitialProgressState();
  passingState.defensePower = 94;
  passingState.area1 = { completed: true, firstTryCorrect: 5, totalItems: 6 };
  passingState.area2 = { completed: true, firstTryCorrect: 4, totalItems: 5 };
  passingState.area3 = { completed: true, firstTryCorrect: 5, totalItems: 5 };
  passingState.area4 = { completed: true, firstTryCorrect: 5, totalItems: 6 };

  const passEval = computeFinalEvaluation(passingState);
  assert.equal(passEval.totalCorrect, 19);
  assert.equal(passEval.totalQuestions, 22);
  assert.equal(passEval.accuracyPercent, 86);
  assert.equal(passEval.passedThreshold, true);

  const retryState = createInitialProgressState();
  retryState.defensePower = 55;
  retryState.area1 = { completed: true, firstTryCorrect: 2, totalItems: 6 };
  retryState.area2 = { completed: true, firstTryCorrect: 2, totalItems: 5 };
  retryState.area3 = { completed: true, firstTryCorrect: 2, totalItems: 5 };
  retryState.area4 = { completed: true, firstTryCorrect: 2, totalItems: 6 };

  const retryEval = computeFinalEvaluation(retryState);
  assert.equal(retryEval.passedThreshold, false);
  assert.match(retryEval.encouragementMessage, /mengulang tantangan/i);
});
