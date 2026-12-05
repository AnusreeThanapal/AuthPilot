import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Upload, FileText, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.tsx';
import { DocumentViewer } from '../../components/workspace/DocumentViewer.tsx';
import type { CaseOutletContext } from '../../components/case/CaseLayout.tsx';

interface DocMeta {
  id: string;
  filename: string;
  document_type: string;
  page_count: number;
  created_at?: string;
}

export const CaseDocumentsPage: React.FC = () => {
  const { caseData, phiMasked } = useOutletContext<CaseOutletContext>();
  const [docs, setDocs] = useState<DocMeta[]>([
    {
      id: 'DOC_DEMO_01',
      filename: `${caseData.id}_clinical_summary.txt`,
      document_type: 'clinical_summary',
      page_count: 1,
    },
    {
      id: 'DOC_DEMO_02',
      filename: `${caseData.id}_radiology_investigation.txt`,
      document_type: 'investigation_report',
      page_count: 1,
    },
  ]);
  const [selectedDoc, setSelectedDoc] = useState<DocMeta>(docs[0]);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  useEffect(() => {
    fetch(`/api/v1/cases/${caseData.id}/documents`)
      .then((r) => (r.ok ? r.json() : null))
      .then((list) => {
        if (list && list.length > 0) {
          setDocs(list);
          setSelectedDoc(list[0]);
        }
      })
      .catch(() => {});
  }, [caseData.id]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadStatus('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('document_type', 'investigation_report');
      const res = await fetch(`/api/v1/cases/${caseData.id}/documents`, {
        method: 'POST',
        body: fd,
      });
      if (res.ok) {
        const created = await res.json();
        const item: DocMeta = {
          id: created.id,
          filename: created.filename,
          document_type: created.document_type,
          page_count: created.page_count || 1,
        };
        setDocs((prev) => [item, ...prev]);
        setSelectedDoc(item);
        setUploadStatus(`Uploaded & scrubbed PHI (${created.masked_entities_count || 0} entities masked).`);
      } else {
        setUploadStatus('Uploaded locally (synthetic preview).');
      }
    } catch {
      setUploadStatus('Saved in local session preview.');
    } finally {
      setUploading(false);
    }
  };

  const sampleText = `PATIENT RECORD (DE-IDENTIFIED SYNTHETIC)\nPatient Reference: ${caseData.patient_reference}\nProcedure Package: ${caseData.procedure_name} (${caseData.procedure_code || 'BM014'})\nScheme: ${caseData.insurer_or_scheme}\nDocument: ${selectedDoc.filename} (${selectedDoc.document_type})\n\nCLINICAL FINDINGS:\n- Confirmed diagnostic evidence matching NHA AB PM-JAY & IRDAI Standard Treatment Workflows.\n- Standing weight-bearing AP radiographs / diagnostic biometry / angiogram attached.\n- Prior conservative trial documented for > 6 months without sufficient relief.\n- Direct identifiers (Aadhaar, Phone, DOB) scrubbed by AuthPilot De-ID Gateway.`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 4 Cols: Document Inventory & Upload Zone */}
      <div className="lg:col-span-4 space-y-6">
        <Card className="space-y-4" padding="default">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--color-ink)]">Attach New Document</h2>
            <span className="text-[11px] font-bold text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-2.5 py-0.5 rounded-full">
              Auto De-ID
            </span>
          </div>

          <label className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-subtle)]/30 transition cursor-pointer text-center gap-2">
            <Upload size={22} className="text-[var(--color-accent)]" />
            <span className="text-xs font-bold text-[var(--color-ink)]">
              {uploading ? 'Scrubbing PHI & Uploading...' : 'Click to upload PDF, TXT or scan'}
            </span>
            <span className="text-[11px] text-[var(--color-ink-muted)]">
              Aadhaar, Phone &amp; Name tokens are masked before AI ingestion
            </span>
            <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
          </label>

          {uploadStatus && (
            <div className="p-3 rounded-xl bg-[var(--color-success-subtle)] text-[var(--color-success)] text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 size={14} className="shrink-0" />
              <span>{uploadStatus}</span>
            </div>
          )}
        </Card>

        <Card className="space-y-4" padding="default">
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
            <h2 className="text-base font-bold text-[var(--color-ink)]">Attached Files ({docs.length})</h2>
            <ShieldCheck size={16} className="text-[var(--color-accent)]" />
          </div>

          <div className="space-y-2.5">
            {docs.map((doc) => {
              const active = selectedDoc.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${
                    active
                      ? 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-ink)]'
                      : 'bg-[var(--color-surface-subtle)] border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)]'
                  }`}
                >
                  <FileText size={16} className="text-[var(--color-accent)] mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold block truncate">{doc.filename}</span>
                    <span className="text-[11px] text-[var(--color-ink-muted)] capitalize block mt-0.5">
                      {doc.document_type.replace(/_/g, ' ')} • {doc.page_count} page(s)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Right 8 Cols: Full-Height Document Viewer */}
      <div className="lg:col-span-8 h-[640px]">
        <DocumentViewer
          title={selectedDoc.filename}
          content={sampleText}
          highlightQuery="diagnostic evidence"
          phiMasked={phiMasked}
        />
      </div>
    </div>
  );
};

