const test = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./scripts.js');

test('Book: создание и getInfo', () => {
  const book = new Book('Война и мир', 'Лев Толстой');
  assert.strictEqual(book.title, 'Война и мир');
  assert.strictEqual(book.author, 'Лев Толстой');
  assert.strictEqual(book.getInfo(), 'Война и мир — Лев Толстой');
});

test('Book: changeTitle меняет название', () => {
  const book = new Book('Старое название', 'Автор');
  book.changeTitle('Новое название');
  assert.strictEqual(book.title, 'Новое название');
  assert.strictEqual(book.getInfo(), 'Новое название — Автор');
});

test('EBook: наследование и getFileName', () => {
  const ebook = new EBook('JavaScript', 'Иван', 'pdf');
  assert.strictEqual(ebook.title, 'JavaScript');
  assert.strictEqual(ebook.author, 'Иван');
  assert.strictEqual(ebook.format, 'pdf');
  assert.strictEqual(ebook.getInfo(), 'JavaScript — Иван');
  assert.strictEqual(ebook.getFileName(), 'JavaScript.pdf');
});

test('EBook: изменение названия отражается в getFileName', () => {
  const ebook = new EBook('Старая', 'Автор', 'epub');
  ebook.changeTitle('Новая');
  assert.strictEqual(ebook.getFileName(), 'Новая.epub');
});
