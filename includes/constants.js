// Shared constants of the oms project (see sheet "Règles de défaut").

// Business day is computed in Paris time (RG8), storage stays in UTC.
const TZ = "Europe/Paris";

// Default values: no NULL in dwh and dtm.
const UNKNOWN_TS = "TIMESTAMP '9999-12-31 00:00:00 UTC'";
const UNKNOWN_DATE = "DATE '9999-12-31'";
const UNKNOWN_CD = "'#'";

// FinOps: a sales line can change only before shipment (88 h at most) and the delta covers 5 days.
// The MERGE of fact_order_line and its reread are bounded to the last 30 days of date_id,
// so the cost of a run does not grow with the history (see point_finops.md).
const MUTABLE_DAYS = 30;
const MUTABLE_PARTITION_FILTER = `date_id >= DATE_SUB(CURRENT_DATE('${TZ}'), INTERVAL ${MUTABLE_DAYS} DAY)`;

module.exports = { TZ, UNKNOWN_TS, UNKNOWN_DATE, UNKNOWN_CD, MUTABLE_DAYS, MUTABLE_PARTITION_FILTER };
