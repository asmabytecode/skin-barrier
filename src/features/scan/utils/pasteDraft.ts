let draft = '';

export const getPasteDraft = (): string => draft;
export const setPasteDraft = (text: string): void => {
  draft = text;
};
export const clearPasteDraft = (): void => {
  draft = '';
};
