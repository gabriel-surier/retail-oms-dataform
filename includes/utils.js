// Helpers used by the incremental MERGE tables of the dwh.

/**
 * Fingerprint of a list of columns, used to keep only new or changed rows
 * before the MERGE. An unchanged row is not merged, so its tec_updt_ts stays
 * equal to tec_load_ts.
 * @param {string} alias Table alias.
 * @param {string[]} columns Business columns compared.
 * @returns {string} SQL expression.
 */
function rowHash(alias, columns) {
  const fields = columns.map((c) => `${alias}.${c} AS ${c}`).join(", ");
  return `FARM_FINGERPRINT(TO_JSON_STRING(STRUCT(${fields})))`;
}

module.exports = { rowHash };
