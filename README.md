# ACL Matrix: automated ACL testing with GlideImpersonate

Companion repository for the **Get You In** video *"Your ACL Test Is Running as Guest: GlideImpersonate Traps"*.

ACL Matrix lets you describe, as data, what each user should be able to do (read, write, create, delete, visible rows, readable or hidden fields), and runs those checks **as that user** with `GlideImpersonate`. Run it before every deployment and compare pass / fail / error per case.

> Independent content. Not affiliated with, endorsed or sponsored by ServiceNow. ServiceNow is a trademark of ServiceNow, Inc.

## The traps this repo shows

Reproduced on a Personal Developer Instance (Brazil patch 2, global background scripts, dedicated "GYI test" users):

| Trap | What happens |
|---|---|
| Unknown sys_id | `impersonate()` does not throw. The session silently becomes **guest**, and every "deny" expectation passes. |
| `GlideRecordSecure.getRowCount()` | Ignores row-level ACLs (so does `GlideAggregate` COUNT). A user with no role "sees" 3 rows; looping with `next()` gives 0. |
| Writes while impersonating | `canWrite()` is `false`, but a plain `GlideRecord.update()` succeeds, and `sys_updated_by` / `sys_audit` blame the test user. The admin appears nowhere. |
| Not read-only, not traced | First impersonation adds `snc_internal` to the user **in the database**. No syslog, no event, and `isImpersonating()` returns `false`. Inactive and locked-out users are accepted. |
| Return value | `impersonate()` returns the **previous** user, not the original one. |
| Scoped apps | `GlideImpersonate is not allowed in scoped applications`, even for `typeof GlideImpersonate`. |

## Design: why part of the code is global

`GlideImpersonate` is forbidden in scoped applications. So the repo is split in two:

- **Scoped app `x_2090076_glideim1`** (ServiceNow SDK, Fluent / TypeScript): the test case and result tables, a role and its ACLs, a business rule, the menu, and `ACLMatrixStore`, a public script include that reads cases and stores results. It never impersonates.
- **Global script include `ACLMatrixRunner`** (`global/ACLMatrixRunner.js`): the only code that impersonates. Create it by hand in the global scope (System Definition > Script Includes, application Global), or paste its logic into a server-side ATF step.

The safe runner's guard rails:

1. The original user is saved **once**, in `initialize()`. The return value of `impersonate()` is never used to switch back.
2. **Before**: the target must exist, be active and not be locked out. Otherwise the case is an **error** and nobody is impersonated.
3. **After**: `gs.getUserID()` must equal the target.
4. `try / finally`: always switch back to the saved user, then check it. If that fails, the whole run stops.
5. Rows are counted with `GlideRecordSecure` and `next()`.
6. Nothing is written while impersonating. Write access is measured with `canWrite()`.
7. Every result stores **Tested as**: who the session really was. If you ever see `guest` there, stop.

## Installation

Requirements: Node.js 20+, a ServiceNow instance (a PDI is fine), an admin account.

```bash
git clone https://github.com/<your-account>/glideimpersonate-acl-tester.git
cd glideimpersonate-acl-tester
npm install
npx now-sdk auth --add https://<your-instance>.service-now.com --type basic
npm run build
npm run deploy
```

Then, in the global scope:

1. Create a script include named `ACLMatrixRunner` (application **Global**) with the content of `global/ACLMatrixRunner.js`.
2. Give yourself the role `x_2090076_glideim1.admin` to see the **ACL Matrix** menu.
3. Create test cases (**ACL Matrix > Test Cases**), then run, in Scripts - Background (scope global):

```js
var summary = new ACLMatrixRunner().run(); // or .run('name prefix')
gs.print(JSON.stringify(summary));          // { runId, pass, fail, error }
```

Results appear in **ACL Matrix > Results**.

Use dedicated test users: impersonation adds roles in the database and every write is attributed to the impersonated user.

## Structure

```
src/fluent/tables.now.ts        ACL Test Case and ACL Test Result tables
src/fluent/security.now.ts      x_2090076_glideim1.admin role and table ACLs
src/fluent/logic.now.ts         ACLMatrixStore script include, business rule
src/fluent/lists.now.ts         list layouts (with "Tested as")
src/fluent/menu.now.ts          ACL Matrix menu and modules
src/server/ACLMatrixStore.server.js     reads cases, writes results (no impersonation)
src/server/validateTestUser.server.js   refuses inactive or locked-out test users
global/ACLMatrixRunner.js       the safe runner (GLOBAL script include)
global/naive-runner.js          the "obvious" runner, kept to reproduce the traps. Do not use.
global/write-trap-demo.js       shows update() succeeding while canWrite() is false. Do not use on real data.
```

## License

MIT, see [LICENSE](LICENSE). Copyright (c) 2026 Get You In.
