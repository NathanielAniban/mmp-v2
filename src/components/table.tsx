import { useEffect, useState } from 'react';

export function Table() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [membershipFilter, setMembershipFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [dateSort, setDateSort] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const rows = [
     { id: '0012345', name: 'Maya Reyes', membership: 'Basic', timeIn: '12/20/2026, 2:18:30 PM', status: 'Active' },
        { id: '0012346', name: 'Liam Cruz', membership: 'Basic', timeIn: '12/20/2026, 2:18:31 PM', status: 'Active' },
        { id: '0012347', name: 'Noah Santos', membership: 'Premium', timeIn: '12/20/2026, 2:18:32 PM', status: 'Paused' },
        { id: '0012348', name: 'Joyce Santos', membership: 'Basic', timeIn: '12/20/2026, 2:18:32 PM', status: 'Active' },
        { id: '0012349', name: 'Bertha Domingo', membership: 'Basic', timeIn: '12/20/2026, 2:18:34 PM', status: 'Paused' },
        { id: '0012350', name: 'Anthony Dela Cruz', membership: 'Premium', timeIn: '12/20/2026, 2:18:35 PM', status: 'Active' },
        { id: '0012351', name: 'Devi Guilliermo', membership: 'Basic', timeIn: '12/20/2026, 2:18:37 PM', status: 'Active' },
        { id: '0012352', name: 'Cristy Asinto', membership: 'Premium', timeIn: '12/20/2026, 2:18:39 PM', status: 'Paused' },
    ];

  const hasActiveFilters =
    search.trim() !== '' ||
    statusFilter !== 'All' ||
    membershipFilter !== 'All' ||
    dateFilter !== '' ||
    dateSort !== 'newest';

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setMembershipFilter('All');
    setDateFilter('');
    setDateSort('newest');
    setPage(1);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(1);
  }, [search, statusFilter, membershipFilter, dateFilter, dateSort, pageSize]);

  const toDateKey = (value: string) => {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return '';
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const day = String(parsed.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const query = search.trim().toLowerCase();
  const filteredRows = rows
    .filter((row) => {
      const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
      const matchesMembership =
        membershipFilter === 'All' || row.membership === membershipFilter;
      const matchesDate = dateFilter === '' || toDateKey(row.timeIn) === dateFilter;
      const matchesQuery = [row.id, row.name, row.membership, row.timeIn, row.status].some(
        (field) => field.toLowerCase().includes(query)
      );
      return matchesStatus && matchesMembership && matchesDate && matchesQuery;
    })
    .sort((a, b) => {
      const timeA = Date.parse(a.timeIn) || 0;
      const timeB = Date.parse(b.timeIn) || 0;
      return dateSort === 'newest' ? timeB - timeA : timeA - timeB;
    });

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedRows = filteredRows.slice(startIndex, startIndex + pageSize);

  return (
    <div className="space-y-3 w-full max-w-full p-3 sm:p-4 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 transition-colors duration-150">
  {/* Caption outside scroll container so it stays centered above the table */}
  <div className="space-y-1.5">
    <h2 className="text-center font-[arial] font-bold text-base text-gray-900 dark:text-gray-100">
      Attendance
    </h2>

    <div className="w-full overflow-x-auto rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <table className="w-full min-w-[640px] text-left border-collapse text-sm">
        <thead className="bg-gray-50 text-gray-600 border-b border-gray-200 dark:bg-gray-800/90 dark:text-gray-300 dark:border-gray-700">
          <tr>
            <th className="px-3 sm:px-4 py-2 font-medium whitespace-nowrap">ID</th>
            <th className="px-3 sm:px-4 py-2 font-medium whitespace-nowrap">Name</th>
            <th className="px-3 sm:px-4 py-2 font-medium whitespace-nowrap">Role</th>
            <th className="px-3 sm:px-4 py-2 font-medium whitespace-nowrap">Time in</th>
            <th className="px-3 sm:px-4 py-2 font-medium whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
          {paginatedRows.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-gray-400 dark:text-gray-500">
                No matching records.
              </td>
            </tr>
          ) : (
            paginatedRows.map((row) => (
              <tr
                key={row.id}
                className="odd:bg-gray-100/80 even:bg-white hover:bg-gray-200/70 dark:odd:bg-gray-800/60 dark:even:bg-gray-900 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="px-3 sm:px-4 py-2 whitespace-nowrap">{row.id}</td>
                <td className="px-3 sm:px-4 py-2 whitespace-nowrap">{row.name}</td>
                <td className="px-3 sm:px-4 py-2 whitespace-nowrap">{row.membership}</td>
                <td className="px-3 sm:px-4 py-2 whitespace-nowrap">{row.timeIn}</td>
                <td className="px-3 sm:px-4 py-2 whitespace-nowrap">{row.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>

  {/* Toolbar: stacks on mobile, aligns cleanly on desktop */}
  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
    <div className="flex flex-wrap items-center gap-2 min-w-0">
      <input
        type="date"
        value={dateFilter}
        onChange={(e) => setDateFilter(e.target.value)}
        aria-label="Filter by date"
        className="w-full sm:w-auto border border-gray-200 dark:border-gray-700 rounded px-2.5 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 dark:[color-scheme:dark] focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
      />
      <select
        value={dateSort}
        onChange={(e) => setDateSort(e.target.value as 'newest' | 'oldest')}
        aria-label="Sort by date"
        className="flex-1 sm:flex-initial min-w-[130px] border border-gray-200 dark:border-gray-700 rounded px-2.5 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
      >
        <option value="newest">Sort: Newest</option>
        <option value="oldest">Sort: Oldest</option>
      </select>
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        aria-label="Filter by status"
        className="flex-1 sm:flex-initial min-w-[130px] border border-gray-200 dark:border-gray-700 rounded px-2.5 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
      >
        <option value="All">Status: All</option>
        <option value="Active">Active</option>
        <option value="Paused">Paused</option>
      </select>
      <select
        value={membershipFilter}
        onChange={(e) => setMembershipFilter(e.target.value)}
        aria-label="Filter by membership"
        className="flex-1 sm:flex-initial min-w-[150px] border border-gray-200 dark:border-gray-700 rounded px-2.5 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
      >
        <option value="All">Membership: All</option>
        <option value="Basic">Basic</option>
        <option value="Premium">Premium</option>
      </select>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search ID, name, membership, status..."
        className="w-full sm:w-64 border border-gray-200 dark:border-gray-700 rounded px-3 py-1.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
      />
      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full sm:w-auto border border-gray-200 dark:border-gray-700 rounded px-3 py-1.5 text-sm text-gray-600 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          Reset
        </button>
      )}
    </div>

    {/* Pagination bar */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between xl:justify-end gap-2 sm:gap-3 text-sm text-gray-500 dark:text-gray-400 shrink-0">
      <span className="whitespace-nowrap">
        {filteredRows.length === 0
          ? 'Showing 0 of 0'
          : `Showing ${startIndex + 1}–${startIndex + paginatedRows.length} of ${filteredRows.length}`}
      </span>
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
        <label className="flex items-center gap-1.5 whitespace-nowrap">
          <span>Rows:</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            aria-label="Rows per page"
            className="border border-gray-200 dark:border-gray-700 rounded px-2 py-1 text-sm bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-100 focus:outline-none focus:border-gray-400 dark:focus:border-gray-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="border border-gray-200 dark:border-gray-700 rounded px-3 py-1 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            Previous
          </button>
          <span className="tabular-nums whitespace-nowrap">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="border border-gray-200 dark:border-gray-700 rounded px-3 py-1 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
  );
}