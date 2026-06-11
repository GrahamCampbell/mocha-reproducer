# mocha-reproducer

Reproduction for [mochajs/mocha#6053](https://github.com/mochajs/mocha/issues/6053):
parallel mode's serializer mutates objects reachable from a test's error in
place, corrupting shared modules for the reused worker and losing the file's
results.

## Layout

- `test/a-failing.spec.js` — a failing test whose error references an object
  graph that reaches `node:crypto`.
- `test/b-victim-1.spec.js` … `test/b-victim-4.spec.js` — identical innocent
  tests, so at least one runs on the reused worker after the failing file.
- `smoke.js` — the core defect demonstrated with no test runner involved.

## Run

```sh
npm install
npm test
```

Expected: one failure (`boom`) reported, `crypto` left intact.

Actual: the `boom` failure is never reported; instead an
`Uncaught TypeError: Cannot delete property 'getRandomValues' of #<Object>`
appears with a one-line stack, and a victim test fails with
`crypto module was mutated: randomBytes is undefined, createHash is undefined`.

Note that `--jobs` must be at least 2: `--parallel --jobs 1` runs the files in
the main process without workers, so no IPC serialization occurs and the bug
does not trigger.

Compare with serial mode, which reports the `boom` failure correctly and
leaves `crypto` intact:

```sh
npm run test:serial
```

The standalone six-line demonstration:

```sh
npm run smoke
```
