import { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

/**
 * Custom render function that wraps components with providers
 */
export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return {
    user: userEvent.setup(),
    ...render(ui, { ...options })
  };
}

/**
 * Helper to wait for async updates
 */
export const waitForUpdate = () =>
  new Promise(resolve => setTimeout(resolve, 0));

/**
 * Helper to simulate delayed API responses
 */
export const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Helper to check if element is visible (not display: none)
 */
export function isVisible(element: HTMLElement): boolean {
  return element.style.display !== 'none' &&
         !element.hasAttribute('hidden') &&
         element.offsetParent !== null;
}

/**
 * Helper to get all text content from an element
 */
export function getAllText(element: HTMLElement): string {
  return element.textContent || '';
}

/**
 * Helper to simulate keyboard navigation
 */
export async function pressTab(user: ReturnType<typeof userEvent.setup>) {
  await user.keyboard('{Tab}');
}

export async function pressEnter(user: ReturnType<typeof userEvent.setup>) {
  await user.keyboard('{Enter}');
}

export async function pressEscape(user: ReturnType<typeof userEvent.setup>) {
  await user.keyboard('{Escape}');
}

/**
 * Helper to check accessibility
 */
export function checkAccessibility(element: HTMLElement): {
  hasAriaLabel: boolean;
  hasRole: boolean;
  isFocusable: boolean;
} {
  return {
    hasAriaLabel: element.hasAttribute('aria-label') || element.hasAttribute('aria-labelledby'),
    hasRole: element.hasAttribute('role') || element.tagName.toLowerCase() in ['button', 'a', 'input'],
    isFocusable: element.tabIndex >= 0 || ['button', 'a', 'input', 'select', 'textarea'].includes(element.tagName.toLowerCase())
  };
}
