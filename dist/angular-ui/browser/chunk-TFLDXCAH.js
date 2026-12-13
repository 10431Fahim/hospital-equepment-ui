// src/app/interfaces/common/report.interface.ts
function toReportPagination(p) {
  if (!p) {
    return null;
  }
  const totalCount = "totalCount" in p ? p.totalCount : p.total;
  return {
    page: p.page,
    pageSize: p.pageSize,
    totalCount,
    totalPages: p.totalPages
  };
}

export {
  toReportPagination
};
//# sourceMappingURL=chunk-TFLDXCAH.js.map
