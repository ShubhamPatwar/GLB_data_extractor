import { useState } from 'react';
import { Model3D } from '@/types/model';
import { generateTypeScriptCode, downloadAsFile, copyToClipboard } from '@/utils/codeGenerator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Copy, Download, Check, Code2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface CodeExportProps {
  models: Model3D[];
  onClearAll: () => void;
}

export function CodeExport({ models, onClearAll }: CodeExportProps) {
  const [copied, setCopied] = useState(false);
  const code = generateTypeScriptCode(models);

  const handleCopy = async () => {
    try {
      await copyToClipboard(code);
      setCopied(true);
      toast.success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  const handleDownload = () => {
    downloadAsFile(code, 'models.ts');
    toast.success('Downloaded models.ts');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all models? This cannot be undone.')) {
      onClearAll();
      toast.success('All models cleared');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Code2 className="h-5 w-5" />
            Generated TypeScript
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy} disabled={models.length === 0}>
              {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload} disabled={models.length === 0}>
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearAll}
              disabled={models.length === 0}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] w-full rounded-lg border bg-foreground/95 p-4">
          <pre className="text-sm text-background font-mono whitespace-pre-wrap">
            <code>{code}</code>
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
