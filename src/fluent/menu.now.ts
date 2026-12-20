/**
 * ACL Matrix - navigator menu.
 */
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { matrixAdmin } from './security.now'

export const aclMatrixMenu = ApplicationMenu({
    $id: Now.ID['menu_acl_matrix'],
    title: 'ACL Matrix',
    hint: 'Automated ACL tests with GlideImpersonate',
    roles: [matrixAdmin],
    active: true,
})

Record({
    $id: Now.ID['module_test_cases'],
    table: 'sys_app_module',
    data: {
        title: 'Test Cases',
        application: aclMatrixMenu,
        link_type: 'LIST',
        name: 'x_2090076_glideim1_case',
        filter: 'ORDERBYname',
        order: 100,
        active: true,
        roles: ['x_2090076_glideim1.admin'],
    },
})

Record({
    $id: Now.ID['module_results'],
    table: 'sys_app_module',
    data: {
        title: 'Results',
        application: aclMatrixMenu,
        link_type: 'LIST',
        name: 'x_2090076_glideim1_result',
        filter: 'ORDERBYDESCrun_at',
        order: 200,
        active: true,
        roles: ['x_2090076_glideim1.admin'],
    },
})
