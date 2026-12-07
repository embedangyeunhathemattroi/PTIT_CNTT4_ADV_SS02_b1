const fs = require('node:fs');
const path = require('node:path');

const dataFile = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(dataFile)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function save(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2) + '\n');
}

function titleOf(value) {
  const title = (value || '').trim();
  if (!title) throw new Error('Tên việc không được rỗng.');
  return title;
}

function taskOf(data, value) {
  if (!/^[1-9]\d*$/.test(value || '')) throw new Error('Số việc không hợp lệ.');
  const task = data.tasks.find(item => item.id === Number(value));
  if (!task) throw new Error(`Không có việc #${value}.`);
  return task;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() + 1 === month && date.getUTCDate() === day;
}

function main([command, ...args]) {
  const data = load();
  if (command === 'add') {
    let due = null;
    const dueAt = args.indexOf('--due');
    if (dueAt !== -1) {
      due = args[dueAt + 1];
      if (!validDate(due)) throw new Error('Ngày hạn không hợp lệ; dùng YYYY-MM-DD.');
      args.splice(dueAt, 2);
    }
    const title = titleOf(args.join(' '));
    const task = { id: data.nextId++, title, done: false, due };
    data.tasks.push(task);
    save(data);
    return `Đã thêm #${task.id}: ${title}`;
  }
  if (command === 'list') {
    return data.tasks.length ? data.tasks.map(task => `#${task.id} [${task.done ? 'x' : ' '}] ${task.title}${task.due ? ` (hạn ${task.due})` : ''}`).join('\n') : 'Chưa có việc nào.';
  }
  if (command === 'done') {
    const task = taskOf(data, args[0]);
    task.done = true;
    save(data);
    return `Đã xong #${task.id}: ${task.title}`;
  }
  if (command === 'rename') {
    const task = taskOf(data, args[0]);
    task.title = titleOf(args.slice(1).join(' '));
    save(data);
    return `Đã đổi tên #${task.id}: ${task.title}`;
  }
  if (command === 'delete') {
    const task = taskOf(data, args[0]);
    data.tasks = data.tasks.filter(item => item.id !== task.id);
    save(data);
    return `Đã xóa #${task.id}: ${task.title}`;
  }
  throw new Error('Lệnh không hợp lệ. Dùng add, list, done, rename hoặc delete.');
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
