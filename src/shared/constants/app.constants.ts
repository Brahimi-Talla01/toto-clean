export const APP_CONSTANTS = {
      STORAGE_KEY: 'todos',
      APP_NAME: 'Todo Clean Architecture',
      VERSION: '1.0.0',

      VALIDATION: {
            MIN_TITLE_LENGTH: 3,
            MAX_TITLE_LENGTH: 100,
            MAX_DESCRIPTION_LENGTH: 500,
      },

      FILTERS: {
            ALL: 'all',
            ACTIVATE: 'activate',
            COMPLETED: 'completed',
      } as const,
} as const;