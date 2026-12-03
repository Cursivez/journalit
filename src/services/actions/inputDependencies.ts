import type { ActionId, ActionInput } from './ActionTypes';

type InputDependencies = {
  readonly [Id in ActionId]?: (input: ActionInput<Id>) => readonly string[];
};

const inputDependencies: InputDependencies = {
  'trade.update': (input) =>
    (input.custom_fields ?? []).map(
      (change) => `custom_field:${change.field_id}`
    ),
};

export function actionInputDependencies<Id extends ActionId>(
  action: Id,
  input: ActionInput<Id>
): readonly string[] {
  const dependencies: InputDependencies[Id] = inputDependencies[action];
  return dependencies?.(input) ?? [];
}
