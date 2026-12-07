import lint from '@commitlint/lint';
import load from '@commitlint/load';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load the config the same way the CLI does: resolves `extends`
// (@commitlint/config-conventional) and parser opts, so tests exercise the
// full production rule set, not just the rules defined locally.
const loaded = await load({}, { cwd: __dirname });

// Mirror @commitlint/cli's selectParserOpts
const parserOpts =
  loaded.parserPreset && typeof loaded.parserPreset.parserOpts === 'object'
    ? loaded.parserPreset.parserOpts
    : {};

const lintMessage = (message) =>
  lint(message, loaded.rules, {
    parserOpts,
    plugins: loaded.plugins ?? {},
    defaultIgnores: true,
  });

describe('commitlint scope-full-name-for-versioning', () => {
  describe('valid commits', () => {
    it('feat with full project name', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client): add endpoint'
      );
      expect(result.valid).toBe(true);
    });

    it('fix with full project name', async () => {
      const result = await lintMessage(
        'fix(@redhat-cloud-services/scheduler-client): handle error'
      );
      expect(result.valid).toBe(true);
    });

    it('breaking with full project name (! marker)', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client)!: remove v1'
      );
      expect(result.valid).toBe(true);
    });

    it('breaking with full project name (BREAKING CHANGE footer)', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client): remove v1\n\nBREAKING CHANGE: removes v1 API'
      );
      expect(result.valid).toBe(true);
    });

    // Regression: GitHub squash merges append commit bullets after the
    // BREAKING CHANGE footer; the parser treats everything after that token
    // as footer, so long lines there must not fail footer-max-line-length (#680).
    it('squash merge with BREAKING CHANGE footer followed by long lines', async () => {
      const result = await lintMessage(
        [
          'feat(@redhat-cloud-services/rbac-client)!: regenerate RBAC client for SAT API (#680)',
          '',
          '* feat(@redhat-cloud-services/rbac-client)!: regenerate client from current RBAC OpenAPI',
          '',
          'Regenerate V1 and V2 clients for SAT service-account subtypes and filters.',
          '',
          'BREAKING CHANGE: V2 types WorkspacesPagination and WorkspacesCreate400Response were removed.',
          '',
          '* fix(@redhat-cloud-services/rbac-client): correct generated calls and union types',
          '',
          'Preserve positional options and optional arguments, and render OpenAPI anyOf schemas as unions. Add focused RBAC regression tests.',
          '',
          '* fix(@redhat-cloud-services/rbac-client): build shared package before unit tests',
        ].join('\n')
      );
      expect(result.valid).toBe(true);
    });

    it('multiple scopes comma-separated', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client,@redhat-cloud-services/scheduler-client): shared change'
      );
      expect(result.valid).toBe(true);
    });

    it('chore with short scope (no version impact)', async () => {
      const result = await lintMessage('chore(rbac): update docs');
      expect(result.valid).toBe(true);
    });

    it('docs with short scope (no version impact)', async () => {
      const result = await lintMessage('docs(readme): add examples');
      expect(result.valid).toBe(true);
    });

    it('chore with area scope (deps)', async () => {
      const result = await lintMessage('chore(deps): add new dep');
      expect(result.valid).toBe(true);
    });

    it('chore with area scope (ci)', async () => {
      const result = await lintMessage('chore(ci): update workflow');
      expect(result.valid).toBe(true);
    });

    it('breaking with BREAKING CHANGE footer (BREAKING CHANGE footer)', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client): remove v1\n\nBREAKING CHANGE: removes v1 API'
      );
      expect(result.valid).toBe(true);
    });

    it('chore with no scope', async () => {
      const result = await lintMessage('chore: maintenance');
      expect(result.valid).toBe(true);
    });

    it('build-utils project name (non-client package)', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/build-utils): add executor'
      );
      expect(result.valid).toBe(true);
    });

    it('shared project name', async () => {
      const result = await lintMessage(
        'fix(@redhat-cloud-services/javascript-clients-shared): fix interceptor'
      );
      expect(result.valid).toBe(true);
    });

    it('fix with short scope (allowed)', async () => {
      const result = await lintMessage('fix(scheduler): handle error');
      expect(result.valid).toBe(true);
    });

    it('fix with no scope (allowed)', async () => {
      const result = await lintMessage('fix: global change');
      expect(result.valid).toBe(true);
    });

    it('fix with deps scope (dependabot)', async () => {
      const result = await lintMessage('fix(deps): bump axios to 1.18.0');
      expect(result.valid).toBe(true);
    });

    it('fix with deps-dev scope (dependabot)', async () => {
      const result = await lintMessage('fix(deps-dev): bump webpack to 5.1.0');
      expect(result.valid).toBe(true);
    });
  });

  describe('invalid commits', () => {
    it('feat with short scope', async () => {
      const result = await lintMessage('feat(rbac): add endpoint');
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain(
        'must be a full Nx project name'
      );
      expect(result.errors[0].message).toContain('Use full project name like');
    });


    it('breaking chore with short scope (! marker)', async () => {
      const result = await lintMessage('chore(rbac)!: breaking change');
      expect(result.valid).toBe(false);
    });

    it('breaking chore with short scope (BREAKING CHANGE footer)', async () => {
      const result = await lintMessage(
        'chore(rbac): breaking change\n\nBREAKING CHANGE: removes old API'
      );
      expect(result.valid).toBe(false);
    });

    it('breaking type! with short scope', async () => {
      const result = await lintMessage('fix(rbac)!: breaking fix');
      expect(result.valid).toBe(false);
    });

    it('comma-separated with one invalid scope', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/rbac-client,scheduler): mixed scopes'
      );
      expect(result.valid).toBe(false);
    });

    it('feat with invented project name', async () => {
      const result = await lintMessage(
        'feat(@redhat-cloud-services/nonexistent-client): add feature'
      );
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain('Project');
      expect(result.errors[0].message).toContain('not found');
    });

    it('feat with no scope', async () => {
      const result = await lintMessage('feat: global change');
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain('Scope required');
    });


    it('breaking with no scope', async () => {
      const result = await lintMessage('fix!: breaking fix');
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain('Scope required');
    });

    it('feat with area scope (deps)', async () => {
      const result = await lintMessage('feat(deps): add new dep');
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain(
        'must be a full Nx project name'
      );
    });

    it('feat with area scope (ci)', async () => {
      const result = await lintMessage('feat(ci): update workflow');
      expect(result.valid).toBe(false);
      expect(result.errors[0].message).toContain(
        'must be a full Nx project name'
      );
    });

  });
});
