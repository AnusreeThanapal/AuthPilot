import React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  type ColumnDef,
  flexRender,
  type SortingState,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { StatusPill } from '../ui/StatusPill.tsx';
import { Button } from '../ui/Button.tsx';
import { ArrowUpDown, Play, Eye } from 'lucide-react';
import type { Case } from '../../types.ts';

export interface EnterpriseTableProps {
  cases: Case[];
  activeCaseId?: string | null;
  onSelectCase: (caseId: string) => void;
  onRunCase: (caseId: string) => void;
  phiSafeMode?: boolean;
}

export const EnterpriseTable: React.FC<EnterpriseTableProps> = ({
  cases,
  activeCaseId,
  onSelectCase,
  onRunCase,
  phiSafeMode = false,
}) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = React.useState('');

  const columns = React.useMemo<ColumnDef<Case>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'Case ID',
        cell: (info) => (
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-accent-text)' }}>
            {String(info.getValue())}
          </span>
        ),
        size: 140,
      },
      {
        accessorKey: 'patient_reference',
        header: 'Patient Ref',
        cell: (info) => {
          const val = String(info.getValue() || 'SYNTHETIC-PT');
          return (
            <span
              style={{
                filter: phiSafeMode ? 'blur(4px)' : 'none',
                transition: 'filter 0.2s ease',
                userSelect: phiSafeMode ? 'none' : 'text',
              }}
            >
              {val}
            </span>
          );
        },
        size: 150,
      },
      {
        accessorKey: 'procedure_name',
        header: 'Procedure / Package',
        cell: (info) => (
          <span style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>
            {String(info.getValue() || 'Pre-auth procedure')}
          </span>
        ),
        size: 220,
      },
      {
        accessorKey: 'insurer_or_scheme',
        header: 'Payer / Scheme',
        cell: (info) => {
          const val = String(info.getValue() || 'NHA AB PM-JAY');
          const isPmjay = val.toLowerCase().includes('pm-jay') || val.toLowerCase().includes('nha');
          return (
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '2px 6px',
                borderRadius: '4px',
                backgroundColor: isPmjay ? 'var(--color-accent-subtle)' : 'var(--color-surface-raised)',
                color: isPmjay ? 'var(--color-accent-text)' : 'var(--color-text-primary)',
              }}
            >
              {val}
            </span>
          );
        },
        size: 160,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
          const status = String(info.getValue() || 'ready_for_review');
          return <StatusPill status={status} />;
        },
        size: 130,
      },
      {
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
          const id = row.original.id;
          const isActive = id === activeCaseId;
          return (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Button
                variant={isActive ? 'primary' : 'outline'}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCase(id);
                }}
                leftIcon={<Eye size={12} />}
              >
                {isActive ? 'Active' : 'Open'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onRunCase(id);
                }}
                leftIcon={<Play size={12} />}
              >
                Run
              </Button>
            </div>
          );
        },
        size: 160,
      },
    ],
    [activeCaseId, onSelectCase, onRunCase, phiSafeMode]
  );

  const table = useReactTable({
    data: cases,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const parentRef = React.useRef<HTMLDivElement>(null);
  const { rows } = table.getRowModel();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 44,
    overscan: 10,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        backgroundColor: 'var(--color-surface-card)',
        borderRadius: 'var(--radius-lg, 10px)',
        border: '1px solid var(--color-border-subtle)',
        overflow: 'hidden',
      }}
    >
      {/* Table Toolbar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px 16px',
          borderBottom: '1px solid var(--color-border-subtle)',
          backgroundColor: 'var(--color-surface-bg)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="text"
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Filter queue by diagnosis, payer or ID..."
            style={{
              padding: '6px 12px',
              fontSize: '12px',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-md, 6px)',
              backgroundColor: 'var(--color-surface-card)',
              color: 'var(--color-text-primary)',
              minWidth: '260px',
              outline: 'none',
            }}
          />
          <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
            Showing {rows.length} of {cases.length} cases
          </span>
        </div>

        <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
          Click row to inspect case details &amp; citations
        </div>
      </div>

      {/* Virtual Table Body */}
      <div
        ref={parentRef}
        tabIndex={0}
        aria-label="Prior authorization queue"
        style={{
          height: '380px',
          overflow: 'auto',
          position: 'relative',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              backgroundColor: 'var(--color-surface-raised)',
              borderBottom: '1px solid var(--color-border-subtle)',
            }}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{
                      padding: '8px 12px',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-text-secondary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      width: header.getSize(),
                      cursor: header.column.getCanSort() ? 'pointer' : 'default',
                    }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && <ArrowUpDown size={11} />}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rowVirtualizer.getVirtualItems().length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '32px', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '13px' }}>
                  No cases found matching filter.
                </td>
              </tr>
            ) : (
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index];
                const isSelected = row.original.id === activeCaseId;
                return (
                  <tr
                    key={row.id}
                    onClick={() => onSelectCase(row.original.id)}
                    style={{
                      cursor: 'pointer',
                      height: '44px',
                      borderBottom: '1px solid var(--color-border-subtle)',
                      backgroundColor: isSelected ? 'var(--color-accent-subtle)' : 'transparent',
                      transition: 'background-color 0.12s ease',
                    }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} style={{ padding: '8px 12px', fontSize: '13px' }}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
