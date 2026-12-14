import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURATED_PROJECTS,
  PORTFOLIO_INVENTORY_STATS,
  SKILL_IDENTITIES,
  STACK_CAPABILITY_ROWS,
  computeRadarPoint,
  computeRadarPolygonPoints,
  filterCuratedProjects,
  getFeaturedHomeProjects,
} from './portfolioData';

test('curated projects dataset contains 15 high-skill repositories with valid links and stacks', () => {
  assert.equal(CURATED_PROJECTS.length, PORTFOLIO_INVENTORY_STATS.curatedFlagshipCount);
  assert.equal(CURATED_PROJECTS.length, 15);

  const ids = new Set<string>();
  for (const project of CURATED_PROJECTS) {
    assert.ok(!ids.has(project.id), `Duplicate project id: ${project.id}`);
    ids.add(project.id);
    assert.ok(project.name.trim().length > 0);
    assert.ok(project.summary.trim().length > 20);
    assert.ok(project.stack.length >= 4, `Project ${project.name} should list verified stack dependencies`);
    assert.ok(project.repoUrl.startsWith('https://github.com/Justin-io'));
  }
});

test('curated projects strictly exclude generic templates, forks, incomplete repos, and legacy experiments', () => {
  const excludedTerms = [
    'shoproyince',
    'whatsasena',
    'virusx',
    'ig-phishing',
    'wallflow',
    'brain.js',
    'gamkersgpt',
    'f.r.i.d.a.y',
    'cheking-',
    'projectss',
    'aegis-iam',
    'promptfortress',
    'causality engine',
    'slayer-md',
    'queen-lara',
    'jarvisv12',
    'envelope open',
  ];

  const serialized = JSON.stringify(CURATED_PROJECTS).toLowerCase();
  for (const term of excludedTerms) {
    assert.ok(!serialized.includes(term), `Excluded generic/fork repository leaked: ${term}`);
  }
});

test('skill identities cover all 5 technical themes and filter cleanly', () => {
  assert.equal(SKILL_IDENTITIES.length, 5);
  assert.equal(STACK_CAPABILITY_ROWS.length, 5);

  let totalAcrossDomains = 0;
  const projectIdSet = new Set(CURATED_PROJECTS.map((p) => p.id));
  for (const identity of SKILL_IDENTITIES) {
    const domainProjects = filterCuratedProjects(identity.id);
    assert.ok(domainProjects.length >= 2, `Domain ${identity.id} must have at least 2 curated projects`);
    for (const featuredId of identity.featuredProjectIds) {
      assert.ok(projectIdSet.has(featuredId), `Missing curated project id: ${featuredId}`);
    }
    totalAcrossDomains += domainProjects.length;
  }

  assert.equal(totalAcrossDomains, CURATED_PROJECTS.length);
  assert.equal(filterCuratedProjects('all').length, CURATED_PROJECTS.length);
  assert.equal(getFeaturedHomeProjects().length, 6);
});

test('radar geometry helper computes deterministic 12-o-clock top vertex and valid SVG polygon', () => {
  const topPoint = computeRadarPoint(0, 5, 100, 180, 180, 24);
  assert.equal(topPoint.x, 180);
  assert.equal(topPoint.y, 80);
  assert.equal(topPoint.labelX, 180);
  assert.equal(topPoint.labelY, 56);

  const polygon = computeRadarPolygonPoints([100, 80, 90, 85, 95], 100, 180, 180);
  const pairs = polygon.split(' ');
  assert.equal(pairs.length, 5);
  assert.equal(pairs[0], '180,80');
});

test('portfolioData contains zero Unicode em dashes or en dashes', () => {
  const serialized = JSON.stringify({
    PORTFOLIO_INVENTORY_STATS,
    SKILL_IDENTITIES,
    STACK_CAPABILITY_ROWS,
    CURATED_PROJECTS,
  });
  assert.equal(/[\u2014\u2013]/.test(serialized), false);
});
