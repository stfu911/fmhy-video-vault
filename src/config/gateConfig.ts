export interface GateAccount {
  id: string;
  displayName: string;
  handle: string;
  url: string;
  avatar?: string;
  bio: string;
  verified?: boolean;
}

/**
 * UNLOCK GATE CONFIGURATION
 * -------------------------------------------------------------------------
 * Update `requiredPostUrl` and `accounts[1]` whenever you have your exact
 * X/Twitter post link and second account handle ready.
 */
export const GATE_CONFIG = {
  /**
   * Paste your exact X/Twitter post URL here later, e.g.:
   * 'https://x.com/itsawful911/status/1900000000000000000'
   *
   * When left empty (''), the gate validates that the visitor pasted a valid
   * x.com or twitter.com post status URL so you can test the full unlock flow
   * right away.
   */
  requiredPostUrl: '',

  /**
   * Two required accounts visitors must follow before unlocking the vault.
   */
  accounts: [
    {
      id: 'account-1',
      displayName: 'awful',
      handle: '@itsawful911',
      url: 'https://x.com/itsawful911',
      avatar: '/awful-avatar.png',
      bio: 'gaming hacks · AI models explorer · Solo Dev',
      verified: true,
    },
    {
      id: 'account-2',
      displayName: 'Backup / Partner Account',
      handle: '@second_account',
      url: 'https://x.com/second_account',
      bio: 'Swap handle & URL in src/config/gateConfig.ts',
      verified: false,
    },
  ] as [GateAccount, GateAccount],

  storageKey: 'stream_vault_unlocked_v1',
  followStorageKey: 'stream_vault_follows_v1',
} as const;

const STATUS_URL_REGEX =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,30}\/status\/(\d{5,25})(?:\/.*)?(?:\?.*)?$/i;

export function extractPostStatusId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  const match = trimmed.match(STATUS_URL_REGEX);
  return match ? match[1] : null;
}

export interface PostValidationResult {
  valid: boolean;
  reason?: string;
}

export function validatePastedPostUrl(input: string): PostValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Paste the X / Twitter post link to continue.' };
  }

  const inputId = extractPostStatusId(trimmed);
  if (!inputId) {
    return {
      valid: false,
      reason: 'Enter a valid post URL (e.g. https://x.com/username/status/1234567890).',
    };
  }

  const required = GATE_CONFIG.requiredPostUrl.trim();
  if (required) {
    const requiredId = extractPostStatusId(required);
    if (requiredId && inputId !== requiredId) {
      return {
        valid: false,
        reason: 'That link does not match the required post. Paste the exact post URL.',
      };
    }
    if (!requiredId && trimmed.toLowerCase() !== required.toLowerCase()) {
      return {
        valid: false,
        reason: 'That link does not match the required post URL.',
      };
    }
  }

  return { valid: true };
}
