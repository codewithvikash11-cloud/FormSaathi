import React, { useState } from 'react';
import { Copy, Check, File, Folder, FolderOpen, Menu, Terminal, Search } from 'lucide-react';
import { FLUTTER_CODEBASE } from '../data/flutterCodeTemplates';

interface ExplorerNode {
  name: string;
  type: 'file' | 'folder';
  path: string;
  children?: ExplorerNode[];
}

// Hierarchical representation of the Flutter file tree for a Clean Architecture layout
const FLUTTER_TREE: ExplorerNode[] = [
  {
    name: 'database',
    type: 'folder',
    path: 'database',
    children: [
      { name: 'supabase_schema.sql', type: 'file', path: 'database/supabase_schema.sql' }
    ]
  },
  {
    name: 'lib',
    type: 'folder',
    path: 'lib',
    children: [
      {
        name: 'core',
        type: 'folder',
        path: 'lib/core',
        children: [
          {
            name: 'network',
            type: 'folder',
            path: 'lib/core/network',
            children: [
              { name: 'supabase_client.dart', type: 'file', path: 'lib/core/network/supabase_client.dart' }
            ]
          },
          {
            name: 'theme',
            type: 'folder',
            path: 'lib/core/theme',
            children: [
              { name: 'app_colors.dart', type: 'file', path: 'lib/core/theme/app_colors.dart' }
            ]
          }
        ]
      },
      {
        name: 'features',
        type: 'folder',
        path: 'lib/features',
        children: [
          {
            name: 'auth',
            type: 'folder',
            path: 'lib/features/auth',
            children: [
              {
                name: 'domain',
                type: 'folder',
                path: 'lib/features/auth/domain',
                children: [
                  {
                    name: 'notifier',
                    type: 'folder',
                    path: 'lib/features/auth/domain/notifier',
                    children: [
                      { name: 'auth_notifier.dart', type: 'file', path: 'lib/features/auth/domain/notifier/auth_notifier.dart' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            name: 'job',
            type: 'folder',
            path: 'lib/features/job',
            children: [
              {
                name: 'data',
                type: 'folder',
                path: 'lib/features/job/data',
                children: [
                  {
                    name: 'repositories',
                    type: 'folder',
                    path: 'lib/features/job/data/repositories',
                    children: [
                      { name: 'job_repository_impl.dart', type: 'file', path: 'lib/features/job/data/repositories/job_repository_impl.dart' }
                    ]
                  }
                ]
              },
              {
                name: 'domain',
                type: 'folder',
                path: 'lib/features/job/domain',
                children: [
                  {
                    name: 'models',
                    type: 'folder',
                    path: 'lib/features/job/domain/models',
                    children: [
                      { name: 'job_model.dart', type: 'file', path: 'lib/features/job/domain/models/job_model.dart' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            name: 'vault',
            type: 'folder',
            path: 'lib/features/vault',
            children: [
              {
                name: 'presentation',
                type: 'folder',
                path: 'lib/features/vault/presentation',
                children: [
                  { name: 'document_vault_screen.dart', type: 'file', path: 'lib/features/vault/presentation/document_vault_screen.dart' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  { name: 'pubspec.yaml', type: 'file', path: 'pubspec.yaml' }
];

export function CodeExplorer() {
  const [selectedFilePath, setSelectedFilePath] = useState<string>('lib/features/vault/presentation/document_vault_screen.dart');
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'database': true,
    'lib': true,
    'lib/core': true,
    'lib/core/theme': true,
    'lib/core/network': true,
    'lib/features': true,
    'lib/features/auth': true,
    'lib/features/auth/domain': true,
    'lib/features/auth/domain/notifier': true,
    'lib/features/job': true,
    'lib/features/job/data': true,
    'lib/features/job/data/repositories': true,
    'lib/features/job/domain': true,
    'lib/features/job/domain/models': true,
    'lib/features/vault': true,
    'lib/features/vault/presentation': true,
  });
  const [copied, setCopied] = useState<boolean>(false);

  const selectedFile = FLUTTER_CODEBASE.find(file => file.path === selectedFilePath) || FLUTTER_CODEBASE[0];

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const handleCopy = () => {
    if (selectedFile) {
      navigator.clipboard.writeText(selectedFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderTree = (nodes: ExplorerNode[], depth = 0) => {
    return nodes.map((node) => {
      const isFolder = node.type === 'folder';
      const isExpanded = expandedFolders[node.path];

      return (
        <div key={node.path} style={{ paddingLeft: `${depth * 10}px` }}>
          {isFolder ? (
            <div>
              <button
                onClick={() => toggleFolder(node.path)}
                className="w-full flex items-center gap-1.5 py-1 text-left hover:bg-zinc-800/40 rounded px-1 transition text-zinc-400 hover:text-zinc-200"
              >
                {isExpanded ? (
                  <FolderOpen size={13} className="text-[#FF8A00]" />
                ) : (
                  <Folder size={13} className="text-[#FF8A00]/80" />
                )}
                <span className="font-mono text-xs">{node.name}</span>
              </button>
              {isExpanded && node.children && (
                <div className="border-l border-zinc-800 ml-2.5">
                  {renderTree(node.children, depth + 1)}
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setSelectedFilePath(node.path)}
              className={`w-full flex items-center gap-1.5 py-1 text-left rounded px-2 transition ${
                selectedFilePath === node.path
                  ? 'bg-[#0F3DDE]/10 text-[#0F3DDE] border-l-2 border-[#0F3DDE] font-semibold'
                  : 'text-zinc-500 hover:text-zinc-350 hover:bg-zinc-900/40'
              }`}
            >
              <File size={12} className={selectedFilePath === node.path ? 'text-[#0F3DDE]' : 'text-zinc-700'} />
              <span className="font-mono text-xs text-ellipsis overflow-hidden whitespace-nowrap">
                {node.name}
              </span>
            </button>
          )}
        </div>
      );
    });
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
      {/* Code Header */}
      <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex justify-between items-center flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-zinc-800 p-2 rounded-xl text-zinc-100 border border-zinc-700">
            <Menu size={16} />
          </div>
          <div>
            <h3 className="font-sans font-bold text-sm tracking-widest text-zinc-100 flex items-center gap-1.5">
              <span>FLUTTER CODE EXPLORER</span>
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                Dart / YAML
              </span>
            </h3>
            <p className="text-xs text-[#0F3DDE] font-mono">Clean Architecture Folder Structure</p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-100 rounded-lg text-xs font-semibold transition"
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy File Code</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-zinc-805 border-zinc-850 overflow-hidden">
        {/* Left Folder Tree Sidebar */}
        <div className="w-full lg:w-64 bg-zinc-950/40 p-4 overflow-y-auto max-h-[180px] lg:max-h-none border-b lg:border-b-0 border-zinc-800">
          <div className="flex items-center gap-1.5 mb-2">
            <Terminal size={12} className="text-zinc-600" />
            <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase">
              Project Explorer
            </span>
          </div>
          <div className="space-y-0.5 select-none">{renderTree(FLUTTER_TREE)}</div>
        </div>

        {/* Right Code Display Panel */}
        <div className="flex-1 bg-zinc-950 flex flex-col overflow-hidden relative">
          <div className="bg-zinc-900/60 border-b border-zinc-850/30 px-4 py-2 flex items-center justify-between">
            <span className="text-[11px] font-mono text-zinc-400 italic">
              {selectedFilePath}
            </span>
            <span className="text-[10px] text-zinc-500 font-mono uppercase bg-zinc-800/50 px-2 py-0.5 rounded">
              {selectedFile?.language || 'typescript'}
            </span>
          </div>
          {/* Code Viewer Panel */}
          <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-300">
            <pre className="whitespace-pre overflow-x-auto selection:bg-zinc-800">
              <code>{selectedFile?.code || '// Select a file to view code'}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
