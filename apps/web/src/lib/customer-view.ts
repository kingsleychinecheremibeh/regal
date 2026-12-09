/**
 * Admins are sent to the admin console automatically. This browser-session
 * cookie records that an admin chose "My dashboard" from the console, so the
 * customer dashboard stays open for them until they go back or sign in again.
 */
export const CUSTOMER_VIEW = "customer_view";

export function setCustomerView(on: boolean) {
  document.cookie = on
    ? `${CUSTOMER_VIEW}=1; path=/; SameSite=Lax`
    : `${CUSTOMER_VIEW}=; path=/; max-age=0; SameSite=Lax`;
}
