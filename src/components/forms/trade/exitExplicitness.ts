interface FormExitExplicitnessInput {
  price?: number | null;
  hasExplicitPrice?: boolean;
}

interface FormExitPlaceholderInput {
  price?: number | null;
  size?: number | null;
  hasExplicitPrice?: boolean;
}

export const resolveFormExitExplicitness = (
  exit: FormExitExplicitnessInput
): boolean => {
  if (typeof exit.hasExplicitPrice === 'boolean') {
    return exit.hasExplicitPrice;
  }

  return (
    typeof exit.price === 'number' &&
    Number.isFinite(exit.price) &&
    exit.price !== 0
  );
};

export const isEnteredExitPrice = (
  price: number | undefined,
  useDirectPnLInput?: boolean
): boolean =>
  typeof price === 'number' &&
  Number.isFinite(price) &&
  !(useDirectPnLInput === true && price === 0);

export const resolveFormHasExplicitExitPrice = (
  exits: ReadonlyArray<FormExitExplicitnessInput>,
  storedValue?: boolean
): boolean | undefined =>
  exits.length > 0
    ? exits.some((exit) => exit.hasExplicitPrice === true)
    : storedValue;

export const isEmptyExitPlaceholder = (
  exit: FormExitPlaceholderInput
): boolean =>
  exit.hasExplicitPrice !== true &&
  (exit.price === undefined || exit.price === null || exit.price === 0) &&
  (exit.size === undefined || exit.size === null || exit.size === 0);

interface FormExitPriceInput {
  price?: number | null;
  size?: number | null;
  hasExplicitPrice?: boolean;
}

export const hasUnpricedExit = (
  exits: ReadonlyArray<FormExitPriceInput>
): boolean =>
  exits.some(
    (exit) =>
      typeof exit.size === 'number' &&
      exit.size > 0 &&
      !resolveFormExitExplicitness(exit)
  );

export const hasBlankExitPrice = (exit: FormExitPriceInput): boolean =>
  typeof exit.size === 'number' &&
  exit.size > 0 &&
  (typeof exit.price !== 'number' ||
    !Number.isFinite(exit.price) ||
    (exit.price === 0 && exit.hasExplicitPrice !== true));

export const closesNoSize = (
  exits: ReadonlyArray<FormExitPriceInput>
): boolean =>
  exits.length > 0 &&
  exits.every((exit) => typeof exit.size !== 'number' || !(exit.size > 0));
