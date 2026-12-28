import 'react';

declare global {
  interface Navigator {
    readonly connection?: { readonly saveData?: boolean };
  }

  interface ImportMetaEnv {
    readonly VITE_TELEGRAM_BOT_TOKEN?: string;
    readonly VITE_TELEGRAM_CHAT_ID?: string;
  }
}

declare module 'react' {
  interface CSSProperties {
    '--reveal-delay'?: `${number}ms`;
  }
}
