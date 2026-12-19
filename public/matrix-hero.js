(function () {
  const hero = document.querySelector('.matrix-hero');
  if (!hero) return;

  const codeField = hero.querySelector('.matrix-code-field');
  if (codeField) {
    const codeSamples = [
      ['const studio = await buildExperience();', 'const design = createInterface();', 'const routes = await loadContent();', 'const page = compose({ design, routes });', 'return publish(page);'],
      ['async function renderPage(route) {', '  const data = await fetchContent(route);', '  await cache.set(route, data);', '  return createView(data);', '}'],
      ['const workflow = definePipeline({', '  build: "optimized",', '  test: "verified",', '  cache: "warm",', '  deploy: "automatic"', '});'],
      ['export async function GET(request) {', '  const projects = await getProjects();', '  const total = projects.length;', '  return Response.json({ projects, total });', '}'],
      ['const theme = {', '  background: "cream",', '  accent: "orange",', '  contrast: "accessible",', '  focus: "visible"', '};'],
      ['database.connect();', 'cache.prepare();', 'routes.register();', 'health.check();', 'server.listen();']
    ];
    let resizeTimer = 0;

    const renderCodeField = () => {
      const columnCount = Math.max(3, Math.min(12, Math.ceil(window.innerWidth / 180)));
      if (codeField.dataset.columns === String(columnCount)) return;

      codeField.replaceChildren();
      codeField.style.setProperty('--matrix-code-columns', String(columnCount));
      for (let index = 0; index < columnCount; index += 1) {
        const column = document.createElement('div');
        column.className = 'matrix-code-column';
        column.style.setProperty('--matrix-code-duration', `${20 + (index % 5) * 2}s`);
        column.style.setProperty('--matrix-code-delay', `${-(index * 1.5)}s`);

        const track = document.createElement('div');
        track.className = 'matrix-code-track';
        const sample = codeSamples[index % codeSamples.length];
        for (let copy = 0; copy < 2; copy += 1) {
          const code = document.createElement('div');
          code.className = 'matrix-code-copy';
          sample.forEach((line) => {
            const row = document.createElement('span');
            row.className = 'matrix-code-row';
            row.textContent = line;
            code.append(row);
          });
          track.append(code);
        }

        column.append(track);
        codeField.append(column);
      }
      codeField.dataset.columns = String(columnCount);
    };

    renderCodeField();
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(renderCodeField, 150);
    }, { passive: true });
  }

  const techTrack = hero.nextElementSibling?.querySelector('.tech-strip__track');
  const techSet = techTrack?.querySelector('.tech-strip__set');
  if (techTrack && techSet && !techTrack.classList.contains('tech-strip__track--loop')) {
    const duplicate = techSet.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    techTrack.append(duplicate);
    techTrack.classList.add('tech-strip__track--loop');
  }

  const mobileBrand = document.createElement('img');
  mobileBrand.className = 'matrix-mobile-brand';
  mobileBrand.src = '/eaglebytes-logo-dark.png';
  mobileBrand.alt = 'EagleBytes';
  hero.querySelector('.cloud-panel .panel-top')?.prepend(mobileBrand);

  const terminalBrand = hero.querySelector('.terminal-brand');
  const terminalTitle = terminalBrand && [...terminalBrand.children].find((child) =>
    child.tagName === 'SPAN' && !child.classList.contains('terminal-mark')
  );
  terminalTitle?.classList.add('terminal-brand-title');
  if (terminalBrand && !terminalBrand.querySelector('.terminal-brand-logo')) {
    const terminalLogo = document.createElement('img');
    terminalLogo.className = 'terminal-brand-logo';
    terminalLogo.src = '/eaglebytes-logo-light.png';
    terminalLogo.alt = 'EagleBytes';
    terminalBrand.append(terminalLogo);
  }

  const particleField = hero.querySelector('.matrix-particles');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (particleField && !reducedMotion) {
    for (let i = 0; i < 28; i += 1) {
      const particle = document.createElement('i');
      particle.className = 'matrix-particle';
      particle.style.left = `${(i * 37 + 11) % 100}%`;
      particle.style.top = `${(i * 53 + 7) % 100}%`;
      particle.style.setProperty('--particle-opacity', `${0.12 + ((i * 7) % 20) / 100}`);
      particle.style.setProperty('--particle-speed', `${9 + (i % 8) * 1.7}s`);
      particle.style.setProperty('--particle-delay', `${-((i * 3) % 17)}s`);
      particle.style.setProperty('--particle-x', `${(i % 2 ? 1 : -1) * (8 + (i % 5) * 4)}px`);
      particleField.append(particle);
    }
  }

  const cloudPanel = hero.querySelector('.cloud-panel');
  const editor = cloudPanel?.querySelector('.yaml-editor');
  const editorTitle = cloudPanel?.querySelector('.cloud-heading > span:last-child');
  const editorBrand = cloudPanel?.querySelector('.aws-mark');
  const editorStatus = cloudPanel?.querySelector('.cloud-status b');
  const techButtons = [...hero.querySelectorAll('[data-tech]')];
  const codeLine = (...parts) => parts.map(([text, kind]) => ({ text, kind }));
  const editorExamples = {
    aws: {
      brand: 'aws',
      title: 'AWS · cloud-edge.yml',
      lines: [
        codeLine(['service:', 'key'], [' cloud-edge', 'value']),
        codeLine(['region:', 'key'], [' ap-southeast-2', 'number']),
        codeLine(['cdn:', 'key'], [' CloudFront', 'value'], [' + SSL', 'plain']),
        codeLine(['backups:', 'key'], [' daily-encrypted', 'string'])
      ]
    },
    wordpress: {
      brand: 'WP',
      title: 'WordPress · functions.php',
      lines: [
        codeLine(['<?php', 'keyword']),
        codeLine(['add_action', 'function'], ["('init', function () {", 'plain']),
        codeLine(['  register_post_type', 'function'], ["('project', $args);", 'plain']),
        codeLine(['});', 'keyword'])
      ]
    },
    javascript: {
      brand: 'JS',
      title: 'JavaScript · app.js',
      lines: [
        codeLine(['const', 'keyword'], [' handler = async (request) => {', 'plain']),
        codeLine(['  const', 'keyword'], [' projects = await loadProjects();', 'plain']),
        codeLine(['  return', 'keyword'], [' Response.json(projects);', 'function']),
        codeLine(['};', 'plain'])
      ]
    },
    php: {
      brand: 'PHP',
      title: 'PHP · routes.php',
      lines: [
        codeLine(['Route::middleware', 'function'], ["('web')->group(function () {", 'plain']),
        codeLine(['  Route::get', 'function'], ["('/projects', fn () =>", 'plain']),
        codeLine(['    Project::latest()->get();', 'value']),
        codeLine(['});', 'plain'])
      ]
    },
    react: {
      brand: 'React',
      title: 'React · ProjectGrid.jsx',
      lines: [
        codeLine(['function', 'keyword'], [' ProjectGrid({ items }) {', 'plain']),
        codeLine(['  return', 'keyword'], [' <section className="grid">', 'tag']),
        codeLine(['    {items.map', 'function'], ['(item => <Card key={item.id} />)}', 'plain']),
        codeLine(['  </section>; }', 'tag'])
      ]
    },
    shopify: {
      brand: 'S',
      title: 'Shopify · collection.liquid',
      lines: [
        codeLine(['{% for', 'keyword'], [' product in products %}', 'plain']),
        codeLine(['  <h2>', 'tag'], ['{{ product.title }}', 'value'], ['</h2>', 'tag']),
        codeLine(['  {{ product.price | money }}', 'value']),
        codeLine(['{% endfor %}', 'keyword'])
      ]
    },
    mysql: {
      brand: 'MySQL',
      title: 'MySQL · projects.sql',
      lines: [
        codeLine(['SELECT', 'keyword'], [' id, title FROM projects', 'plain']),
        codeLine(['WHERE', 'keyword'], [' published = ', 'plain'], ['TRUE', 'value']),
        codeLine(['ORDER BY', 'keyword'], [' created_at DESC', 'plain']),
        codeLine(['LIMIT', 'keyword'], [' 12;', 'number'])
      ]
    },
    node: {
      brand: 'Node',
      title: 'Node.js · server.js',
      lines: [
        codeLine(['const', 'keyword'], [' server = createServer(app);', 'plain']),
        codeLine(['server.listen', 'function'], ['(PORT, () => {', 'plain']),
        codeLine(["  console.log('API ready');", 'string']),
        codeLine(['});', 'plain'])
      ]
    }
  };

  if (cloudPanel && editor && editorTitle && editorBrand && editorStatus && techButtons.length) {
    const editorRows = [...editor.children];
    let editorTimer = 0;
    let editorRevision = 0;

    const selectTechnology = (technology) => {
      const example = editorExamples[technology];
      if (!example) return;

      editorRevision += 1;
      const revision = editorRevision;
      window.clearTimeout(editorTimer);
      cloudPanel.classList.add('is-live');
      cloudPanel.dataset.language = technology;
      editorBrand.textContent = example.brand;
      editorTitle.textContent = example.title;

      const tokens = editorRows.map((row, rowIndex) => {
        const code = row.querySelector('code');
        code.textContent = '';
        delete code.dataset.active;
        return example.lines[rowIndex].map(({ text, kind }) => {
          const token = document.createElement('span');
          token.className = `syntax-${kind}`;
          code.append(token);
          return { text, element: token };
        });
      });

      if (reducedMotion) {
        editorRows.forEach((row, rowIndex) => {
          row.children[0].textContent = String(rowIndex + 1).padStart(2, '0');
          tokens[rowIndex].forEach((token) => {
            token.element.textContent = token.text;
          });
        });
        editorStatus.textContent = 'CODE READY';
        return;
      }

      const startCycle = () => {
        if (revision !== editorRevision) return;
        editorStatus.textContent = 'LIVE CODING';
        editorRows.forEach((row, rowIndex) => {
          row.children[0].textContent = String(rowIndex + 1).padStart(2, '0');
          tokens[rowIndex].forEach((token) => {
            token.element.textContent = '';
          });
        });
        typeLine(0, 0);
      };

      const typeLine = (rowIndex, characterIndex) => {
        if (revision !== editorRevision) return;
        if (rowIndex >= editorRows.length) {
          editorStatus.textContent = 'CODE READY';
          editorTimer = window.setTimeout(startCycle, 1200);
          return;
        }

        const row = editorRows[rowIndex];
        const code = row.querySelector('code');
        const rowTokens = tokens[rowIndex];
        const totalCharacters = rowTokens.reduce((total, token) => total + token.text.length, 0);

        if (characterIndex === 0) code.dataset.active = 'true';
        if (characterIndex >= totalCharacters) {
          delete code.dataset.active;
          editorTimer = window.setTimeout(() => typeLine(rowIndex + 1, 0), 140);
          return;
        }

        let remainingCharacters = characterIndex;
        for (const token of rowTokens) {
          if (remainingCharacters < token.text.length) {
            token.element.textContent = token.text.slice(0, remainingCharacters + 1);
            break;
          }
          remainingCharacters -= token.text.length;
        }
        editorTimer = window.setTimeout(() => typeLine(rowIndex, characterIndex + 1), 24);
      };

      startCycle();
    };

    techButtons.forEach((button) => {
      button.addEventListener('click', () => {
        techButtons.forEach((item) => {
          item.setAttribute('aria-pressed', String(item === button));
        });
        selectTechnology(button.dataset.tech);
      });
    });
  }

  const creativePanel = hero.querySelector('.creative-panel');
  const paletteButtons = [...hero.querySelectorAll('[data-palette]')];
  const designPalettes = {
    lavender: {
      '--creative-sky-start': '#f8c9dc',
      '--creative-sky-mid': '#d8d0fa',
      '--creative-sky-end': '#b9ddf5',
      '--creative-hill-start': '#7c72c7',
      '--creative-hill-end': '#68b7b2',
      '--creative-sun': '#fff3d4',
      '--creative-accent': '#f3cfdb'
    },
    rose: {
      '--creative-sky-start': '#ffd5df',
      '--creative-sky-mid': '#f4b8c5',
      '--creative-sky-end': '#f6d5bd',
      '--creative-hill-start': '#d76c91',
      '--creative-hill-end': '#f09a72',
      '--creative-sun': '#fff0af',
      '--creative-accent': '#ffc8df'
    },
    amber: {
      '--creative-sky-start': '#ffe7bb',
      '--creative-sky-mid': '#f6c87a',
      '--creative-sky-end': '#f7e9c4',
      '--creative-hill-start': '#d88b47',
      '--creative-hill-end': '#c95f6e',
      '--creative-sun': '#fff9d6',
      '--creative-accent': '#f6d6a4'
    },
    mint: {
      '--creative-sky-start': '#c7f0e2',
      '--creative-sky-mid': '#9bd8d4',
      '--creative-sky-end': '#dff2d6',
      '--creative-hill-start': '#49a88c',
      '--creative-hill-end': '#639bb4',
      '--creative-sun': '#fff3bf',
      '--creative-accent': '#bce9d3'
    },
    blue: {
      '--creative-sky-start': '#cfe7ff',
      '--creative-sky-mid': '#a9cdf8',
      '--creative-sky-end': '#c2d5ff',
      '--creative-hill-start': '#5b78bb',
      '--creative-hill-end': '#4e9bb5',
      '--creative-sun': '#fff2c7',
      '--creative-accent': '#c9d8ff'
    }
  };

  if (creativePanel && paletteButtons.length) {
    paletteButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const palette = designPalettes[button.dataset.palette];
        if (!palette) return;
        Object.entries(palette).forEach(([property, color]) => {
          creativePanel.style.setProperty(property, color);
        });
        creativePanel.dataset.activePalette = button.dataset.palette;
        paletteButtons.forEach((item) => {
          item.setAttribute('aria-pressed', String(item === button));
        });
      });
    });
  }

  const marketingPanel = hero.querySelector('.marketing-panel');
  const marketingTabs = [...hero.querySelectorAll('[data-marketing]')];
  const marketingSubtitle = hero.querySelector('[data-marketing-subtitle]');
  const marketingLabel = hero.querySelector('[data-marketing-label]');
  const chartBars = [...hero.querySelectorAll('.chart-bars i')];
  const chartLabels = [...hero.querySelectorAll('.chart-labels span')];
  const marketingMetrics = {
    seo: {
      subtitle: 'Search performance',
      label: 'Local Maps & Organic',
      labels: ['W1', 'W2', 'W3', 'W4'],
      values: [48, 66, 55, 83, 70, 96, 78, 91],
      colors: ['#8194ff', '#a48af5', '#ee8fc2', '#f7b264', '#76cdb5', '#6d9cff', '#aa92f4', '#74c9b4']
    },
    ads: {
      subtitle: 'Paid campaign overview',
      label: 'Paid Search & Social',
      labels: ['W1', 'W2', 'W3', 'W4'],
      values: [72, 48, 88, 61, 92, 76, 58, 84],
      colors: ['#f7b264', '#ee8fc2', '#a48af5', '#6d9cff', '#f7b264', '#ee8fc2', '#aa92f4', '#74c9b4']
    },
    ai: {
      subtitle: 'Automation & lead activity',
      label: 'AI Leads & Automation',
      labels: ['M1', 'M2', 'M3', 'M4'],
      values: [35, 59, 68, 77, 88, 79, 97, 100],
      colors: ['#76cdb5', '#6d9cff', '#9bd8d4', '#a48af5', '#49a88c', '#8494d2', '#74c9b4', '#68b7b2']
    }
  };

  if (marketingPanel && marketingTabs.length && marketingSubtitle && marketingLabel) {
    marketingTabs.forEach((button) => {
      button.addEventListener('click', () => {
        const metrics = marketingMetrics[button.dataset.marketing];
        if (!metrics) return;
        marketingTabs.forEach((item) => {
          const selected = item === button;
          item.classList.toggle('active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        marketingPanel.dataset.metric = button.dataset.marketing;
        marketingSubtitle.textContent = metrics.subtitle;
        marketingLabel.textContent = metrics.label;
        chartBars.forEach((bar, index) => {
          bar.style.setProperty('--bar', `${metrics.values[index]}%`);
          bar.style.setProperty('--bar-color', metrics.colors[index]);
        });
        chartLabels.forEach((label, index) => {
          label.textContent = metrics.labels[index];
        });
      });
    });
  }

  const terminal = hero.querySelector('.terminal-panel');
  const lines = [...hero.querySelectorAll('[data-terminal-line]')];
  if (!terminal || !lines.length || reducedMotion) return;

  let started = false;
  let isVisible = false;
  const typeBuild = () => {
    if (started) return;
    started = true;
    terminal.dataset.buildState = 'typing';
    const sequences = [
      [
        'npm run build',
        'compiling components...',
        'optimising assets...',
        'building production bundle...'
      ],
      [
        'npm run deploy',
        'bundling edge functions...',
        'uploading static assets...',
        'warming CloudFront cache...'
      ],
      [
        'npm run verify',
        'checking production routes...',
        'validating cloud backups...',
        'deployment ready for traffic...'
      ]
    ];
    let lineIndex = 0;
    let sequenceIndex = 0;
    let commandNumber = 1;

    const beginNextRun = () => {
      if (!isVisible) {
        window.setTimeout(beginNextRun, 500);
        return;
      }
      sequenceIndex = (sequenceIndex + 1) % sequences.length;
      lineIndex = 0;
      lines.forEach((line) => {
        line.textContent = '';
      });
      terminal.dataset.buildState = 'typing';
      typeLine();
    };

    const typeLine = () => {
      if (lineIndex >= lines.length) {
        delete terminal.dataset.buildState;
        window.setTimeout(beginNextRun, 1800);
        return;
      }

      const line = lines[lineIndex];
      const lineNumber = line.previousElementSibling;
      if (lineNumber) lineNumber.textContent = String(commandNumber).padStart(2, '0');
      commandNumber = commandNumber % 99 + 1;
      const value = sequences[sequenceIndex][lineIndex];
      let character = 0;
      line.textContent = '';

      const nextCharacter = () => {
        if (!isVisible) {
          window.setTimeout(nextCharacter, 500);
          return;
        }
        line.textContent = value.slice(0, character + 1);
        character += 1;
        if (character < value.length) {
          window.setTimeout(nextCharacter, 24);
        } else {
          lineIndex += 1;
          window.setTimeout(typeLine, 220);
        }
      };

      nextCharacter();
    };

    window.setTimeout(typeLine, 500);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) typeBuild();
    }, { threshold: 0.3 });
    observer.observe(terminal);
  } else {
    isVisible = true;
    typeBuild();
  }
})();
