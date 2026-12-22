import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseHashRoute,
  routeToHash,
  getTopNavSection,
} from './navigation';

test('parseHashRoute parses home, about, team, contact, and service routes', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/'), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/about'), { page: 'about' });
  assert.deepEqual(parseHashRoute('#/team'), { page: 'team' });
  assert.deepEqual(parseHashRoute('#/our-team'), { page: 'team' });
  assert.deepEqual(parseHashRoute('#/contact'), { page: 'contact' });
  assert.deepEqual(parseHashRoute('#/services/speech-therapy'), {
    page: 'service',
    serviceId: 'speech-therapy',
  });
  assert.deepEqual(parseHashRoute('#/services/special-school/'), {
    page: 'service',
    serviceId: 'special-school',
  });
});

test('parseHashRoute safely falls back to home for unknown routes', () => {
  assert.deepEqual(parseHashRoute('#/services/unknown-id'), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/random-page'), { page: 'home' });
});

test('routeToHash and getTopNavSection remain consistent across all routes', () => {
  assert.equal(routeToHash({ page: 'home' }), '#/');
  assert.equal(
    routeToHash({ page: 'service', serviceId: 'aba-therapy' }),
    '#/services/aba-therapy'
  );
  assert.equal(routeToHash({ page: 'team' }), '#/team');
  assert.equal(routeToHash({ page: 'contact' }), '#/contact');

  assert.equal(getTopNavSection({ page: 'team' }), 'about');
  assert.equal(getTopNavSection({ page: 'about' }), 'about');
  assert.equal(
    getTopNavSection({ page: 'service', serviceId: 'preschool-program' }),
    'services'
  );
  assert.equal(getTopNavSection({ page: 'contact' }), 'contact');
});
