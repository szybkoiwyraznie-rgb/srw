/** ADR 0048: daty zapisu z historii, bez dopisywania minut ani dat wdrożenia. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajCoNowego } from '../tools/content-loader.mjs';
import { listaDziennika, renderCoNowego } from '../src/srw/render-whatsnew.js';

const audit = JSON.parse(fs.readFileSync('docs/audits/daty-co-nowego.json', 'utf8'));
const raw = fs.readFileSync('content/co-nowego.md', 'utf8');
const parts = raw.split(/^## (.+)\n/m);
const sections = Array.from({ length: (parts.length - 1) / 2 }, (_, i) => ({
  heading: parts[i * 2 + 1], text: parts[i * 2 + 2],
}));
const sha = s => createHash('sha256').update(s.trim()).digest('hex');
const warsaw = iso => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(iso)).map(p => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
};

test('daty dziennika: wszystkie 219 audytowanych treści mają źródło i czas UTC poprawnie przeliczony na Warszawę', () => {
  assert.equal(audit.strefa, 'Europe/Warsaw');
  assert.equal(audit.wpisy.length, 219);
  assert.equal(audit.liczbaSprawdzonychCommitow, 398);
  assert.equal(audit.liczbaSprawdzonychPR, 48);
  assert.equal(new Set(audit.wpisy.map(r => r.sha256Tresci)).size, 219);
  for (const r of audit.wpisy) {
    assert.match(r.commit, /^[a-f0-9]{40}$/);
    assert.match(r.sha256Tresci, /^[a-f0-9]{64}$/);
    assert.ok(Number.isInteger(r.pullRequest) && r.pullRequest > 0);
    assert.match(r.zapisano, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
    assert.equal(r.naglowek, warsaw(r.zapisano), r.poprzedniNaglowek);
    const entry = sections.filter(s => sha(s.text) === r.sha256Tresci);
    assert.equal(entry.length, 1, `${r.poprzedniNaglowek}: oryginalna treść pozostaje dokładnie raz`);
    assert.equal(entry[0].heading, r.naglowek);
  }
});

test('daty dziennika: korekta jest indywidualna, zachowuje prawidłowe daty i rozpoznaje wcześniejszą identyczną treść', () => {
  assert.equal(audit.wpisy.filter(r => r.poprzedniNaglowek !== r.naglowek).length, 202);
  assert.equal(audit.wpisy.filter(r => r.poprzedniNaglowek === r.naglowek).length, 17);
  assert.equal(audit.wpisy.filter(r => r.metoda === 'earlier-identical-body').length, 4);
  const byOld = new Map(audit.wpisy.map(r => [r.poprzedniNaglowek, r]));
  assert.equal(byOld.get('2026-12-01 22:52').naglowek, '2026-12-26 12:58');
  assert.equal(byOld.get('2026-12-01 22:51').naglowek, '2026-12-25 13:59');
  assert.equal(byOld.get('2026-11-27 21:45').naglowek, '2026-11-29 21:47', 'oryginalny commit PR #54, nie data squasha');
  assert.equal(byOld.get('2026-11-25 18:20').naglowekWZrodle, '2026-11-23 23:56');
});

test('daty dziennika: najnowsze są pierwsze, a wspólna minuta nie jest sztucznie rozsuwana', () => {
  const dates = sections.map(s => s.heading);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(dates.filter(s => s === '2026-10-18 00:03').length, 2);
  const loaded = wczytajCoNowego();
  assert.equal(loaded.length, sections.length, 'żaden wpis nie znika przez powtórzony nagłówek');
  assert.equal(`${loaded[0].data} ${loaded[0].czas}`, dates[0]);
  assert.equal(warsaw('2026-12-14T23:07:29Z'), '2026-12-15 00:07');
  assert.equal(warsaw('2026-10-17T22:03:00Z'), '2026-10-18 00:03', 'czas letni to UTC+2, a nie sztywne UTC+1');
});

test('daty dziennika: pełny widok i wspólna lista objaśniają datę zapisu, nie publikację', () => {
  const old = globalThis.SRW_DATA;
  try {
    globalThis.SRW_DATA = { coNowego: [{ data: '2026-12-26', czas: '12:58', html: '<p>Rozmowy pokładowe</p>' }] };
    assert.match(renderCoNowego(), /daty zapisu wpisów, czas Warszawy/);
    assert.match(listaDziennika(8), /aria-label="Wpisy według daty zapisu, czas Warszawy"/);
    assert.match(listaDziennika(8), /2026-12-26<br>12:58/);
    assert.doesNotMatch(renderCoNowego(), /godzina publikacji/);
  } finally { globalThis.SRW_DATA = old; }
});
