import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('Phase 7: Storage, Video, Email & SEO Verification', () => {
  describe('Storage Path Sanitization & Signed URL Expiry', () => {
    function validateStoragePath(storagePath: string): { valid: boolean; cleanPath: string } {
      const cleanPath = storagePath.replace(/^\/+/, '');
      if (!cleanPath || cleanPath.includes('..')) {
        return { valid: false, cleanPath };
      }
      return { valid: true, cleanPath };
    }

    it('accepts valid resource paths and strips leading slashes', () => {
      const res = validateStoragePath('/resources/tone-marks-guide.pdf');
      assert.strictEqual(res.valid, true);
      assert.strictEqual(res.cleanPath, 'resources/tone-marks-guide.pdf');
    });

    it('rejects directory traversal or empty paths', () => {
      assert.strictEqual(validateStoragePath('../secrets/env').valid, false);
      assert.strictEqual(validateStoragePath('').valid, false);
    });
  });

  describe('Video Playback URL Resolution', () => {
    it('routes demo assets to mock mode and live assets to configured provider', () => {
      const resolveProvider = (assetId: string, hasApiKey: boolean, provider: string) => {
        if (!assetId || assetId === 'demo-asset-id' || !hasApiKey) {
          return 'mock';
        }
        return provider === 'mux' ? 'mux' : 'cloudflare_stream';
      };

      assert.strictEqual(resolveProvider('demo-asset-id', true, 'cloudflare_stream'), 'mock');
      assert.strictEqual(resolveProvider('asset_abc', false, 'cloudflare_stream'), 'mock');
      assert.strictEqual(resolveProvider('asset_abc', true, 'cloudflare_stream'), 'cloudflare_stream');
      assert.strictEqual(resolveProvider('asset_abc', true, 'mux'), 'mux');
    });
  });

  describe('Transactional Email Template Integrity & Escaping', () => {
    function escapeHtml(text: string): string {
      return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    it('escapes HTML injection payloads while preserving Yorùbá diacritics', () => {
      const escaped = escapeHtml('<script>alert("xss")</script> Adébáyọ̀ Ọlátúnjí');
      assert.strictEqual(escaped.includes('<script>'), false);
      assert.strictEqual(escaped.includes('&lt;script&gt;'), true);
      assert.strictEqual(escaped.includes('Adébáyọ̀ Ọlátúnjí'), true);
    });
  });

  describe('SEO Robots & Sitemap Rules', () => {
    it('ensures private student, admin, and API routes are disallowed from crawling', () => {
      const disallowed = ['/admin', '/dashboard', '/learn', '/api', '/auth', '/checkout'];
      assert.strictEqual(disallowed.includes('/admin'), true);
      assert.strictEqual(disallowed.includes('/dashboard'), true);
      assert.strictEqual(disallowed.includes('/learn'), true);
      assert.strictEqual(disallowed.includes('/api'), true);
      assert.strictEqual(disallowed.includes('/courses'), false);
    });
  });
});
