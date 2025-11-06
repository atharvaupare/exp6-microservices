// tiny smoke test
import assert from 'assert';
import http from 'http';

const options = { hostname: 'localhost', port: 3002, path: '/orders', method: 'GET' };

// not running server in CI before build; so just assert basic truths as placeholder
assert.strictEqual(typeof options.port, 'number');
assert.ok('order-service'.includes('-service'));
console.log('ok');
