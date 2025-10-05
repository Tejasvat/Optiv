import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowRight, Shield, Lock, Zap, FileCheck, Brain, Database } from "lucide-react";
import vitLogo from "../logo.svg";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Lock,
      title: "PII Removal",
      description: "Automatically detect and remove sensitive personal information including emails, SSNs, phone numbers, and more."
    },
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms extract meaningful insights and patterns from your cleansed data."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Process thousands of files in minutes with our optimized processing pipeline."
    },
    {
      icon: FileCheck,
      title: "Multiple Formats",
      description: "Support for PDF, DOCX, TXT, CSV, and more document formats."
    },
    {
      icon: Database,
      title: "Secure Storage",
      description: "Enterprise-grade encryption ensures your data remains confidential throughout the process."
    },
    {
      icon: Shield,
      title: "Compliance Ready",
      description: "Meet GDPR, HIPAA, and other regulatory requirements with automated compliance reporting."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header with theme toggle */}
      <header className="fixed top-0 right-0 p-6 z-50">
        <ThemeToggle />
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-cyber)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDE5OCwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-8 flex justify-center">
              <img 
                src={vitLogo} 
                alt="Optiv Logo" 
                className="h-20 md:h-24 object-contain"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 mb-8 backdrop-blur-sm">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-semibold">AI-Powered Security Solution</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight">
              Optiv – Automated File Cleansing and Analysis
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
              Secure your sensitive data with AI-powered file cleansing. Automatically remove PII and extract actionable insights for comprehensive security analysis.
            </p>

            <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto">
              Built for security consultants and enterprises who need to analyze client data while maintaining complete confidentiality and regulatory compliance.
            </p>

            <Button 
              variant="hero" 
              size="lg" 
              className="group text-lg px-10 py-6 h-auto shadow-lg hover:shadow-xl"
              onClick={() => navigate("/upload")}
            >
              Start Processing Files
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px] pointer-events-none" />
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 relative">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Powerful Features for Enterprise Security
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to process, cleanse, and analyze sensitive documents with confidence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm border-border group hover:border-primary/50">
                <feature.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Three simple steps to secure and analyze your data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
                1
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Upload Files</h3>
              <p className="text-muted-foreground">
                Drag and drop your sensitive documents or browse to select multiple files at once
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
                2
              </div>
              <h3 className="font-display text-xl font-bold mb-3">AI Processing</h3>
              <p className="text-muted-foreground">
                Our AI automatically detects and removes PII while extracting key insights and patterns
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
                3
              </div>
              <h3 className="font-display text-xl font-bold mb-3">Download Results</h3>
              <p className="text-muted-foreground">
                Get cleansed files and comprehensive analysis reports ready for your security assessment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-12 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <Shield className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to Secure Your Data?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join security consultants who trust Optiv for confidential file processing and analysis
            </p>
            <Button 
              variant="hero" 
              size="lg"
              className="text-lg px-10 py-6 h-auto"
              onClick={() => navigate("/upload")}
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2025 VIT Campus Connect - Cyber Simulation Exercise
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;