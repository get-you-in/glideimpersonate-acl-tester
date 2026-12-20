/**
 * Write-trap demo - Scripts - Background, scope global. Uses the demo data from the video.
 *
 * Shows that impersonation changes the identity, not the engine:
 *  - canWrite() says false for gyi.test.other,
 *  - a plain GlideRecord.update() goes through anyway,
 *  - and the record history blames gyi.test.other. The admin who ran the script appears nowhere.
 * Never "test" write access like this. Measure it with canWrite().
 */
(function () {
    var gi = new GlideImpersonate();
    var origin = gs.getUserID();
    var other = new GlideRecord('sys_user');
    if (!other.get('user_name', 'gyi.test.other')) { gs.print('Run the demo setup first.'); return; }

    var canWrite, result;
    try {
        gi.impersonate(other.getUniqueValue());
        if (gs.getUserID() != other.getUniqueValue()) throw 'impersonation did not happen';
        var inc = new GlideRecord('incident');
        inc.get('short_description', 'GYI test incident 3');
        canWrite = inc.canWrite();
        inc.setValue('short_description', 'GYI test incident 3 - edited during an ACL test');
        result = inc.update();
    } finally {
        gi.impersonate(origin);
    }
    var check = new GlideRecord('incident');
    check.get('short_description', 'GYI test incident 3 - edited during an ACL test');
    var audit = new GlideRecord('sys_audit');
    audit.addQuery('tablename', 'incident');
    audit.addQuery('documentkey', check.getUniqueValue());
    audit.addQuery('fieldname', 'short_description');
    audit.orderByDesc('sys_created_on');
    audit.setLimit(1);
    audit.query();
    audit.next();
    gs.print('canWrite() as gyi.test.other = ' + canWrite);
    gs.print('GlideRecord.update() returned = ' + result);
    gs.print('sys_updated_by = ' + check.getValue('sys_updated_by'));
    gs.print('sys_audit user = ' + audit.getValue('user'));
    gs.print('script really run by = ' + gs.getUserName());
})();
