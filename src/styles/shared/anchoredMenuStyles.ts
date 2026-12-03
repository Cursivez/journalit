export const ANCHORED_MENU_STYLES = `
.journalit-anchored-menu {
  position: fixed;
  top: var(--journalit-anchored-menu-top);
  left: var(--journalit-anchored-menu-left);
  z-index: var(--layer-menu);
  display: flex;
  flex-direction: column;
  width: var(--journalit-anchored-menu-width);
  max-height: var(--journalit-anchored-menu-max-height);
  padding: 0;
  overflow-y: auto;
  scrollbar-gutter: stable;
  border: 1px solid var(--background-modifier-border);
  border-radius: 4px;
  background: var(--journalit-control-menu-fill);
  box-shadow: var(--shadow-s);
}
`;
