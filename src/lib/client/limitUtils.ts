"use client";

// Keys for localStorage
export const DOWNLOAD_COUNTS_KEY = "holiday_card_total_downloads";
export const SUBSCRIPTION_KEY = "holiday_card_subscription_status"; // 'free' | 'premium'
export const LOGIN_KEY = "holiday_card_login_status"; // 'guest' | 'loggedin'

// Tier Limits (Total Global Downloads)
const LIMIT_GUEST = 2;
const LIMIT_LOGGED_IN = 3;

/**
 * Get the total number of downloads used.
 */
export function getTotalDownloads(): number {
    if (typeof window === "undefined") return 0;
    const stored = localStorage.getItem(DOWNLOAD_COUNTS_KEY);
    return stored ? parseInt(stored, 10) : 0;
}

/**
 * Increment the total download count.
 */
export function incrementDownloadCount() {
    if (typeof window === "undefined") return;
    const current = getTotalDownloads();
    localStorage.setItem(DOWNLOAD_COUNTS_KEY, (current + 1).toString());
}

/**
 * Check login status.
 */
export function isLoggedIn(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(LOGIN_KEY) === "true";
}

/**
 * Toggle login status (Mock).
 */
export function toggleLogin() {
    if (typeof window === "undefined") return;
    const current = isLoggedIn();
    localStorage.setItem(LOGIN_KEY, (!current).toString());
    window.location.reload();
}

/**
 * Check subscription status.
 */
export function hasSubscription(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(SUBSCRIPTION_KEY) === "true";
}

/**
 * Toggle subscription status (Mock).
 */
export function toggleSubscription() {
    if (typeof window === "undefined") return;
    const current = hasSubscription();
    localStorage.setItem(SUBSCRIPTION_KEY, (!current).toString());
    window.location.reload();
}

/**
 * Sync subscription status from AuthContext
 */
export function syncSubscription(isSubscribed: boolean) {
    if (typeof window === "undefined") return;
    localStorage.setItem(SUBSCRIPTION_KEY, isSubscribed.toString());
}

/**
 * Sync login status from AuthContext
 */
export function syncLoginState(isLogged: boolean) {
    if (typeof window === "undefined") return;
    localStorage.setItem(LOGIN_KEY, isLogged.toString());
}

/**
 * Get the max downloads allowed for current user tier.
 * Returns Infinity for premium.
 */
export function getMaxDownloads(): number {
    if (hasSubscription()) return Infinity;
    if (isLoggedIn()) return LIMIT_LOGGED_IN;
    return LIMIT_GUEST;
}

/**
 * Check if the user is allowed to download based on tier limits.
 */
export function canDownload(): boolean {
    const max = getMaxDownloads();
    if (max === Infinity) return true;
    return getTotalDownloads() < max;
}

/**
 * Helper to get upsell message or next step
 */
export function getUpsellStatus(): 'none' | 'login_needed' | 'upgrade_needed' {
    const used = getTotalDownloads();

    if (hasSubscription()) return 'none';

    // Guest hit limit -> Upsell Login
    if (!isLoggedIn() && used >= LIMIT_GUEST) return 'login_needed';

    // Logged In hit limit -> Upsell Premium
    if (isLoggedIn() && used >= LIMIT_LOGGED_IN) return 'upgrade_needed';

    // Guest/User not hit limit
    return 'none';
}

/**
 * Mock function to destroy all data (reset).
 */
export function resetLimits() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(DOWNLOAD_COUNTS_KEY);
    localStorage.removeItem(SUBSCRIPTION_KEY);
    localStorage.removeItem(LOGIN_KEY);
    window.location.reload();
}
