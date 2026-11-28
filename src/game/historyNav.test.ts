import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveBackHomeStrategy, sanitizeReferrerUrl } from './historyNav';

test('sanitizeReferrerUrl accepts valid different http/https referrers and rejects unsafe ones', () => {
  assert.equal(
    sanitizeReferrerUrl('https://app.lumi.education/run/123', 'https://user.github.io/misi6/'),
    'https://app.lumi.education/run/123',
  );
  assert.equal(
    sanitizeReferrerUrl('https://user.github.io/misi6/', 'https://user.github.io/misi6/'),
    null,
  );
  assert.equal(
    sanitizeReferrerUrl('javascript:alert(1)', 'https://user.github.io/misi6/'),
    null,
  );
});

test('resolveBackHomeStrategy prefers history_back, then referrer, then close_tab, then game_title', () => {
  assert.deepEqual(
    resolveBackHomeStrategy({
      historyLength: 2,
      referrer: 'https://lumi.example.com/map',
      currentHref: 'https://user.github.io/misi6/',
      hasOpener: false,
    }),
    {
      type: 'history_back',
      fallbackReferrer: 'https://lumi.example.com/map',
      canCloseOpener: false,
    },
  );

  assert.deepEqual(
    resolveBackHomeStrategy({
      historyLength: 1,
      referrer: 'https://lumi.example.com/map',
      currentHref: 'https://user.github.io/misi6/',
      hasOpener: false,
    }),
    { type: 'referrer', url: 'https://lumi.example.com/map' },
  );

  assert.deepEqual(
    resolveBackHomeStrategy({
      historyLength: 1,
      referrer: '',
      currentHref: 'https://user.github.io/misi6/',
      hasOpener: true,
    }),
    { type: 'close_tab' },
  );

  assert.deepEqual(
    resolveBackHomeStrategy({
      historyLength: 1,
      referrer: '',
      currentHref: 'https://user.github.io/misi6/',
      hasOpener: false,
    }),
    { type: 'game_title' },
  );
});
