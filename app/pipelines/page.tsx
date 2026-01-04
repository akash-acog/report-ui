import Link from "next/link";
import {
  Package,
  FileInput,
  FileOutput,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { getPipelines } from "@/lib/plugin-manager";

// ✅ Force dynamic rendering and disable all caching
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export default async function PipelinesPage() {
  // ✅ Call plugin-manager directly to reload plugins
  const pipelines = await getPipelines();

  const getFormatColor = (format: string) => {
    switch (format.toLowerCase()) {
      case "html":
        return "from-blue-100 to-cyan-100 dark:from-blue-900/50 dark:to-cyan-900/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800";
      case "pdf":
        return "from-red-100 to-pink-100 dark:from-red-900/50 dark:to-pink-900/50 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800";
      case "md":
      case "markdown":
        return "from-purple-100 to-indigo-100 dark:from-purple-900/50 dark:to-indigo-900/50 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800";
      default:
        return "from-gray-100 to-slate-100 dark:from-gray-700/50 dark:to-slate-700/50 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Package className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Pipelines</h1>
          </div>
          <p className="text-blue-100 text-lg">
            {pipelines.length} pipeline{pipelines.length !== 1 ? "s" : ""}{" "}
            available to generate reports
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!pipelines || pipelines.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-16 text-center border border-gray-200 dark:border-gray-700 transition-colors duration-200">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
              <Package className="w-12 h-12 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              No pipelines available
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 max-w-md mx-auto">
              Add pipeline files to your configured plugins directory to get
              started
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {pipelines.map((pipeline: any, idx: number) => (
              <Link
                key={pipeline.id}
                href={`/pipelines/${pipeline.id}`}
                className="block animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 dark:group-hover:from-blue-500/10 dark:group-hover:to-purple-500/10 transition-all duration-300" />

                  <div className="relative p-6">
                    <div className="flex items-start gap-5">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Package className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        {/* Title & Version */}
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 truncate">
                              {pipeline.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                              {pipeline.description}
                            </p>
                          </div>
                          <div className="flex-shrink-0 flex items-center gap-2">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-gradient-to-r from-gray-100 to-slate-100 dark:from-gray-700 dark:to-slate-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                              v{pipeline.version}
                            </span>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="flex items-center gap-6 mt-4">
                          {/* Inputs */}
                          {pipeline.inputs && pipeline.inputs.length > 0 && (
                            <div className="flex items-center gap-2 text-sm">
                              <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-md">
                                <FileInput className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                              </div>
                              <span className="text-gray-700 dark:text-gray-300 font-medium">
                                {pipeline.inputs.length} input
                                {pipeline.inputs.length !== 1 ? "s" : ""}
                              </span>
                            </div>
                          )}

                          {/* Output Formats */}
                          {pipeline.outputFormats &&
                            pipeline.outputFormats.length > 0 && (
                              <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-green-100 dark:bg-green-900/30 rounded-md">
                                  <FileOutput className="w-4 h-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {pipeline.outputFormats.map(
                                    (format: string) => (
                                      <span
                                        key={format}
                                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-gradient-to-r ${getFormatColor(
                                          format
                                        )} border`}
                                      >
                                        {format.toUpperCase()}
                                      </span>
                                    )
                                  )}
                                </div>
                              </div>
                            )}

                          {/* Action Arrow */}
                          <div className="ml-auto">
                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                              <span className="text-sm hidden sm:inline">
                                Run Pipeline
                              </span>
                              <ArrowRight className="w-5 h-5" />
                            </div>
                          </div>
                        </div>

                        {/* Input Details (collapsed by default, shown on hover on desktop) */}
                        {pipeline.inputs && pipeline.inputs.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                            <div className="flex items-start gap-2">
                              <Layers className="w-4 h-4 text-gray-400 dark:text-gray-500 mt-0.5 flex-shrink-0" />
                              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                                <span className="font-semibold">
                                  Required inputs:{" "}
                                </span>
                                {pipeline.inputs
                                  .map((i: any) => i.label || i.name)
                                  .join(", ")}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom accent bar on hover */}
                  <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
