import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Upload as UploadIcon, FileText, AlertCircle } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import api from '../lib/api';

const Upload = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setError('');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await api.uploadFile(selectedFile);
      
      // Navigate to results page with the data
      navigate('/results', { 
        state: { 
          fileData: result 
        } 
      });
    } catch (err) {
      setError(err.message || 'Failed to process file. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with theme toggle */}
      <header className="fixed top-0 right-0 p-6 z-50">
        <ThemeToggle />
      </header>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Upload Your Files
            </h1>
            <p className="text-xl text-muted-foreground">
              Upload PDF, Excel, PowerPoint, or Image files for AI-powered analysis
            </p>
          </div>

          <Card className="p-8">
            {/* Drag and Drop Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                dragActive
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-primary/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <UploadIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              
              {selectedFile ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 text-primary">
                    <FileText className="w-5 h-5" />
                    <span className="font-medium">{selectedFile.name}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedFile(null)}
                  >
                    Change File
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-lg font-medium mb-2">
                    Drag and drop your file here
                  </p>
                  <p className="text-muted-foreground mb-4">or</p>
                  <label htmlFor="file-input">
                    <Button variant="outline" className="cursor-pointer" asChild>
                      <span>Browse Files</span>
                    </Button>
                  </label>
                  <input
                    id="file-input"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.ppt,.pptx,.xls,.xlsx,.jpg,.png"
                  />
                  <p className="text-sm text-muted-foreground mt-4">
                    Supported formats: PDF, PPT, PPTX, XLS, XLSX, JPG, PNG
                  </p>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
                <p className="text-destructive text-sm">{error}</p>
              </div>
            )}

            {/* Upload Button */}
            <div className="mt-8 flex gap-4">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="flex-1"
              >
                Back to Home
              </Button>
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || loading}
                className="flex-1"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Processing...
                  </span>
                ) : (
                  'Process File'
                )}
              </Button>
            </div>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-primary mb-1">AI-Powered</p>
              <p className="text-sm text-muted-foreground">
                Advanced analysis using Google Gemini
              </p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-primary mb-1">PII Removal</p>
              <p className="text-sm text-muted-foreground">
                Automatic detection and masking
              </p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-bold text-primary mb-1">Fast Processing</p>
              <p className="text-sm text-muted-foreground">
                Results in seconds
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;