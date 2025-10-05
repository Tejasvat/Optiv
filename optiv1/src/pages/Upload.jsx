import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Upload, FileText, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { ThemeToggle } from "./ThemeToggle";

const UploadPage = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prev => [...prev, ...droppedFiles]);
  };

  const handleFileInput = (e) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload at least one file",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      clearInterval(interval);
      setUploading(false);
      toast({
        title: "Upload successful",
        description: "Your files have been processed",
      });
      navigate("/results");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 right-0 p-6 z-50">
        <ThemeToggle />
      </header>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Upload Files for Cleansing</h1>
          <p className="text-muted-foreground text-center mb-8">
            Upload your files to remove PII and extract insights
          </p>

          <Card className="p-8 mb-6">
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="border-2 border-dashed border-primary/30 rounded-lg p-12 text-center hover:border-primary/50 transition-colors cursor-pointer"
            >
              <Upload className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Drag & Drop Files Here</h3>
              <p className="text-muted-foreground mb-4">or</p>
              <label htmlFor="file-input">
                <Button variant="outline" asChild>
                  <span>Browse Files</span>
                </Button>
              </label>
              <input
                id="file-input"
                type="file"
                multiple
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          </Card>

          {files.length > 0 && (
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Selected Files ({files.length})</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-card/50 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="text-sm">{file.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(file.size / 1024).toFixed(2)} KB)
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {uploading && (
            <Card className="p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Processing Files...</h3>
              <Progress value={progress} className="mb-2" />
              <p className="text-sm text-muted-foreground text-center">{progress}% Complete</p>
            </Card>
          )}

          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => navigate("/")}>
              Back to Home
            </Button>
            <Button
              variant="hero"
              onClick={handleSubmit}
              disabled={files.length === 0 || uploading}
            >
              {uploading ? "Processing..." : "Submit Files"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;