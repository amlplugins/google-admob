/**
 * @amlplugins/google-admob
 *
 * Thin namespaced re-export of the native @googleapis/admob SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * AdMob.
 */

import * as _sdk from "@googleapis/admob";
export * from "@googleapis/admob";
export { _sdk as sdk };
export default _sdk;
