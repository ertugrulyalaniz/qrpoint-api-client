# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [2.2.2](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v2.2.0...v2.2.2) (2026-10-23)

> Geriye dönük kayıt: bu sürüm 2026-10-23'te npm'e yayınlandı; changelog girdisi ve `v2.2.2` etiketi 2026-12-10'da eklendi. 2.2.1 hiç yayınlanmadı. Yama numarası taşımasına rağmen bu sürüm **kırıcıdır**.

### ⚠ BREAKING CHANGES

* **api:** backend'de Activity → Issue ve Procedure → Checklist yeniden adlandırması. 250 endpoint, 157 model ve 22 servis sınıfı eski adıyla kalktı, yeni adıyla geldi. Toplamlar değişmedi: 1251 endpoint, 807 model, 115 servis.

### Features

* **api:** sync client with backend (+250 endpoint, -250 endpoint, +157 model, -157 model) ([804397d](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/804397d9a7cf8f2c0e06d8fd66b7dc34d4b86b5a))

#### Yeniden adlandırma kuralı

Değişiklik mekaniktir. Üretilen 922 dosyanın (807 model + 115 servis) 921 tanesi, aşağıdaki kural 2.2.0 çıktısına uygulandığında 2.2.2 ile birebir aynıdır. Tek istisna `IssueTypeDto` (aşağıda).

| 2.2.0 | 2.2.2 |
| --- | --- |
| `ActivityProcedure`, `activityProcedure`, `activity-procedure` | `IssueChecklist`, `issueChecklist`, `issue-checklist` |
| `Activities`, `activities` | `Issues`, `issues` |
| `Activity`, `activity` | `Issue`, `issue` |
| `Procedure`, `procedure` | `Checklist`, `checklist` |

Kural sırayla uygulanır ve yol adlarını, servis ve metot adlarını (`postApiOpsActivityCreate` → `postApiOpsIssueCreate`), model adlarını ve alan adlarını (`activityId` → `issueId`, `relatedActivityId` → `relatedIssueId`) aynı şekilde kapsar.

#### Kaynak ve servis eşlemesi (250 endpoint)

| 2.2.0 yolu | 2.2.2 yolu | 2.2.0 servisi | 2.2.2 servisi | Endpoint |
| --- | --- | --- | --- | --- |
| `data/activities` | `data/issues` | `DataActivitiesService` | `DataIssuesService` | 16 |
| `data/activity-attachments` | `data/issue-attachments` | `DataActivityAttachmentsService` | `DataIssueAttachmentsService` | 15 |
| `data/activity-categories` | `data/issue-categories` | `DataActivityCategoriesService` | `DataIssueCategoriesService` | 8 |
| `data/activity-creation-modes` | `data/issue-creation-modes` | `DataActivityCreationModesService` | `DataIssueCreationModesService` | 8 |
| `data/activity-execution-modes` | `data/issue-execution-modes` | `DataActivityExecutionModesService` | `DataIssueExecutionModesService` | 8 |
| `data/activity-feedbacks` | `data/issue-feedbacks` | `DataActivityFeedbacksService` | `DataIssueFeedbacksService` | 15 |
| `data/activity-kinds` | `data/issue-kinds` | `DataActivityKindsService` | `DataIssueKindsService` | 8 |
| `data/activity-occurrence-types` | `data/issue-occurrence-types` | `DataActivityOccurrenceTypesService` | `DataIssueOccurrenceTypesService` | 8 |
| `data/activity-procedure-step-status` | `data/issue-checklist-step-status` | `DataActivityProcedureStepStatusesService` | `DataIssueChecklistStepStatusesService` | 8 |
| `data/activity-procedure-steps` | `data/issue-checklist-steps` | `DataActivityProcedureStepsService` | `DataIssueChecklistStepsService` | 15 |
| `data/activity-procedures` | `data/issue-checklists` | `DataActivityProceduresService` | `DataIssueChecklistsService` | 15 |
| `data/activity-rules` | `data/issue-rules` | `DataActivityRulesService` | `DataIssueRulesService` | 15 |
| `data/activity-status` | `data/issue-status` | `DataActivityStatusService` | `DataIssueStatusService` | 8 |
| `data/activity-templates` | `data/issue-templates` | `DataActivityTemplatesService` | `DataIssueTemplatesService` | 15 |
| `data/activity-trigger-types` | `data/issue-trigger-types` | `DataActivityTriggerTypesService` | `DataIssueTriggerTypesService` | 8 |
| `data/activity-type-roles` | `data/issue-type-roles` | `DataActivityTypeRolesService` | `DataIssueTypeRolesService` | 15 |
| `data/activity-types` | `data/issue-types` | `DataActivityTypesService` | `DataIssueTypesService` | 15 |
| `data/asset-activity-types` | `data/asset-issue-types` | `DataAssetActivityTypesService` | `DataAssetIssueTypesService` | 15 |
| `data/procedure-steps` | `data/checklist-steps` | `DataProcedureStepsService` | `DataChecklistStepsService` | 15 |
| `data/procedures` | `data/checklists` | `DataProceduresService` | `DataChecklistsService` | 15 |
| `ops/activity` | `ops/issue` | `OpsActivityService` | `OpsIssueService` | 4 |
| `reports/activities` | `reports/issues` | `ReportsActivitiesService` | `ReportsIssuesService` | 1 |

Her kaynağın alt yolları (işlem kümesi) değişmedi; yalnızca kaynak yolu ve sınıf adı değişti.

#### Kural dışı tek değişiklik

| Model | Değişiklik |
| --- | --- |
| `IssueTypeDto` (eski `ActivityTypeDto`) | − `procedureId?: number \| string \| null`. Alan `checklistId` olarak gelmedi, tamamen kalktı. |

#### Adı değişmeyen modellerde alan değişiklikleri

| Model | 2.2.0 | 2.2.2 |
| --- | --- | --- |
| `AssetCategoryDto` | `procedureId?: number \| string \| null` | `checklistId?: number \| string \| null` |
| `IndicatorDto` | `totalActivityCount: number \| string`<br>`inProgressActivityCount: number \| string`<br>`overdueActivityCount: number \| string`<br>`completedActivityCount: number \| string`<br>`lastActivities: Array<ActivityDto>` | `totalIssueCount: number \| string`<br>`inProgressIssueCount: number \| string`<br>`overdueIssueCount: number \| string`<br>`completedIssueCount: number \| string`<br>`lastIssues: Array<IssueDto>` |
| `LookupDataDto` | `activityCreationModes: Array<ActivityCreationModeDto>`<br>`activityExecutionModes: Array<ActivityExecutionModeDto>`<br>`activityKinds: Array<ActivityKindDto>`<br>`activityOccurrenceTypes: Array<ActivityOccurrenceTypeDto>`<br>`activityStatus: Array<ActivityStatusDto>`<br>`activityTriggerTypes: Array<ActivityTriggerTypeDto>`<br>`activityTypes: Array<ActivityTypeDto>`<br>`assetActivityTypes: Array<AssetActivityTypeDto>` | `issueCreationModes: Array<IssueCreationModeDto>`<br>`issueExecutionModes: Array<IssueExecutionModeDto>`<br>`issueKinds: Array<IssueKindDto>`<br>`issueOccurrenceTypes: Array<IssueOccurrenceTypeDto>`<br>`issueStatus: Array<IssueStatusDto>`<br>`issueTriggerTypes: Array<IssueTriggerTypeDto>`<br>`issueTypes: Array<IssueTypeDto>`<br>`assetIssueTypes: Array<AssetIssueTypeDto>` |
| `MasterDataDto` | `procedures: Array<ProcedureDto>`<br>`procedureSteps: Array<ProcedureStepDto>` | `checklists: Array<ChecklistDto>`<br>`checklistSteps: Array<ChecklistStepDto>` |
| `ScanOpsActionDto` | `status: ActivityStatusEnum`<br>`activityTypes?: any[] \| null` | `status: IssueStatusEnum`<br>`issueTypes?: any[] \| null` |

#### Model eşlemesi (32 çekirdek model)

| 2.2.0 | 2.2.2 |
| --- | --- |
| `ActivityAttachmentDto` | `IssueAttachmentDto` |
| `ActivityCategoryDto` | `IssueCategoryDto` |
| `ActivityCreationModeDto` | `IssueCreationModeDto` |
| `ActivityDto` | `IssueDto` |
| `ActivityExecutionModeDto` | `IssueExecutionModeDto` |
| `ActivityFeedbackDto` | `IssueFeedbackDto` |
| `ActivityKindDto` | `IssueKindDto` |
| `ActivityOccurrenceTypeDto` | `IssueOccurrenceTypeDto` |
| `ActivityProcedureDto` | `IssueChecklistDto` |
| `ActivityProcedureStepDto` | `IssueChecklistStepDto` |
| `ActivityProcedureStepStatusDto` | `IssueChecklistStepStatusDto` |
| `ActivityRuleDto` | `IssueRuleDto` |
| `ActivityStatusDto` | `IssueStatusDto` |
| `ActivityStatusEnum` | `IssueStatusEnum` |
| `ActivityTemplateDto` | `IssueTemplateDto` |
| `ActivityTriggerTypeDto` | `IssueTriggerTypeDto` |
| `ActivityTypeDto` | `IssueTypeDto` |
| `ActivityTypeRoleDto` | `IssueTypeRoleDto` |
| `AssetActivityTypeDto` | `AssetIssueTypeDto` |
| `CancelActivityOpsData` | `CancelIssueOpsData` |
| `CancelActivityOpsResult` | `CancelIssueOpsResult` |
| `CompleteActivityAttachment` | `CompleteIssueAttachment` |
| `CompleteActivityOpsData` | `CompleteIssueOpsData` |
| `CompleteActivityOpsResult` | `CompleteIssueOpsResult` |
| `CreateActivityOpsData` | `CreateIssueOpsData` |
| `CreateActivityOpsResult` | `CreateIssueOpsResult` |
| `GetCurrentActivitiesResult` | `GetCurrentIssuesResult` |
| `ProcedureDto` | `ChecklistDto` |
| `ProcedureStepDto` | `ChecklistStepDto` |
| `ScanOpsActivityTypeDto` | `ScanOpsIssueTypeDto` |
| `StartActivityOpsData` | `StartIssueOpsData` |
| `StartActivityOpsResult` | `StartIssueOpsResult` |

<details>
<summary>Sarmalayıcı modeller (125): <code>ApiCommandRequestOf…</code>, <code>ApiQueryRequestOf…</code>, <code>ApiResponseOf…</code>, <code>PagedResultOf…</code></summary>

| 2.2.0 | 2.2.2 |
| --- | --- |
| `ApiCommandRequestOfActivityAttachmentDtoAndEmptyOptions` | `ApiCommandRequestOfIssueAttachmentDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityDtoAndEmptyOptions` | `ApiCommandRequestOfIssueDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityFeedbackDtoAndEmptyOptions` | `ApiCommandRequestOfIssueFeedbackDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityProcedureDtoAndEmptyOptions` | `ApiCommandRequestOfIssueChecklistDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityProcedureStepDtoAndEmptyOptions` | `ApiCommandRequestOfIssueChecklistStepDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityRuleDtoAndEmptyOptions` | `ApiCommandRequestOfIssueRuleDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityTemplateDtoAndEmptyOptions` | `ApiCommandRequestOfIssueTemplateDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityTypeDtoAndEmptyOptions` | `ApiCommandRequestOfIssueTypeDtoAndEmptyOptions` |
| `ApiCommandRequestOfActivityTypeRoleDtoAndEmptyOptions` | `ApiCommandRequestOfIssueTypeRoleDtoAndEmptyOptions` |
| `ApiCommandRequestOfAssetActivityTypeDtoAndEmptyOptions` | `ApiCommandRequestOfAssetIssueTypeDtoAndEmptyOptions` |
| `ApiCommandRequestOfCancelActivityOpsData` | `ApiCommandRequestOfCancelIssueOpsData` |
| `ApiCommandRequestOfCompleteActivityOpsData` | `ApiCommandRequestOfCompleteIssueOpsData` |
| `ApiCommandRequestOfCreateActivityOpsData` | `ApiCommandRequestOfCreateIssueOpsData` |
| `ApiCommandRequestOfListOfActivityAttachmentDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueAttachmentDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityAttachmentDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueAttachmentDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityFeedbackDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueFeedbackDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityFeedbackDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueFeedbackDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityProcedureDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueChecklistDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityProcedureDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueChecklistDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityProcedureStepDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueChecklistStepDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityProcedureStepDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueChecklistStepDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityRuleDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueRuleDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityRuleDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueRuleDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityTemplateDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueTemplateDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityTemplateDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueTemplateDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityTypeDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueTypeDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityTypeDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueTypeDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfActivityTypeRoleDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfIssueTypeRoleDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfActivityTypeRoleDtoAndEmptyOptions` | `ApiCommandRequestOfListOfIssueTypeRoleDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfAssetActivityTypeDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfAssetIssueTypeDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfAssetActivityTypeDtoAndEmptyOptions` | `ApiCommandRequestOfListOfAssetIssueTypeDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfProcedureDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfChecklistDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfProcedureDtoAndEmptyOptions` | `ApiCommandRequestOfListOfChecklistDtoAndEmptyOptions` |
| `ApiCommandRequestOfListOfProcedureStepDtoAndBatchCommandOptions` | `ApiCommandRequestOfListOfChecklistStepDtoAndBatchCommandOptions` |
| `ApiCommandRequestOfListOfProcedureStepDtoAndEmptyOptions` | `ApiCommandRequestOfListOfChecklistStepDtoAndEmptyOptions` |
| `ApiCommandRequestOfProcedureDtoAndEmptyOptions` | `ApiCommandRequestOfChecklistDtoAndEmptyOptions` |
| `ApiCommandRequestOfProcedureStepDtoAndEmptyOptions` | `ApiCommandRequestOfChecklistStepDtoAndEmptyOptions` |
| `ApiCommandRequestOfStartActivityOpsData` | `ApiCommandRequestOfStartIssueOpsData` |
| `ApiResponseOfActivityAttachmentDto` | `ApiResponseOfIssueAttachmentDto` |
| `ApiResponseOfActivityCategoryDto` | `ApiResponseOfIssueCategoryDto` |
| `ApiResponseOfActivityCreationModeDto` | `ApiResponseOfIssueCreationModeDto` |
| `ApiResponseOfActivityDto` | `ApiResponseOfIssueDto` |
| `ApiResponseOfActivityExecutionModeDto` | `ApiResponseOfIssueExecutionModeDto` |
| `ApiResponseOfActivityFeedbackDto` | `ApiResponseOfIssueFeedbackDto` |
| `ApiResponseOfActivityKindDto` | `ApiResponseOfIssueKindDto` |
| `ApiResponseOfActivityOccurrenceTypeDto` | `ApiResponseOfIssueOccurrenceTypeDto` |
| `ApiResponseOfActivityProcedureDto` | `ApiResponseOfIssueChecklistDto` |
| `ApiResponseOfActivityProcedureStepDto` | `ApiResponseOfIssueChecklistStepDto` |
| `ApiResponseOfActivityProcedureStepStatusDto` | `ApiResponseOfIssueChecklistStepStatusDto` |
| `ApiResponseOfActivityRuleDto` | `ApiResponseOfIssueRuleDto` |
| `ApiResponseOfActivityStatusDto` | `ApiResponseOfIssueStatusDto` |
| `ApiResponseOfActivityTemplateDto` | `ApiResponseOfIssueTemplateDto` |
| `ApiResponseOfActivityTriggerTypeDto` | `ApiResponseOfIssueTriggerTypeDto` |
| `ApiResponseOfActivityTypeDto` | `ApiResponseOfIssueTypeDto` |
| `ApiResponseOfActivityTypeRoleDto` | `ApiResponseOfIssueTypeRoleDto` |
| `ApiResponseOfAssetActivityTypeDto` | `ApiResponseOfAssetIssueTypeDto` |
| `ApiResponseOfCancelActivityOpsResult` | `ApiResponseOfCancelIssueOpsResult` |
| `ApiResponseOfCompleteActivityOpsResult` | `ApiResponseOfCompleteIssueOpsResult` |
| `ApiResponseOfCreateActivityOpsResult` | `ApiResponseOfCreateIssueOpsResult` |
| `ApiResponseOfGetCurrentActivitiesResult` | `ApiResponseOfGetCurrentIssuesResult` |
| `ApiResponseOfIReadOnlyListOfActivityAttachmentDto` | `ApiResponseOfIReadOnlyListOfIssueAttachmentDto` |
| `ApiResponseOfIReadOnlyListOfActivityCategoryDto` | `ApiResponseOfIReadOnlyListOfIssueCategoryDto` |
| `ApiResponseOfIReadOnlyListOfActivityCreationModeDto` | `ApiResponseOfIReadOnlyListOfIssueCreationModeDto` |
| `ApiResponseOfIReadOnlyListOfActivityDto` | `ApiResponseOfIReadOnlyListOfIssueDto` |
| `ApiResponseOfIReadOnlyListOfActivityExecutionModeDto` | `ApiResponseOfIReadOnlyListOfIssueExecutionModeDto` |
| `ApiResponseOfIReadOnlyListOfActivityFeedbackDto` | `ApiResponseOfIReadOnlyListOfIssueFeedbackDto` |
| `ApiResponseOfIReadOnlyListOfActivityKindDto` | `ApiResponseOfIReadOnlyListOfIssueKindDto` |
| `ApiResponseOfIReadOnlyListOfActivityOccurrenceTypeDto` | `ApiResponseOfIReadOnlyListOfIssueOccurrenceTypeDto` |
| `ApiResponseOfIReadOnlyListOfActivityProcedureDto` | `ApiResponseOfIReadOnlyListOfIssueChecklistDto` |
| `ApiResponseOfIReadOnlyListOfActivityProcedureStepDto` | `ApiResponseOfIReadOnlyListOfIssueChecklistStepDto` |
| `ApiResponseOfIReadOnlyListOfActivityProcedureStepStatusDto` | `ApiResponseOfIReadOnlyListOfIssueChecklistStepStatusDto` |
| `ApiResponseOfIReadOnlyListOfActivityRuleDto` | `ApiResponseOfIReadOnlyListOfIssueRuleDto` |
| `ApiResponseOfIReadOnlyListOfActivityStatusDto` | `ApiResponseOfIReadOnlyListOfIssueStatusDto` |
| `ApiResponseOfIReadOnlyListOfActivityTemplateDto` | `ApiResponseOfIReadOnlyListOfIssueTemplateDto` |
| `ApiResponseOfIReadOnlyListOfActivityTriggerTypeDto` | `ApiResponseOfIReadOnlyListOfIssueTriggerTypeDto` |
| `ApiResponseOfIReadOnlyListOfActivityTypeDto` | `ApiResponseOfIReadOnlyListOfIssueTypeDto` |
| `ApiResponseOfIReadOnlyListOfActivityTypeRoleDto` | `ApiResponseOfIReadOnlyListOfIssueTypeRoleDto` |
| `ApiResponseOfIReadOnlyListOfAssetActivityTypeDto` | `ApiResponseOfIReadOnlyListOfAssetIssueTypeDto` |
| `ApiResponseOfIReadOnlyListOfProcedureDto` | `ApiResponseOfIReadOnlyListOfChecklistDto` |
| `ApiResponseOfIReadOnlyListOfProcedureStepDto` | `ApiResponseOfIReadOnlyListOfChecklistStepDto` |
| `ApiResponseOfPagedResultOfActivityAttachmentDto` | `ApiResponseOfPagedResultOfIssueAttachmentDto` |
| `ApiResponseOfPagedResultOfActivityCategoryDto` | `ApiResponseOfPagedResultOfIssueCategoryDto` |
| `ApiResponseOfPagedResultOfActivityCreationModeDto` | `ApiResponseOfPagedResultOfIssueCreationModeDto` |
| `ApiResponseOfPagedResultOfActivityDto` | `ApiResponseOfPagedResultOfIssueDto` |
| `ApiResponseOfPagedResultOfActivityExecutionModeDto` | `ApiResponseOfPagedResultOfIssueExecutionModeDto` |
| `ApiResponseOfPagedResultOfActivityFeedbackDto` | `ApiResponseOfPagedResultOfIssueFeedbackDto` |
| `ApiResponseOfPagedResultOfActivityKindDto` | `ApiResponseOfPagedResultOfIssueKindDto` |
| `ApiResponseOfPagedResultOfActivityOccurrenceTypeDto` | `ApiResponseOfPagedResultOfIssueOccurrenceTypeDto` |
| `ApiResponseOfPagedResultOfActivityProcedureDto` | `ApiResponseOfPagedResultOfIssueChecklistDto` |
| `ApiResponseOfPagedResultOfActivityProcedureStepDto` | `ApiResponseOfPagedResultOfIssueChecklistStepDto` |
| `ApiResponseOfPagedResultOfActivityProcedureStepStatusDto` | `ApiResponseOfPagedResultOfIssueChecklistStepStatusDto` |
| `ApiResponseOfPagedResultOfActivityRuleDto` | `ApiResponseOfPagedResultOfIssueRuleDto` |
| `ApiResponseOfPagedResultOfActivityStatusDto` | `ApiResponseOfPagedResultOfIssueStatusDto` |
| `ApiResponseOfPagedResultOfActivityTemplateDto` | `ApiResponseOfPagedResultOfIssueTemplateDto` |
| `ApiResponseOfPagedResultOfActivityTriggerTypeDto` | `ApiResponseOfPagedResultOfIssueTriggerTypeDto` |
| `ApiResponseOfPagedResultOfActivityTypeDto` | `ApiResponseOfPagedResultOfIssueTypeDto` |
| `ApiResponseOfPagedResultOfActivityTypeRoleDto` | `ApiResponseOfPagedResultOfIssueTypeRoleDto` |
| `ApiResponseOfPagedResultOfAssetActivityTypeDto` | `ApiResponseOfPagedResultOfAssetIssueTypeDto` |
| `ApiResponseOfPagedResultOfProcedureDto` | `ApiResponseOfPagedResultOfChecklistDto` |
| `ApiResponseOfPagedResultOfProcedureStepDto` | `ApiResponseOfPagedResultOfChecklistStepDto` |
| `ApiResponseOfProcedureDto` | `ApiResponseOfChecklistDto` |
| `ApiResponseOfProcedureStepDto` | `ApiResponseOfChecklistStepDto` |
| `ApiResponseOfStartActivityOpsResult` | `ApiResponseOfStartIssueOpsResult` |
| `PagedResultOfActivityAttachmentDto` | `PagedResultOfIssueAttachmentDto` |
| `PagedResultOfActivityCategoryDto` | `PagedResultOfIssueCategoryDto` |
| `PagedResultOfActivityCreationModeDto` | `PagedResultOfIssueCreationModeDto` |
| `PagedResultOfActivityDto` | `PagedResultOfIssueDto` |
| `PagedResultOfActivityExecutionModeDto` | `PagedResultOfIssueExecutionModeDto` |
| `PagedResultOfActivityFeedbackDto` | `PagedResultOfIssueFeedbackDto` |
| `PagedResultOfActivityKindDto` | `PagedResultOfIssueKindDto` |
| `PagedResultOfActivityOccurrenceTypeDto` | `PagedResultOfIssueOccurrenceTypeDto` |
| `PagedResultOfActivityProcedureDto` | `PagedResultOfIssueChecklistDto` |
| `PagedResultOfActivityProcedureStepDto` | `PagedResultOfIssueChecklistStepDto` |
| `PagedResultOfActivityProcedureStepStatusDto` | `PagedResultOfIssueChecklistStepStatusDto` |
| `PagedResultOfActivityRuleDto` | `PagedResultOfIssueRuleDto` |
| `PagedResultOfActivityStatusDto` | `PagedResultOfIssueStatusDto` |
| `PagedResultOfActivityTemplateDto` | `PagedResultOfIssueTemplateDto` |
| `PagedResultOfActivityTriggerTypeDto` | `PagedResultOfIssueTriggerTypeDto` |
| `PagedResultOfActivityTypeDto` | `PagedResultOfIssueTypeDto` |
| `PagedResultOfActivityTypeRoleDto` | `PagedResultOfIssueTypeRoleDto` |
| `PagedResultOfAssetActivityTypeDto` | `PagedResultOfAssetIssueTypeDto` |
| `PagedResultOfProcedureDto` | `PagedResultOfChecklistDto` |
| `PagedResultOfProcedureStepDto` | `PagedResultOfChecklistStepDto` |

</details>

## [2.2.0](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v2.1.0...v2.2.0) (2026-09-27)


### Features

* **api:** sync client with backend (+2 model) ([c32bd44](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/c32bd44b9580ae0297857fecb5bb87bb36e6f292))

#### Ops: nokta atama ve aktivite tamamlamaya ek dosya desteği

`/api/ops/point/assign` ve `/api/ops/activity/complete` istekleri artık `attachments` alanı kabul ediyor.

| Model | Alanlar |
| --- | --- |
| `AssignPointAttachment` (yeni) | `attachmentGuid: string` (uuid), `attachmentTypeId: number \| string`, `description?: string \| null` |
| `CompleteActivityAttachment` (yeni) | `attachmentGuid: string` (uuid), `attachmentTypeId: number \| string`, `description?: string \| null` |
| `AssignPointOpsData` | `+ attachments?: AssignPointAttachment[] \| null` |
| `CompleteActivityOpsData` | `+ attachments?: CompleteActivityAttachment[] \| null` |

Akış: önce `/api/file-storage/upload` → dönen `itemGuid`'i `attachmentGuid` olarak gönder.

> Codegen notu: spec `attachments` için `type: ["null","array"]` (OpenAPI 3.1) kullandığından `openapi-typescript-codegen` item tipini çözemiyor ve alan `any[] | null` olarak üretiliyor. `AssignPointAttachment` / `CompleteActivityAttachment` tipleri export ediliyor; çağıran tarafta bunlarla tipleyin.

#### Alan yeniden adlandırma (dikkat)

| Model | 2.1.0 | 2.2.0 |
| --- | --- | --- |
| `UploadFileResult` | `id: string` | `itemGuid: string` (uuid) |

`/api/file-storage/upload` sonucunu `result.id` ile okuyan kod bu sürümde derlenmez; `result.itemGuid` kullanın.

## [2.1.0](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v2.0.0...v2.1.0) (2026-09-25)


### Features

* **api:** sync client with backend (+30 endpoint, -182 endpoint, +16 model, -96 model) ([0ed4c44](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/0ed4c44835891c7d3651d51d74a7fd4d7b847d62))

#### Yetkilendirme modeli sadeleştirildi (backend)

Granüler action/page/navigation bazlı rol atamaları kaldırıldı; yerine modül ve asset-type seviyesinde iki yeni rol servisi geldi.

**Yeni servisler** (her biri standart 15 endpoint: `create`, `update`, `delete`, `batch`, `bulk`, `getall`, `getbyid`, `getbyids`, `getpaged`, `getstatistics`, `deleted/*` ×5):

| Servis | Path | DTO |
| --- | --- | --- |
| `DataModuleRolesService` | `/api/data/module-roles/*` | `ModuleRoleDto { moduleRoleId, moduleId, roleId, isEnabled }` |
| `DataAssetTypeRolesService` | `/api/data/asset-type-roles/*` | `AssetTypeRoleDto { assetTypeRoleId, assetTypeId, roleId, isEnabled }` |

**Kaldırılan servisler** (12 servis, 182 endpoint, 96 model):

| Servis | Yerine |
| --- | --- |
| `DataActionsService`, `DataActionRolesService` | `DataModuleRolesService` |
| `DataAssetRolesService` | `DataAssetTypeRolesService` |
| `DataSystemRolesService`, `DataUserSystemRolesService` | `DataRolesService` / `DataUserRolesService` (mevcut) |
| `DataNavigationRolesService` | — |
| `DataPageObjectsService`, `DataPageObjectRolesService` | — |
| `DataPageAttributesService`, `DataPageRoleAttributesService` | — |
| `DataPageObjectAttributesService`, `DataPageObjectRoleAttributesService` | — |

Silinen tipler: `ActionDto`, `ActionRoleDto`, `AssetRoleDto`, `NavigationRoleDto`, `PageObjectDto`, `PageObjectRoleDto`, `PageAttributeDto`, `PageRoleAttributeDto`, `PageObjectAttributeDto`, `PageObjectRoleAttributeDto`, `SystemRoleDto`, `UserSystemRoleDto` ve bunların `ApiCommandRequestOf*`, `ApiResponseOf*`, `PagedResultOf*`, `IReadOnlyListOf*` sarmalayıcıları.

#### Mevcut DTO'lara eklenen alanlar

| DTO | Yeni alanlar |
| --- | --- |
| `NavigationDto` | `parentId`, `key`, `icon`, `pageId`, `displayOrder` |
| `PageDto` | `key`, `path`, `icon` |
| `AccountDto`, `UserAccountDto` | `isAdmin` |
| `UserProfileDto` | `isSystem` |

#### Migration

Minor olarak yayınlandı, ancak yukarıdaki servisleri import eden uygulamalar derlenmez. Yükseltmeden önce:

```
grep -rE "Data(Actions|ActionRoles|AssetRoles|NavigationRoles|PageObjects|PageObjectRoles|PageAttributes|PageRoleAttributes|PageObjectAttributes|PageObjectRoleAttributes|SystemRoles|UserSystemRoles)Service" src
```

## [2.0.0](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.2.0...v2.0.0) (2026-09-15)


### ⚠ BREAKING CHANGES

* the default baseURL is now https://api.qrpoint.com.tr:6201
instead of http://api.qrpoint.com.tr:6202. The old default was plain HTTP and
was blocked as mixed content in HTTPS web apps. Apps that pass baseURL
explicitly are unaffected.
* **api:** 5 services and 24 models were removed from the backend spec.

### Features

* **api:** sync client with backend (1403 endpoints, 885 models) ([784d7fb](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/784d7fbfbcb9e7cb80ce65fe3a177e4d797fe739))
* dual ESM/CJS build, 401 refresh hook, normalized errors ([15f9955](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/15f99559465c44693c9f4faf1f9b73d4a4aa6986))

## [1.2.0](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.1.0...v1.2.0) (2026-08-11)


### Features

* sync client with 2026-08-09 backend update (maintenance & calibration module) ([669bfbb](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/669bfbb2c90a1ddc5277f189b06a32526dd1040b))

#### Talep (Demand) modülü

* `DataDemandCategoryAccountsService` eklendi — `DemandCategoryAccounts` tablosu, `/api/data/demand-category-accounts` (create/update/delete/batch/bulk/getbyid/getall/getpaged)
* `DemandCategoryDto.isAutoSetLocationResponsible` alanı eklendi (Otomatik Kat Sorumlusu Ata)
* `DemandCategoryDto.allowSelectResponisbleOnScreen` alanı eklendi (Ekrandan Sorumlu Seçimine İzin Ver — alan adındaki "Responisble" yazımı backend'den geldiği gibi korunmuştur)
* `ActivityDto.relatedActivityId` alanı eklendi (İlişkili Aktivite)

#### Bakım ve Kalibrasyon modülü

* `DataPeriodsService` eklendi — Dönemler, `Periods` tablosu, `/api/data/periods` (full CRUD)
* `DataMaintenanceTypesService` eklendi — Bakım Tipleri, `MaintenanceTypes` tablosu, `/api/data/maintenance-types` (full CRUD)
* `DataMaintenancePlansService` eklendi — Bakım Planı (Asset bazında), `MaintenancePlans` tablosu, `/api/data/maintenance-plans` (full CRUD)
* `DataCalibrationPlansService` eklendi — Kalibrasyon Planı (Asset bazında), `CalibrationPlans` tablosu, `/api/data/calibration-plans` (full CRUD)
* `DataBrandsService` eklendi — Markalar, `Brands` tablosu, `/api/data/brands` (full CRUD)
* `DataBrandModelsService` eklendi — Modeller, `BrandModels` tablosu, `/api/data/brand-models` (full CRUD)
* `DataActivityMaintenancesService` eklendi — `ActivityMaintenances` tablosu, `/api/data/activity-maintenances` (full CRUD)
* `DataIntervalUnitsService` eklendi — `/api/data/interval-units` (read-only: getbyid/getall/getpaged; duyuruda yer almıyordu, spec ile geldi)
* `AssetDto`'ya yeni alanlar eklendi:
  * `assetCode` (Varlık Kodu)
  * `requiresLocationVerification` (Konum Doğrulaması Zorunlu)
  * `brandId` (Marka)
  * `brandModelId` (Model)
  * `serialNo` (Seri No)
  * `expireDate` (Son Kullanım Tarihi)
  * `validUntil` (Geçerlilik Tarihi)
  * `requiresCalibration` (Kalibrasyon Zorunlu)
  * `requiresMaintenance` (Bakım Zorunlu)
* `ActivityDto.postponedReason` (Erteleme Sebebi) ve `ActivityDto.postponedAt` (Erteleme Zamanı) alanları eklendi
* `AttachmentTypeDto.organizationId` alanı eklendi
* `MasterDataDto`, `LookupDataDto`, `AssetCategoryDto` yeni modüle uygun olarak güncellendi

### ⚠️ Kaldırılanlar (upstream breaking)

* `/api/data/attachments/*` endpoint'leri backend spec'inden kaldırıldı — `DataAttachmentsService` ve `AttachmentDto` client'tan silindi. Bu servisi kullanan tüketiciler bu sürüme geçmeden önce kodlarını güncellemelidir.

### Bilinen eksikler (2026-08-09 duyurusuna göre)

* `AssetAttachments` tablosu için spec'te henüz endpoint/schema yok (duyuruda endpoint yanlışlıkla `/api/data/attachment-types` olarak yazılmıştı)
* `attachment-types` hâlâ read-only (create/update/delete yok) — "Döküman Tipleri ekranı" için yazma endpoint'leri bekleniyor

<details>
<summary>Kaynak: Hakan Lüleci'nin 2026-08-09 tarihli güncelleme duyurusu</summary>

> **[8/9/26, 6:56 PM] Taleple ilgili eklenenler**
> * DemandCategoryAccounts tablosu oluşturuldu.
> * DemandCategories.IsAutoSetLocationResponsible (Otomatik Kat Sorumlusu Ata) alanı eklendi.
> * DemandCategories.AllowSelectResponisbleOnScreen (Ekrandan Sorumlu Seçimine İzin Ver) alanı eklendi.
> * Activities.RelatedActivityId (İlişkili Aktivite) alanı eklendi.
>
> **Bakım ve Kalibrasyon ile ilgili eklenenler**
> * Dönemler ekranı tanımlanmalı. Tablo: Periods. EndPoint: /api/data/periods
> * Bakım Tipleri ekranı tanımlanmalı. Tablo: MaintenanceTypes. EndPoint: /api/data/maintenance-types
> * Bakım Planı ekranı tanımlanmalı (Asset bazında). Tablo: MaintenancePlans. EndPoint: /api/data/maintenance-plans
> * Kalibrasyon Planı ekranı tanımlanmalı (Asset bazında). Tablo: CalibrationPlans. EndPoint: /api/data/calibration-plans
> * Döküman Tipleri ekranı tanımlanmalı. Tablo: AttachmentTypes. EndPoint: /api/data/attachment-types
> * Varlıklar ekranı olmalı. Burada varlıklara ait dokümanlar eklenebilmeli (1-n). Tablo: AssetAttachments. EndPoint: /api/data/attachment-types *(sic — muhtemelen /api/data/asset-attachments olacak)*
> * Markalar ekranı tanımlanmalı. Tablo: Brands. EndPoint: /api/data/brands
> * Modeller ekranı tanımlanmalı. Tablo: BrandModels. EndPoint: /api/data/brand-models
> * Assets tablosuna şu alanlar eklendi: AssetCode (Varlık Kodu), RequiresLocationVerification (Konum Doğrulaması Zorunlu), BrandId (Marka), BrandModelId (Model), SerialNo (Seri No), ExpireDate (Son Kullanım Tarihi), ValidUntil (Geçerlilik Tarihi), RequiresCalibration (Kalibrasyon Zorunlu), RequiresMaintenance (Bakım Zorunlu)
> * ActivityMaintenances tablosu eklendi
> * Activies.PostponedReason (Erteleme Sebebi) ve Activies.PostponedAt (Erteleme Zamanı) alanları eklendi

</details>

## [1.1.0](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.23...v1.1.0) (2026-06-29)


### Features

* add LocationAccounts endpoints and sync generated client ([2bedd47](https://github.com/ertugrulyalaniz/qrpoint-api-client/commit/2bedd474a1c1bd19dd0715ae84b6ad7ff80ae75f))

### [1.0.23](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.22...v1.0.23) (2026-04-30)

### [1.0.22](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.21...v1.0.22) (2026-04-30)

### [1.0.21](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.20...v1.0.21) (2026-04-07)

### [1.0.20](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.19...v1.0.20) (2026-04-07)

### [1.0.19](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.18...v1.0.19) (2026-03-22)

### [1.0.18](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.17...v1.0.18) (2026-03-22)

### [1.0.17](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.16...v1.0.17) (2025-12-19)

### [1.0.16](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.15...v1.0.16) (2025-12-19)

### [1.0.15](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.14...v1.0.15) (2025-12-14)

### [1.0.14](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.13...v1.0.14) (2025-12-14)

### [1.0.13](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.12...v1.0.13) (2025-12-14)

### [1.0.12](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.11...v1.0.12) (2025-12-11)

### [1.0.11](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.10...v1.0.11) (2025-12-11)

### [1.0.10](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.9...v1.0.10) (2025-12-11)

### [1.0.9](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.8...v1.0.9) (2025-11-25)

### [1.0.8](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.7...v1.0.8) (2025-11-25)

### [1.0.7](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.6...v1.0.7) (2025-11-25)

### [1.0.6](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.5...v1.0.6) (2025-11-25)

### [1.0.5](https://github.com/ertugrulyalaniz/qrpoint-api-client/compare/v1.0.4...v1.0.5) (2025-11-25)

### 1.0.4 (2025-11-21)
