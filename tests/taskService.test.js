// These tests are your spec — they describe exactly what the service must do.
// Run them with:  npm test
//
// Right now they all FAIL (red). Your job: make them all PASS (green).
// That's the red → green cycle from Test-Driven Development.

const { addTask, getTasks, completeTask } = require('../src/services/taskService');

// ─── addTask ────────────────────────────────────────────────────────────────

describe('addTask', () => {
  test('returns a task object with the given title', () => {
    const task = addTask('Buy groceries');
    expect(task).toMatchObject({ title: 'Buy groceries', done: false });
  });

  test('assigns a unique id to each task', () => {
    const a = addTask('Task A');
    const b = addTask('Task B');
    expect(a.id).toBeDefined();
    expect(b.id).toBeDefined();
    expect(a.id).not.toBe(b.id);
  });

  test('returns null when title is empty', () => {
    expect(addTask('')).toBeNull();
  });

  test('returns null when title is only whitespace', () => {
    expect(addTask('   ')).toBeNull();
  });
});

// ─── getTasks ───────────────────────────────────────────────────────────────

describe('getTasks', () => {
  test('returns an array', () => {
    expect(Array.isArray(getTasks())).toBe(true);
  });

  test('includes tasks that were added', () => {
    addTask('Write tests');
    const titles = getTasks().map((t) => t.title);
    expect(titles).toContain('Write tests');
  });
});

// ─── completeTask ────────────────────────────────────────────────────────────

describe('completeTask', () => {
  test('sets done to true on the matching task', () => {
    const task = addTask('Deploy to prod');
    const updated = completeTask(task.id);
    expect(updated.done).toBe(true);
  });

  test('returns null for an id that does not exist', () => {
    expect(completeTask('nonexistent-id')).toBeNull();
  });
});
