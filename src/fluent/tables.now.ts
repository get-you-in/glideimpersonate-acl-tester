/**
 * ACL Matrix - data model.
 *
 * Two tables:
 *  - Test Case:   "this user, on these records, should be able to Read / Write / Create / Delete,
 *                  should see N rows, and should (not) read these fields".
 *  - Test Result: one row per case and per run, written by the runner (see ../../global/).
 *
 * The runner itself is NOT in this app: GlideImpersonate throws
 * "GlideImpersonate is not allowed in scoped applications". It lives in a global
 * Script Include and talks to this app only through ACLMatrixStore (public script include).
 */
import { Table, StringColumn, ReferenceColumn, IntegerColumn, BooleanColumn, DateTimeColumn } from '@servicenow/sdk/core'

export const x_2090076_glideim1_case = Table({
    name: 'x_2090076_glideim1_case',
    label: 'ACL Test Case',
    display: 'name',
    // Read-only from other scopes: the global runner goes through ACLMatrixStore.
    accessibleFrom: 'public',
    actions: { read: true },
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        active: BooleanColumn({ label: 'Active', default: true }),
        // cascadeRule 'none' is the platform default, written out on purpose: a case imported from another
        // instance, or whose user was deleted, keeps a sys_id that matches nobody here. The runner checks it.
        user: ReferenceColumn({ label: 'Test user', referenceTable: 'sys_user', mandatory: true, cascadeRule: 'none' }),
        table_name: StringColumn({ label: 'Table', maxLength: 80, mandatory: true }),
        query: StringColumn({
            label: 'Records (encoded query)',
            maxLength: 1000,
            hint: 'Records the case is about. R/W/D and field checks use the first match, rows are counted on all matches.',
        }),
        // Expected outcome per operation. "skip" means: do not check it.
        expect_read: StringColumn({
            label: 'Expect read',
            maxLength: 10,
            dropdown: 'dropdown_without_none',
            default: 'skip',
            choices: { allow: { label: 'Allow', sequence: 10 }, deny: { label: 'Deny', sequence: 20 }, skip: { label: 'Skip', sequence: 30 } },
        }),
        expect_write: StringColumn({
            label: 'Expect write',
            maxLength: 10,
            dropdown: 'dropdown_without_none',
            default: 'skip',
            choices: { allow: { label: 'Allow', sequence: 10 }, deny: { label: 'Deny', sequence: 20 }, skip: { label: 'Skip', sequence: 30 } },
        }),
        expect_create: StringColumn({
            label: 'Expect create',
            maxLength: 10,
            dropdown: 'dropdown_without_none',
            default: 'skip',
            choices: { allow: { label: 'Allow', sequence: 10 }, deny: { label: 'Deny', sequence: 20 }, skip: { label: 'Skip', sequence: 30 } },
        }),
        expect_delete: StringColumn({
            label: 'Expect delete',
            maxLength: 10,
            dropdown: 'dropdown_without_none',
            default: 'skip',
            choices: { allow: { label: 'Allow', sequence: 10 }, deny: { label: 'Deny', sequence: 20 }, skip: { label: 'Skip', sequence: 30 } },
        }),
        expect_rows: IntegerColumn({
            label: 'Expect visible rows',
            default: -1,
            hint: '-1 = do not check. Counted with GlideRecordSecure.next(), never getRowCount().',
        }),
        readable_fields: StringColumn({ label: 'Fields that must be readable', maxLength: 500 }),
        hidden_fields: StringColumn({ label: 'Fields that must be hidden', maxLength: 500 }),
    },
})

export const x_2090076_glideim1_result = Table({
    name: 'x_2090076_glideim1_result',
    label: 'ACL Test Result',
    accessibleFrom: 'public',
    actions: { read: true },
    schema: {
        case: ReferenceColumn({ label: 'Test case', referenceTable: 'x_2090076_glideim1_case' }),
        run_id: StringColumn({ label: 'Run', maxLength: 40 }),
        runner: StringColumn({
            label: 'Runner',
            maxLength: 10,
            choices: {
                naive: { label: 'Naive', sequence: 10 },
                safe: { label: 'Safe', sequence: 20 },
            },
        }),
        outcome: StringColumn({
            label: 'Outcome',
            maxLength: 10,
            choices: {
                pass: { label: 'Pass', sequence: 10 },
                fail: { label: 'Fail', sequence: 20 },
                error: { label: 'Error', sequence: 30 },
            },
        }),
        // Who the session really was during the test. This is how you spot "guest".
        tested_as: StringColumn({ label: 'Tested as', maxLength: 100 }),
        expected: StringColumn({ label: 'Expected', maxLength: 255 }),
        actual: StringColumn({ label: 'Actual', maxLength: 255 }),
        message: StringColumn({ label: 'Message', maxLength: 1000 }),
        run_at: DateTimeColumn({ label: 'Run at' }),
    },
})
