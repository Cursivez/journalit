import type {
  ActionId,
  ActionInput,
  ActionSummary,
} from '../../actions/ActionTypes';

type ChangeInput<Id extends ActionId> = Omit<
  ActionInput<Id>,
  'expected_revision'
>;
type ChangeSummaryOf<Id extends ActionId> =
  ActionSummary<Id> extends { change: infer Change } ? Change : never;

type SettingsActionId = Extract<ActionId, `settings.${string}`>;
type SettingsKindOf<Id> = Id extends `settings.${infer Kind}` ? Kind : never;
export type SettingsKind = SettingsKindOf<SettingsActionId>;
export type SettingsChangeOf<Kinds extends SettingsKind> = {
  [Kind in Kinds]: { kind: Kind } & ChangeInput<`settings.${Kind}`>;
}[Kinds];
export type SettingsChange = SettingsChangeOf<SettingsKind>;
export type SettingsChangeSummary =
  ChangeSummaryOf<'settings.set_analytics_calculation'>;
export type SettingsProjection =
  ActionSummary<'settings.set_analytics_calculation'>['settings'];

type SessionWorkflowKind = 'create' | 'update' | 'delete' | 'delete_question';
export type SessionWorkflowChangeOf<Kinds extends SessionWorkflowKind> = {
  [Kind in Kinds]: { kind: Kind } & ChangeInput<`session_workflow.${Kind}`>;
}[Kinds];
export type SessionWorkflowChange =
  SessionWorkflowChangeOf<SessionWorkflowKind>;
export type SessionWorkflowChangeSummary =
  | ChangeSummaryOf<'session_workflow.create'>
  | ChangeSummaryOf<'session_workflow.delete'>
  | ChangeSummaryOf<'session_workflow.delete_question'>;
export type WireTradeGateWorkflow =
  ActionInput<'session_workflow.create'>['workflow'];
export type WireTradeGateQuestion =
  ActionInput<'session_workflow.create'>['questions'][number];

type ReviewTemplateKind =
  | 'create'
  | 'duplicate'
  | 'update'
  | 'delete'
  | 'set_default';
export type ReviewTemplateChangeOf<Kinds extends ReviewTemplateKind> = {
  [Kind in Kinds]: { kind: Kind } & ChangeInput<`review_template.${Kind}`>;
}[Kinds];
export type ReviewTemplateChange = ReviewTemplateChangeOf<ReviewTemplateKind>;
export type ReviewTemplateChangeSummary =
  | ChangeSummaryOf<'review_template.create'>
  | ChangeSummaryOf<'review_template.delete'>
  | ChangeSummaryOf<'review_template.set_default'>;
export type UserReviewTemplate =
  ActionSummary<'review_template.create'>['template'];

export type LayoutSurface = 'dashboard' | 'home';
type LayoutKind =
  | 'create'
  | 'duplicate'
  | 'update'
  | 'rename'
  | 'delete'
  | 'set_active';
type LayoutActionId<Surface extends LayoutSurface> =
  `${Surface}_layout.${LayoutKind}`;

export type LayoutChangeOf<
  Surfaces extends LayoutSurface,
  Kinds extends LayoutKind,
> = {
  [Surface in Surfaces]: {
    [Kind in Kinds]: { kind: Kind } & ChangeInput<`${Surface}_layout.${Kind}`>;
  }[Kinds];
}[Surfaces];
export type LayoutChange<Surface extends LayoutSurface = LayoutSurface> =
  LayoutChangeOf<Surface, LayoutKind>;
export type LayoutChangeSummary<Surface extends LayoutSurface = LayoutSurface> =
  Surface extends LayoutSurface
    ? ChangeSummaryOf<Extract<LayoutActionId<Surface>, ActionId>>
    : never;
export type DashboardLayoutArtifact =
  ActionSummary<'dashboard_layout.create'>['layout'];
export type HomeLayoutArtifact = ActionSummary<'home_layout.create'>['layout'];
