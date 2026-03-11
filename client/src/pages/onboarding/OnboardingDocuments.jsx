/**
 * OnboardingDocuments.jsx
 * 
 * ONBOARDING MODULE - DOCUMENT VERIFICATION PAGE
 * ===============================================
 * This page displays all documents submitted by a new joiner
 * and tracks their verification status.
 * 
 * WORKFLOW CONTEXT:
 * OnboardingProfile (individual joiner)
 *   ├→ Document Verification section (quick view)
 *   └→ OnboardingDocuments.jsx (THIS PAGE - detailed view)
 * 
 * PAGE ROLE:
 * - Display all documents submitted by a joiner
 * - Show verification status for each document
 * - Identify missing or pending documents
 * - Allow HR to approve/reject documents
 * - Track document submission history
 * 
 * FEATURES:
 * - Documents grouped by type (ID, Education, Professional, etc.)
 * - Status badges (pending, verified, rejected, not submitted)
 * - Document preview/download capability (placeholder)
 * - Verification notes per document
 * - Bulk approval/rejection actions
 * - Timeline of document submissions
 * 
 * FUTURE ENHANCEMENTS (commented):
 * - Document upload/resubmission
 * - OCR validation
 * - Automated verification checks
 * - Email notifications for document requests
 * - Document expiry tracking
 * - Audit trail for all verifications
 */

import React, { useState } from 'react';
import {
  FileCheck,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Eye,
  User,
  Calendar,
  Building,
  ArrowLeft,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

/**
 * MOCK DATA: Documents for a specific joiner
 * In production, this would be fetched based on joinerId
 */
const mockJoinerDocuments = {
  1: {
    joinerId: 1,
    joinerName: 'Sarah Johnson',
    joinerRole: 'Senior Product Manager',
    documents: [
      {
        id: 1,
        category: 'Identity Documents',
        name: 'National ID / Passport',
        status: 'verified', // pending, verified, rejected, not_submitted
        submittedDate: '2025-02-15',
        verificationDate: '2025-02-16',
        verifiedBy: 'Lisa Wong',
        notes: 'Document verified. Valid passport with 5+ years validity.',
        fileUrl: '#',
      },
      {
        id: 2,
        category: 'Identity Documents',
        name: 'Address Proof',
        status: 'pending',
        submittedDate: '2025-02-15',
        verificationDate: null,
        verifiedBy: null,
        notes: '',
        fileUrl: '#',
      },
      {
        id: 3,
        category: 'Educational Documents',
        name: 'Bachelor of Science Degree',
        status: 'verified',
        submittedDate: '2025-02-15',
        verificationDate: '2025-02-16',
        verifiedBy: 'Lisa Wong',
        notes: 'Degree verified with university. GPA: 3.8/4.0',
        fileUrl: '#',
      },
      {
        id: 4,
        category: 'Educational Documents',
        name: 'Master of Business Administration',
        status: 'verified',
        submittedDate: '2025-02-15',
        verificationDate: '2025-02-16',
        verifiedBy: 'Lisa Wong',
        notes: 'MBA from accredited institution. Specialization: Product Management',
        fileUrl: '#',
      },
      {
        id: 5,
        category: 'Professional Documents',
        name: 'Previous Employment Letter',
        status: 'rejected',
        submittedDate: '2025-02-15',
        verificationDate: '2025-02-17',
        verifiedBy: 'Lisa Wong',
        notes: 'Letter is incomplete. Please submit updated employment letter with specific dates and responsibilities.',
        fileUrl: '#',
      },
      {
        id: 6,
        category: 'Professional Documents',
        name: 'Professional License/Certification',
        status: 'not_submitted',
        submittedDate: null,
        verificationDate: null,
        verifiedBy: null,
        notes: 'Required for role. Please upload certification.',
        fileUrl: null,
      },
      {
        id: 7,
        category: 'Compliance Documents',
        name: 'Background Check Consent',
        status: 'verified',
        submittedDate: '2025-02-15',
        verificationDate: '2025-02-15',
        verifiedBy: 'System',
        notes: 'Consent form signed electronically.',
        fileUrl: '#',
      },
      {
        id: 8,
        category: 'Compliance Documents',
        name: 'NDA / Non-Compete Agreement',
        status: 'pending',
        submittedDate: '2025-02-15',
        verificationDate: null,
        verifiedBy: null,
        notes: '',
        fileUrl: '#',
      },
    ],
  },
  2: {
    joinerId: 2,
    joinerName: 'Michael Chen',
    joinerRole: 'Full Stack Developer',
    documents: [
      {
        id: 1,
        category: 'Identity Documents',
        name: 'National ID / Passport',
        status: 'not_submitted',
        submittedDate: null,
        verificationDate: null,
        verifiedBy: null,
        notes: 'Awaiting submission from joiner',
        fileUrl: null,
      },
      {
        id: 2,
        category: 'Educational Documents',
        name: 'Computer Science Degree',
        status: 'not_submitted',
        submittedDate: null,
        verificationDate: null,
        verifiedBy: null,
        notes: 'Awaiting submission from joiner',
        fileUrl: null,
      },
    ],
  },
};

/**
 * DOCUMENT STATUS CONFIGURATION
 */
const DOCUMENT_STATUS = {
  verified: {
    label: 'Verified',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: CheckCircle,
    badge: '✅',
  },
  pending: {
    label: 'Pending Review',
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
    icon: Clock,
    badge: '⏳',
  },
  rejected: {
    label: 'Rejected',
    color: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-300',
    icon: XCircle,
    badge: '❌',
  },
  not_submitted: {
    label: 'Not Submitted',
    color: 'bg-gray-100',
    textColor: 'text-gray-800',
    borderColor: 'border-gray-300',
    icon: AlertCircle,
    badge: '⚠️',
  },
};

export const OnboardingDocuments = () => {
  const { joinerId } = useParams();
  const navigate = useNavigate();

  // Get documents data from mock data
  const joinerData = mockJoinerDocuments[joinerId] || mockJoinerDocuments[1];
  const documents = joinerData?.documents || [];

  // State for verification notes
  const [verificationNotes, setVerificationNotes] = useState({});

  /**
   * GROUP DOCUMENTS BY CATEGORY
   */
  const groupedDocuments = documents.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = [];
    }
    acc[doc.category].push(doc);
    return acc;
  }, {});

  /**
   * CALCULATE SUMMARY STATS
   */
  const stats = {
    total: documents.length,
    verified: documents.filter((d) => d.status === 'verified').length,
    pending: documents.filter((d) => d.status === 'pending').length,
    rejected: documents.filter((d) => d.status === 'rejected').length,
    notSubmitted: documents.filter((d) => d.status === 'not_submitted').length,
  };

  /**
   * HANDLERS
   */
  const handleViewDocument = (docId) => {
    alert(`Opening document ID: ${docId}`);
    // TODO: In production, open document viewer/modal
  };

  const handleDownloadDocument = (docId) => {
    alert(`Downloading document ID: ${docId}`);
    // TODO: In production, trigger file download
  };

  const handleApproveDocument = (docId) => {
    alert(`Document ${docId} approved!`);
  };

  const handleRejectDocument = (docId) => {
    alert(`Document ${docId} rejected. Sending notification to joiner...`);
  };

  const handleBackToProfile = () => {
    navigate(`/onboarding/joiner/${joinerId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 py-8">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <button
            onClick={handleBackToProfile}
            className="text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Onboarding Profile
          </button>

          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Document Verification</h1>
                <p className="text-gray-600 text-lg mt-2">
                  Review and verify documents submitted by {joinerData?.joinerName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-600 uppercase">Joiner Role</p>
                <p className="text-xl font-bold text-gray-900 mt-1">
                  {joinerData?.joinerRole}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Total Documents</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
          </div>
          <div className="bg-white border border-green-200 rounded-lg p-4 shadow-sm">
            <p className="text-green-600 text-sm font-medium">Verified</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.verified}</p>
          </div>
          <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm">
            <p className="text-blue-600 text-sm font-medium">Pending</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.pending}</p>
          </div>
          <div className="bg-white border border-red-200 rounded-lg p-4 shadow-sm">
            <p className="text-red-600 text-sm font-medium">Rejected</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{stats.rejected}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <p className="text-gray-600 text-sm font-medium">Not Submitted</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.notSubmitted}</p>
          </div>
        </div>

        {/* DOCUMENTS GROUPED BY CATEGORY */}
        {Object.entries(groupedDocuments).map(([category, categoryDocs]) => (
          <div key={category} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileCheck size={24} className="text-orange-600" />
              {category}
            </h2>

            <div className="space-y-3">
              {categoryDocs.map((doc) => {
                const statusConfig = DOCUMENT_STATUS[doc.status] || DOCUMENT_STATUS.pending;
                const StatusIcon = statusConfig.icon;

                return (
                  <div
                    key={doc.id}
                    className={`border rounded-lg p-6 shadow-sm ${statusConfig.color} ${statusConfig.borderColor} transition-all hover:shadow-md`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      {/* DOCUMENT NAME & STATUS */}
                      <div>
                        <p className="text-sm font-semibold text-gray-700 uppercase mb-1">
                          Document Name
                        </p>
                        <p className={`text-lg font-bold ${statusConfig.textColor}`}>
                          {statusConfig.badge} {doc.name}
                        </p>
                      </div>

                      {/* STATUS */}
                      <div>
                        <p className="text-sm font-semibold text-gray-700 uppercase mb-1">
                          Verification Status
                        </p>
                        <div className="flex items-center gap-2">
                          <StatusIcon size={18} className={statusConfig.textColor} />
                          <span className={`font-semibold ${statusConfig.textColor}`}>
                            {statusConfig.label}
                          </span>
                        </div>
                      </div>

                      {/* SUBMITTED DATE */}
                      <div>
                        <p className="text-sm font-semibold text-gray-700 uppercase mb-1">
                          Submitted Date
                        </p>
                        {doc.submittedDate ? (
                          <p className={`font-medium ${statusConfig.textColor}`}>
                            <Calendar size={16} className="inline mr-1" />
                            {doc.submittedDate}
                          </p>
                        ) : (
                          <p className="text-gray-600 italic">Not submitted</p>
                        )}
                      </div>

                      {/* VERIFIED BY */}
                      <div>
                        <p className="text-sm font-semibold text-gray-700 uppercase mb-1">
                          Verified By
                        </p>
                        {doc.verifiedBy ? (
                          <p className={`font-medium ${statusConfig.textColor} flex items-center gap-1`}>
                            <User size={16} /> {doc.verifiedBy}
                          </p>
                        ) : (
                          <p className="text-gray-600 italic">Not verified</p>
                        )}
                      </div>
                    </div>

                    {/* NOTES */}
                    {doc.notes && (
                      <div className="mb-4 p-3 bg-white bg-opacity-60 rounded border border-gray-300">
                        <p className="text-sm text-gray-700">
                          <strong>Verification Notes:</strong> {doc.notes}
                        </p>
                      </div>
                    )}

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-wrap gap-2">
                      {doc.fileUrl && (
                        <>
                          <button
                            onClick={() => handleViewDocument(doc.id)}
                            className={`px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1 transition-colors ${statusConfig.textColor} border ${statusConfig.borderColor} hover:bg-white`}
                          >
                            <Eye size={14} />
                            View
                          </button>
                          <button
                            onClick={() => handleDownloadDocument(doc.id)}
                            className={`px-3 py-1.5 rounded text-sm font-medium flex items-center gap-1 transition-colors ${statusConfig.textColor} border ${statusConfig.borderColor} hover:bg-white`}
                          >
                            <Download size={14} />
                            Download
                          </button>
                        </>
                      )}

                      {/* APPROVAL ACTIONS (only for pending/rejected) */}
                      {(doc.status === 'pending' || doc.status === 'rejected') && (
                        <>
                          <button
                            onClick={() => handleApproveDocument(doc.id)}
                            className="px-3 py-1.5 rounded text-sm font-medium text-green-700 border border-green-300 hover:bg-green-50 transition-colors flex items-center gap-1"
                          >
                            <CheckCircle size={14} />
                            Approve
                          </button>
                          <button
                            onClick={() => handleRejectDocument(doc.id)}
                            className="px-3 py-1.5 rounded text-sm font-medium text-red-700 border border-red-300 hover:bg-red-50 transition-colors flex items-center gap-1"
                          >
                            <XCircle size={14} />
                            Reject
                          </button>
                        </>
                      )}

                      {/* RE-REQUEST FOR NOT SUBMITTED */}
                      {doc.status === 'not_submitted' && (
                        <button className="px-3 py-1.5 rounded text-sm font-medium text-blue-700 border border-blue-300 hover:bg-blue-50 transition-colors flex items-center gap-1">
                          <AlertCircle size={14} />
                          Request from Joiner
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* INFO BOX */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-gray-900 font-medium mb-2">📋 Document Verification Process</p>
          <p className="text-gray-700 text-sm leading-relaxed">
            Review all documents submitted by the joiner. Approved documents are required before
            the joiner can proceed to the induction stage. Rejected documents must be resubmitted
            by the joiner. Use the action buttons to approve, reject, or request documents.
          </p>
          <div className="mt-3 text-xs text-gray-600 space-y-1">
            <p>
              ✨ <strong>Future Enhancements:</strong> Automated OCR verification, document
              expiry tracking, bulk actions, audit trail logging, and email notifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingDocuments;
