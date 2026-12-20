/**
 * ACL Matrix - server logic that lives in the scope.
 */
import { ScriptInclude, BusinessRule } from '@servicenow/sdk/core'

/**
 * Public so the GLOBAL runner can call it: new x_2090076_glideim1.ACLMatrixStore().
 * No callerAccess restriction: the runner is the only intended caller, and it only reads
 * cases and appends results.
 */
export const ACLMatrixStore = ScriptInclude({
    $id: Now.ID['si_acl_matrix_store'],
    name: 'ACLMatrixStore',
    apiName: 'x_2090076_glideim1.ACLMatrixStore',
    accessibleFrom: 'public',
    active: true,
    description: 'Reads ACL test cases and stores results for the global ACLMatrixRunner. Never impersonates.',
    script: Now.include('../server/ACLMatrixStore.server.js'),
})

/** Refuse inactive or locked-out test users: GlideImpersonate accepts them, a real login does not. */
export const ValidateTestUser = BusinessRule({
    $id: Now.ID['br_validate_test_user'],
    name: 'ACL Matrix - refuse users who cannot log in',
    table: 'x_2090076_glideim1_case',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    active: true,
    script: Now.include('../server/validateTestUser.server.js'),
})
