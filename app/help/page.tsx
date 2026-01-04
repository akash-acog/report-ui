// ui/app/help/page.tsx
"use client";

import { useState } from "react";
import {
  BookOpen,
  Code,
  Users,
  BarChart3,
  ChevronRight,
  Zap,
  Package,
  FileText,
  Settings,
  Play,
  CheckCircle,
  AlertCircle,
  Sparkles,
  GitBranch,
  Terminal,
  Database,
  Cloud,
  Eye,
  Download,
  Layers,
  Presentation,
} from "lucide-react";

type GuideType = "user" | "developer" | "manager";

const GUIDE_CONFIG = {
  user: {
    icon: Users,
    title: "User Guide",
    desc: "Generate and manage reports",
    color: "blue",
    presentation: "/presentations/user-guide.html",
  },
  developer: {
    icon: Code,
    title: "Developer Guide",
    desc: "Build custom pipelines",
    color: "purple",
    presentation: "/presentations/developer-guide.html",
  },
  manager: {
    icon: BarChart3,
    title: "Manager Guide",
    desc: "Understand the system",
    color: "green",
    presentation: "/presentations/manager-guide.html",
  },
};

const COLORS = {
  blue: {
    bg: "bg-blue-100 dark:bg-blue-900/50",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-500",
  },
  purple: {
    bg: "bg-purple-100 dark:bg-purple-900/50",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-500",
  },
  green: {
    bg: "bg-green-100 dark:bg-green-900/50",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-500",
  },
  orange: {
    bg: "bg-orange-100 dark:bg-orange-900/50",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-500",
  },
};

export default function HelpPage() {
  const [activeGuide, setActiveGuide] = useState<GuideType>("user");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200">
              <BookOpen className="w-4 h-4 mr-2" />
              Documentation
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Help & Guides
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Everything you need to know about LLM Reporter
          </p>
        </div>
      </div>

      {/* Guide Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {(Object.keys(GUIDE_CONFIG) as GuideType[]).map((key) => {
            const guide = GUIDE_CONFIG[key];
            const Icon = guide.icon;
            const isActive = activeGuide === key;
            const colors = COLORS[guide.color as keyof typeof COLORS];

            return (
              <button
                key={key}
                onClick={() => setActiveGuide(key)}
                className={`p-6 rounded-2xl shadow-lg transition-all duration-300 border-2 ${
                  isActive
                    ? `bg-white dark:bg-gray-800 ${colors.border} dark:${colors.border} shadow-xl scale-105`
                    : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-blue-300"
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`p-3 rounded-xl mb-3 ${
                      isActive ? colors.bg : "bg-gray-100 dark:bg-gray-700"
                    }`}
                  >
                    <Icon
                      className={`w-8 h-8 ${
                        isActive
                          ? colors.text
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {guide.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="mb-12 flex justify-center">
          <a
            href={GUIDE_CONFIG[activeGuide].presentation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Presentation className="w-5 h-5" />
            <span>
              View {activeGuide.charAt(0).toUpperCase() + activeGuide.slice(1)}{" "}
              Presentation
            </span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {activeGuide === "user" && <UserGuide />}
        {activeGuide === "developer" && <DeveloperGuide />}
        {activeGuide === "manager" && <ManagerGuide />}
      </div>
    </div>
  );
}

// Reusable Components
function Section({ icon: Icon, title, description, color, children }: any) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start gap-4 mb-6">
        <div
          className={`p-3 rounded-xl ${
            COLORS[color as keyof typeof COLORS].bg
          }`}
        >
          <Icon
            className={`w-6 h-6 ${COLORS[color as keyof typeof COLORS].text}`}
          />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{description}</p>
        </div>
      </div>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

function Card({
  icon: Icon,
  title,
  description,
  children,
  color = "gray",
}: any) {
  return (
    <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
      {Icon && (
        <div className="flex items-center gap-3 mb-3">
          <Icon
            className={`w-5 h-5 ${
              COLORS[color as keyof typeof COLORS]?.text ||
              "text-gray-600 dark:text-gray-400"
            }`}
          />
          <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
      )}
      {!Icon && (
        <h3 className="font-bold text-gray-900 dark:text-white mb-3">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-gray-600 dark:text-gray-300 mb-3">{description}</p>
      )}
      {children}
    </div>
  );
}

function InfoBox({
  type,
  children,
}: {
  type: "info" | "success" | "warning";
  children: React.ReactNode;
}) {
  const styles = {
    info: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200",
    success:
      "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200",
    warning:
      "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200",
  };
  return (
    <div className={`p-4 rounded-lg border ${styles[type]} text-sm`}>
      {children}
    </div>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
      <code>{children}</code>
    </pre>
  );
}

// User Guide
function UserGuide() {
  return (
    <div className="space-y-8">
      <Section
        icon={Zap}
        title="Getting Started"
        description="Generate your first report"
        color="blue"
      >
        <ol className="space-y-4">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
              1
            </span>
            <div>
              <strong>Configure LLM Profile:</strong> Navigate to Profiles and
              set up your LLM credentials (OpenAI, Gemini, or DeepSeek).
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
              2
            </span>
            <div>
              <strong>Select Pipeline:</strong> Choose a data source (PubMed,
              Patents) and fill required fields.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
              3
            </span>
            <div>
              <strong>Run Job:</strong> Click Generate Report and track progress
              on the Jobs page.
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">
              4
            </span>
            <div>
              <strong>View & Download:</strong> Access completed reports in
              Reports section (HTML, PDF, or MDX).
            </div>
          </li>
        </ol>
      </Section>

      <Section
        icon={FileText}
        title="Managing Reports"
        description="Work with generated reports"
        color="green"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            icon={Eye}
            title="View"
            description="Preview reports with full formatting"
            color="green"
          />
          <Card
            icon={Download}
            title="Download"
            description="Export as PDF, HTML, or MDX"
            color="green"
          />
          <Card
            icon={Layers}
            title="History"
            description="Access all past reports anytime"
            color="green"
          />
        </div>
      </Section>

      <Section
        icon={Sparkles}
        title="Tips & Best Practices"
        description="Get the most out of LLM Reporter"
        color="orange"
      >
        <ul className="space-y-3 text-gray-600 dark:text-gray-300">
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Provide clear, specific inputs for better AI content
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Monitor Jobs page for large dataset processing
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Use PDF for distribution, HTML for web, MDX for editing
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Set default LLM profile to streamline workflow
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Developer Guide
function DeveloperGuide() {
  return (
    <div className="space-y-8">
      <Section
        icon={GitBranch}
        title="Architecture"
        description="Plugin system overview"
        color="purple"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            icon={Package}
            title="Framework Core"
            description="Plugin loading, job orchestration, LLM integration"
            color="purple"
          />
          <Card
            icon={Code}
            title="Your Plugin"
            description="Custom pipeline extending PluginBase"
            color="purple"
          />
          <Card
            icon={Terminal}
            title="UI/CLI"
            description="Dynamic pipeline discovery and execution"
            color="purple"
          />
        </div>
      </Section>

      <Section
        icon={Code}
        title="Create Plugin"
        description="Build custom pipeline in 6 steps"
        color="blue"
      >
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              1. Extend PluginBase
            </h4>
            <CodeBlock>{`import { PluginBase, Bundle } from '@aganitha/report-framework';

export default class MyPlugin extends PluginBase {
  readonly id = 'my-org.pipeline';
  readonly version = '1.0.0';
  readonly name = 'My Pipeline';
  readonly inputs = [
    { name: 'query', label: 'Query', type: 'string' as const, required: true }
  ];

  async process(inputs: Record<string, any>): Promise<Bundle> {
    return super.process(inputs);
  }
}`}</CodeBlock>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              2. Implement Lifecycle Methods
            </h4>
            <CodeBlock>{`protected validateInputs(inputs: Record<string, any>) {
  return { valid: !!inputs.query };
}

protected async loadData(inputs: Record<string, any>) {
  const res = await fetch(\`https://api.example.com?q=\${inputs.query}\`);
  return res.json();
}

protected async transformData(data: any[]) {
  return data.map(item => ({ id: item.id, title: item.title }));
}

protected async computeStatistics(data: any[]) {
  return { total: data.length };
}

protected async buildBundle(data: any[], stats: any) {
  return { datasetName: 'my-data', samples: { main: data }, stats };
}`}</CodeBlock>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              3. Define Specifications
            </h4>
            <CodeBlock>{`getSpecifications() {
  return {
    regular: {
      inputs: [{ path: 'samples.main', name: 'records' }],
      prompts: [{ file: 'summary.prompt.md', name: 'summary', inputs: ['records'] }],
      template: { file: 'report.mdx.njk', type: 'mdx' as const }
    }
  };
}`}</CodeBlock>
          </div>

          <InfoBox type="info">
            Steps 4-6: Create prompt files, template files, and package your
            plugin. See full documentation for details.
          </InfoBox>
        </div>
      </Section>

      <Section
        icon={Database}
        title="File Structure"
        description="Organize plugin code"
        color="green"
      >
        <CodeBlock>{`my-pipeline/
├── index.ts              # Main plugin class
├── api.ts                # Data fetching
├── types.ts              # TypeScript types
├── prompts/
│   └── summary.prompt.md
├── templates/
│   └── report.mdx.njk
└── package.json`}</CodeBlock>
      </Section>

      <Section
        icon={CheckCircle}
        title="Best Practices"
        description="Write robust plugins"
        color="orange"
      >
        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Handle errors in all API calls
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Validate inputs thoroughly
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Use TypeScript for type safety
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Keep modules separate (api.ts, normalizer.ts)
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Limit data samples sent to LLM
          </li>
          <li className="flex gap-2">
            <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />{" "}
            Test with various inputs and edge cases
          </li>
        </ul>
      </Section>
    </div>
  );
}

// Manager Guide
function ManagerGuide() {
  return (
    <div className="space-y-8">
      <Section
        icon={Layers}
        title="System Overview"
        description="Three-tier architecture"
        color="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            title="User Interface"
            description="Web dashboard (Next.js) for pipelines, jobs, and reports"
            color="blue"
          />
          <Card
            title="Processing Engine"
            description="Backend framework with job queue (BullMQ) and LLM integration"
            color="blue"
          />
          <Card
            title="Plugin Ecosystem"
            description="Extensible pipelines connecting to data sources"
            color="blue"
          />
        </div>
      </Section>

      <Section
        icon={Package}
        title="Key Components"
        description="Technical stack"
        color="purple"
      >
        <div className="space-y-3">
          <Card
            title="Framework Core"
            description="TypeScript/Node.js - Plugin discovery, orchestration, rendering (Nunjucks/MDX)"
            color="purple"
          />
          <Card
            title="Job Queue"
            description="BullMQ/Redis - Async task processing with retries"
            color="purple"
          />
          <Card
            title="LLM Integration"
            description="Vercel AI SDK - OpenAI, Gemini, DeepSeek support"
            color="purple"
          />
          <Card
            title="Report Engine"
            description="Nunjucks/MDX/React - Multi-format export (HTML/PDF/MDX)"
            color="purple"
          />
        </div>
      </Section>

      <Section
        icon={GitBranch}
        title="Workflow"
        description="End-to-end process"
        color="green"
      >
        <ol className="space-y-3 text-gray-600 dark:text-gray-300">
          <li>
            <strong>1. Request:</strong> User selects pipeline and fills inputs
          </li>
          <li>
            <strong>2. Job Created:</strong> Validated and queued
          </li>
          <li>
            <strong>3-6. Plugin Execution:</strong> Load → Transform → Compute →
            Bundle
          </li>
          <li>
            <strong>7-8. LLM Processing:</strong> Generate content → Render
            template
          </li>
          <li>
            <strong>9-10. Export:</strong> Convert to format → Save and notify
          </li>
        </ol>
      </Section>

      <Section
        icon={BarChart3}
        title="Metrics"
        description="Production monitoring"
        color="orange"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card
            icon={CheckCircle}
            title="Success Rate"
            description="Target: > 95%"
            color="orange"
          />
          <Card
            icon={Play}
            title="Processing Time"
            description="Typical: 2-5 min"
            color="orange"
          />
          <Card
            icon={Database}
            title="Storage"
            description="Monitor growth"
            color="orange"
          />
          <Card
            icon={Cloud}
            title="LLM Costs"
            description="Track token usage"
            color="orange"
          />
        </div>
      </Section>

      <Section
        icon={Cloud}
        title="Deployment"
        description="Production considerations"
        color="blue"
      >
        <div className="space-y-4">
          <Card title="Infrastructure">
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Node.js 18+, Redis, persistent storage</li>
              <li>• LLM API keys, Chromium for PDF</li>
            </ul>
          </Card>
          <Card title="Scalability">
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Horizontal: Add workers for parallel processing</li>
              <li>• Vertical: Increase memory for large datasets</li>
            </ul>
          </Card>
          <Card title="Security">
            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <li>• Secure API keys, user authentication</li>
              <li>• Input sanitization, rate limiting</li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}
