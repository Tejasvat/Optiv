import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowLeft, FileText, CheckCircle, Download } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileData = location.state?.fileData;

  // If no data, redirect to upload
  if (!fileData) {
    navigate('/upload');
    return null;
  }

  const handleDownload = () => {
    // Create text content for download
    const content = `
FILE ANALYSIS REPORT
=====================

Filename: ${fileData.filename}
File Type: ${fileData.file_type}

FILE DESCRIPTION:
${fileData.file_description}

KEY FINDINGS:
${fileData.key_findings}

Generated on: ${new Date().toLocaleString()}
    `.trim();

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${fileData.filename}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with theme toggle */}
      <header className="fixed top-0 right-0 p-6 z-50">
        <ThemeToggle />
      </header>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500 mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Analysis Complete
            </h1>
            <p className="text-xl text-muted-foreground">
              Your file has been successfully processed and analyzed
            </p>
          </div>

          {/* File Info Card */}
          <Card className="p-6 mb-6">
            <div className="flex items-center gap-4">
              <FileText className="w-10 h-10 text-primary" />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{fileData.filename}</h3>
                <p className="text-sm text-muted-foreground">
                  Type: {fileData.file_type}
                </p>
              </div>
              <Button variant="outline" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </Card>

          {/* File Description Card */}
          <Card className="p-6 mb-6">
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-primary">📝</span>
              File Description
            </h2>
            <div className="prose prose-sm max-w-none">
              <p className="text-foreground whitespace-pre-wrap leading-relaxed">
                {fileData.file_description}
              </p>
            </div>
          </Card>

          {/* Key Findings Card */}
          <Card className="p-6 mb-6">
            <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-primary">🔍</span>
              Key Findings
            </h2>
            <div className="prose prose-sm max-w-none">
              <div className="text-foreground whitespace-pre-wrap leading-relaxed space-y-2">
                {fileData.key_findings.split('\n').map((line, index) => (
                  line.trim() && (
                    <div key={index} className="flex items-start gap-3">
                      {line.trim().startsWith('-') ? (
                        <>
                          <span className="text-primary mt-1">•</span>
                          <span className="flex-1">{line.replace(/^-\s*/, '')}</span>
                        </>
                      ) : (
                        <span className="flex-1">{line}</span>
                      )}
                    </div>
                  )
                ))}
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex-1"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <Button
              onClick={() => navigate('/upload')}
              className="flex-1"
            >
              Process Another File
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;