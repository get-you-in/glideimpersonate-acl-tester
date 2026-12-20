/**
 * ACL Matrix - list layouts. One glance must tell you who was really tested ("Tested as").
 */
import { List, default_view } from '@servicenow/sdk/core'

List({
    table: 'x_2090076_glideim1_case',
    view: default_view,
    columns: ['name', 'user', 'table_name', 'expect_read', 'expect_write', 'expect_create', 'expect_delete', 'expect_rows', 'active'],
})

List({
    table: 'x_2090076_glideim1_result',
    view: default_view,
    columns: ['case', 'runner', 'outcome', 'tested_as', 'expected', 'actual', 'message', 'run_at'],
})
