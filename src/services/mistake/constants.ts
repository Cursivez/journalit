export const MISTAKE_FRONTMATTER_KEY = 'journalit-mistake';
export const MISTAKES_FOLDER_NAME = 'Mistakes';
export const MISTAKE_WARNING_DETECT = 'This is a Journalit Mistake file';
export const MISTAKE_WARNING = `==⚠ ${MISTAKE_WARNING_DETECT}. Journalit opens it in the Mistakes view by default. If you are reading this as markdown, use the note menu / pane details menu and choose “Open as Journalit Mistake” to return to the mistake page. This markdown exists for portability, search, and manual reference; create and edit mistakes through Journalit’s Mistakes view. ⚠==`;

export const MISTAKE_SECTION_DETAILS = 'Details';
export const MISTAKE_SECTION_LINKED_NOTES = 'Linked Notes';
export const MISTAKE_SECTION_PLAN = 'Recovery Plan';
export const MISTAKE_SECTION_NOTES = 'Notes';

export const MISTAKE_NOTES_BOUNDS = {
  structuralHeadings: [
    MISTAKE_SECTION_DETAILS,
    MISTAKE_SECTION_LINKED_NOTES,
    MISTAKE_SECTION_PLAN,
  ],
} as const;
