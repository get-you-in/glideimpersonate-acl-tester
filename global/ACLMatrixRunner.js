/**
 * ACLMatrixRunner - GLOBAL Script Include (name: ACLMatrixRunner, application: Global).
 *
 * Why global? GlideImpersonate throws "GlideImpersonate is not allowed in scoped applications",
 * even for a simple typeof check. So the part that impersonates lives here, and the scoped app
 * x_2090076_glideim1 only stores the cases and the results (ACLMatrixStore).
 *
 * Usage (Scripts - Background, scope global, or a server-side ATF step):
 *     var summary = new ACLMatrixRunner().run('GYI test');
 *     gs.print(JSON.stringify(summary));
 *
 * The guard rails, each one answers a trap seen on a real instance:
 *  1. The original user is saved ONCE, in initialize(). impersonate() returns the PREVIOUS user,
 *     not the original one, so its return value is never used to switch back.
 *  2. BEFORE: the target user must exist, be active and not locked out. An unknown sys_id does not
 *     throw: the session silently becomes "guest", and canImpersonate() still returns true.
 *  3. AFTER: gs.getUserID() must equal the target, or the case is an error.
 *  4. try / finally: we always switch back, then check that we really did. If not, we stop everything.
 *  5. Rows are counted with GlideRecordSecure.next(). getRowCount() and GlideAggregate ignore row ACLs.
 *  6. Nothing is written while impersonating. A plain GlideRecord.update() succeeds even when
 *     canWrite() is false, and the audit blames the test user. canWrite() is the measurement.
 */
var ACLMatrixRunner = Class.create();
ACLMatrixRunner.prototype = {
    initialize: function () {
        this.store = new x_2090076_glideim1.ACLMatrixStore();
        this.gi = new GlideImpersonate();
        this.origin = gs.getUserID(); // guard 1: saved once, never overwritten
    },

    /** Runs every active case (optionally filtered by name prefix). Returns { runId, pass, fail, error }. */
    run: function (namePrefix) {
        var runId = this.store.newRunId('safe');
        var cases = this.store.getCases(namePrefix);
        for (var i = 0; i < cases.length; i++) this._runCase(runId, cases[i]);
        var summary = this.store.summary(runId);
        summary.runId = runId;
        return summary;
    },

    _runCase: function (runId, c) {
        var expected = this._describe(c.expect, c.expectRows, c.readable, c.hidden);
        var fail = this._recorder(runId, c, expected);

        // guard 2: check the target BEFORE impersonating
        var user = new GlideRecord('sys_user');
        if (!c.user || !user.get(c.user))
            return fail('error', '', '', 'No user with sys_id ' + c.user + ' on this instance. Impersonating it would silently test guest.');
        if (user.getValue('active') != '1' || user.getValue('locked_out') == '1')
            return fail('error', user.getValue('user_name'), '', 'User is inactive or locked out: no real session can have these rights.');

        // the record under test is found as the original user, before impersonating
        var probe = new GlideRecord(c.table);
        if (!probe.isValid()) return fail('error', '', '', 'Unknown table ' + c.table);
        if (c.query) probe.addEncodedQuery(c.query);
        probe.setLimit(1);
        probe.query();
        var recordId = probe.next() ? probe.getUniqueValue() : null;
        if (!recordId && this._needsRecord(c)) return fail('error', '', '', 'The query matches no record.');

        var actual = null, testedAs = '', problem = '';
        try {
            this.gi.impersonate(user.getUniqueValue());
            testedAs = gs.getUserName();
            // guard 3: did it really happen?
            if (gs.getUserID() != user.getUniqueValue()) throw 'Impersonation did not happen, the session is ' + testedAs;
            actual = this._measure(c, recordId); // guard 6: read-only
        } catch (e) {
            problem = String(e);
        } finally {
            // guard 4: always switch back to the saved original, and check it
            this.gi.impersonate(this.origin);
            if (gs.getUserID() != this.origin) throw new Error('ACL Matrix stopped: could not switch back to the original user.');
        }
        if (problem) return fail('error', testedAs, '', problem);

        var mismatches = this._compare(c, actual);
        var actualText = this._describe(actual.ops, actual.rows, actual.readable, actual.hidden);
        return fail(mismatches.length ? 'fail' : 'pass', testedAs, actualText, mismatches.join('; '));
    },

    /** Everything here only READS. Called while impersonating. */
    _measure: function (c, recordId) {
        var ops = { read: 'skip', write: 'skip', create: 'skip', 'delete': 'skip' };
        var readable = [], hidden = [];
        var rec = new GlideRecord(c.table);
        if (recordId && rec.get(recordId)) {
            ops.read = rec.canRead() ? 'allow' : 'deny';
            ops.write = rec.canWrite() ? 'allow' : 'deny';
            ops['delete'] = rec.canDelete() ? 'allow' : 'deny';
            var fields = c.readable.concat(c.hidden);
            for (var i = 0; i < fields.length; i++) {
                if (!rec.isValidField(fields[i])) throw 'Unknown field ' + fields[i];
                (rec[fields[i]].canRead() ? readable : hidden).push(fields[i]);
            }
        }
        var blank = new GlideRecord(c.table);
        blank.initialize();
        ops.create = blank.canCreate() ? 'allow' : 'deny';

        // guard 5: count what the user can really see, row by row
        var rows = 0;
        var secure = new GlideRecordSecure(c.table);
        if (c.query) secure.addEncodedQuery(c.query);
        secure.query();
        while (secure.next()) rows++;

        return { ops: ops, rows: rows, readable: readable, hidden: hidden };
    },

    _compare: function (c, actual) {
        var out = [];
        var names = { read: 'R', write: 'W', create: 'C', 'delete': 'D' };
        for (var op in names) {
            var want = c.expect[op];
            if (want && want != 'skip' && want != actual.ops[op]) out.push(names[op] + ': expected ' + want + ', got ' + actual.ops[op]);
        }
        if (c.expectRows >= 0 && c.expectRows != actual.rows) out.push('rows: expected ' + c.expectRows + ', got ' + actual.rows);
        c.readable.forEach(function (f) { if (actual.readable.indexOf(f) < 0) out.push(f + ' should be readable'); });
        c.hidden.forEach(function (f) { if (actual.hidden.indexOf(f) < 0) out.push(f + ' should be hidden'); });
        return out;
    },

    _describe: function (ops, rows, readable, hidden) {
        var t = 'R=' + ops.read + ' W=' + ops.write + ' C=' + ops.create + ' D=' + ops['delete'];
        if (rows >= 0) t += ' rows=' + rows;
        if (readable.length) t += ' readable=' + readable.join(',');
        if (hidden.length) t += ' hidden=' + hidden.join(',');
        return t;
    },

    _needsRecord: function (c) {
        return c.expect.read != 'skip' || c.expect.write != 'skip' || c.expect['delete'] != 'skip' ||
            c.readable.length > 0 || c.hidden.length > 0;
    },

    /** Results are always written as the original user, after switching back. */
    _recorder: function (runId, c, expected) {
        var store = this.store;
        return function (outcome, testedAs, actual, message) {
            store.record(runId, 'safe', c.id, outcome, testedAs, expected, actual, message);
            return outcome;
        };
    },

    type: 'ACLMatrixRunner'
};
