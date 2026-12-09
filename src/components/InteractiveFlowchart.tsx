import React, { useState } from 'react';
import { ArrowRight, GitBranch } from 'lucide-react';
import type { FlowchartNode } from '../types/mpi';

interface InteractiveFlowchartProps {
  title: string;
  nodes: FlowchartNode[];
}

export const InteractiveFlowchart: React.FC<InteractiveFlowchartProps> = ({
  title,
  nodes,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = nodes[selectedIndex] ?? nodes[0];

  if (!current) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0" />
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Flowchart Interaktif: {title}
          </h3>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
          Klik tiap langkah
        </span>
      </div>

      {/* Horizontal / Wrap Flow Steps */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
        {nodes.map((node, index) => {
          const isSelected = index === selectedIndex;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`flex-1 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50 text-slate-900 shadow-sm dark:border-sky-400 dark:bg-sky-950/60 dark:text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <p className="text-[11px] font-mono-num font-semibold text-sky-700 dark:text-sky-300">
                  Langkah {node.step}
                </p>
                <p className="mt-1 font-display text-sm font-bold leading-snug">
                  {node.title}
                </p>
              </button>

              {index < nodes.length - 1 && (
                <div className="flex justify-center py-0.5 md:py-0">
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 md:rotate-0 shrink-0" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Inspector */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/60 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            Langkah {current.step}: {current.title}
          </p>
          <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
            {selectedIndex + 1} / {nodes.length}
          </span>
        </div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
          {current.summary}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {current.detail}
        </p>
        <p className="text-xs text-sky-800 dark:text-sky-300 pt-1">
          Contoh nyata: {current.example}
        </p>
      </div>
    </div>
  );
};
