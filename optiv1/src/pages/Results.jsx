import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Download, FileText, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const ResultsPage = () => {
  const navigate = useNavigate();

  // Mock data - replace with actual API data
  const cleansedFiles = [
    { name: "client_data_cleansed.pdf", size: "245 KB", status: "Cleansed" },
    { name: "security_report_cleansed.docx", size: "189 KB", status: "Cleansed" },
    { name: "logs_cleansed.txt", size: "67 KB", status: "Cleansed" },
  ];

  const analysisInsights = [
    "Removed 47 instances of PII (emails, phone numbers, SSNs)",
    "Extracted 3 critical security findings",
    "Identified 12 potential vulnerabilities",
    "Generated comprehensive security summary",
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 right-0 p-6 z-50">
        <ThemeToggle />
      </header>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Processing Complete</h1>
            <p className="text-muted-foreground">
              Your files have been successfully cleansed and analyzed
            </p>
          </div>

          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Cleansed Files</h2>
              <Button variant="hero">
                <Download className="w-4 h-4 mr-2" />
                Download All as ZIP
              </Button>
            </div>
            <div className="space-y-3">
              {cleansedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-card/50 rounded-lg border hover:bg-card/70 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {file.size} • {file.status}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Analysis Summary</h2>
            <div className="space-y-3">
              {analysisInsights.map((insight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-muted-foreground">{insight}</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => navigate("/upload")}>
              Upload More Files
            </Button>
            <Button variant="hero" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;