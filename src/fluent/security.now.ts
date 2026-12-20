/**
 * ACL Matrix - who can see and edit the matrix.
 *
 * A test case names a user to impersonate. Whoever can edit cases chooses who the
 * runner becomes, so only the app admin role (and admin) may touch them.
 * Fluent files are declarative: one Acl() per table and operation.
 */
import { Acl, Role } from '@servicenow/sdk/core'

export const matrixAdmin = Role({
    $id: Now.ID['role_matrix_admin'],
    name: 'x_2090076_glideim1.admin',
    description: 'Can define ACL test cases and read their results.',
})

// --- ACL Test Case ---
Acl({ $id: Now.ID['acl_case_read'], type: 'record', table: 'x_2090076_glideim1_case', operation: 'read', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_case_write'], type: 'record', table: 'x_2090076_glideim1_case', operation: 'write', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_case_create'], type: 'record', table: 'x_2090076_glideim1_case', operation: 'create', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_case_delete'], type: 'record', table: 'x_2090076_glideim1_case', operation: 'delete', decisionType: 'allow', roles: [matrixAdmin] })

// --- ACL Test Result ---
Acl({ $id: Now.ID['acl_result_read'], type: 'record', table: 'x_2090076_glideim1_result', operation: 'read', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_result_write'], type: 'record', table: 'x_2090076_glideim1_result', operation: 'write', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_result_create'], type: 'record', table: 'x_2090076_glideim1_result', operation: 'create', decisionType: 'allow', roles: [matrixAdmin] })
Acl({ $id: Now.ID['acl_result_delete'], type: 'record', table: 'x_2090076_glideim1_result', operation: 'delete', decisionType: 'allow', roles: [matrixAdmin] })
