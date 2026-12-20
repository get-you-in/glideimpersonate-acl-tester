/**
 * Before insert/update on ACL Test Case.
 *
 * GlideImpersonate happily impersonates inactive and locked-out users (tested on Brazil),
 * even though those users can never log in. A test run as one of them measures rights
 * that no real session can have. So we refuse such users at save time.
 *
 * A sys_id that matches no user is NOT checked here: it can appear later (user deleted,
 * case imported from another instance). The runner checks that one on every run.
 */
(function executeRule(current, previous) {
    var u = new GlideRecord('sys_user');
    if (!u.get(current.getValue('user'))) return;
    if (u.getValue('active') != '1' || u.getValue('locked_out') == '1') {
        gs.addErrorMessage('Test user ' + u.getValue('user_name') +
            ' is inactive or locked out. No real session can have these rights, so the test would prove nothing.');
        current.setAbortAction(true);
    }
})(current, previous);
