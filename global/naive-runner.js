/**
 * DO NOT USE. This is the "obvious" ACL test runner, kept in the repo to reproduce the traps
 * shown in the video. Run it in Scripts - Background (scope global) next to ACLMatrixRunner.
 *
 * What is wrong with it:
 *  - No check of the target. A sys_id that matches nobody does not throw: the session becomes
 *    "guest", and every "deny" expectation passes.
 *  - Rows are counted with GlideRecordSecure.getRowCount(), which ignores row-level ACLs.
 *  - No try / finally, and it switches back with the value returned by impersonate(),
 *    which is the PREVIOUS user, not the original one.
 */
var NaiveACLMatrixRunner = Class.create();
NaiveACLMatrixRunner.prototype = {
    initialize: function () {
        this.store = new x_2090076_glideim1.ACLMatrixStore();
    },

    run: function (namePrefix) {
        var gi = new GlideImpersonate();
        var runId = this.store.newRunId('naive');
        var cases = this.store.getCases(namePrefix);
        for (var i = 0; i < cases.length; i++) {
            var c = cases[i];
            var previous = gi.impersonate(c.user); // no check, before or after
            var testedAs = gs.getUserName();

            var rec = new GlideRecord(c.table);
            if (c.query) rec.addEncodedQuery(c.query);
            rec.query();
            rec.next();
            var ops = {
                read: rec.canRead() ? 'allow' : 'deny',
                write: rec.canWrite() ? 'allow' : 'deny',
                create: 'skip',
                'delete': rec.canDelete() ? 'allow' : 'deny'
            };
            var secure = new GlideRecordSecure(c.table);
            if (c.query) secure.addEncodedQuery(c.query);
            secure.query();
            var rows = secure.getRowCount(); // ignores row ACLs

            var hidden = [], readable = [];
            c.readable.concat(c.hidden).forEach(function (f) { (rec[f].canRead() ? readable : hidden).push(f); });

            gi.impersonate(previous); // previous, not original

            var problems = [];
            ['read', 'write', 'delete'].forEach(function (op) {
                if (c.expect[op] != 'skip' && c.expect[op] != ops[op]) problems.push(op.charAt(0).toUpperCase() + ': expected ' + c.expect[op] + ', got ' + ops[op]);
            });
            if (c.expectRows >= 0 && c.expectRows != rows) problems.push('rows: expected ' + c.expectRows + ', got ' + rows);
            c.readable.forEach(function (f) { if (readable.indexOf(f) < 0) problems.push(f + ' should be readable'); });
            c.hidden.forEach(function (f) { if (hidden.indexOf(f) < 0) problems.push(f + ' should be hidden'); });

            var expected = 'R=' + c.expect.read + ' W=' + c.expect.write + ' D=' + c.expect['delete'] + (c.expectRows >= 0 ? ' rows=' + c.expectRows : '');
            var actual = 'R=' + ops.read + ' W=' + ops.write + ' D=' + ops['delete'] + ' rows=' + rows;
            this.store.record(runId, 'naive', c.id, problems.length ? 'fail' : 'pass', testedAs, expected, actual, problems.join('; '));
        }
        var summary = this.store.summary(runId);
        summary.runId = runId;
        return summary;
    },

    type: 'NaiveACLMatrixRunner'
};
