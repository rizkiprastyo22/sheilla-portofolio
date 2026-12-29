import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Satu halaman statis: tanpa router, tanpa HTTP (skill #111, penyelarasan 2026-12-29).
// Zoneless adalah bawaan Angular 21; jangan tambahkan ZoneJS.
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()]
};
