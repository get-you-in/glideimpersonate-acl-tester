/**
 * ACLMatrixStore - the only door between the global runner and this scoped app.
 *
 * It reads the test cases and writes the results. It never impersonates anybody:
 * GlideImpersonate is forbidden in scoped applications, so the runner that calls
 * this class lives in the global scope (see global/ACLMatrixRunner.js in the repo).
 *
 * Call it from global:  new x_2090076_glideim1.ACLMatrixStore()
 */
var ACLMatrixStore = Class.create();
ACLMatrixStore.prototype = {
    initialize: function () {},

    /**
     * Active test cases, as plain objects, sorted by name.
     * @param {string} [namePrefix] optional filter on the case name
     */
    getCases: function (namePrefix) {
        var cases = [];
        var gr = new GlideRecord('x_2090076_glideim1_case');
        gr.addActiveQuery();
        if (namePrefix) gr.addQuery('name', 'STARTSWITH', namePrefix);
        gr.orderBy('name');
        gr.query();
        while (gr.next()) {
            cases.push({
                id: gr.getUniqueValue(),
                name: gr.getValue('name'),
                // the raw sys_id, even if no user has it any more: the runner must check it
                user: gr.getValue('user'),
                table: gr.getValue('table_name'),
                query: gr.getValue('query') || '',
                expect: {
                    read: gr.getValue('expect_read'),
                    write: gr.getValue('expect_write'),
                    create: gr.getValue('expect_create'),
                    'delete': gr.getValue('expect_delete')
                },
                expectRows: parseInt(gr.getValue('expect_rows'), 10),
                readable: this._list(gr.getValue('readable_fields')),
                hidden: this._list(gr.getValue('hidden_fields'))
            });
        }
        return cases;
    },

    /** A short, sortable id that groups the results of one run. */
    newRunId: function (runner) {
        return runner + '-' + new GlideDateTime().getNumericValue();
    },

    /**
     * Store one result. Called by the runner AFTER it has switched back to the original user,
     * so the result row is created by the person who ran the matrix, not by the test user.
     */
    record: function (runId, runner, caseId, outcome, testedAs, expected, actual, message) {
        var r = new GlideRecord('x_2090076_glideim1_result');
        r.initialize();
        r.setValue('run_id', runId);
        r.setValue('runner', runner);
        r.setValue('case', caseId);
        r.setValue('outcome', outcome);
        r.setValue('tested_as', testedAs || '');
        r.setValue('expected', expected || '');
        r.setValue('actual', actual || '');
        r.setValue('message', message || '');
        r.setValue('run_at', new GlideDateTime());
        return r.insert();
    },

    /** Pass / fail / error counts for one run. */
    summary: function (runId) {
        var out = { pass: 0, fail: 0, error: 0 };
        var ga = new GlideAggregate('x_2090076_glideim1_result');
        ga.addQuery('run_id', runId);
        ga.addAggregate('COUNT');
        ga.groupBy('outcome');
        ga.query();
        while (ga.next()) out[ga.getValue('outcome')] = parseInt(ga.getAggregate('COUNT'), 10);
        return out;
    },

    _list: function (csv) {
        if (!csv) return [];
        return csv.split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
    },

    type: 'ACLMatrixStore'
};
