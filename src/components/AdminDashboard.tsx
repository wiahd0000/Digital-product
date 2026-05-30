import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  FileSpreadsheet, 
  Plus, 
  Settings, 
  Sparkles, 
  Download, 
  ExternalLink,
  MessageCircle,
  Clock,
  Eye,
  Trash2,
  Lock,
  Globe,
  Mail,
  Star
} from 'lucide-react';
import { Ebook, PhotoshootOrder, WebsiteRequest, Testimony } from '../types';

interface AdminDashboardProps {
  onClose: () => void;
  ebooks: Ebook[];
  orders: PhotoshootOrder[];
  requests: WebsiteRequest[];
  testimonies: Testimony[];
  onAddEbook: (newBook: Ebook) => void;
  onDeleteEbook: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: PhotoshootOrder['status']) => void;
  onUpdateRequestStatus: (id: string, status: WebsiteRequest['status']) => void;
  onClearOrders: () => void;
  onClearRequests: () => void;
  onDeleteTestimony: (id: string) => void;
}

export default function AdminDashboard({
  onClose,
  ebooks,
  orders,
  requests,
  testimonies,
  onAddEbook,
  onDeleteEbook,
  onUpdateOrderStatus,
  onUpdateRequestStatus,
  onClearOrders,
  onClearRequests,
  onDeleteTestimony
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'requests' | 'ebooks' | 'integrations' | 'testimonies'>('orders');
  
  // New Ebook states
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPrice, setNewPrice] = useState('$10.00');
  const [newCategory, setNewCategory] = useState('Graphic Design');
  const [newSelar, setNewSelar] = useState('https://selar.co/new-product');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newAuthor, setNewAuthor] = useState('Thomas A Dwiah');

  // Integration states
  const [sheetDbUrl, setSheetDbUrl] = useState(
    localStorage.getItem('thomas_sheetdb_url') || ''
  );
  const [formspreeEmail, setFormspreeEmail] = useState(
    localStorage.getItem('thomas_formspree_email') || 'thomasdwiah95@gmail.com'
  );

  const [selectedOrderDetails, setSelectedOrderDetails] = useState<PhotoshootOrder | null>(null);

  const handleAddEbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newPrice || !newSelar) {
      alert('Please fill out all required fields.');
      return;
    }

    // Default image if empty
    const imgUrl = newImageUrl.trim() || 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=600';

    const newBook: Ebook = {
      id: 'ebook-' + Date.now(),
      title: newTitle,
      description: newDesc,
      priceString: newPrice.startsWith('$') ? newPrice : `$${newPrice}`,
      selarLink: newSelar,
      imageUrl: imgUrl,
      category: newCategory,
      author: newAuthor || 'Thomas A Dwiah',
      rating: 5.0,
      readsCount: 0
    };

    onAddEbook(newBook);
    
    // Reset Form
    setNewTitle('');
    setNewDesc('');
    setNewPrice('$10.00');
    setNewSelar('https://selar.co/new-product');
    setNewImageUrl('');
    alert(`eBook "${newBook.title}" successfully added to homepage catalog!`);
  };

  const handleSaveIntegration = () => {
    localStorage.setItem('thomas_sheetdb_url', sheetDbUrl);
    localStorage.setItem('thomas_formspree_email', formspreeEmail);
    alert('Integration endpoints updated successfully in client config!');
  };

  // Live CSV Download Logic
  const downloadOrdersCsv = () => {
    if (orders.length === 0) {
      alert('No photoshoot orders available to export.');
      return;
    }

    const headers = ['Order ID', 'Customer Name', 'WhatsApp', 'Email', 'Service Required', 'Design Type', 'Package Selected', 'Price', 'Date Needed', 'Instructions', 'Payment Method', 'Timestamp', 'Status'];
    const rows = orders.map(o => [
      o.id,
      o.fullName,
      o.whatsappNumber,
      o.email || 'N/A',
      o.serviceNeeded,
      o.designType,
      o.packageSelected,
      o.priceAmount,
      o.dateNeeded,
      o.instructions.replace(/,/g, ';').replace(/\n/g, ' '),
      o.paymentMethod,
      o.timestamp,
      o.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(item => `"${item}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `thomas_photoshoot_orders_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadRequestsCsv = () => {
    if (requests.length === 0) {
      alert('No web requests available to export.');
      return;
    }

    const headers = ['Request ID', 'Customer Name', 'WhatsApp', 'Email', 'Business Name', 'Website Type', 'Description', 'Budget', 'Deadline', 'Timestamp', 'Status'];
    const rows = requests.map(r => [
      r.id,
      r.fullName,
      r.whatsappNumber,
      r.email,
      r.businessName,
      r.websiteType,
      r.description.replace(/,/g, ';').replace(/\n/g, ' '),
      r.budget || 'N/A',
      r.deadline,
      r.timestamp,
      r.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(item => `"${item}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `thomas_website_requests_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm z-55 flex items-center justify-center p-4">
      <div 
        id="admin-dashboard-container"
        className="bg-white rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden"
      >
        {/* Header bar */}
        <div className="bg-neutral-900 px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-black text-white text-sm">
              S
            </div>
            <div>
              <h2 className="font-sans font-bold text-sm tracking-wider uppercase">Studio Manager Portal</h2>
              <p className="font-mono text-[9px] text-neutral-400">Thomas Creative Studio — Owner Dashboard</p>
            </div>
          </div>
          
          <button
            id="close-admin-portal"
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inner layout with sidebar and main workspace */}
        <div className="flex-1 flex overflow-hidden">
          {/* Navigation Sidebar */}
          <div className="w-56 bg-neutral-50 border-r border-neutral-100 p-4 flex flex-col justify-between">
            <div className="space-y-1.5">
              <button
                id="tab-open-orders"
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'orders'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Photoshoot Orders
                </span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${activeTab === 'orders' ? 'bg-amber-600 text-white' : 'bg-neutral-200 text-neutral-700'}`}>
                  {orders.length}
                </span>
              </button>

              <button
                id="tab-open-requests"
                onClick={() => setActiveTab('requests')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'requests'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Website Requests
                </span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${activeTab === 'requests' ? 'bg-amber-600 text-white' : 'bg-neutral-200 text-neutral-700'}`}>
                  {requests.length}
                </span>
              </button>

              <button
                id="tab-open-ebooks"
                onClick={() => setActiveTab('ebooks')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'ebooks'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-800'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                eBooks Catalog ({ebooks.length})
              </button>

              <button
                id="tab-open-testimonies"
                onClick={() => setActiveTab('testimonies')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-all ${
                  activeTab === 'testimonies'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Client Reviews
                </span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${activeTab === 'testimonies' ? 'bg-amber-600 text-white' : 'bg-neutral-200 text-neutral-700'}`}>
                  {testimonies.length}
                </span>
              </button>

              <button
                id="tab-open-integrations"
                onClick={() => setActiveTab('integrations')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                  activeTab === 'integrations'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-200/50 hover:text-neutral-800'
                }`}
              >
                <Settings className="w-4 h-4" />
                Integration Settings
              </button>
            </div>

            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 text-[10px] text-indigo-800">
              <span className="font-bold block mb-0.5">💡 Pro tip:</span>
              Download submissions as Excel/Google Sheets compatible files with the <span className="font-semibold text-indigo-950">CSV</span> export button.
            </div>
          </div>

          {/* Main Content Pane */}
          <div className="flex-1 p-6 overflow-y-auto bg-white" id="admin-main-pane">
            
            {/* TAB 1: Photoshoot Orders List */}
            {activeTab === 'orders' && (
              <div id="admin-orders-tab" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-sans font-extrabold text-base text-neutral-900">Photoshoot Placement Orders</h3>
                    <p className="text-[11px] text-neutral-400">Real-time tracker of design briefs submitted by users.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      id="export-orders-csv"
                      onClick={downloadOrdersCsv}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                    {orders.length > 0 && (
                      <button
                        id="clear-all-orders"
                        onClick={() => {
                          if (confirm('Are you sure you want to clear order submission history from local state?')) {
                            onClearOrders();
                          }
                        }}
                        className="px-3 py-1.5 text-xs text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Clear History
                      </button>
                    )}
                  </div>
                </div>

                {orders.length === 0 ? (
                  <div className="py-20 text-center border-2 border-dashed border-neutral-100 rounded-2xl">
                    <FileSpreadsheet className="w-12 h-12 text-neutral-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-neutral-500">No Orders Submitted Yet</p>
                    <p className="text-xs text-neutral-400 mt-1">Submit a design order representation flow from the main page.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-neutral-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold">
                          <th className="p-3">Order ID</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Package / Rate</th>
                          <th className="p-3">Deadline</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {orders.map((order) => (
                          <tr key={order.id} className="hover:bg-neutral-50/55 transition-colors">
                            <td className="p-3 font-mono font-bold text-amber-600">{order.id}</td>
                            <td className="p-3">
                              <span className="block font-bold text-neutral-900">{order.fullName}</span>
                              <span className="block text-[10px] text-neutral-400">{order.whatsappNumber}</span>
                            </td>
                            <td className="p-3">
                              <span className="font-semibold text-neutral-700">{order.serviceNeeded}</span>
                              <span className="block text-[9px] text-neutral-400">{order.designType}</span>
                            </td>
                            <td className="p-3 font-mono font-bold text-neutral-800">{order.packageSelected} ({order.priceAmount})</td>
                            <td className="p-3 text-zinc-600 font-medium">{order.dateNeeded}</td>
                            <td className="p-3">
                              <select
                                value={order.status}
                                onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as PhotoshootOrder['status'])}
                                className={`px-2 py-1 rounded-md text-[10px] font-bold border ${
                                  order.status === 'Completed'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                    : order.status === 'In Progress'
                                    ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                                    : order.status === 'Confirmed'
                                    ? 'bg-blue-50 text-blue-700 border-blue-300'
                                    : 'bg-amber-50 text-amber-700 border-amber-300'
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                              </select>
                            </td>
                            <td className="p-3 text-center">
                              <div className="flex items-center justify-center space-x-2">
                                <button
                                  id={`view-order-brief-${order.id}`}
                                  onClick={() => setSelectedOrderDetails(order)}
                                  className="p-1 hover:bg-neutral-200 text-neutral-600 rounded"
                                  title="Expand Full Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <a
                                  href={`https://wa.me/${order.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(order.fullName)},%20this%20is%20Thomas%20Creative%20Studio%20regarding%20your%20photoshoot%20design%20order%20(${order.id}).`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="p-1 hover:bg-emerald-100 text-emerald-600 rounded"
                                  title="WhatsApp Client"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Selected Order modal/inline detail view */}
                {selectedOrderDetails && (
                  <div className="p-5 bg-neutral-50 rounded-2xl border border-neutral-200 mt-4 space-y-3 relative">
                    <button
                      onClick={() => setSelectedOrderDetails(null)}
                      className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-800 text-xs font-bold"
                    >
                      Close Detail
                    </button>
                    <h4 className="font-sans font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                      Expanded Specification: Order {selectedOrderDetails.id}
                    </h4>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px] pt-2">
                      <div>
                        <span className="block text-neutral-400 uppercase font-bold text-[8px]">Client</span>
                        <span className="font-semibold text-neutral-800 block">{selectedOrderDetails.fullName}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-400 uppercase font-bold text-[8px]">WhatsApp</span>
                        <span className="font-semibold text-neutral-800 block">{selectedOrderDetails.whatsappNumber}</span>
                      </div>
                      {selectedOrderDetails.email && (
                        <div>
                          <span className="block text-neutral-400 uppercase font-bold text-[8px]">Email</span>
                          <span className="font-semibold text-neutral-800 block">{selectedOrderDetails.email}</span>
                        </div>
                      )}
                      <div>
                        <span className="block text-neutral-400 uppercase font-bold text-[8px]">Due Date</span>
                        <span className="font-medium text-indigo-600 block">{selectedOrderDetails.dateNeeded}</span>
                      </div>
                    </div>

                    <div className="text-[11px] bg-white p-3 rounded-xl border border-neutral-100">
                      <span className="block text-neutral-400 uppercase font-bold text-[8px] mb-1">Detailed Creative Instructions</span>
                      <p className="text-neutral-700 italic">
                        {selectedOrderDetails.instructions || 'No special layout guidelines requested.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-[11px]">
                      <div>
                        <span className="block text-neutral-400 uppercase font-bold text-[8px]">Payment Preferred</span>
                        <span className="font-bold text-neutral-800">{selectedOrderDetails.paymentMethod}</span>
                      </div>
                      <div>
                        <span className="block text-neutral-400 uppercase font-bold text-[8px]">Reference Photos count</span>
                        <span className="font-bold text-neutral-800">{selectedOrderDetails.uploadedPhotosCount} attached files</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Website Requests List */}
            {activeTab === 'requests' && (
              <div id="admin-requests-tab" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-sans font-extrabold text-base text-neutral-900">Website Design Consultations</h3>
                    <p className="text-[11px] text-neutral-400">Track and respond to commercial project requests.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      id="export-requests-csv"
                      onClick={downloadRequestsCsv}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                    {requests.length > 0 && (
                      <button
                        id="clear-all-requests"
                        onClick={() => {
                          if (confirm('Are you sure you want to clear request history from local save?')) {
                            onClearRequests();
                          }
                        }}
                        className="px-3 py-1.5 text-xs text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Clear Requests
                      </button>
                    )}
                  </div>
                </div>

                {requests.length === 0 ? (
                  <div className="py-20 text-center border-2 border-dashed border-neutral-100 rounded-2xl">
                    <Globe className="w-12 h-12 text-neutral-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-neutral-500">No Website Requests Logged</p>
                    <p className="text-xs text-neutral-400 mt-1">Submit a Request Website Form from the main services section.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-neutral-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold">
                          <th className="p-3">Request ID</th>
                          <th className="p-3">Contact info</th>
                          <th className="p-3">Business Name</th>
                          <th className="p-3">Design Type</th>
                          <th className="p-3">Estd. Budget</th>
                          <th className="p-3">Deadline</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {requests.map((req) => (
                          <tr key={req.id} className="hover:bg-neutral-50/50">
                            <td className="p-3 font-mono font-bold text-indigo-600">{req.id}</td>
                            <td className="p-3">
                              <span className="block font-bold text-neutral-900">{req.fullName}</span>
                              <span className="block text-[10px] text-neutral-400">{req.whatsappNumber}</span>
                              <span className="block text-[9px] text-neutral-400">{req.email}</span>
                            </td>
                            <td className="p-3 font-semibold text-neutral-800">{req.businessName}</td>
                            <td className="p-3 text-neutral-600">{req.websiteType}</td>
                            <td className="p-3 font-mono font-bold text-emerald-600">{req.budget ? `$${req.budget}` : 'To Consult'}</td>
                            <td className="p-3 text-neutral-500">{req.deadline}</td>
                            <td className="p-3">
                              <select
                                value={req.status}
                                onChange={(e) => onUpdateRequestStatus(req.id, e.target.value as WebsiteRequest['status'])}
                                className={`px-2 py-1 rounded-md text-[10px] font-bold border ${
                                  req.status === 'Accepted'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : req.status === 'Contacted'
                                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                                    : req.status === 'Reviewing'
                                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                    : 'bg-amber-50 text-amber-700 border-amber-200'
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Reviewing">Reviewing</option>
                                <option value="Accepted">Accepted</option>
                                <option value="Contacted">Contacted</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: eBooks Catalog Editor */}
            {activeTab === 'ebooks' && (
              <div id="admin-ebooks-tab" className="space-y-6">
                <div>
                  <h3 className="font-sans font-extrabold text-base text-neutral-900">Homepage eBook Catalog Manager</h3>
                  <p className="text-[11px] text-neutral-400">Instantly append or delete active digital products. All modifications persist instantly on the live site.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left panel: Add eBook form */}
                  <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200 space-y-4 lg:col-span-1">
                    <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
                      <Plus className="w-4 h-4" />
                      Add New eBook
                    </h4>

                    <form onSubmit={handleAddEbookSubmit} className="space-y-3 text-xs">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Book Title *</label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="e.g. Graphic Composition Secrets"
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Short Description *</label>
                        <textarea
                          required
                          rows={2}
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          placeholder="e.g. Master negative space, grid lines, and alignments..."
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="font-bold text-neutral-700">Price *</label>
                          <input
                            type="text"
                            required
                            value={newPrice}
                            onChange={(e) => setNewPrice(e.target.value)}
                            placeholder="e.g. $12.00"
                            className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-neutral-700">Category</label>
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                          >
                            <option value="Graphic Design">Graphic Design</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Freelancing">Freelancing</option>
                            <option value="Typography">Typography</option>
                            <option value="Creative Brand">Creative Brand</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Author</label>
                        <input
                          type="text"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Custom Selar Buy Link *</label>
                        <input
                          type="url"
                          required
                          value={newSelar}
                          onChange={(e) => setNewSelar(e.target.value)}
                          placeholder="e.g. https://selar.co/yourproduct"
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl text-indigo-600"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Image Cover URL / Asset</label>
                        <input
                          type="text"
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          placeholder="Unsplash URL (or blank for default)"
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const samples = [
                              'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
                              'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
                              'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
                              'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600'
                            ];
                            const randomImg = samples[Math.floor(Math.random() * samples.length)];
                            setNewImageUrl(randomImg);
                          }}
                          className="text-[9px] text-amber-600 underline font-semibold mt-1 block hover:text-amber-800"
                        >
                          ⚡ Insert Premium Random Design Cover Artwork
                        </button>
                      </div>

                      <button
                        type="submit"
                        id="submit-new-book-btn"
                        className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold p-2.5 rounded-xl uppercase tracking-wider block mt-4"
                      >
                        Publish eBook
                      </button>
                    </form>
                  </div>

                  {/* Right panel: Active list with delete permissions */}
                  <div className="lg:col-span-2 space-y-3">
                    <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-widest">Active Books Catalog ({ebooks.length})</h4>
                    
                    <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                      {ebooks.map((b) => (
                        <div key={b.id} className="flex justify-between items-center bg-neutral-50/50 p-3.5 rounded-xl border border-neutral-100 test-xs">
                          <div className="flex items-center space-x-3 min-w-0">
                            <img
                              src={b.imageUrl}
                              alt={b.title}
                              className="w-10 h-10 object-cover rounded-lg border border-neutral-200"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-neutral-800 truncate block text-xs">{b.title}</span>
                              <span className="text-[10px] text-neutral-400 font-mono block">
                                {b.category} • <span className="text-emerald-600 font-bold">{b.priceString}</span>
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <a
                              href={b.selarLink}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 hover:bg-neutral-200 rounded text-neutral-400 hover:text-neutral-900"
                              title="Test Selar link"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to remove "${b.title}" from Thomas Creative Studio?`)) {
                                  onDeleteEbook(b.id);
                                }
                              }}
                              className="p-1.5 hover:bg-red-50 text-red-400 hover:text-red-600 rounded"
                              title="Delete Book"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Client Reviews / Testimonial Manager */}
            {activeTab === 'testimonies' && (
              <div id="admin-testimonies-tab" className="space-y-4">
                <div>
                  <h3 className="font-sans font-extrabold text-base text-neutral-900">Manage Client Testimonials</h3>
                  <p className="text-[11px] text-neutral-400">Review, monitor, and delete testimonies submitted on the main portal homepage.</p>
                </div>

                {testimonies.length === 0 ? (
                  <div className="py-20 text-center border-2 border-dashed border-neutral-100 rounded-2xl">
                    <Star className="w-12 h-12 text-neutral-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-neutral-500">No Testimonial Feedbacks Yet</p>
                    <p className="text-xs text-neutral-400 mt-1">Submit feedback from the main testimony panel of Thomas Creative Studio.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-neutral-200 rounded-xl font-sans">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-bold">
                          <th className="p-3">Client Name</th>
                          <th className="p-3">Category Service</th>
                          <th className="p-3">Rating</th>
                          <th className="p-3">Feedback Message</th>
                          <th className="p-3">Submitted</th>
                          <th className="p-3 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-100">
                        {testimonies.map((item) => (
                          <tr key={item.id} className="hover:bg-neutral-50/55 transition-colors">
                            <td className="p-3 font-bold text-neutral-900">{item.fullName}</td>
                            <td className="p-3 font-semibold text-neutral-700">{item.serviceType}</td>
                            <td className="p-3">
                              <div className="flex items-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < item.rating ? 'text-amber-550 fill-amber-500 text-amber-500' : 'text-neutral-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </td>
                            <td className="p-3 text-neutral-500 max-w-sm truncate" title={item.feedback}>
                              "{item.feedback}"
                            </td>
                            <td className="p-3 text-neutral-450 text-[10px] font-mono">
                              {new Date(item.timestamp).toLocaleDateString()}
                            </td>
                            <td className="p-3 text-center">
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete ${item.fullName}'s review?`)) {
                                    onDeleteTestimony(item.id);
                                  }
                                }}
                                className="p-1.5 hover:bg-red-50 text-red-500 hover:text-red-700 rounded transition-colors"
                                title="Remove Testimony feedback"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: Integration Settings */}
            {activeTab === 'integrations' && (
              <div id="admin-integrations-tab" className="space-y-6 text-xs">
                <div>
                  <h3 className="font-sans font-extrabold text-base text-neutral-900">External Integration Settings</h3>
                  <p className="text-[11px] text-neutral-400">Manage API connections for automatic Google Sheets syncs or Formspree email systems.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Endpoint configurations */}
                  <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-100 space-y-4">
                    <h4 className="text-xs font-bold text-neural-800 uppercase tracking-wider flex items-center gap-1">
                      <Settings className="w-4 h-4 text-indigo-600" />
                      Active API Configuration
                    </h4>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Google Sheets webhook / SheetDB Endpoint URL</label>
                        <input
                          type="url"
                          value={sheetDbUrl}
                          onChange={(e) => setSheetDbUrl(e.target.value)}
                          placeholder="e.g. https://sheetdb.io/api/v1/987abc123"
                          className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                        />
                        <span className="text-[10px] text-neutral-400 block mt-0.5">
                          Enables automatic background payloads to Google Sheets. Use free tools like SheetDB.io or Formspree webhooks!
                        </span>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-neutral-700">Formspree Notification Email Address</label>
                        <div className="relative">
                          <input
                            type="email"
                            value={formspreeEmail}
                            onChange={(e) => setFormspreeEmail(e.target.value)}
                            className="w-full p-2.5 bg-white border border-neutral-350 rounded-xl"
                          />
                        </div>
                        <span className="text-[10px] text-neutral-400 block mt-0.5">
                          Default email linked for notification receipt relays.
                        </span>
                      </div>

                      <button
                        onClick={handleSaveIntegration}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-2.5 rounded-xl uppercase tracking-wider"
                      >
                        Save Configuration
                      </button>
                    </div>
                  </div>

                  {/* Structural Guide details */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-widest">
                      Integration Schemas
                    </h4>

                    <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-150 space-y-3">
                      <div className="flex gap-2">
                        <FileSpreadsheet className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <span className="font-bold text-neutral-900 block">Google Sheets Sync Overview</span>
                          <span className="text-[10.5px] text-neutral-600 block mt-0.5 leading-relaxed">
                            Thomas Creative Studio submissions are exported instantly as CSVs. You can click "Export CSV" to import directly into Excel, Apple Numbers, or Google Sheets with 100% fidelity.
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-indigo-200/50">
                        <Lock className="w-5 h-5 text-indigo-600 shrink-0" />
                        <div>
                          <span className="font-bold text-neutral-900 block">Firebase & Database Compatibility</span>
                          <span className="text-[10.5px] text-neutral-600 block mt-0.5 leading-relaxed">
                            Our React state is completely atomic. To synchronize with secure Cloud databases, configure your environment secret parameters or link a custom SheetDB API URL above!
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
