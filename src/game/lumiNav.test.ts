import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLumiHomeAction, sanitizeSafeReturnUrl } from './lumiNav';

test('sanitizeSafeReturnUrl allows http, https, and relative paths while blocking unsafe protocols', () => {
  assert.equal(
    sanitizeSafeReturnUrl('https://guru.github.io/lumi/'),
    'https://guru.github.io/lumi/',
  );
  assert.equal(sanitizeSafeReturnUrl('../index.html'), '../index.html');
  assert.equal(sanitizeSafeReturnUrl('/lumi'), '/lumi');
  assert.equal(sanitizeSafeReturnUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeSafeReturnUrl('//evil.example.com'), null);
});

test('resolveLumiHomeAction prioritizes query param, then configuredUrl, then referrer, then history_back', () => {
  const fromParam = resolveLumiHomeAction({
    search: '?home=https%3A%2F%2Flumi.example.com%2Fberanda',
    configuredUrl: 'https://configured.example.com',
    referrer: 'https://ref.example.com',
    historyLength: 3,
    currentHref: 'https://game.example.com/',
  });
  assert.deepEqual(fromParam, {
    type: 'redirect',
    url: 'https://lumi.example.com/beranda',
  });

  const fromConfig = resolveLumiHomeAction({
    search: '',
    configuredUrl: '../lumi.html',
    referrer: 'https://ref.example.com',
    historyLength: 3,
    currentHref: 'https://game.example.com/',
  });
  assert.deepEqual(fromConfig, { type: 'redirect', url: '../lumi.html' });

  const fromReferrer = resolveLumiHomeAction({
    search: '',
    configuredUrl: '',
    referrer: 'https://guru.github.io/lumi/',
    historyLength: 2,
    currentHref: 'https://guru.github.io/misi6/',
  });
  assert.deepEqual(fromReferrer, {
    type: 'redirect',
    url: 'https://guru.github.io/lumi/',
  });

  const fromHistory = resolveLumiHomeAction({
    search: '',
    configuredUrl: '',
    referrer: '',
    historyLength: 2,
    currentHref: 'https://guru.github.io/misi6/',
  });
  assert.deepEqual(fromHistory, { type: 'history_back' });

  const standalone = resolveLumiHomeAction({
    search: '',
    configuredUrl: '',
    referrer: '',
    historyLength: 1,
    currentHref: 'https://guru.github.io/misi6/',
  });
  assert.deepEqual(standalone, { type: 'standalone_notice' });
});
