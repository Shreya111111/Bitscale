
import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  Settings, 
  Bell, 
  ChevronDown, 
  MoreHorizontal, 
  Play, 
  Trash2, 
  Filter, 
  ArrowUpDown,
  Table as TableIcon,
  Layers,
  Sparkles,
  Zap,
  HelpCircle,
  XCircle,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Check,
  X,
  Edit2,
  Building2,
  RefreshCw,
  User,
  Building,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  Plus,
  FilterX
} from 'lucide-react';
import { RowData, EmailStatus } from './types';
import { enrichCompanyData } from './services/geminiService';

// --- Sub-Components ---

const Header = ({ searchTerm, setSearchTerm }: { searchTerm: string, setSearchTerm: (v: string) => void }) => (
  <header className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 h-12 shadow-sm z-50">
    <div className="flex items-center space-x-4">
      <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-md">
        <Layers size={18} />
      </div>
      <div className="flex items-center space-x-2 text-sm font-medium text-gray-700">
        <span className="text-gray-400">Workbook</span>
        <span className="text-gray-400">/</span>
        <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-900">Bitscale UX /UI Testing</span>
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <div className="relative group">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={14} />
        <input 
          type="text" 
          placeholder="Search records..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-64 transition-all"
        />
      </div>
      <div className="flex items-center space-x-2 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs font-bold text-green-700">500/500</span>
        <span className="px-1.5 py-0.5 bg-green-600 text-white text-[9px] rounded uppercase font-black">Free</span>
      </div>
      <div className="flex items-center space-x-3 text-gray-400">
        <Bell size={18} className="cursor-pointer hover:text-gray-700 transition-colors" />
        <Settings size={18} className="cursor-pointer hover:text-gray-700 transition-colors" />
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-sm">
          MB
        </div>
      </div>
    </div>
  </header>
);

const Banner = () => (
  <div className="bg-red-600 text-white px-4 py-2.5 flex items-center justify-center space-x-3 text-sm font-medium animate-in slide-in-from-top duration-300">
    <AlertTriangle size={16} />
    <span>Payment failed. 450,000 credits will permanently expire in 30 days</span>
    <button className="bg-white text-red-600 px-4 py-1 rounded-md font-bold text-xs uppercase shadow-sm hover:bg-gray-100 transition-colors ml-4">
      Pay Now
    </button>
    <XCircle size={16} className="ml-auto cursor-pointer opacity-70 hover:opacity-100 transition-opacity" />
  </div>
);

const Toolbar = ({ 
  rowCount, 
  onEnrich, 
  onAddRecord,
  onToggleSort,
  onToggleFilter,
  isSortActive,
  isFilterActive
}: { 
  rowCount: number, 
  onEnrich: () => void, 
  onAddRecord: () => void,
  onToggleSort: () => void,
  onToggleFilter: () => void,
  isSortActive: boolean,
  isFilterActive: boolean
}) => (
  <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 overflow-x-auto whitespace-nowrap scrollbar-hide">
    <div className="flex items-center space-x-2">
      <button 
        onClick={onAddRecord}
        className="flex items-center space-x-1.5 px-3 py-1.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all active:scale-95"
      >
        <Plus size={14} className="text-blue-600" />
        <span>Add Record</span>
      </button>
      <div className="h-6 w-px bg-gray-200 mx-1"></div>
      <div className="flex items-center space-x-2 px-3 py-1.5 text-xs text-gray-500 border border-gray-100 rounded-lg bg-gray-50 font-medium">
        <TableIcon size={14} className="text-gray-400" />
        <span>{rowCount} Rows</span>
      </div>
      <div className="flex items-center space-x-2 px-3 py-1.5 text-xs text-gray-500 border border-gray-100 rounded-lg bg-gray-50 font-medium">
        <Layers size={14} className="text-gray-400" />
        <span>16/20 Columns</span>
      </div>
      <button 
        onClick={onToggleSort}
        className={`flex items-center space-x-1.5 px-3 py-1.5 text-sm font-semibold border rounded-lg transition-all active:scale-95 ${isSortActive ? 'bg-blue-50 border-blue-200 text-blue-700' : 'text-gray-700 border-gray-200 hover:bg-gray-50'}`}
      >
        <ArrowUpDown size={14} />
        <span>Sort</span>
      </button>
      <button 
        onClick={onToggleFilter}
        className={`flex items-center space-x-1.5 px-3 py-1.5 text-sm font-semibold border rounded-lg transition-all active:scale-95 ${isFilterActive ? 'bg-blue-50 border-blue-200 text-blue-700' : 'text-gray-700 border-gray-200 hover:bg-gray-50'}`}
      >
        <Filter size={14} />
        <span>Filter</span>
      </button>
    </div>
    <div className="flex items-center space-x-2">
      <button className="flex items-center space-x-2 px-4 py-1.5 bg-white text-gray-700 text-sm font-bold border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm transition-all active:scale-95">
        <span>Action</span>
        <ChevronDown size={14} />
      </button>
      <button 
        onClick={onEnrich}
        className="flex items-center space-x-2 px-4 py-1.5 bg-gray-900 text-white text-sm font-bold rounded-lg hover:bg-black transition-all shadow-md active:scale-95"
      >
        <Sparkles size={14} className="text-blue-400" />
        <span>Enrichment</span>
        <ChevronDown size={14} />
      </button>
      <button className="p-2 text-gray-400 hover:text-gray-800 rounded-lg hover:bg-gray-100 transition-colors">
        <MoreHorizontal size={18} />
      </button>
    </div>
  </div>
);

const Footer = () => (
  <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-10 flex items-center justify-between px-4 z-50 shadow-[0_-4px_10px_-4px_rgba(0,0,0,0.05)]">
    <div className="flex items-center h-full">
      <div className="flex items-center h-full px-4 border-r border-gray-200 bg-blue-50 border-b-2 border-b-blue-600">
        <TableIcon size={14} className="text-blue-600 mr-2" />
        <span className="text-[11px] font-bold text-blue-700 uppercase tracking-tight">Grid view</span>
      </div>
      <div className="flex items-center h-full px-4 border-r border-gray-200 text-gray-400 hover:bg-gray-50 cursor-pointer transition-colors group">
        <span className="text-[11px] font-bold group-hover:text-gray-700 transition-colors">User Engagement...</span>
      </div>
      <div className="flex items-center h-full px-4 border-r border-gray-200 text-gray-400 hover:bg-gray-50 cursor-pointer transition-colors group">
        <span className="text-[11px] font-bold group-hover:text-gray-700 transition-colors">Customer Insights...</span>
      </div>
    </div>
    <div className="flex items-center space-x-4">
      <button className="flex items-center space-x-1.5 text-red-500 hover:bg-red-50 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-colors">
        <XCircle size={14} />
        <span>Kill Run</span>
      </button>
      <button className="flex items-center space-x-1.5 text-gray-500 hover:bg-gray-50 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-colors">
        <Zap size={14} />
        <span>Auto Run</span>
      </button>
      <button className="flex items-center space-x-1.5 text-gray-500 hover:bg-gray-50 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-colors">
        <Layers size={14} />
        <span>Dedupe</span>
      </button>
      <button className="flex items-center space-x-1.5 text-blue-600 hover:bg-blue-50 px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider border border-blue-100 bg-blue-50/50 transition-colors">
        <HelpCircle size={14} />
        <span>Support</span>
      </button>
    </div>
  </footer>
);

// --- CompanyLogo Component ---

const CompanyLogo = ({ name, logoUrl, website }: { name: string, logoUrl?: string, website?: string }) => {
  const [tier, setTier] = useState<1 | 2 | 3>(1);
  const [imgSrc, setImgSrc] = useState<string | undefined>(logoUrl);
  const [isLoading, setIsLoading] = useState(true);

  const getDomain = (url: string) => {
    try {
      return url.replace(/https?:\/\//, '').split('/')[0];
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (logoUrl) {
      setImgSrc(logoUrl);
      setTier(1);
    } else if (website) {
      const domain = getDomain(website);
      if (domain) {
        setImgSrc(`https://logo.clearbit.com/${domain}`);
        setTier(1);
      }
    }
    setIsLoading(true);
  }, [logoUrl, website]);

  const handleError = () => {
    const domain = website ? getDomain(website) : null;
    if (tier === 1 && domain) {
      setTier(2);
      setImgSrc(`https://www.google.com/s2/favicons?domain=${domain}&sz=128`);
    } else {
      setTier(3);
      setImgSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Company')}&background=random&color=fff&size=128`);
    }
  };

  return (
    <div className="w-6 h-6 rounded-md shadow-sm border border-gray-100 flex items-center justify-center bg-white overflow-hidden p-0.5 shrink-0 relative">
      {isLoading && <div className="absolute inset-0 bg-gray-50 animate-pulse" />}
      {imgSrc ? (
        <img 
          src={imgSrc} 
          alt={name} 
          className={`w-full h-full object-contain transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsLoading(false)}
          onError={handleError}
        />
      ) : (
        <Building2 size={12} className="text-gray-300" />
      )}
    </div>
  );
};

// --- Main App ---

const INITIAL_DATA: RowData[] = [
  { id: 1, importedData: 'Mike Braham', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Google', companyWebsite: 'https://www.google.com', linkedinUrl: 'https://www.linkedin.com/company/google', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/google.com' },
  { id: 2, importedData: 'Alex Johnson', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Amazon', companyWebsite: 'https://www.amazon.com', linkedinUrl: 'https://www.linkedin.com/company/amazon', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/amazon.com' },
  { id: 3, importedData: 'Sarah Thompson', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'LinkedIn', companyWebsite: 'https://www.linkedin.com', linkedinUrl: 'https://www.linkedin.com/company/linkedin', emailWaterfall: 'Not Met', companyLogo: 'https://logo.clearbit.com/linkedin.com' },
  { id: 4, importedData: 'David Lee', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Microsoft', companyWebsite: 'https://www.microsoft.com', linkedinUrl: 'https://www.linkedin.com/company/microsoft', emailWaterfall: 'Not Met', companyLogo: 'https://logo.clearbit.com/microsoft.com' },
  { id: 5, importedData: 'Emily Carter', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'TED', companyWebsite: 'https://www.ted.com', linkedinUrl: 'https://www.linkedin.com/company/ted-conferences', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/ted.com' },
  { id: 6, importedData: 'James Smith', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Unilever', companyWebsite: 'https://www.unilever.com', linkedinUrl: 'https://www.linkedin.com/company/unilever', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/unilever.com' },
  { id: 7, importedData: 'Laura White', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Apple', companyWebsite: 'https://www.apple.com', linkedinUrl: 'https://www.linkedin.com/company/apple', emailWaterfall: 'Not Met', companyLogo: 'https://logo.clearbit.com/apple.com' },
  { id: 8, importedData: 'Chris Brown', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Google', companyWebsite: 'https://www.google.com', linkedinUrl: 'https://www.linkedin.com/company/google', emailWaterfall: 'Not Met', companyLogo: 'https://logo.clearbit.com/google.com' },
  { id: 9, importedData: 'Jessica Green', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Unilever', companyWebsite: 'https://www.unilever.com', linkedinUrl: 'https://www.linkedin.com/company/unilever', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/unilever.com' },
  { id: 10, importedData: 'Daniel Harris', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Microsoft', companyWebsite: 'https://www.microsoft.com', linkedinUrl: 'https://www.linkedin.com/company/microsoft', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/microsoft.com' },
  { id: 11, importedData: 'Megan Clark', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Apple', companyWebsite: 'https://www.apple.com', linkedinUrl: 'https://www.linkedin.com/company/apple', emailWaterfall: 'Not Met', companyLogo: 'https://logo.clearbit.com/apple.com' },
  { id: 12, importedData: 'Brian Lewis', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'TED', companyWebsite: 'https://www.ted.com', linkedinUrl: 'https://www.linkedin.com/company/ted-conferences', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/ted.com' },
  { id: 13, importedData: 'Samantha Hall', lastUpdated: 'Oct 12, 2024 at 14:08 PM', companyName: 'Google', companyWebsite: 'https://www.google.com', linkedinUrl: 'https://www.linkedin.com/company/google', emailWaterfall: 'Found', companyLogo: 'https://logo.clearbit.com/google.com' },
];

export default function App() {
  const [rows, setRows] = useState<RowData[]>(INITIAL_DATA);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [enriching, setEnriching] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof RowData, direction: 'asc' | 'desc' } | null>(null);
  
  // Menu states
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());

  // Editing state
  const [editingRowId, setEditingRowId] = useState<number | null>(null);
  const [editBuffer, setEditBuffer] = useState<RowData | null>(null);

  const sortRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) setIsSortOpen(false);
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) setIsFilterOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter and Sort implementation
  const displayRows = useMemo(() => {
    let result = [...rows];

    // Search Filter
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(r => 
        r.importedData.toLowerCase().includes(lower) || 
        r.companyName.toLowerCase().includes(lower) ||
        r.companyWebsite.toLowerCase().includes(lower)
      );
    }

    // Explicit Filters (Status)
    if (activeFilters.size > 0) {
      result = result.filter(r => activeFilters.has(r.emailWaterfall));
    }

    // Sort
    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key] || "";
        const bValue = b[sortConfig.key] || "";
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [rows, searchTerm, sortConfig, activeFilters]);

  const handleSort = (key: keyof RowData) => {
    setSortConfig(prev => {
      if (prev?.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' };
        return null; // Cycle to no sort
      }
      return { key, direction: 'asc' };
    });
  };

  const handleAddRecord = () => {
    const newId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const newRow: RowData = {
      id: newId,
      importedData: 'New Prospect',
      lastUpdated: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }) + ' PM',
      companyName: '',
      companyWebsite: '',
      linkedinUrl: '',
      emailWaterfall: 'None'
    };
    setRows(prev => [newRow, ...prev]);
    setEditingRowId(newId);
    setEditBuffer(newRow);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(new Set(displayRows.map(r => r.id)));
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (id: number) => {
    const next = new Set(selectedRows);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedRows(next);
  };

  const startEditing = (row: RowData) => {
    if (editingRowId === row.id) return;
    setEditingRowId(row.id);
    setEditBuffer({ ...row });
  };

  const cancelEditing = () => {
    setEditingRowId(null);
    setEditBuffer(null);
  };

  const saveEditing = () => {
    if (editBuffer && editingRowId !== null) {
      const domain = editBuffer.companyWebsite?.replace(/https?:\/\//, '').split('/')[0];
      const updatedLogo = domain ? `https://logo.clearbit.com/${domain}` : editBuffer.companyLogo;
      
      const updatedBuffer = { 
        ...editBuffer, 
        companyLogo: updatedLogo,
        lastUpdated: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }) + ' PM'
      };

      setRows(prev => prev.map(r => r.id === editingRowId ? updatedBuffer : r));
      setEditingRowId(null);
      setEditBuffer(null);
    }
  };

  const updateEditBuffer = (field: keyof RowData, value: string) => {
    if (editBuffer) {
      setEditBuffer({ ...editBuffer, [field]: value });
    }
  };

  const runEnrichment = async () => {
    if (selectedRows.size === 0) {
      alert("Please select rows to enrich");
      return;
    }

    setEnriching(true);
    setProgress(0);

    const ids = Array.from(selectedRows);
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const row = rows.find(r => r.id === id);
      if (row && (row.companyName || row.importedData)) {
        const query = row.companyName || row.importedData;
        const result = await enrichCompanyData(query);
        if (result) {
          setRows(prev => prev.map(r => r.id === id ? {
            ...r,
            companyName: result.companyName || r.companyName || query,
            companyWebsite: result.website,
            linkedinUrl: result.linkedin,
            emailWaterfall: result.emailStatus,
            lastUpdated: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }) + ' PM',
            companyLogo: `https://logo.clearbit.com/${result.domain}`
          } : r));
        }
      }
      setProgress(Math.round(((i + 1) / ids.length) * 100));
    }
    
    setEnriching(false);
    setProgress(0);
  };

  const toggleFilter = (status: string) => {
    const next = new Set(activeFilters);
    if (next.has(status)) next.delete(status);
    else next.add(status);
    setActiveFilters(next);
  };

  const SortIndicator = ({ column }: { column: keyof RowData }) => {
    if (sortConfig?.key !== column) return <ArrowUpDown size={12} className="ml-1 opacity-30" />;
    return sortConfig.direction === 'asc' ? <ArrowUp size={12} className="ml-1 text-blue-600" /> : <ArrowDown size={12} className="ml-1 text-blue-600" />;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden select-none">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Banner />
      
      {enriching && (
        <div className="fixed inset-0 z-[100] bg-gray-900/10 backdrop-blur-[2px] flex items-center justify-center">
          <div className="bg-white p-8 rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] border border-gray-100 w-[380px] flex flex-col items-center animate-in zoom-in duration-300">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25" />
              <div className="bg-blue-600 p-4 rounded-full text-white relative">
                <Sparkles size={32} />
              </div>
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">AI Enriching Grid</h3>
            <p className="text-sm text-gray-500 mb-8 text-center px-4 leading-relaxed font-medium">We're using Gemini to find high-quality company logos and data for you.</p>
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden mb-3 p-0.5">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(37,99,235,0.4)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center space-x-2">
              <RefreshCw className="text-blue-600 animate-spin" size={14} />
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest">{progress}% Processing</span>
            </div>
          </div>
        </div>
      )}

      <div className="relative">
        <Toolbar 
          rowCount={displayRows.length} 
          onEnrich={runEnrichment} 
          onAddRecord={handleAddRecord}
          onToggleSort={() => setIsSortOpen(!isSortOpen)}
          onToggleFilter={() => setIsFilterOpen(!isFilterOpen)}
          isSortActive={!!sortConfig}
          isFilterActive={activeFilters.size > 0}
        />

        {/* Sort Dropdown */}
        {isSortOpen && (
          <div ref={sortRef} className="absolute top-full left-48 mt-1 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl z-[60] p-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-3 py-2 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-50 mb-1">Sort Columns</div>
            {[
              { label: 'Imported Data', key: 'importedData' },
              { label: 'Last Updated', key: 'lastUpdated' },
              { label: 'Company Name', key: 'companyName' },
              { label: 'Website URL', key: 'companyWebsite' }
            ].map((col) => (
              <button 
                key={col.key}
                onClick={() => handleSort(col.key as keyof RowData)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${sortConfig?.key === col.key ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <span>{col.label}</span>
                {sortConfig?.key === col.key && (
                  sortConfig.direction === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />
                )}
              </button>
            ))}
            {sortConfig && (
              <button 
                onClick={() => setSortConfig(null)}
                className="w-full mt-2 flex items-center justify-center space-x-2 px-3 py-1.5 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100 transition-all"
              >
                <XCircle size={12} />
                <span>Clear Sorting</span>
              </button>
            )}
          </div>
        )}

        {/* Filter Dropdown */}
        {isFilterOpen && (
          <div ref={filterRef} className="absolute top-full left-[280px] mt-1 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl z-[60] p-2 animate-in fade-in slide-in-from-top-2 duration-200">
             <div className="px-3 py-2 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-50 mb-1">Filter by Status</div>
             {[
               { label: 'Email Found', value: 'Found', icon: <CheckCircle2 size={14} className="text-green-500" /> },
               { label: 'Condition Not Met', value: 'Not Met', icon: <AlertTriangle size={14} className="text-orange-500" /> },
               { label: 'Ready', value: 'None', icon: <Building2 size={14} className="text-gray-400" /> }
             ].map((f) => (
              <label 
                key={f.value}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${activeFilters.has(f.value) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              >
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  checked={activeFilters.has(f.value)}
                  onChange={() => toggleFilter(f.value)}
                />
                <div className="flex items-center space-x-2">
                  {f.icon}
                  <span className="text-sm font-semibold text-gray-700">{f.label}</span>
                </div>
              </label>
             ))}
             {activeFilters.size > 0 && (
               <button 
                onClick={() => setActiveFilters(new Set())}
                className="w-full mt-2 flex items-center justify-center space-x-2 px-3 py-1.5 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100 transition-all"
              >
                <FilterX size={12} />
                <span>Clear All Filters</span>
              </button>
             )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar relative">
        <table className="w-full border-separate border-spacing-0 bg-white table-fixed min-w-[1800px]">
          <thead className="sticky top-0 z-20 bg-gray-50/95 backdrop-blur-md text-gray-500 text-[11px] font-black uppercase tracking-wider shadow-sm">
            <tr>
              <th className="w-12 px-3 py-4 text-center border-b border-r border-gray-200 sticky left-0 z-30 bg-gray-50">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer" 
                  onChange={handleSelectAll}
                  checked={selectedRows.size === displayRows.length && displayRows.length > 0}
                />
              </th>
              <th className="w-12 px-3 py-4 text-center border-b border-r border-gray-200 bg-gray-50">#</th>
              <th 
                className="w-64 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('importedData')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-blue-100 p-1 rounded text-blue-700"><Layers size={14} /></div>
                    <span>Imported Data</span>
                  </div>
                  <SortIndicator column="importedData" />
                </div>
              </th>
              <th 
                className="w-64 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('lastUpdated')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TableIcon size={14} className="text-gray-400" />
                    <span>Last Updated</span>
                  </div>
                  <SortIndicator column="lastUpdated" />
                </div>
              </th>
              <th 
                className="w-80 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('companyName')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-blue-600">
                    <span className="font-mono text-lg leading-none">ƒ</span>
                    <span>Company Name & Logo</span>
                  </div>
                  <SortIndicator column="companyName" />
                </div>
              </th>
              <th 
                className="w-64 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('companyWebsite')}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-blue-600">
                    <span className="font-mono text-lg leading-none">ƒ</span>
                    <span>Website URL</span>
                  </div>
                  <SortIndicator column="companyWebsite" />
                </div>
              </th>
              <th className="w-64 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-2 text-blue-600">
                  <span className="font-mono text-lg leading-none">ƒ</span>
                  <span>LinkedIn Page</span>
                </div>
              </th>
              <th className="w-64 px-4 py-4 text-left border-b border-r border-gray-200 bg-gray-50">
                <div className="flex items-center space-x-2">
                  <div className="bg-gray-100 p-1 rounded text-gray-500"><Search size={14} /></div>
                  <span>Enrichment Status</span>
                </div>
              </th>
              <th className="w-32 px-4 py-4 text-center border-b sticky right-0 z-30 bg-gray-50 border-l border-gray-200">
                <span>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {displayRows.length > 0 ? displayRows.map((row, idx) => {
              const isEditing = editingRowId === row.id;
              const displayRow = isEditing ? editBuffer! : row;
              const isSkeleton = !displayRow.companyName && !displayRow.companyWebsite && displayRow.importedData === 'New Prospect';
              const isGreenSkeleton = !displayRow.companyName && displayRow.importedData !== '' && !isEditing && !row.companyWebsite;

              return (
                <tr 
                  key={row.id} 
                  className={`group transition-all duration-200 ${selectedRows.has(row.id) ? 'bg-blue-50/40' : 'hover:bg-gray-50/70'} ${isEditing ? 'bg-indigo-50/60 ring-1 ring-inset ring-indigo-200' : ''}`}
                >
                  <td className="px-3 py-3 text-center border-r border-gray-100 sticky left-0 z-10 bg-inherit transition-colors">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" 
                      checked={selectedRows.has(row.id)}
                      onChange={() => handleSelectRow(row.id)}
                    />
                  </td>
                  <td className="px-3 py-3 text-center text-gray-400 text-[11px] font-bold border-r border-gray-100 bg-inherit transition-colors">{idx + 1}</td>
                  
                  {/* Imported Data */}
                  <td className="px-4 py-3 border-r border-gray-100 cursor-pointer bg-inherit transition-colors" onClick={() => startEditing(row)}>
                    {isEditing ? (
                      <input 
                        className="w-full text-xs font-semibold bg-white border border-blue-400 rounded-md px-3 py-1.5 focus:ring-4 focus:ring-blue-500/10 outline-none shadow-sm transition-all"
                        value={displayRow.importedData}
                        onChange={(e) => updateEditBuffer('importedData', e.target.value)}
                        autoFocus
                      />
                    ) : displayRow.importedData ? (
                      <div className="flex items-center justify-between group/cell">
                        <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold border shadow-sm transition-all ${isGreenSkeleton ? 'bg-green-50 text-green-700 border-green-100' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                          {isGreenSkeleton ? <Building size={12} className="opacity-70" /> : <User size={12} className="opacity-70" />}
                          <span className="flex-1 truncate">{displayRow.importedData}</span>
                          <ChevronRight size={12} className="ml-1 opacity-30" />
                        </div>
                        <Play size={12} className="text-gray-300 opacity-0 group-hover/cell:opacity-100 transition-all cursor-pointer hover:text-blue-500 active:scale-90" />
                      </div>
                    ) : <div className="h-4 w-32 bg-gray-50/50 rounded animate-pulse" />}
                  </td>

                  {/* Last Updated */}
                  <td className="px-4 py-3 border-r border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-tighter bg-inherit transition-colors">
                    {displayRow.lastUpdated || (isGreenSkeleton ? <div className="h-6 w-full bg-gray-100 rounded-full opacity-60 max-w-[180px]" /> : <div className="h-4 w-40 bg-gray-50/50 rounded" />)}
                  </td>

                  {/* Company Name + LOGO */}
                  <td className="px-4 py-3 border-r border-gray-100 cursor-pointer bg-inherit transition-colors" onClick={() => startEditing(row)}>
                    {isEditing ? (
                      <div className="flex items-center space-x-3">
                        <CompanyLogo name={displayRow.companyName} website={displayRow.companyWebsite} />
                        <input 
                          className="flex-1 text-xs font-semibold bg-white border border-blue-400 rounded-md px-3 py-1.5 focus:ring-4 focus:ring-blue-500/10 outline-none shadow-sm transition-all"
                          value={displayRow.companyName}
                          onChange={(e) => updateEditBuffer('companyName', e.target.value)}
                          placeholder="e.g. Google"
                        />
                      </div>
                    ) : displayRow.companyName ? (
                      <div className="flex items-center space-x-3">
                        <CompanyLogo name={displayRow.companyName} logoUrl={displayRow.companyLogo} website={displayRow.companyWebsite} />
                        <span className="text-sm text-gray-900 font-bold">{displayRow.companyName}</span>
                      </div>
                    ) : (isGreenSkeleton ? <div className="h-6 w-full bg-gray-100 rounded-full opacity-60 max-w-[140px]" /> : <div className="h-4 w-24 bg-gray-50/50 rounded" />)}
                  </td>

                  {/* Company Website */}
                  <td className="px-4 py-3 border-r border-gray-100 cursor-pointer bg-inherit transition-colors" onClick={() => startEditing(row)}>
                    {isEditing ? (
                      <input 
                        className="w-full text-xs font-semibold bg-white border border-blue-400 rounded-md px-3 py-1.5 focus:ring-4 focus:ring-blue-500/10 outline-none shadow-sm transition-all"
                        value={displayRow.companyWebsite}
                        onChange={(e) => updateEditBuffer('companyWebsite', e.target.value)}
                        placeholder="https://google.com"
                      />
                    ) : displayRow.companyWebsite ? (
                      <div className="flex items-center justify-between group/cell">
                        <div className="flex items-center space-x-2">
                          <ExternalLink size={12} className="text-gray-400" />
                          <a 
                            href={displayRow.companyWebsite} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="text-xs text-blue-600 hover:text-blue-700 font-bold underline decoration-blue-200 underline-offset-4 truncate max-w-[160px] transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {displayRow.companyWebsite}
                          </a>
                        </div>
                      </div>
                    ) : (isGreenSkeleton ? <div className="h-6 w-full bg-gray-100 rounded-full opacity-60 max-w-[180px]" /> : <div className="h-4 w-48 bg-gray-50/50 rounded" />)}
                  </td>

                  {/* LinkedIn URL */}
                  <td className="px-4 py-3 border-r border-gray-100 cursor-pointer bg-inherit transition-colors" onClick={() => startEditing(row)}>
                    {isEditing ? (
                      <input 
                        className="w-full text-xs font-semibold bg-white border border-blue-400 rounded-md px-3 py-1.5 focus:ring-4 focus:ring-blue-500/10 outline-none shadow-sm transition-all"
                        value={displayRow.linkedinUrl}
                        onChange={(e) => updateEditBuffer('linkedinUrl', e.target.value)}
                        placeholder="LinkedIn Profile URL"
                      />
                    ) : displayRow.linkedinUrl ? (
                      <div className="flex items-center justify-between group/cell">
                         <div className="flex items-center space-x-2">
                          <ExternalLink size={12} className="text-gray-400" />
                          <a 
                            href={displayRow.linkedinUrl} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="text-xs text-blue-600 hover:text-blue-700 font-bold underline decoration-blue-200 underline-offset-4 truncate max-w-[160px] transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {displayRow.linkedinUrl}
                          </a>
                        </div>
                      </div>
                    ) : (isGreenSkeleton ? <div className="h-6 w-full bg-gray-100 rounded-full opacity-60 max-w-[180px]" /> : <div className="h-4 w-48 bg-gray-50/50 rounded" />)}
                  </td>

                  {/* Email Status */}
                  <td className="px-4 py-3 border-r border-gray-100 bg-inherit transition-colors">
                    {displayRow.emailWaterfall === 'Found' && (
                      <div className="flex items-center justify-between space-x-2 text-green-700 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100 text-[11px] font-black uppercase shadow-sm">
                        <div className="flex items-center space-x-2">
                          <div className="bg-green-500 rounded p-0.5 text-white">
                            <Check size={10} strokeWidth={4} />
                          </div>
                          <span>Email Found</span>
                        </div>
                        <ChevronRight size={12} className="ml-1 opacity-40" />
                      </div>
                    )}
                    {displayRow.emailWaterfall === 'Not Met' && (
                      <div className="flex items-center space-x-2 text-orange-600 px-3 py-1.5 italic text-[11px] font-semibold opacity-80">
                        <span>Run condition not met</span>
                      </div>
                    )}
                    {displayRow.emailWaterfall === 'None' && displayRow.companyName && (
                      <div className="h-8 w-24 bg-gray-50/50 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-[10px] text-gray-400 font-black uppercase tracking-widest">
                        Ready
                      </div>
                    )}
                  </td>

                  {/* Row Actions */}
                  <td className="px-4 py-3 text-center sticky right-0 z-10 bg-inherit border-l border-gray-100 shadow-[-10px_0_20px_-10px_rgba(0,0,0,0.05)] transition-colors">
                    <div className="flex items-center justify-center space-x-2">
                      {isEditing ? (
                        <>
                          <button 
                            onClick={(e) => { e.stopPropagation(); saveEditing(); }}
                            className="p-2 text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-md transition-all active:scale-90"
                            title="Save Changes"
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); cancelEditing(); }}
                            className="p-2 text-white bg-red-500 hover:bg-red-600 rounded-lg shadow-md transition-all active:scale-90"
                            title="Cancel"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center space-x-1">
                          <button 
                            onClick={(e) => { e.stopPropagation(); startEditing(row); }}
                            className="p-2 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-50 rounded-lg active:scale-90"
                            title="Edit Row"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              setRows(prev => prev.filter(r => r.id !== row.id)); 
                            }}
                            className="p-2 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 rounded-lg active:scale-90"
                            title="Delete Row"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            }) : (
              <tr>
                <td colSpan={9} className="py-20 text-center">
                  <div className="flex flex-col items-center text-gray-400">
                    <FilterX size={48} className="mb-4 opacity-20" />
                    <p className="text-sm font-bold uppercase tracking-widest">No matching records found</p>
                    <button 
                      onClick={() => { setSearchTerm(""); setActiveFilters(new Set()); }}
                      className="mt-4 text-blue-600 font-bold text-xs uppercase hover:underline"
                    >
                      Clear all search & filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        
        {/* Floating Add Button */}
        <div className="p-8 flex items-center justify-start">
          <button 
            onClick={handleAddRecord}
            className="group flex items-center space-x-3 px-6 py-2.5 text-sm font-black text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-50 rounded-2xl transition-all border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md active:scale-95"
          >
            <span className="text-xl font-black text-blue-500 group-hover:scale-125 transition-transform">+</span>
            <span className="uppercase tracking-widest text-xs">Add New Record</span>
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
