import fs from 'fs';
import path from 'path';
import { render, screen, within } from '@testing-library/react';

const stripCssComments = (cssText) => cssText.replace(/\/\*[\s\S]*?\*\//g, '');

function readTextFile(relativePath, transform = (value) => value) {
  try {
    const resolvedPath = path.resolve(__dirname, relativePath);
    return {
      exists: true,
      content: transform(fs.readFileSync(resolvedPath, 'utf8')),
      relativePath,
    };
  } catch (error) {
    return {
      exists: false,
      content: '',
      relativePath,
      error,
    };
  }
}

function expectFileContent(relativePath, transform) {
  const file = readTextFile(relativePath, transform);
  expect(file.exists).toBe(true);
  return file.content;
}

function loadAppComponent() {
  try {
    jest.resetModules();
    const appModule = require('../App');

    return {
      exists: true,
      component: appModule.default || appModule,
    };
  } catch (error) {
    return {
      exists: false,
      component: null,
      error,
    };
  }
}

function expectAppComponent() {
  const appModule = loadAppComponent();
  expect(appModule.exists).toBe(true);
  return appModule.component;
}

describe('courtyard_almanac_unified_test_suite', () => {
  function renderApp() {
    const AppComponent = expectAppComponent();
    return render(<AppComponent />);
  }

  test('renders_the_main_almanac_heading', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: /courtyard almanac for the first warm morning/i })
    ).toBeInTheDocument();
  });

  test('renders_the_summary_text', () => {
    renderApp();
    expect(
      screen.getByText(
        /this static page presents one season spine, one observation table, and one agenda ribbon in a folded almanac layout/i
      )
    ).toBeInTheDocument();
  });

  test('renders_the_season_stamp', () => {
    renderApp();
    expect(screen.getByLabelText(/season stamp/i)).toBeInTheDocument();
    expect(screen.getByText(/late spring/i)).toBeInTheDocument();
  });

  test('renders_the_season_spine_heading', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: /three markers hold the courtyard rhythm before noon/i })
    ).toBeInTheDocument();
  });

  test('renders_three_season_markers', () => {
    renderApp();
    const markers = screen.getByRole('list', { name: /season markers/i });
    expect(within(markers).getAllByRole('listitem')).toHaveLength(3);
  });

  test('renders_the_observation_table_heading', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: /three notes settle across the foldout ledger/i })
    ).toBeInTheDocument();
  });

  test('renders_the_observation_legend_labels', () => {
    renderApp();
    expect(screen.getByText('Hour')).toBeInTheDocument();
    expect(screen.getByText('Observation')).toBeInTheDocument();
    expect(screen.getByText('Corner')).toBeInTheDocument();
  });

  test('renders_three_observation_rows', () => {
    renderApp();
    expect(document.querySelectorAll('.observation-table__row')).toHaveLength(3);
  });

  test('renders_the_middle_walk_observation', () => {
    renderApp();
    expect(screen.getByText(/sunlight crosses the central tiles/i)).toBeInTheDocument();
    expect(screen.getByText(/middle walk/i)).toBeInTheDocument();
  });

  test('renders_the_agenda_ribbon_heading', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: /three tasks stay clipped to the final fold/i })
    ).toBeInTheDocument();
  });

  test('renders_three_courtyard_tasks', () => {
    renderApp();
    const tasks = screen.getByRole('list', { name: /courtyard tasks/i });
    expect(within(tasks).getAllByRole('listitem')).toHaveLength(3);
  });

  test('keeps_app_simple_and_routes_to_one_page_component', () => {
    const appSource = expectFileContent('../App.js');
    const pageSource = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.jsx');

    expect(appSource).toContain(
      "import CourtyardAlmanacPage from './pages/CourtyardAlmanacPage/CourtyardAlmanacPage';"
    );
    expect(pageSource).not.toContain('props');
    expect(pageSource).not.toContain('({');
  });

  test('defines_the_global_almanac_color_variables', () => {
    const indexCss = expectFileContent('../index.css', stripCssComments);

    expect(indexCss).toContain('--ink: #243126;');
    expect(indexCss).toContain('--paper: #f6f0de;');
    expect(indexCss).toContain('--clay: #b7683f;');
  });

  test('styles_the_body_with_lined_paper_background', () => {
    const indexCss = expectFileContent('../index.css', stripCssComments);

    expect(indexCss).toContain("font-family: 'Bookman Old Style', 'Garamond', serif;");
    expect(indexCss).toContain('linear-gradient(90deg, rgba(80, 99, 74, 0.08) 0, rgba(80, 99, 74, 0.08) 1px, transparent 1px, transparent 42px),');
  });

  test('styles_the_sheet_as_a_folded_paper_surface', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('.courtyard-almanac-page__sheet {');
    expect(pageCss).toContain('width: min(1160px, calc(100% - 2rem));');
    expect(pageCss).toContain('padding: 22px;');
    expect(pageCss).toContain('box-shadow: 0 22px 50px rgba(88, 72, 38, 0.16);');
  });

  test('styles_the_banner_as_header_and_stamp_columns', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('.almanac-banner {');
    expect(pageCss).toContain('grid-template-columns: minmax(0, 1fr) 190px;');
    expect(pageCss).toContain('align-items: end;');
  });

  test('styles_the_foldout_as_three_distinct_sections', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('.courtyard-almanac-page__foldout {');
    expect(pageCss).toContain('grid-template-columns: 200px minmax(0, 1fr) 240px;');
    expect(pageCss).toContain('gap: 18px;');
  });

  test('styles_the_observation_table_as_a_three_column_ledger', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('.observation-table__legend {');
    expect(pageCss).toContain('grid-template-columns: 92px minmax(0, 1fr) 130px;');
    expect(pageCss).toContain('.observation-table__row {');
    expect(pageCss).toContain('white-space: nowrap;');
  });

  test('styles_the_agenda_ribbon_with_numbered_tasks', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('.agenda-ribbon__item {');
    expect(pageCss).toContain('grid-template-columns: 30px minmax(0, 1fr);');
    expect(pageCss).toContain('.agenda-ribbon__item::before {');
    expect(pageCss).toContain('content: counter(task, decimal-leading-zero);');
  });

  test('adds_responsive_rules_for_stacking_the_foldout_layout', () => {
    const pageCss = expectFileContent('../pages/CourtyardAlmanacPage/CourtyardAlmanacPage.css', stripCssComments);

    expect(pageCss).toContain('@media (max-width: 980px) {');
    expect(pageCss).toContain('grid-template-columns: 1fr;');
    expect(pageCss).toContain('@media (max-width: 640px) {');
    expect(pageCss).toContain('padding: 16px;');
  });
});
