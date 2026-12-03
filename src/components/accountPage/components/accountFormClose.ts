import type { Ref } from 'react';
import type { FormDrawerCloseHandle } from '../../shared/drawer/FormDrawer';

export type AccountFormCloseHandle = FormDrawerCloseHandle;

export interface AccountFormCloseProps {
  onModalClose: () => void;
  onRequestClose: () => void;
  closeHandle?: Ref<AccountFormCloseHandle>;
}
